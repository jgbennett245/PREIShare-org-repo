# Security verification checklist — PREIshare sponsor auth & properties

**Date:** 2026-12-02  
**Verifier:** Automated local verification  
**Build / branch:** `main` at `3339f51` (working tree at verification)  
**Related docs:** docs/sponsor-auth-requirements.md, docs/env-var-checklist.md, docs/data-model-and-rls-matrix.md

Status values: `pass` | `fail` | `not-run`

---

## 1. Environment and secret hygiene

| # | Check | How you verified | Status | Notes |
|---|--------|------------------|--------|-------|
| 1.1 | Browser-safe client (`src/lib/supabase.client.ts`) uses only public URL + anon key | Reviewed the client module and browser build | pass | It reads only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`; no service-role import or read. |
| 1.2 | Service-role / secret key used only in server module (`src/lib/supabase.server.ts`) or never used in this topic | Reviewed references and generated client assets | pass | The helper is defined only in the server-only module and has no call sites. `SUPABASE_SERVICE_ROLE_KEY` is absent from client assets; the generic `sb_secret_` prefix marker is not a key value. No key values were inspected or pasted. |
| 1.3 | No raw secrets committed in source or checklist | Searched for common JWT, private-key, and service-key patterns; checked tracked env files | pass | No common secret patterns found. `.env.example` is the only tracked env file; `.env.local` is ignored. Its contents were not inspected. |
| 1.4 | `.env.example` documents required vars without real values | Compared `.env.example` with docs/env-var-checklist.md | pass | Values are clearly placeholders; documentation names the public and server-only variables without values. |

**Section result:** pass

---

## 2. Login and session-aware routing

| # | Check | How you verified | Status | Notes |
|---|--------|------------------|--------|-------|
| 2.1 | Unauthenticated visit to dashboard (or properties) redirects or blocks access | Requested protected URLs locally without a session | pass | `/dashboard/properties` returned HTTP 307 to `/login`; `/dashboard/properties/new` also returned HTTP 307 to `/login`. |
| 2.2 | Valid sponsor credentials reach an authenticated dashboard session | Requires a sponsor test account | not-run | No test credentials were provided or used. |
| 2.3 | Invalid credentials do not grant dashboard access | Requires an auth attempt | not-run | No invalid-password attempt was made against the configured auth service. |
| 2.4 | Logout clears session; protected routes no longer load data as that user | Requires an authenticated browser session | not-run | No authenticated session was available to exercise sign-out. |

**Section result:** not-run — 2.1 passed; authenticated login and logout checks remain unverified.

---

## 3. Property list isolation (RLS)

| # | Check | How you verified | Status | Notes |
|---|--------|------------------|--------|-------|
| 3.1 | Signed-in sponsor sees property list UI from `src/routes/dashboard/properties.tsx` | Requires an authenticated sponsor session | not-run | The properties page was not exercised while signed in. |
| 3.2 | List shows only rows owned by the current sponsor (per docs/data-model-and-rls-matrix.md) | Requires authenticated test users and known property data | not-run | No sponsor test users or seed/test rows were used. |
| 3.3 | Empty state is safe (no error that leaks other tenants’ data) | Requires observing the authenticated list UI | not-run | The empty state was not observed in a signed-in session. |

**Section result:** not-run

---

## 4. Property create under RLS

| # | Check | How you verified | Status | Notes |
|---|--------|------------------|--------|-------|
| 4.1 | Create form on `src/routes/dashboard/properties.new.tsx` requires an authenticated session | Requested the create route locally without a session | pass | It returned HTTP 307 to `/login`; the server mutation also checks the session. |
| 4.2 | Successful create inserts a row owned by the current sponsor | Requires an authenticated sponsor and live database | not-run | No property was created; owner assignment and deployed RLS were not verified against Supabase. |
| 4.3 | Create failure (validation or RLS) does not expose secret keys or raw DB internals in the UI | Reviewed the server result and form error rendering | fail | The mutation returns Supabase `error.message` directly, and the form displays it in its alert region. No live database failure was induced. |

**Section result:** fail

---

## 5. Cross-sponsor access attempt

| # | Check | How you verified | Status | Notes |
|---|--------|------------------|--------|-------|
| 5.1 | Sponsor B cannot list Sponsor A’s properties in the UI | Requires two sponsor test accounts and property data | not-run | No cross-sponsor UI test was performed. |
| 5.2 | Direct read/update of another sponsor’s row is denied by RLS (UI and/or Supabase policy behavior) | Reviewed the migration policies against the matrix | pass | Static review shows RLS enabled and property policies hinge on `owner_id = auth.uid()`. Live policy behavior was not tested; both migration files currently share version prefix `20250321000000`. |

**Section result:** not-run — 5.2 passed by static policy review; 5.1 and live database behavior remain unverified.

---

## 6. Gaps found and fixes applied

| Gap (checklist #) | What was wrong | Fix applied (files) | Re-test status |
|-------------------|----------------|---------------------|----------------|
| 4.3 | Raw Supabase error messages are returned to and rendered by the create form. | None in this verification pass; needs safe error mapping in `src/server/properties.ts`. | fail — static review; no live failure test |
| 5.2 | Live RLS state could not be established; both migration files use the same version prefix. | None; migration ordering/application was not changed or attempted. | not-run — static policies match the matrix, deployment remains unverified |

---

## 7. Residual risks (honest leftovers)

- Valid/invalid login, logout, authenticated property listing and creation, and cross-sponsor access were not tested because no test accounts or seed data were used.
- The database migration was not applied or tested against a live Supabase project. `20250321000000_property_listings.sql` and `20250321000000_sponsors_properties_rls.sql` share a version prefix, so deployed schema and RLS state are unknown.
- Property-create failures currently expose raw Supabase error messages in the UI; check 4.3 failed.
- `.env.local` is ignored, but its values were intentionally not inspected. No key values were copied into this checklist.

---

## 8. Stakeholder verdict

**Ready to show stakeholders?** no

**Summary (3–5 sentences):**  
Static review confirms the browser client reads only the public URL and anon key; the service-role helper is server-only, and its environment variable name is absent from the browser build. No key values were inspected or pasted. Unauthenticated local requests to the properties and create routes redirected to `/login`, and the login route returned HTTP 200; typecheck and production build passed. Credential-based login/logout, authenticated listing and creation, cross-sponsor access, and live RLS checks were not run because no test accounts or live database were used. The create error path exposes raw Supabase messages, and the migration version-prefix collision leaves deployed RLS unverified, so this is not ready for stakeholder sign-off.

**Sign-off:** Automated verification only; human sign-off pending.
