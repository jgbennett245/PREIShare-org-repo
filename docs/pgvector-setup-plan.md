# PREIshare pgvector migration contract

## Purpose and source of truth

This plan defines the database-only change for semantic property search. Follow
[`docs/embedding-data-model.md`](./embedding-data-model.md) and preserve the
ownership and RLS requirements in
[`docs/data-model-and-rls-matrix.md`](./data-model-and-rls-matrix.md).

| Decision | Contract |
|---|---|
| Existing table | `public.properties` |
| New column | `embedding` |
| Column type | `vector(1536)`, nullable during seed/backfill |
| Embedding model | OpenAI `text-embedding-3-small`, default 1536 dimensions; no dimensions override |
| Distance | Cosine distance using pgvector `<=>`; order ascending (smallest distance first) |
| Vector index | None for the small demo dataset |

Do not create a second properties table, rename existing columns, change
ownership, or alter RLS policies. `public.properties` already exists in the
schema contract; if it is absent or has a conflicting shape, stop and resolve
the schema with the team rather than creating a parallel table.

## Migration precondition

The repository currently has two migration files with the same version
prefix: `20250321000000_property_listings.sql` and
`20250321000000_sponsors_properties_rls.sql`. Resolve that migration-history
collision and confirm which schema is deployed before applying this change.
Use a unique migration version; do not reuse `20250321000000`. Do not apply
this migration to production as part of the learner exercise.

## Required migration order

Keep these operations in this order:

1. Enable pgvector.
2. Add the nullable vector column to the existing `public.properties` table.
3. Verify the extension and exact column type/nullability.
4. Only after schema verification, proceed to a later seed/backfill and search
   implementation.

Do not add an index for the small sample set. A sequential scan is sufficient
for this learning demo. If scale later justifies an index, plan it separately
and align its operator class with cosine distance.

## Exact schema operations

After the migration precondition above is resolved, the migration must perform
these operations and no unrelated table or policy changes:

```sql
CREATE EXTENSION IF NOT EXISTS vector;

ALTER TABLE public.properties
  ADD COLUMN IF NOT EXISTS embedding vector(1536);
```

The column must remain nullable while sample properties are seeded and
embeddings are backfilled. This migration must not set `NOT NULL`, generate
vectors, insert sample data, add a vector index, or modify existing RLS.

The embedding input for a property is its title followed by two newline
characters and its description; treat a null description as an empty string.
Do not include city, owner id, status, or ids in the embedding text. Preserve
the original title and description unchanged.

## Verification SQL

Run these checks against the intended non-production database after applying
the migration:

```sql
-- 1. The pgvector extension is installed.
SELECT extname
FROM pg_extension
WHERE extname = 'vector';

-- 2. The public.properties embedding column is vector(1536) and nullable.
SELECT
  format_type(attribute.atttypid, attribute.atttypmod) AS column_type,
  NOT attribute.attnotnull AS is_nullable
FROM pg_attribute AS attribute
JOIN pg_class AS relation
  ON relation.oid = attribute.attrelid
JOIN pg_namespace AS namespace
  ON namespace.oid = relation.relnamespace
WHERE namespace.nspname = 'public'
  AND relation.relname = 'properties'
  AND attribute.attname = 'embedding'
  AND NOT attribute.attisdropped;
```

Expected results: the first query returns one row named `vector`; the second
returns `column_type = vector(1536)` and `is_nullable = true`. If either query
returns no row or another value, stop before seed/backfill or application
search work. Do not insert a test property merely to check nullability.

The `<=>` operator will be verified in the later similarity-search step with
actual query and stored embeddings, both generated using the selected model.

## Environment boundary

- `DATABASE_URL` (or the approved Supabase database connection configuration)
  is needed only by the trusted migration tool.
- `EMBEDDING_API_KEY` is a server-only variable for the later embedding
  generation step; it is not needed to enable pgvector or add the column.
- Never put either value in source code or commit it. The service-role key is
  not part of this migration and must not be used by sponsor dashboard reads or
  writes.

## Out of scope

- Creating or renaming properties tables or columns
- Changing profiles, ownership, or sponsor RLS
- Generating, seeding, or backfilling embeddings
- Vector indexes for the small demo dataset
- Search functions, API routes, and UI
- Production batch jobs, billing, rate-limit operations, or ranking beyond
  cosine distance
