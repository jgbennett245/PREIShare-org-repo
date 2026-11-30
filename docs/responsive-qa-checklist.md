# PREIshare dashboard — responsive QA checklist

**Tester:** John Bennett
**Date:** 2026-11-29
**App URL tested:** http://127.0.0.1:3000/dashboard
**Build / branch:** Local dev server / main

## Breakpoints used

| Name    | Width  | How to set                          |
|---------|--------|-------------------------------------|
| Mobile  | 375px  | Devtools device toolbar             |
| Tablet  | 768px  | Devtools device toolbar             |
| Desktop | 1280px | Devtools device toolbar             |

## How to use this sheet

1. Load the dashboard route with the dev server running.
2. For each row, set the width, perform the check, mark **Pass** or **Fail**.
3. On Fail, write a short **Symptom** and which **file** you will ask the agent to touch.
4. After a targeted fix, re-test and update **Status** and **Fix notes**.
5. Critical rows must Pass (or be listed under Known limitations with stakeholder-safe wording).

---

## Mobile (~375px)

| ID | Check | Status (Pass/Fail) | Symptom / notes | Fix notes (prompt + files) |
|----|--------|--------------------|-----------------|----------------------------|
| M1 | No horizontal page scroll | Pass | No horizontal overflow at 375px. | — |
| M2 | Header remains visible and usable | Fail | Header is visible at the top but scrolls out of view with page content. | If sticky behavior is required, adjust `src/components/dashboard/AppShell.tsx`. |
| M3 | Desktop sidebar is hidden or off-canvas (not permanently covering content) | Pass | Sidebar is hidden at 375px. | — |
| M4 | MobileNav or menu control is visible | Pass | Open menu button is visible at 375px. | — |
| M5 | Menu opens and closes navigation links | Pass | Menu opens; closes with its button and after activating Overview. | — |
| M6 | Main content readable without pinched text | Pass | Text wraps within the mobile content region. | — |
| M7 | Metric cards stack in a single column (or intentional narrow grid) | Pass | Metrics use one column at 375px. | — |
| M8 | PortfolioSummary does not overflow or clip | Pass | Empty-state card fits; no holding rows were available to stress-test. | — |
| M9 | RecentActivity list wraps; no cut-off timestamps/labels | Fail | Activity list is empty, so item/timestamp wrapping could not be verified. | Re-test with representative activity data in `src/routes/dashboard/index.tsx`. |
| M10 | Empty-state messaging (if shown) is fully visible | Pass | Portfolio and activity empty-state text is visible and wraps within each card. | — |

## Tablet (~768px)

| ID | Check | Status (Pass/Fail) | Symptom / notes | Fix notes (prompt + files) |
|----|--------|--------------------|-----------------|----------------------------|
| T1 | No horizontal page scroll | Pass | No horizontal overflow at 768px. | — |
| T2 | Navigation pattern matches plan (sidebar, rail, or menu—not both fighting) | Pass | Sidebar is visible; MobileNav is hidden. | — |
| T3 | Header + content spacing not cramped | Pass | Header and main content have clear spacing. | — |
| T4 | Metric cards use a sensible 2-column (or planned) layout | Pass | Two columns; third metric wraps to the next row. | — |
| T5 | PortfolioSummary and RecentActivity share space without overlap | Pass | Cards stack vertically without overlap at this width. | — |
| T6 | Touch targets / click targets large enough to use | Pass | Sidebar link is 36px high; usable at the tested width. | — |

## Desktop (~1280px)

| ID | Check | Status (Pass/Fail) | Symptom / notes | Fix notes (prompt + files) |
|----|--------|--------------------|-----------------|----------------------------|
| D1 | Sidebar visible and usable per architecture | Pass | Sidebar and Overview link are visible at 1280px. | — |
| D2 | MobileNav hidden or not duplicating full sidebar awkwardly | Pass | MobileNav is hidden at 1280px. | — |
| D3 | Main region has comfortable padding/margins | Pass | Main content has comfortable spacing at 1280px. | — |
| D4 | Metric cards align in a multi-column row as planned | Pass | Three metrics appear in one row. | — |
| D5 | PortfolioSummary + RecentActivity sit in intended regions | Pass | Cards sit side by side without overlap. | — |
| D6 | Long labels/numbers do not break the header or sidebar width | Pass | Current labels fit; no long numeric values were supplied. | — |

## Cross-cutting issues

| ID | Check | Status | Notes |
|----|--------|--------|-------|
| X1 | Focus order / keyboard: menu and links reachable | Pass | Enter opens the menu, Tab reaches Overview, and Enter activates it. |
| X2 | No layout jump when opening/closing mobile menu | Pass | After the fix, main content stayed at 105px before, during, and after; the overlay link remains visible and keyboard-activatable. |
| X3 | Stacking order: important metrics appear before low-priority lists on small screens | Pass | Metrics precede portfolio and activity cards on mobile. |

## Targeted fix log (one row per prompt cycle)

| Cycle | Breakpoint | File(s) touched | Prompt summary (one sentence) | Result after re-test |
|-------|------------|-----------------|-------------------------------|----------------------|
| 1 | Mobile (375px) | `src/components/dashboard/MobileNav.tsx` | Keep the mobile menu from shifting main content while retaining menu navigation. | Pass — main stayed at 105px before, during, and after; Overview remained visible and keyboard-activatable. |
| 2 |  |  |  |  |
| 3 |  |  |  |  |

## Known limitations (optional)

List anything still imperfect that you are **not** fixing in this sprint, with a reason (e.g. “Chart library deferred to next topic”).

- Deferred: the mobile header scrolls with page content. Sticky behavior can be considered if a fixed header is required. (`src/components/dashboard/AppShell.tsx`)
- Portfolio and activity data are empty, so actual holding/activity row wrapping and long values could not be tested; the empty states fit. (`src/routes/dashboard/index.tsx`)

## Sign-off

- [ ] Critical mobile checks M1–M7 pass
- [x] Critical tablet checks T1–T5 pass
- [x] Critical desktop checks D1–D5 pass
- [x] Fix log filled for the responsive adjustment made during QA
- [x] Touched components still match the architecture (no accidental full rewrite)

**Ready for stakeholder handoff draft:** No