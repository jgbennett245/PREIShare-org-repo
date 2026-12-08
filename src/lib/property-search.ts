import '@tanstack/react-start/server-only'

import { generatePropertyEmbedding } from './embeddings/generate'
import { createSupabaseServerClient } from './supabase.server'
import type { Database } from './supabase/types'

export type PropertyMatch =
  Database['public']['Functions']['match_properties']['Returns'][number]

export async function searchPropertiesByText(
  query: string,
  matchCount = 5
): Promise<PropertyMatch[]> {
  const trimmed = query.trim()
  if (!trimmed) {
    return []
  }

  if (!Number.isInteger(matchCount) || matchCount < 1) {
    throw new RangeError('matchCount must be a positive integer.')
  }

  const supabase = createSupabaseServerClient()
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()
  if (userError) {
    throw new Error(`Could not verify the current user: ${userError.message}`)
  }
  if (!user) {
    throw new Error('You must be signed in to search properties.')
  }

  const embeddingResult = await generatePropertyEmbedding({
    title: trimmed,
    description: '',
  })
  if (!embeddingResult.ok) {
    throw new Error(
      `Could not generate the search embedding (${embeddingResult.code}): ${embeddingResult.message}`
    )
  }

  const { data, error } = await supabase.rpc('match_properties', {
    query_embedding: embeddingResult.embedding,
    match_count: matchCount,
  })

  if (error) {
    throw new Error(`match_properties failed: ${error.message}`)
  }

  return data ?? []
}