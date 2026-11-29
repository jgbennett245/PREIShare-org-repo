# PREIshare Investor Dashboard Shell — Verification Checklist

**Sprint:** 3 (TanStack Start UI shell)  
**Verifier:** John Bennett  
**Date:** 2026-11-28
**App URL tested:** http://localhost:3000  
**Sources of truth:** `docs/investor-dashboard-brief.md`, `docs/dashboard-ia.md`, `docs/component-plan.md`

## How to use this checklist

- **Pass** — requirement met; evidence describes what you saw.
- **Fail** — in-scope shell issue; fix before handoff or note the fix commit.
- **Deferred** — intentionally out of scope for this sprint; reason required.

---

## 1. Routing and information architecture

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| R1 | `/dashboard` (or agreed home) loads dashboard home inside AppShell | Pass | Opened `/dashboard`; AppShell, Dashboard overview, stats, summary, and activity rendered. |
| R2 | `/dashboard/portfolio` loads portfolio page shell | Pass | Portfolio route rendered in AppShell with sample holdings. |
| R3 | `/dashboard/deals` loads deals page shell | Pass | Deals route rendered in AppShell with sample open deals. |
| R4 | `/dashboard/profile` loads profile page shell | Pass | Profile route rendered in AppShell with sample member details. |
| R5 | Unknown paths do not break the whole app (sensible fallback or framework 404) | Pass | `/dashboard/unknown-check` returned HTTP 404 and rendered “Not Found.” |

**IA notes:** No route or navigation-label mismatch observed during this walkthrough.

---

## 2. Navigation labels and active states

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| N1 | Sidebar/nav labels match brief/IA (Home/Dashboard, Portfolio, Deals, Profile) | Pass | Labels are Home, Portfolio, Deals, and Profile. |
| N2 | Active nav item highlights the current route | Pass | `aria-current="page"` followed each route change. |
| N3 | Header page title updates when changing routes | Pass | Header updated for Portfolio, Deals, Profile, and Dashboard overview. |
| N4 | Nav links use client routing (no full page reload flash if applicable) | Pass | Clicking Portfolio preserved the document time origin and an in-page probe. |

---

## 3. Layout shell and responsiveness

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| L1 | AppShell shows sidebar + header + main content on desktop | Pass | At 1280px, the shell displayed a 256px sidebar beside the main column. |
| L2 | Narrow viewport: nav remains usable (collapse, drawer, or stacked pattern) | Pass | At ~375px, the sidebar stacked above the header and the nav remained visible. |
| L3 | No permanent horizontal scroll on home/portfolio/deals/profile at ~375px width | Pass | Document width matched viewport width on all four routes. |
| L4 | Main content remains readable; cards/tables stack or scroll intentionally | Pass | Stats used 1/2/3 columns at 360/800/1280px; the holdings table scrolled within its wrapper on mobile. |
| L5 | Basic accessibility: buttons/links are keyboard-focusable; interactive controls have accessible names | Pass | Links had names; no unnamed buttons were found. Tab focused the visible skip link with a 3px outline. |

---

## 4. Mock content clarity (demo readiness)

| ID | Check | Status | Evidence |
|----|--------|--------|----------|
| M1 | Dashboard home: stats cards show labeled mock investor metrics | Pass | Portfolio value, Investments, and Open deals showed labeled sample values. |
| M2 | Portfolio summary / table shows clear placeholder holdings | Pass | Sample summary and Riverfront Lofts/Cedar Business Park holdings rendered. |
| M3 | Deals list shows open-deal style placeholders | Pass | Harbor View Residences and Summit Logistics Hub rendered with statuses. |
| M4 | Profile card shows member-style placeholder fields | Pass | Alex Morgan, email, membership tier, contact preference, and notes rendered. |
| M5 | No raw "TODO" / empty broken panels on primary views | Pass | No TODO/undefined text or empty states appeared on the four primary views. |

---

## 5. Out-of-scope boundaries (must stay deferred)

| ID | Check | Status | Evidence / reason |
|----|--------|--------|-------------------|
| O1 | No real authentication / login gate required for shell demo | Deferred | Shell only; auth next sprint |
| O2 | No live Supabase/PostgreSQL data — mock data only | Deferred | Verified sample labels/content in the UI; live data remains out of scope. |
| O3 | No production deploy required for this verification | Deferred | Local dev server is enough |
| O4 | No payment, document vault, or admin tools added beyond brief | Pass | No such tools appeared in the dashboard navigation or tested views. |

---

## 6. Defects found and resolution

| Defect | Severity (blocker / polish) | Resolution | Re-check |
|--------|----------------------------|------------|----------|
| None observed | — | All in-scope checks passed. The unknown-path 404 was expected. | N/A |

---

## 7. Sign-off for handoff

- [x] All **blocker** fails fixed or explicitly accepted with reason
- [x] Deferred items only cover agreed out-of-scope work
- [x] Shell is demoable against the PREIshare client story for Sprint 3

**Overall result:** Ready for stakeholder handoff

**Verifier signature:** John Bennett