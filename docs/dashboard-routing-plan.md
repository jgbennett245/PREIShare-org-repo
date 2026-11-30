# PREIshare Dashboard Routing Plan

## Purpose
Map investor-facing dashboard URLs to TanStack Start route files before any UI generation.
Source requirements: `docs/preishare-dashboard-requirements.md`.

## Current app inventory (as found)
The following is the complete route-file inventory currently under `src/routes/`.

| File / folder | Likely URL | Notes |
| --- | --- | --- |
| `src/routes/__root.tsx` | (app root layout) | Existing shared root — do not replace casually |
| `src/routes/index.tsx` | `/` | Redirects to `/dashboard` |
| `src/routes/about.tsx` | `/about` | About page |
| `src/routes/dashboard/route.tsx` | `/dashboard` | Dashboard layout |
| `src/routes/dashboard/index.tsx` | `/dashboard` | Dashboard overview |
| `src/routes/dashboard/deals.tsx` | `/dashboard/deals` | Deals page |
| `src/routes/dashboard/portfolio.tsx` | `/dashboard/portfolio` | Portfolio page |
| `src/routes/dashboard/profile.tsx` | `/dashboard/profile` | Profile page |

## Dashboard route tree

```text
/dashboard                 → layout route (shell: header + sidebar + outlet) [dashboard/route.tsx]
/dashboard                 → index (investor home: metrics, portfolio summary, activity)
/dashboard/portfolio       → portfolio page
/dashboard/deals           → deals page
/dashboard/profile         → profile page
```

## Dashboard route file map
| URL | Role | File | Wraps / renders |
| --- | --- | --- | --- |
| `/dashboard` | Layout route | `src/routes/dashboard/route.tsx` | Shared dashboard chrome; renders child via Outlet |
| `/dashboard` | Index page | `src/routes/dashboard/index.tsx` | Investor dashboard home content |
| `/dashboard/portfolio` | Child route | `src/routes/dashboard/portfolio.tsx` | Portfolio view |
| `/dashboard/deals` | Child route | `src/routes/dashboard/deals.tsx` | Deals list |
| `/dashboard/profile` | Child route | `src/routes/dashboard/profile.tsx` | Profile view |

## Layout vs page responsibilities
- **Layout (`route.tsx`)**: persistent navigation regions only (header, sidebar/mobile nav slot, main outlet). No metric card business content.
- **Index (`index.tsx`)**: dashboard home composition (summary widgets). Uses the parent layout.
- **Placeholders**: minimal pages so nav links have real targets; full UI comes in later topics.

## Navigation labels (for sidebar / mobile nav later)
| Label | Path | Requirement link |
| --- | --- | --- |
| Overview | `/dashboard` | Investor home base / portfolio metrics entry |
| Portfolio | `/dashboard/portfolio` | Deeper portfolio tools (placeholder) |

## Out of scope for this plan
- Component prop designs and styling tokens (next architecture step)
- Auth guards and loader data shape (later sprints unless already in starter)
- API routes and Supabase queries

## Success criteria for implementation steps
- Visiting `/dashboard` shows the layout shell and home index content region.
- Child placeholder paths render inside the same layout (not a blank full-page replace of the shell).
- No unrelated existing routes were deleted during dashboard work.

## Open questions
None currently.
