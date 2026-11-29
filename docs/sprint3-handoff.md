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

---

# Architecture Decisions — PREIshare Dashboard Shell (Sprint 3)

## ADR-001: TanStack Start with file-based routes
- **Context:** Need a clear URL per investor area and room to grow into full-stack data loading.
- **Decision:** Use TanStack Start + TypeScript file-based routing under `src/routes/`.
- **Consequences:** Navigation matches the IA; later loaders/server functions can attach per route without a rewrite.

## ADR-002: Shared AppShell layout
- **Context:** Every investor page needs the same chrome (sidebar, header, main).
- **Decision:** Implement `AppShell` + `Sidebar` + `Header` and wrap dashboard routes with that layout.
- **Consequences:** Page files stay focused on content; layout fixes happen in one place.

## ADR-003: Central nav config
- **Context:** Labels, paths, and active states must stay consistent.
- **Decision:** Keep nav items in `navConfig` and render through shared nav components.
- **Consequences:** Adding a route is a config + route-file change, not a scavenger hunt.

## ADR-004: Mock data boundary for the shell
- **Context:** Sprint 3 goal is a trustworthy UI shell, not live finance data.
- **Decision:** Components accept simple mock props/data only; no hidden “fake API” layer that pretends to be production.
- **Consequences:** Next sprint can replace mocks at clear component/route boundaries without untangling secret coupling.

## ADR-005: Responsive CSS + accessibility baseline
- **Context:** Investors will use desktop and mobile; clutter hurts trust.
- **Decision:** Add dashboard-specific responsive rules and basic a11y (labels, focus, contrast targets) in `src/styles/dashboard.css` and components.
- **Consequences:** Good demo quality now; deeper a11y audits still needed before production.

## Next-sprint foundations (do not reverse casually)
| Foundation | Why it builds on this shell |
| --- | --- |
| Supabase auth | Protect `/dashboard/*` and personalize header/profile |
| Live portfolio data | Replace mock stats/table via route loaders or server functions |
| pgvector search | Add search UI on deals/docs once data lives in Postgres |
| GitHub Actions CI | Gate PRs with install/typecheck/test on this package layout |

## Explicit non-goals for Sprint 3
- Real money movement, trading, or compliance workflows
- Final visual brand system
- Production deployment hardening