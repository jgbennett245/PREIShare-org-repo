# PREIshare Investor Dashboard — Stakeholder Handoff

**Sprint focus:** Responsive investor dashboard shell (TanStack Start routes + React UI)
**Audience:** PREIshare product stakeholders and the next implementation topic owners
**Date:** 2026-11-29
**Prepared by:** John Bennett

## 1. Demo today (what investors can click)

- Visit `/dashboard` to open the investor home base inside the app shell.
- Use `/auth/login` or `/auth/signup` for Supabase email/password authentication.
- Unauthenticated visitors are redirected away from `/dashboard`; signed-in users can sign out from the dashboard header.
- `/dashboard/listings` loads the signed-in sponsor's listings; `/dashboard/listings/new` submits a new listing.
- Desktop: persistent sidebar navigation + header branding/actions region.
- Narrow widths: desktop sidebar is hidden; MobileNav opens an overlay menu.
- Home composition shows:
  - Three metric cards with placeholder values.
  - Portfolio summary and recent activity regions with empty-state messaging; no holdings or activity rows are loaded.
- Dashboard routes include the layout and home index plus listing index and create pages; other sections are not part of this demo.

**Out of scope for this demo:** verified live Supabase listing flows, listing edits/deletes, or production deployment hardening.

## 2. Requirements traceability

| Success criterion (from requirements brief) | Status | Evidence |
| --- | --- | --- |
| An investor can open the dashboard home route in the browser | Met | `src/routes/dashboard/route.tsx`, `src/routes/dashboard/index.tsx`; `/dashboard` loaded during `docs/responsive-qa-checklist.md` QA |
| Header, navigation, metrics, and activity regions are all visible on desktop | Met | `src/components/dashboard/AppShell.tsx`, `Header.tsx`, `Sidebar.tsx`, `MetricCard.tsx`, `PortfolioSummary.tsx`, `RecentActivity.tsx`; checklist D1–D5 |
| On a narrow (mobile) width, navigation remains usable (e.g. mobile nav pattern) | Met | `src/components/dashboard/MobileNav.tsx`, `Sidebar.tsx`, `AppShell.tsx`; checklist M3–M5, X1–X2 |

## 3. Decisions made (so the next topic does not re-litigate them)

- **Routing:** Dashboard lives under a TanStack Start file-based route tree (`src/routes/dashboard/route.tsx` layout + `src/routes/dashboard/index.tsx` home).
- **Shell regions:** AppShell composes Header, Sidebar/MobileNav, and main content outlet per `docs/dashboard-component-architecture.md`.
- **Widgets:** MetricCard, PortfolioSummary, and RecentActivity are separate components; the home page currently shows placeholder metrics and empty states.
- **Responsive approach:** At mobile widths below the `md` breakpoint, Sidebar is hidden and MobileNav opens an overlay menu; both menus use the shared Overview → `/dashboard` navigation item. At tablet/desktop widths (`md` and above), Sidebar is shown and MobileNav is hidden. QA checked 375px, 768px, and 1280px; the metric grid rendered 1, 2, and 3 columns respectively. Opening the mobile menu no longer shifts main content.

## 4. Known limitations (honest baseline)

- **Dashboard home data is still placeholder-only:** metric values are placeholders, and the holdings/activity arrays are empty.
- **Listing flow verification pending:** server-backed list and create routes use the signed-in user's Supabase session, but have not been tested against live Supabase data or RLS in this environment.
- **Auth runtime verification pending:** email/password login and signup, a server-verified dashboard session guard, and sign-out are implemented. They require configured Supabase environment variables, and the live provider flow has not been tested in this environment.
- **No edit/delete workflows:** listing creation is available, but listing edits and deletes are not implemented.
- **Route scope:** The current tree contains dashboard home and listing routes; confirm whether other nested sections are required before treating the sprint as complete.
- **QA residual risks:** `docs/responsive-qa-checklist.md` records M2 as Fail: the mobile header scrolls away with page content; sticky behavior is deferred pending a product decision, and the critical mobile sign-off remains unchecked. M9 is also Fail because the empty activity data did not allow row/timestamp wrapping to be tested. Long holdings/activity content was not available to test (M8/D6); the empty states did fit.
- **QA handoff status:** Not ready for stakeholder sign-off until the mobile header decision and the untested real-content cases are resolved or explicitly accepted.

## 5. Recommended next sprint work

1. Reconcile the requirements brief's nested-section scope with the current layout/index-only route plan before adding child routes.
2. Verify listing reads and creates against configured Supabase, including owner-scoped RLS behavior.
3. Connect the empty dashboard arrays to validated, typed portfolio and activity data.
4. Re-run responsive QA with populated holdings/activity fixtures, long labels, and timestamps; confirm whether the mobile header should be sticky.
5. Stakeholder demo script: authenticated happy path on mobile + desktop with one real portfolio fixture.

## 6. Artifact index (for handoff package)

- Requirements: `docs/preishare-dashboard-requirements.md`
- Routing plan: `docs/dashboard-routing-plan.md`
- Component architecture: `docs/dashboard-component-architecture.md`
- Responsive QA: `docs/responsive-qa-checklist.md`
- Routes: `src/routes/dashboard/route.tsx`, `src/routes/dashboard/index.tsx`