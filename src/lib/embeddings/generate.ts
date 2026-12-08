
import '@tanstack/react-start/server-only'

import {
  EMBEDDING_DIMENSIONS,
  type EmbeddingResult,
  type PropertyEmbeddingInput,
} from './types'

const EMBEDDING_MODEL = 'text-embedding-3-small'
const EMBEDDING_API_URL = 'https://api.openai.com/v1/embeddings'

/**
 * Combine the canonical property fields for embedding.
 */
export function buildEmbeddingText(input: PropertyEmbeddingInput): string {
  const parts = [input.title, input.description]
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.join('\n\n')
}

/**
 * Return true when the vector contains the expected number of finite values.
 */
export function assertEmbeddingDimension(
  embedding: number[],
  expected = EMBEDDING_DIMENSIONS
): boolean {
  return (
    Array.isArray(embedding) &&
    embedding.length === expected &&
    embedding.every((n) => typeof n === 'number' && Number.isFinite(n))
  )
}

/**
 * Generate a property embedding using the server-side provider API.
 */
export async function generatePropertyEmbedding(
  input: PropertyEmbeddingInput
): Promise<EmbeddingResult> {
  const text = buildEmbeddingText(input);
  if (!text) {
    return {
      ok: false,
      code: 'EMPTY_INPUT',
      message: 'Property title and description are empty; nothing to embed.',
    };
  }

  const apiKey = process.env.EMBEDDING_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      code: 'MISSING_API_KEY',
      message: 'Set EMBEDDING_API_KEY in your environment before generating embeddings.',
    };
  }

  try {
    const embedding: number[] = await callEmbeddingProvider(text, apiKey);

    if (!assertEmbeddingDimension(embedding)) {
      return {
        ok: false,
        code: 'DIMENSION_MISMATCH',
        message: `Expected ${EMBEDDING_DIMENSIONS} numbers, got ${embedding.length}.`,
      };
    }

    return {
      ok: true,
      embedding,
      model: EMBEDDING_MODEL,
      dimensions: embedding.length,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown provider error';
    return { ok: false, code: 'PROVIDER_ERROR', message };
  }
}

/** Internal helper — keep provider details out of the public export surface. */
async function callEmbeddingProvider(
  text: string,
  apiKey: string
): Promise<number[]> {
  const response = await fetch(EMBEDDING_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: EMBEDDING_MODEL,
      input: text,
      encoding_format: 'float',
    }),
  })

  if (!response.ok) {
    throw new Error(`Embedding provider request failed (HTTP ${response.status}).`)
  }

  const payload: unknown = await response.json()
  if (typeof payload !== 'object' || payload === null || !('data' in payload)) {
    throw new Error('Embedding provider returned an invalid response.')
  }

  const data = payload.data
  if (!Array.isArray(data) || data.length !== 1) {
    throw new Error('Embedding provider returned an invalid response.')
  }

  const firstResult: unknown = data[0]
  if (typeof firstResult !== 'object' || firstResult === null || !('embedding' in firstResult)) {
    throw new Error('Embedding provider returned an invalid response.')
  }

  const embedding = firstResult.embedding
  if (
    !Array.isArray(embedding) ||
    !embedding.every(
      (value: unknown): value is number =>
        typeof value === 'number' && Number.isFinite(value)
    )
  ) {
    throw new Error('Embedding provider returned an invalid vector.')
  }

  return embedding
}