# Sprint 4 Handoff — Sponsor Auth & Postgres Property Listings

**Project:** PREIshare dashboard  
**Sprint:** 4 (Topic 1) — Supabase auth & database  
**Audience:** Sponsors and the next-sprint implementer  
**Status date:** 2026-12-02

## 1. Client story recap
PREIshare sponsors need a secure way to sign in and manage real property listings—not mock data in the browser—while secret keys stay out of the client bundle.

## 2. Delivered vs original request
| Client need | Delivered? | Where / evidence |
| --- | --- | --- |
| Secure sponsor login | FAIL | Sign-up, login, redirect, and sign-out checks were not run against Supabase or in a browser (checklist §2.1–2.4). |
| Postgres-backed listings (create/read/display) | FAIL | No listing was created, loaded, or compared with Postgres in a live session (checklist §3.1–3.4). |
| Row-level security so sponsors only see allowed rows | FAIL | Policy source review passed, but live table/RLS checks and User A/User B isolation checks were not verified (checklist §1.1–1.3, §4.1–4.4). |
| Secrets kept out of the client bundle | PARTIAL | File, source, and built-asset checks passed; the browser Network-tab/service-role-header check was not run (checklist §5.1–5.5). |

The [verification checklist](../verification/sprint4-auth-listings-checklist.md) is **FAIL** overall: local typecheck/build and several source and secret-hygiene checks passed, but the Supabase environment was not configured, so live authentication, listing CRUD, database/RLS behavior, cross-user isolation, and browser request headers remain unverified. Do not treat source inspection as end-to-end verification.

## 3. Architecture decisions (keep short)
- **Auth:** Supabase Auth; session checked on protected dashboard routes.
- **Data:** PostgreSQL `property_listings` (or agreed table name) per docs/data-model/property-listings-schema.md.
- **Authorization:** RLS policies; browser uses anon key + user JWT; privileged work stays on the server.
- **Clients:** `src/lib/supabase/server.ts` (server-only secrets) vs `src/lib/supabase/client.ts` (public URL + anon key only).
- **Env hygiene:** Document which vars are `VITE_`/public vs server-only; never commit real `.env` values.

## 4. How to run locally (sponsor-friendly)
1. Copy `.env.example` → `.env` and fill values from the Supabase project (see docs/setup/supabase-env-checklist.md).
2. Apply migrations / confirm RLS is enabled for listings.
3. Install deps and start the TanStack Start dev server (project standard command).
4. Sign up / log in as a test sponsor → open dashboard listings → create one listing → confirm it reloads from Postgres.

## 5. Known limitations
- No live Supabase verification was possible this session because the Supabase environment was not configured; auth, listings, and cross-user RLS behavior remain unverified.
- There is no password-reset UX.
- There is no listing approval workflow.
- There is no listing search (full-text or vector).

## 6. Recommended next-sprint work (pick with stakeholders)
1. **Richer listing fields** — more columns, validation, and edit/delete flows on top of the current schema.
2. **Approvals workflow** — draft → submit → approve/reject states and who may transition them (RLS + UI).
3. **pgvector search** — embeddings + similarity search for listings once core CRUD and auth are stable.

For each option, note dependency on current auth + RLS (do not recommend ripping out secret separation).

## 7. Open questions for stakeholders
- Who may create vs only view listings?
- Is multi-sponsor isolation required in the next sprint?
- Preferred next theme: richer fields, approvals, or search?

## 8. Source artifacts
- docs/requirements/sponsor-auth-and-listings-brief.md
- docs/verification/sprint4-auth-listings-checklist.md
- docs/data-model/property-listings-schema.md
- docs/setup/supabase-env-checklist.md