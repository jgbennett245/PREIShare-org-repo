import { EMBEDDING_DIMENSIONS, type PropertyEmbeddingInput } from './types'

/**
 * Combine the canonical property fields for embedding.
 */
export function buildEmbeddingText(input: PropertyEmbeddingInput): string {
  const parts = [input.title, input.description]
    .map((part) => part.trim())
    .filter(Boolean)

  return parts.join('\n\n')
}

/**
 * Return true when the vector contains the expected number of finite values.
 */
export function assertEmbeddingDimension(
  embedding: number[],
  expected = EMBEDDING_DIMENSIONS,
): boolean {
  return (
    Array.isArray(embedding) &&
    embedding.length === expected &&
    embedding.every((value) => typeof value === 'number' && Number.isFinite(value))
  )
}
