# Sprint 3 Handoff — PREIshare Investor Dashboard Shell

## Stakeholder summary
We built a responsive investor dashboard **shell** for PREIshare members.
Investors can move between Dashboard Home, Portfolio, Deals, and Profile
without hunting through cluttered pages. Numbers and lists use **mock data**
so the UI can be demoed before live backend integration.

## What shipped
- TanStack Start + TypeScript app scaffold
- File-based routes:
  - `/dashboard` (home)
  - `/dashboard/portfolio`
  - `/dashboard/deals`
  - `/dashboard/profile`
- Shared layout: `AppShell`, `Sidebar`, `Header`, nav config + active states
- Home widgets: stats cards, portfolio summary, recent activity
- Area shells: portfolio table, deals list, profile card
- Responsive + basic accessibility polish (`src/styles/dashboard.css`)
- Verification checklist: `docs/verification-checklist.md`

## How to run locally (cold start)
1. Install dependencies with the package manager already used in this repo
   (see `package.json` / lockfile).
2. Start the dev server using the script defined in `package.json`
   (commonly `npm run dev` or equivalent).
3. Open the local URL printed in the terminal and visit `/dashboard`.

## Short demo script
1. Land on Dashboard Home — point out portfolio value / open deals at a glance.
2. Use the sidebar to open Portfolio, Deals, and Profile.
3. Resize the browser to show mobile nav behavior.
4. Say clearly: values are mock placeholders for Sprint 3.

## Known limitations
- No real authentication or authorization yet
- Portfolio, deals, and profile content are mock/static
- No Supabase, PostgreSQL, or pgvector integration in this sprint
- No CI pipeline on GitHub Actions yet
- Not production-hardened (error boundaries, empty API states, etc.)

## Recommended next-sprint work
1. Supabase auth and protected dashboard routes
2. Replace mock widgets with live portfolio / deals queries
3. pgvector-powered search for deals or documents
4. GitHub Actions CI (install, typecheck, test, lint on pull requests)
5. Empty, loading, and error states for each data widget

## References
- Client brief: `docs/investor-dashboard-brief.md`
- IA: `docs/dashboard-ia.md`
- Components: `docs/component-plan.md`
- Verification: `docs/verification-checklist.md`
- Architecture decisions: `docs/architecture-decisions.md`