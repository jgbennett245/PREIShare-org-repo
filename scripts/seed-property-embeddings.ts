import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { createSupabaseServiceRoleClient } from '../src/lib/supabase.server'
import { generatePropertyEmbedding } from '../src/lib/embeddings/generate'
import { EMBEDDING_DIMENSIONS } from '../src/lib/embeddings/types'
import type { Database } from '../src/lib/supabase/types'

type SampleProperty = {
  id: string
  title: string
  description: string | null
  city: string | null
}

const uuidNamespace = Buffer.from('6ba7b8109dad11d180b400c04fd430c8', 'hex')
const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function parseSampleProperties(value: unknown): SampleProperty[] {
  if (!isRecord(value) || !Array.isArray(value.properties)) {
    throw new Error('Sample file must contain a properties array.')
  }

  const ids = new Set<string>()
  return value.properties.map((item, index): SampleProperty => {
    if (
      !isRecord(item) ||
      typeof item.id !== 'string' ||
      !item.id.trim() ||
      typeof item.title !== 'string' ||
      !item.title.trim() ||
      (typeof item.description !== 'string' && item.description !== null) ||
      (typeof item.city !== 'string' && item.city !== undefined && item.city !== null)
    ) {
      throw new Error(`Sample property at index ${index} has invalid fields.`)
    }

    const id = item.id.trim()
    if (ids.has(id)) {
      throw new Error(`Sample file contains duplicate id "${id}".`)
    }
    ids.add(id)

    return {
      id,
      title: item.title,
      description: item.description,
      city: typeof item.city === 'string' ? item.city : null,
    }
  })
}

function toStablePropertyUuid(sampleId: string): string {
  const digest = createHash('sha1')
    .update(uuidNamespace)
    .update(sampleId)
    .digest()
  digest[6] = ((digest[6] ?? 0) & 0x0f) | 0x50
  digest[8] = ((digest[8] ?? 0) & 0x3f) | 0x80

  const hex = digest.subarray(0, 16).toString('hex')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

async function main() {
  const ownerId = process.env.SEED_OWNER_ID
  if (!ownerId || !uuidPattern.test(ownerId)) {
    throw new Error('Set SEED_OWNER_ID to the UUID of an existing sponsor profile.')
  }
  if (!process.env.EMBEDDING_API_KEY) {
    throw new Error('Set EMBEDDING_API_KEY before generating property embeddings.')
  }

  const filePath = path.join(process.cwd(), 'data', 'sample-properties.json')
  const raw = await readFile(filePath, 'utf8')
  const properties = parseSampleProperties(JSON.parse(raw) as unknown)
  if (properties.length === 0) {
    throw new Error('The sample file contains no properties to seed.')
  }

  // This trusted seed script uses the service-role client; never use it in browser or dashboard code.
  const supabase = createSupabaseServiceRoleClient()

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id')
    .eq('id', ownerId)
    .maybeSingle()
  if (profileError) {
    throw new Error(`Could not verify SEED_OWNER_ID: ${profileError.message}`)
  }
  if (!profile) {
    throw new Error('SEED_OWNER_ID must reference an existing profiles row.')
  }

  const { error: schemaError } = await supabase
    .from('properties')
    .select('embedding')
    .limit(0)
  if (schemaError) {
    throw new Error(
      `The properties.embedding column is unavailable; apply and verify the pgvector migration first: ${schemaError.message}`
    )
  }

  const databaseIds = properties.map((property) => toStablePropertyUuid(property.id))
  const { data: existingRows, error: existingError } = await supabase
    .from('properties')
    .select('id, owner_id')
    .in('id', databaseIds)
  if (existingError) {
    throw new Error(`Could not check existing sample properties: ${existingError.message}`)
  }
  if (existingRows.some((row) => row.owner_id !== ownerId)) {
    throw new Error('A sample property id is already owned by a different sponsor; refusing to reassign it.')
  }

  let failures = 0
  for (const property of properties) {
    const result = await generatePropertyEmbedding({
      title: property.title,
      description: property.description ?? '',
    })
    if (!result.ok) {
      console.error(`Could not embed sample "${property.id}": ${result.code} — ${result.message}`)
      failures += 1
      continue
    }
    if (result.dimensions !== EMBEDDING_DIMENSIONS) {
      console.error(
        `Could not seed sample "${property.id}": expected ${EMBEDDING_DIMENSIONS} dimensions, got ${result.dimensions}.`
      )
      failures += 1
      continue
    }

    const row: Database['public']['Tables']['properties']['Insert'] = {
      id: toStablePropertyUuid(property.id),
      owner_id: ownerId,
      title: property.title,
      description: property.description,
      city: property.city,
      status: 'draft',
      embedding: result.embedding,
    }
    const { error } = await supabase
      .from('properties')
      .upsert(row, { onConflict: 'id' })

    if (error) {
      console.error(`Failed to seed sample "${property.id}": ${error.message}`)
      failures += 1
      continue
    }

    console.log(`Seeded sample "${property.id}" (${result.dimensions} dimensions).`)
  }

  if (failures > 0) {
    process.exitCode = 1
    console.error(`${failures} sample property(ies) failed to seed.`)
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Property embedding seed failed.')
  process.exitCode = 1
})
