# PREIshare Investor Dashboard — Client Brief (Sprint 3 Shell)

## Product summary
PREIshare needs a responsive investor dashboard shell where one investor can
scan a portfolio snapshot, browse a list of open deals, and review profile
details. This sprint delivers file-based routes and reusable UI placeholders
for these four pages only. It does not include live backend data or
authentication.

## Primary actors
| Actor | Role in this sprint | In scope to build? |
|-------|---------------------|--------------------|
| Investor (member) | Uses the dashboard to scan value, deals, and profile | Yes — primary user |

## Investor goals
1. Open `/dashboard` and see a portfolio snapshot and a recent-activity
   placeholder above the fold on a 1440 px-wide desktop viewport.
2. Reach Home, Portfolio, Deals, and Profile through persistent navigation
   without changing applications or opening a new tab.
3. Use the dashboard with clear, consistently labeled navigation at a 390 px
   viewport without horizontal page scrolling or overlapping content.

## Must-have dashboard areas (this sprint)
| Area | Route | What the investor should see |
|------|------------------------------|------------------------------|
| Home overview | `/dashboard` | Three portfolio summary cards, a portfolio summary placeholder, and a recent-activity list placeholder |
| Portfolio | `/dashboard/portfolio` | A holdings table shell with mocked columns for name, value, and change |
| Deals | `/dashboard/deals` | A list shell showing mocked deal name, location, and status |
| Profile | `/dashboard/profile` | A profile card shell showing mocked name, email, and account fields |

## Success criteria (demo-ready shell)
- [ ] At desktop widths, a persistent left sidebar links to Home, Portfolio, Deals, and Profile.
- [ ] At mobile widths, the four navigation destinations remain reachable through a collapsed menu or stacked navigation.
- [ ] `/dashboard`, `/dashboard/portfolio`, `/dashboard/deals`, and `/dashboard/profile` each render a page with a distinct heading.
- [ ] Every page displays a header and a main content region within a shared application shell.
- [ ] The layout has no horizontal overflow at a 390 px viewport width.
- [ ] Mock portfolio, deal, and profile values are visibly labeled "Mock" or "Sample".
- [ ] No pages or navigation destinations exist outside the four dashboard areas.

## Out of scope (explicit non-goals for this sprint)
- Real sign-in / authentication and authorization
- Live Supabase/PostgreSQL portfolio or deals data
- Payments, subscriptions, or document e-sign
- Admin CRUD tools for managing investors or deals
- Multiple investor accounts or portfolio switching
- Notifications, messaging, and search
- Full brand design system or custom illustrations
- Production deployment hardening and CI configuration

## Prompting notes for later AI steps
When directing a coding-agent or ide-copilot, always attach or quote this brief and
require: React and TypeScript, TanStack Start file-based routes, reusable components,
mock data only, and no authentication. Reject output that adds routes or features
listed under Out of scope.

## Open questions / assumptions
- The dashboard uses English UI copy.
- The investor sees one mock portfolio and no account-switching control.