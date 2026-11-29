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