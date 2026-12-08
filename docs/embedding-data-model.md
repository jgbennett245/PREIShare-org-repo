# PREIshare embedding data model

## Purpose
Software-ready design for property listings and their embedding vectors.
This doc is the contract for pgvector migrations, TypeScript types, seed/backfill, and similarity search.
It is not SQL and not application code yet.

## Sources
- docs/semantic-search-requirements.md
- docs/embeddings-learner-notes.md
- docs/vector-search-learner-notes.md
- docs/data-model-and-rls-matrix.md

## Overview
Each **property** is one investment listing PREIshare can show in search.
Semantic search reuses the existing `public.properties` table defined by
`docs/data-model-and-rls-matrix.md`; it does not create a parallel listing
table. The table keeps its existing ownership and RLS fields and gains one
nullable **embedding** column containing a fixed-length vector for the selected
listing text.

## Identifiers
| Field | Type (logical) | Required | Notes |
|-------|----------------|----------|-------|
| id | UUID | yes | Existing primary key; unique per property |

## Existing property fields used by this tutorial

The existing table also includes `owner_id`, `status`, and `updated_at` for the
authenticated sponsor workflow. The pgvector migration must preserve those
fields, the foreign key, and all existing RLS policies.

| Field | Type (logical) | Required | Notes |
|-------|----------------|----------|-------|
| title | text | yes | Existing headline; part of embedding input |
| description | text | no | Existing nullable write-up; part of embedding input when present |
| city | text | no | Existing optional location/display field; not embedded |
| created_at | timestamptz | yes | Existing insertion timestamp |

This migration does not add `price` or other listing fields: they are not in
the current `public.properties` table or the approved RLS matrix. Do not
recreate the table, change its ownership model, or alter its policies here.

## What text is embedded
**Embedding input (canonical string):** concatenate `title` and the
description (treating a null description as an empty string) with a clear
separator. The implementation recipe is:

```ts
`${title}\n\n${description ?? ''}`
```

Rules:
- Always build the embedding from this same recipe so re-embeds stay consistent.
- Do not embed city, owner id, status, or ids as narrative meaning.
- Store the **raw** title and description unchanged; the vector is a separate column derived from them.

## Embedding column
| Field | Type (logical) | Required | Notes |
|-------|----------------|----------|-------|
| embedding | vector(1536) | no during initial rollout | Nullable until seed/backfill; same model and dimension for every stored and query vector |

### Selected embedding model
- **Provider/model:** OpenAI `text-embedding-3-small`.
- **Dimension:** 1536, the model's default output size; do not set a dimensions override.
- **Reference:** [OpenAI embeddings guide](https://developers.openai.com/api/docs/guides/embeddings).
- **Critical:** query vectors and stored vectors must use this same model and dimension. A different model or output size requires a coordinated schema, embedding, and search change.

### Nullability and backfill
- New rows may allow `embedding` null only as a temporary state during insert-then-embed.
- After seed/backfill, every searchable property should have a non-null embedding.
- Document the intended lifecycle: create listing text → generate embedding → store vector → eligible for semantic search.

## Separation of concerns
| Concern | Where it lives |
|---------|----------------|
| Human-readable listing | title, description, and other scalar columns |
| Meaning for search | embedding vector column only |
| Similarity metric | Cosine distance, using pgvector's `<=>` operator; smaller distance ranks first |

Do not replace description with the vector. You need both: text for the UI, vector for ranking.

## In scope vs out of scope (data model)
**In scope**
- One properties table (or equivalent) with id, listing fields, embedding
- One embedding per property for this tutorial
- The existing `public.properties` table and its ownership/RLS schema
- `text-embedding-3-small` with 1536 dimensions
- The explicit embedding input recipe and cosine-distance operator

**Out of scope (do not model yet)**
- Multiple embedding versions per property
- Changes to user accounts, ownership, or permissions
- Full-text keyword indexes as a replacement for vectors (optional later)
- Production model keys, rate limits, or batch job infrastructure details

## Consistency checklist (must pass before migration)
- [x] Every field has a clear purpose tied to requirements
- [x] Reuse the existing UUID primary key and preserve `public.properties` fields/RLS
- [x] Embedding input text recipe is explicit
- [x] `text-embedding-3-small` uses 1536 dimensions consistently
- [x] Raw text and vector are separate
- [x] Null rules for embedding are stated
- [x] Out-of-scope items are listed so the agent does not invent them later

## Open questions
- Confirm whether `city` should be added to embedding input in a later, deliberate change.
- Decide how many sample properties to seed.

## Handoff
Next: add the nullable vector column to the existing table using
`docs/pgvector-setup-plan.md` as the migration contract.
