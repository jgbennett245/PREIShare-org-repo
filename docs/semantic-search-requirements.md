# PREIshare semantic search — requirements brief

## Problem (one paragraph)
PREIshare buyers discover investment properties by describing lifestyle and investment intent in everyday language. Keyword search only matches exact words in listing text, so queries like “quiet cabin near water with good rental upside” miss strong matches when those words never appear together. This tutorial will add a small semantic search slice: turn property descriptions into meaning-aware vectors, store them in Supabase PostgreSQL with pgvector, and rank sample listings by similarity.

## Actors
| Actor | Goal |
| --- | --- |
| Property buyer / investor | Find listings that match intent, not only exact phrases |
| PREIshare operator (us) | Demo trustworthy semantic matches on sample data and hand off cleanly |
| Coding agent (assistant) | Produce migrations, embedding helpers, and UI only inside the stated scope |

## Example queries (must drive later tests)
1. “quiet cabin near water with good rental upside”
2. “family-friendly home close to good schools”
3. “downtown condo walkable to restaurants”
4. A near-miss control query that should *not* dominate results (e.g. pure farmland if samples are cabins/condos)

For each query, note in one sentence what a *good* top result would look like in plain language (no SQL yet).

## Success criteria (observable)
- [ ] Sample properties exist with description text and stored embedding vectors
- [ ] A similarity search returns a ranked list (best match first) for a natural-language query
- [ ] At least one demo query returns a relevant property even when key query words are missing from the listing text
- [ ] A beginner can explain why keyword search would fail on that same query
- [ ] In-scope vs out-of-scope boundaries are respected in code and docs produced later

## In scope for this tutorial
- Plain-language understanding of embeddings and vector similarity (later steps)
- Data model for properties + embedding vectors suitable for Supabase + pgvector
- Migration to enable pgvector and store vectors
- TypeScript helper to generate embeddings for property text
- Seed/backfill path for a small sample set
- Similarity search SQL + TypeScript helper
- Minimal API route and simple React search page in TanStack Start
- End-to-end verification notes and handoff doc

## Out of scope (explicit non-goals)
- Production embedding provider billing, rate-limit ops, or batch jobs at scale
- Map search, filters (price, beds), auth, payments, or messaging
- Advanced ranking (personalization, business rules, hybrid keyword+vector tuning beyond a basic demo)
- Perfect design polish or mobile app work

## Assumptions and open questions
- Free-tier Supabase is enough for sample data
- Embedding model/dimension choice will be decided in the data-model step and must stay consistent end-to-end
- Open questions to resolve later: exact embedding provider, vector dimension, distance metric (e.g. cosine), how many sample listings

## Handoff note for later steps
Every implementation step should be checkable against the example queries and success criteria above. If a prompt would add out-of-scope work, cut it.