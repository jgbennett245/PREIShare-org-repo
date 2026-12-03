# Sprint 4 — Auth & Listings Verification Checklist

**Project:** PREIshare dashboard  
**Date:** 2026-12-02  
**Verifier:** John Bennett  
**Environment:** Local source/build checks only; no Supabase environment variables were configured, so live database, account, and browser checks were not run.

## How to use this doc
Mark each row **PASS** or **FAIL**. Under Evidence, write what you did and what you saw. Use **FAIL** when a check was not run and say why; do not treat source inspection as an end-to-end pass. If a live check fails, note the fix prompt used and re-test before marking PASS.

---

## 1. Database & migration

| # | Check | Result | Evidence |
|---|--------|--------|----------|
| 1.1 | `property_listings` (or agreed table name) exists in Supabase | FAIL | Not checked against the live project this session because no Supabase URL/key was configured. The existing RLS review records SQL-catalog confirmation on 2026-11-29; it also records that the Table Editor did not display the table, so current live/UI status remains unverified. |
| 1.2 | RLS is **enabled** on the listings table | FAIL | Not queried in the live project this session. The migration enables RLS, and the existing review records catalog confirmation on 2026-11-29; current live status was not rechecked. |
| 1.3 | Policies match `docs/data-model/rls-policy-review.md` (select/insert/update scoped to owner) | PASS | Compared the checked-in migration and policy review: `property_listings_select_own`, `property_listings_insert_own`, `property_listings_update_own`, and `property_listings_delete_own` scope access to `auth.uid()`. This is a source/document check, not a live catalog check. |
| 1.4 | Migration file present: `supabase/migrations/20250321000000_property_listings.sql` | PASS | `git ls-files` confirmed the migration path is tracked in this repository. |

## 2. Authentication & session

| # | Check | Result | Evidence |
|---|--------|--------|----------|
| 2.1 | Sponsor can sign up with email/password | FAIL | No live signup was attempted because the Supabase environment variables are unset. User A test identity reserved for a future run: `user-a-not-tested@example.invalid` (not an account; no password was used). |
| 2.2 | Sponsor can log in via `src/routes/auth/login.tsx` | FAIL | No live login was attempted because no Supabase environment was configured. Source inspection confirms the login page calls `signInWithPassword`, but this does not verify a working session. |
| 2.3 | Signed-out user hitting `/dashboard` (or listings) is redirected to login | FAIL | Not exercised in a browser. Source inspection shows the dashboard route checks `getUser()` and redirects to `/auth/login` when there is no user; runtime redirect behavior remains unverified. |
| 2.4 | Sign-out clears session; protected pages no longer load data | FAIL | No authenticated session was available to sign out, and no protected page was tested in a browser. |

## 3. Listings happy path (User A)

| # | Check | Result | Evidence |
|---|--------|--------|----------|
| 3.1 | Create listing via UI (title, address/fields per schema) succeeds | FAIL | No listing was created: there was no configured Supabase environment or signed-in test user. |
| 3.2 | New row visible on `src/routes/dashboard/listings/index.tsx` | FAIL | No test listing existed to inspect, and the listings page was not exercised in a browser. |
| 3.3 | Data matches Postgres (Supabase Table Editor), not mock arrays in the client | FAIL | No live row or Table Editor comparison was performed. Source inspection shows the listings page loads through `listMyListings`; this is not database evidence. |
| 3.4 | Server path used: create/read go through `src/server/listings.ts` (or documented server functions) | FAIL | Source inspection shows the page loader calls `listMyListings` and server functions in `src/server/listings.ts` query `property_listings`; no create/read request was observed at runtime this session. |

## 4. Row Level Security (User B)

| # | Check | Result | Evidence |
|---|--------|--------|----------|
| 4.1 | Second account User B can sign up / log in | FAIL | User B test identity reserved for a future run: `user-b-not-tested@example.invalid`, distinct from User A above. It is not a real account; no signup or login was attempted. |
| 4.2 | User B **cannot** see User A’s listings in the UI | FAIL | User A’s listings were **not verified hidden** from User B: neither account was signed in and the UI was not tested. No claim of isolation can be made from this session. |
| 4.3 | Direct read as User B (UI empty list and/or Table Editor filtered by auth) shows no foreign rows | FAIL | No direct read as User B was performed; there was no configured live Supabase session. |
| 4.4 | User B can create their own listing and only see their own | FAIL | No User B listing was created and no cross-account visibility test was performed. |

## 5. Secret-hygiene audit

| # | Check | Result | Evidence |
|---|--------|--------|----------|
| 5.1 | `.env` with real values is **not** committed (`git status` / `git check-ignore`) | PASS | `.env` was absent; `git ls-files` did not list it; `git check-ignore -v` matched `.env` to `.gitignore`. `.env.local` is also ignored by `*.local`. No environment-file contents were inspected. |
| 5.2 | `.env.example` has placeholder values only (no live keys) | PASS | Inspected the tracked `.env.example`: its URL uses `your-project-ref` and the anon/service-role values are explicit `your-...` placeholders. No live key material was seen. |
| 5.3 | Repo search: no `service_role` key material in source, docs, or client bundle config | PASS | `git grep -I -o -i service_role` over tracked files (excluding `package-lock.json`) returned 6 literal reference occurrences across 3 files; these are documentation/config references, not key values. Token-shaped key search (JWT-like or `sb_secret_` format) returned 0 tracked-file hits. The built public assets had 0 `service_role` occurrences and 0 token-shaped key hits. |
| 5.4 | Browser-exposed env only uses public anon/URL names (e.g. `VITE_` / `PUBLIC_` per project convention)—never service role | PASS | Compared source to `docs/setup/supabase-env-checklist.md`: `src/lib/supabase/client.ts` reads only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`; search under `src/` found 0 service-role env reads. The server client also uses the user-scoped public key. |
| 5.5 | Client bundle / Network tab does not send service-role header | FAIL | Built public assets contained 0 `service_role` references and 0 token-shaped key hits, but no browser session or Network-tab request capture was available. Header behavior was therefore not verified. |

## 6. Gaps fixed this session

| Gap | Agent fix summary | Re-test result |
|-----|-------------------|----------------|
| Live auth, listings, and cross-user RLS checks remain unverified | No application or data changes made. Supabase environment variables were not configured, so real accounts and browser/database checks could not be run. | FAIL — no fix or live re-test performed. |

## 7. Sign-off

- [ ] Client story covered: sponsors can log in; listings load from Postgres under RLS; secrets kept out of the client bundle
- [ ] All critical rows above are PASS (or FAIL accepted with written follow-up)
- [x] No real secrets written into this markdown file

**Overall:** FAIL
**Notes for handoff (Step 12):**
- Configure the local Supabase URL and public anon key without adding real values to tracked files.
- Run the end-to-end flow with real, distinct User A and User B accounts; record the actual User B result and whether User A’s listings are hidden.
- Recheck the live table/RLS catalog and Table Editor. The existing review dated 2026-11-29 reports catalog confirmation but a pending Table Editor display check.
- Capture browser Network evidence for the service-role-header check.
- Local verification completed: `npm run typecheck` passed and `npm run build` passed. The build emitted a non-blocking Vite tsconfig-paths deprecation notice.
