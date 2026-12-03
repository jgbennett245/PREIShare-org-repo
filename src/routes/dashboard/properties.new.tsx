import { useState, type FormEvent } from 'react'
import { createFileRoute, Link, useNavigate, useRouter } from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start'
import { createProperty } from '../../server/properties'

export const Route = createFileRoute('/dashboard/properties/new')({
  component: NewPropertyPage,
})

function NewPropertyPage() {
  const createPropertyFn = useServerFn(createProperty)
  const navigate = useNavigate()
  const router = useRouter()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage(null)
    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)

    try {
      const result = await createPropertyFn({
        data: {
          title: String(formData.get('title') ?? ''),
          city: String(formData.get('city') ?? ''),
          description: String(formData.get('description') ?? ''),
        },
      })

      if (!result.ok) {
        setErrorMessage(result.error)
        return
      }

      await navigate({ to: '/dashboard/properties' })
      await router.invalidate({ sync: true })
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to create the property. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section aria-labelledby="new-property-heading" className="mx-auto max-w-2xl space-y-6 p-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold" id="new-property-heading">
          Add a property
        </h1>
        <p className="text-sm text-gray-600">
          Add the basics now. New properties are saved as drafts and are visible only to your
          sponsor account.
        </p>
      </header>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-1">
          <label className="text-sm font-medium" htmlFor="title">
            Property title <span aria-hidden="true">*</span>
          </label>
          <input
            autoComplete="off"
            className="w-full rounded-md border border-slate-300 px-3 py-2"
            id="title"
            maxLength={200}
            name="title"
            placeholder="Example: Downtown office building"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium" htmlFor="city">
            City <span className="font-normal text-gray-500">(optional)</span>
          </label>
          <input
            autoComplete="address-level2"
            className="w-full rounded-md border border-slate-300 px-3 py-2"
            id="city"
            maxLength={120}
            name="city"
            placeholder="Example: Denver"
          />
          <p className="text-xs text-gray-500">
            The current data model stores a city, not a street address.
          </p>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium" htmlFor="description">
            Description <span className="font-normal text-gray-500">(optional)</span>
          </label>
          <textarea
            className="min-h-32 w-full rounded-md border border-slate-300 px-3 py-2"
            id="description"
            maxLength={5000}
            name="description"
            placeholder="Add a short description of the property."
            rows={5}
          />
        </div>

        {errorMessage ? (
          <p className="text-sm text-red-700" role="alert">
            {errorMessage}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-3">
          <button
            className="rounded-md bg-slate-900 px-4 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? 'Saving property...' : 'Create draft'}
          </button>
          <Link className="text-sm font-medium text-slate-700 underline" to="/dashboard/properties">
            Back to properties
          </Link>
        </div>
      </form>
    </section>
  )
}