import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import type { Database } from '../../lib/supabase/types'

export type PropertyListItem = Pick<
  Database['public']['Tables']['properties']['Row'],
  'id' | 'title' | 'city' | 'status' | 'created_at'
>

type PropertyLoadResult = {
  properties: PropertyListItem[]
  error: string | null
}

/**
 * Server-only load path. RLS on `properties` must restrict rows to the
 * signed-in sponsor — do not treat a React filter as the security control.
 */
const loadSponsorProperties = createServerFn({ method: 'GET' }).handler(
  async (): Promise<PropertyLoadResult> => {
    const { createSupabaseServerClient } = await import('../../lib/supabase.server')
    const supabase = createSupabaseServerClient()

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user) {
      throw redirect({ to: '/login' })
    }

    const { data, error } = await supabase
      .from('properties')
      .select('id, title, city, status, created_at')
      .eq('owner_id', user.id)
      .order('created_at', { ascending: false })

    if (error) {
      return { properties: [], error: 'Could not load properties. Try again.' }
    }

    return { properties: data ?? [], error: null }
  },
)

export const Route = createFileRoute('/dashboard/properties')({
  loader: (): Promise<PropertyLoadResult> => loadSponsorProperties(),
  component: PropertiesPage,
})

function PropertiesPage() {
  const { properties, error }: PropertyLoadResult = Route.useLoaderData()

  return (
    <section className="p-6 space-y-4">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold">Your properties</h1>
          <Link
            className="rounded-md bg-slate-900 px-4 py-2 font-medium text-white"
            to="/dashboard/properties/new"
          >
            Add property
          </Link>
        </div>
        <p className="text-sm text-gray-600">
          Listings you are allowed to manage. Visibility is enforced by the
          database (RLS), not only by this page.
        </p>
      </header>

      {error ? (
        <div
          role="alert"
          className="rounded border border-red-200 bg-red-50 px-4 py-3 text-red-800"
        >
          {error}
        </div>
      ) : null}

      {!error && properties.length === 0 ? (
        <div className="rounded border border-dashed border-gray-300 px-4 py-8 text-center text-gray-600">
          <p className="font-medium">No properties yet</p>
          <p className="text-sm mt-1">
            When you add a listing, it will show up here for your sponsor
            account only.
          </p>
        </div>
      ) : null}

      {properties.length > 0 ? (
        <ul className="divide-y divide-gray-200 rounded border border-gray-200">
          {properties.map((property) => (
            <li key={property.id} className="px-4 py-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-medium">{property.title}</p>
                <p className="text-sm text-gray-600">
                  {property.city ?? 'Location TBD'}
                </p>
              </div>
              <span className="text-xs uppercase tracking-wide text-gray-500">
                {property.status}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}