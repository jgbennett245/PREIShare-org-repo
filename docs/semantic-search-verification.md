# Semantic search verification report (PREIshare)

## Scope checked
- Requirements: `docs/semantic-search-requirements.md`
- UI: `src/routes/search.tsx`
- API: `src/routes/api/properties/search.ts`
- Search helper: `src/lib/property-search.ts`
- Seed inputs and script: `data/sample-properties.json`, `scripts/seed-property-embeddings.ts`
- Data contract and migration evidence: `docs/embedding-data-model.md`, `docs/pgvector-setup-plan.md`, `docs/data-model-and-rls-matrix.md`, and `supabase/migrations/`

## Environment
- Date tested: 2026-12-07
- Supabase project: Not identified. The URL used for the read-only check had the placeholder host `your-project-ref.supabase.co`; its DNS lookup returned `ENOTFOUND`.
- App run method: Local Vite server at `http://127.0.0.1:4179/` for invalid-input API checks.
- Embedding model / dimension expected: OpenAI `text-embedding-3-small`, 1536 dimensions, per `docs/embedding-data-model.md` and `src/lib/embeddings/types.ts`. No provider request was made.
- Configuration: `EMBEDDING_API_KEY` and `SEED_OWNER_ID` are absent from `.env.local`. No secret values were printed or recorded.

## Data checks
| Check | Result | Observed evidence |
| --- | --- | --- |
| Sample properties in the JSON file | PASS | Parsed `data/sample-properties.json`: 6 properties, unique IDs, populated titles and descriptions. |
| Sample properties seeded in Supabase | NOT RUN | Database row count unavailable: the configured host is a placeholder and cannot resolve. |
| Sample embeddings non-null in Supabase | NOT RUN | Embedded-row and null-row counts unavailable because the database could not be reached. Do not interpret these as zero. |
| Seed script re-runnable without breaking search | SKIPPED | No seed was run. A valid Supabase project, `SEED_OWNER_ID`, and `EMBEDDING_API_KEY` are required; running it would write rows and call the embedding provider. |

## Query results (semantic)
The query text below is copied from `docs/semantic-search-requirements.md`. No top results are reported because no database vectors or query embeddings could be queried.

| # | Query | Top 3 results (title or id) | Sensible neighbors? | Notes |
| --- | --- | --- | --- | --- |
| 1 | “quiet cabin near water with good rental upside” | NOT RUN | NOT RUN | Supabase host lookup failed with `ENOTFOUND`; `EMBEDDING_API_KEY` is not configured. |
| 2 | “family-friendly home close to good schools” | NOT RUN | NOT RUN | Same environment blocker; no ranking result was observed. |
| 3 | “downtown condo walkable to restaurants” | NOT RUN | NOT RUN | Same environment blocker; no ranking result was observed. |

## Keyword-trap check
- Trap query: “remote farmland for crop production, with no residence or rental buildings”
- Expected kind of property: Farmland without a residence or rental buildings; the requirements call this a negative control because the sample set has no farmland.
- Actual top results: NOT RUN; there are no verified query results to report.
- Did semantic search beat exact-keyword matching? NOT RUN.
- Evidence: No query embedding or database search was executed, so there is no observed ranking to compare with keyword matching.

## Safety / edge cases
| Case | Expected | Actual | Result |
| --- | --- | --- | --- |
| Empty query | Clear error or empty list, no crash | Local API returned HTTP 400 with `{"error":"Query is required."}`. | PASS |
| Malformed JSON | Clear client error, no crash | Local API returned HTTP 400 with `{"error":"Request body must be valid JSON."}`. | PASS |
| Nonsense tokens | Low similarity or empty, no crash | NOT RUN; requires a valid Supabase project and embedding provider. | NOT RUN |
| Very short query | Stable response | NOT RUN; requires a valid Supabase project and embedding provider. | NOT RUN |

## Refine cycle
- Failing or weak example: No weak ranking was observed. The required query “quiet cabin near water with good rental upside” is blocked before ranking; the configured Supabase hostname fails DNS resolution.
- Suspected layer: Environment/project configuration first. The checked-in migration contract also needs reconciliation before live search can be trusted.
- Change made: No search code, data, or ranking changes were made during this verification. This report records the observed blockers.
- Re-test result: Empty-query and malformed-JSON API checks pass locally. Semantic ranking was not re-tested because the provider key and reachable database are unavailable.
- Keep or revert decision: Keep the current implementation unchanged; do not tune ranking without actual query results. Re-run the semantic checks after the database and embedding configuration are fixed.

## Requirements traceability
| Requirement / success criterion | Met? | Evidence |
| --- | --- | --- |
| Sample properties exist with description text and stored embedding vectors | PARTIAL | Six descriptions are present in `data/sample-properties.json`; stored-row and vector counts were not available. |
| A similarity search returns a ranked list (best match first) for a natural-language query | NO | Not demonstrated. `supabase/migrations/20250315000001_match_properties_function.sql` selects `p.location`, while the approved `public.properties` schema uses `city`; the database migration path has not been verified. |
| At least one demo query returns a relevant property when key query words are missing | PARTIAL | The sample descriptions include relevant concepts, but no actual top result was observed. |
| A beginner can explain why keyword search would fail on that same query | YES | `docs/vector-search-learner-notes.md` section 3 explains exact-word matching versus differently worded listings; `docs/embeddings-learner-notes.md` gives a worked paraphrase example and teammate explanation. |
| In-scope vs. out-of-scope boundaries are respected | PARTIAL | The API is a minimal search endpoint and adds no filters or payment features. Search uses the authenticated server client and RLS; the current matrix does not permit public marketplace reads, so buyer access to all published listings is not provided. |

## Remaining limitations (honest handoff)
- No seeded-database row count, embedding null count, or ranking evidence is available. The Supabase URL used for the read-only check was a placeholder and returned `ENOTFOUND`.
- Query embeddings were not generated because `EMBEDDING_API_KEY` is absent. `SEED_OWNER_ID` is also absent, and the seed script was not run.
- The checked-in pgvector migration `supabase/migrations/20250315000000_enable_pgvector_properties.sql` creates an older `properties` shape (`location`, `price_usd`, required description) instead of adding a vector column to the approved sponsor table (`owner_id`, nullable description, `city`). The match function also references `location`. Resolve the migration mismatch and the duplicate `20250321000000` migration prefix before applying or trusting the database changes; see `docs/pgvector-setup-plan.md`.
- Public marketplace search is not enabled by the RLS matrix. The current search helper requires an authenticated user and can only search rows visible under the existing RLS policy.
- Ranking quality and weaknesses remain unknown. There are only six sample listings, and none is farmland, so the negative control has no expected positive match.

## Follow-ups
1. Configure a reachable non-production Supabase project in local environment settings and verify the project/ref without sharing secret values.
2. Resolve migration ordering and align the pgvector and match-function SQL with the approved `public.properties` schema before applying migrations.
3. Configure `EMBEDDING_API_KEY` and a valid `SEED_OWNER_ID` if the seed script needs to run; seed only after verifying the schema.
4. Record database sample-row and non-null embedding counts, then run all three required queries and the farmland negative control. Copy the actual top-three titles/IDs and explain the neighbor judgment.
5. Decide separately whether public buyer search is in scope; do not weaken the sponsor RLS policy to make the demo work.

## Sign-off
- Verified by: AI assistant (local checks only)
- Ready to demo to a stakeholder? NO
- Blockers before demo: Reachable non-production Supabase project; migration reconciliation and schema verification; stored sample embeddings; configured embedding provider; actual semantic and keyword-trap results.
