import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

export type CreatePropertyResult =
  | { ok: true }
  | { ok: false; error: string }

const createPropertySchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(200),
  city: z.string().trim().max(120).optional(),
  description: z.string().trim().max(5000).optional(),
})

/** Create a property owned by the authenticated sponsor; RLS remains authoritative. */
export const createProperty = createServerFn({ method: 'POST' })
  .validator((input: unknown) => createPropertySchema.parse(input))
  .handler(async ({ data }): Promise<CreatePropertyResult> => {
    const { createSupabaseServerClient } = await import('../lib/supabase.server')
    const supabase = createSupabaseServerClient()

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError) {
      return { ok: false, error: userError.message }
    }

    if (!user) {
      return { ok: false, error: 'You must be signed in to create a property.' }
    }

    const { data: profile, error: profileLookupError } = await supabase
      .from('profiles')
      .select('id')
      .eq('id', user.id)
      .maybeSingle()

    if (profileLookupError) {
      return { ok: false, error: profileLookupError.message }
    }

    if (!profile) {
      const metadataName =
        typeof user.user_metadata.display_name === 'string'
          ? user.user_metadata.display_name.trim()
          : ''
      const fullName =
        typeof user.user_metadata.full_name === 'string'
          ? user.user_metadata.full_name.trim()
          : ''
      const displayName = metadataName || fullName || user.email?.trim() || 'Sponsor'

      const { error: profileInsertError } = await supabase.from('profiles').insert({
        id: user.id,
        display_name: displayName,
      })

      if (profileInsertError) {
        return { ok: false, error: profileInsertError.message }
      }
    }

    const { error: propertyInsertError } = await supabase.from('properties').insert({
      // Ownership always comes from the authenticated session, never client input.
      owner_id: user.id,
      title: data.title,
      city: data.city || null,
      description: data.description || null,
      status: 'draft',
    })

    if (propertyInsertError) {
      return { ok: false, error: propertyInsertError.message }
    }

    return { ok: true }
  })
