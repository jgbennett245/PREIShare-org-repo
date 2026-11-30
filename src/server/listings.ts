import { createServerFn } from '@tanstack/react-start'
import { createUserScopedServerSupabaseClient } from '../lib/supabase/server'
import { getUser } from '../lib/auth/session'
import type { Database } from '../lib/supabase/types'
import {
  createListingSchema,
  updateListingSchema,
} from '../lib/listings/schema'

export type ListingRow = Database['public']['Tables']['property_listings']['Row']

export type ListingsResult =
  | { ok: true; listings: ListingRow[] }
  | { ok: false; error: string }

export type ListingMutationResult =
  | { ok: true; listing: ListingRow }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> }

/** Loader: listings for the signed-in sponsor only (RLS + session). */
export const listMyListings = createServerFn({ method: 'GET' }).handler(
  async (): Promise<ListingsResult> => {
    const user = await getUser()
    if (!user) {
      return { ok: false, error: 'You must be signed in to view listings.' }
    }

    const supabase = createUserScopedServerSupabaseClient()
    const { data, error } = await supabase
      .from('property_listings')
      .select('*')
      .eq('owner_id', user.id)
      .order('created_at', { ascending: false })

    if (error) {
      return { ok: false, error: 'Could not load listings. Try again.' }
    }

    return { ok: true, listings: data ?? [] }
  },
)

/** Action: create a listing owned by the session user — never trust body.sponsor_id. */
export const createListing = createServerFn({ method: 'POST' })
  .validator((input: unknown) => createListingSchema.parse(input))
  .handler(async ({ data }): Promise<ListingMutationResult> => {
    const user = await getUser()
    if (!user) {
      return { ok: false, error: 'You must be signed in to create a listing.' }
    }

    const supabase = createUserScopedServerSupabaseClient()

    const { data: row, error } = await supabase
      .from('property_listings')
      .insert({
        ...data,
        owner_id: user.id,
      })
      .select('*')
      .single()

    if (error || !row) {
      return {
        ok: false,
        error: 'Could not create listing. Check your input and try again.',
      }
    }

    return { ok: true, listing: row }
  })

/** Action: update only if the row is visible under RLS for this sponsor. */
export const updateListing = createServerFn({ method: 'POST' })
  .validator((input: unknown) => updateListingSchema.parse(input))
  .handler(async ({ data }): Promise<ListingMutationResult> => {
    const user = await getUser()
    if (!user) {
      return { ok: false, error: 'You must be signed in to update a listing.' }
    }

    const { id, ...changes } = data
    const patch: Database['public']['Tables']['property_listings']['Update'] = {}

    if (changes.title !== undefined) patch.title = changes.title
    if (changes.description !== undefined) patch.description = changes.description
    if (changes.address_line1 !== undefined) patch.address_line1 = changes.address_line1
    if (changes.city !== undefined) patch.city = changes.city
    if (changes.region !== undefined) patch.region = changes.region
    if (changes.postal_code !== undefined) patch.postal_code = changes.postal_code
    if (changes.country !== undefined) patch.country = changes.country
    if (changes.price !== undefined) patch.price = changes.price
    if (changes.status !== undefined) patch.status = changes.status

    if (Object.keys(patch).length === 0) {
      return { ok: false, error: 'No fields to update.' }
    }

    const supabase = createUserScopedServerSupabaseClient()
    const { data: row, error } = await supabase
      .from('property_listings')
      .update(patch)
      .eq('id', id)
      .eq('owner_id', user.id)
      .select('*')
      .single()

    if (error || !row) {
      return {
        ok: false,
        error: 'Could not update listing. It may not exist or you may not own it.',
      }
    }

    return { ok: true, listing: row }
  })