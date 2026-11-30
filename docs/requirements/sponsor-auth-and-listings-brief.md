# Sponsor Auth & Property Listings — Requirements Brief (Sprint 4)

## Client story (restated)
PREIshare sponsors need a secure way to sign in to the dashboard and manage
real property listings stored in PostgreSQL. Secret keys and privileged
database access must stay on the server and never ship in the browser bundle.

## Actors
| Actor | Goal |
| --- | --- |
| Sponsor | Sign up / log in, create and view their property listings |
| Unauthenticated visitor | Reach login/signup only; cannot see listing data |
| System (server) | Enforce session checks, talk to Supabase with correct keys |

## Goals for this sprint
1. Sponsors can register and log in (email/password or equivalent Supabase Auth).
2. Dashboard routes that show listings require a valid session.
3. Property listings are stored in Postgres (not mock arrays in the client).
4. Sponsors can create and read listings that belong to them.
5. Environment secrets are separated: publishable/anon values may be client-safe;
   service-role and other secrets stay server-only.

## Out of scope (defer)
- Payment processing, document uploads, full admin roles
- Social OAuth providers beyond what Supabase email auth covers
- Production custom domain / multi-tenant orgs

## Current dashboard observations
- Framework: TanStack Start + React + TypeScript (existing scaffold).
- Routes found:
  - `/` — `src/routes/index.tsx`
  - `/about` — `src/routes/about.tsx`
  - `/dashboard` — layout in `src/routes/dashboard/route.tsx`; index in
    `src/routes/dashboard/index.tsx`, rendered inside the layout's `<Outlet />`.
  - `/auth/login` and `/auth/signup` — email/password routes in
    `src/routes/auth/login.tsx` and `src/routes/auth/signup.tsx`.
  - `src/routes/__root.tsx` provides the root document. No other dashboard
    child routes are currently registered.
- Listings today: no Postgres-backed listing data is connected. The dashboard
  index initializes empty `unknown[]` holdings and activity data; the three
  metric cards show placeholder values, and the portfolio/activity components
  display empty-state messages.
- Auth today: email/password login and signup use the browser Supabase client.
  The `/dashboard` layout checks the current user through a server function and
  redirects unauthenticated visitors to `/auth/login`; the header provides
  sign-out. These flows require Supabase environment configuration and have not
  yet been verified against the live project.
- Gaps this sprint must close:
  - Listing reads and creates are not backed by Postgres; replace the empty
    arrays with sponsor-owned persisted listings and read/create flows.
  - Auth is wired but still needs a configured-project smoke test; listing
    database integration remains outstanding. Keep service-role and other
    privileged secrets server-only, exposing only intentionally client-safe
    Supabase values.

## Success criteria (how we know it worked)
- [ ] A sponsor can sign up and log in and is redirected to a protected dashboard (implementation present; live Supabase flow needs verification).
- [ ] Logged-out users cannot open protected dashboard listing pages (session guard implemented; verify with configured Supabase).
- [ ] Creating a listing persists it in Postgres and it appears after refresh.
- [ ] A sponsor only sees their own listings (row-level security intentional).
- [ ] No service-role or other secret key appears in client bundle or committed `.env`.
- [ ] `.env.example` documents required variables without real secret values.

## Server-only boundary (must not ship to the browser)
- Supabase **service role** key (and any other privileged secrets)
- Direct privileged DB URLs if used outside Supabase client helpers
- Any server-only env vars used for admin or bypass operations

Client-safe (when intentionally exposed by Supabase design):
- Project URL
- Anon / publishable key (still respect RLS; never treat as a secret bypass)

## Implementation notes for later prompts
- Prefer server loaders/actions in TanStack Start for reads/writes that need
  the user session or privileged checks.
- Data model and RLS policies will be designed in later steps; this brief only
  locks the product contract.
- Handoff later should map deliverables back to the goals and success criteria above.