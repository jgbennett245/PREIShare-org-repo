# PREIshare Dashboard Routing Plan

## Purpose
Map investor-facing dashboard URLs to TanStack Start route files before any UI generation.
Source requirements: `docs/preishare-dashboard-requirements.md`.

## Current app inventory (as found)
The following is the complete route-file inventory currently under `src/routes/`.

| File / folder | Likely URL | Notes |
| --- | --- | --- |
| `src/routes/__root.tsx` | (app root layout) | Existing shared root — do not replace casually |
| `src/routes/index.tsx` | `/` | Root page with temporary placeholder content |
| `src/routes/about.tsx` | `/about` | About page |
| `src/routes/dashboard/route.tsx` | `/dashboard` | Dashboard layout |
| `src/routes/dashboard/index.tsx` | `/dashboard` | Dashboard index with temporary placeholder content |

## Dashboard route tree

```text
/dashboard                 → layout route (shell: header + sidebar + outlet) [dashboard/route.tsx]
/dashboard                 → index (temporary heading and placeholder paragraph)
```

## Dashboard route file map
| URL | Role | File | Wraps / renders |
| --- | --- | --- | --- |
| `/dashboard` | Layout route | `src/routes/dashboard/route.tsx` | Shared dashboard chrome; renders child via Outlet |
| `/dashboard` | Index page | `src/routes/dashboard/index.tsx` | Temporary heading and placeholder paragraph |

## Layout vs page responsibilities
- **Layout (`route.tsx`)**: persistent navigation regions only (header, sidebar/mobile nav slot, main outlet). No metric card business content.
- **Index (`index.tsx`)**: temporary heading and paragraph rendered inside the parent layout.
- Additional dashboard child routes and full dashboard content are outside this step.

## Navigation labels
| Label | Path | Requirement link |
| --- | --- | --- |
| Overview | `/dashboard` | Investor home base / portfolio metrics entry |

## Out of scope for this plan
- Component prop designs and styling tokens (next architecture step)
- Auth guards and loader data shape (later sprints unless already in starter)
- API routes and Supabase queries

## Success criteria for implementation steps
- Visiting `/dashboard` shows the layout shell and home index content region.
- The dashboard index renders a temporary heading and paragraph inside the layout's Outlet.
- No dashboard child routes beyond the layout and index are registered in this step.

## Open questions
None currently.
