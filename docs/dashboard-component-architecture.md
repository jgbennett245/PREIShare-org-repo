# PREIshare Dashboard — Component Architecture & Responsive Layout Map

## Purpose
Blueprint for the investor dashboard **shell** only. Implementation agents must
follow these names, regions, and responsive rules. No real portfolio API yet—
placeholder content is OK in later UI steps.

## Sources
- docs/preishare-dashboard-requirements.md
- docs/dashboard-routing-plan.md

## Layout regions
| Region | Role | Typical components |
|--------|------|--------------------|
| Header | Top bar: product name, user/placeholder label | Header |
| Sidebar | Vertical nav on tablet/desktop | Sidebar |
| Mobile nav | Overlay or drawer nav on small screens | MobileNav |
| Main | Scrollable page content for the active route | Route outlet + widgets |

AppShell is the frame that places Header, Sidebar/MobileNav, and Main together.

## Component inventory

### AppShell
- **Responsibility:** Outer dashboard frame; arranges header, nav, and main.
- **Parent:** Dashboard layout route.
- **Children:** Header, Sidebar, MobileNav, main content slot.
- **Props (beginner):** `children` (the page content to show in main).

### Header
- **Responsibility:** Top bar with PREIshare branding and simple status/user placeholder.
- **Parent:** AppShell.
- **Children:** none required.
- **Props:** `title` (text, optional—default “PREIshare”).

### Sidebar
- **Responsibility:** Desktop/tablet navigation links matching the routing plan.
- **Parent:** AppShell.
- **Children:** nav links (can be plain elements).
- **Props:** `items` (list of `{ label, to }` from the routing plan).

### MobileNav
- **Responsibility:** Small-screen navigation (menu button + panel/drawer).
- **Parent:** AppShell.
- **Children:** same destinations as Sidebar.
- **Props:** `items` (same shape as Sidebar); `open` / `onClose` (or document that open state lives in AppShell).

### MetricCard
- **Responsibility:** One reusable metric tile (label + value + optional hint).
- **Parent:** Dashboard home (main).
- **Props:** `label` (text), `value` (text or number as text), `hint` (text, optional).

### PortfolioSummary
- **Responsibility:** Short summary block for portfolio snapshot placeholder.
- **Parent:** Dashboard home.
- **Props:** `headline` (text), `summaryLines` (list of text), `emptyMessage` (text when no data).

### RecentActivity
- **Responsibility:** List of recent activity placeholders for the investor.
- **Parent:** Dashboard home.
- **Props:** `items` (list of `{ id, title, detail, timestamp }`), `emptyMessage` (text).

## Composition (dashboard home)
Main content should compose roughly:
1. Row/grid of MetricCard (e.g. 3 placeholders)
2. PortfolioSummary
3. RecentActivity

Empty states: each widget must support a clear empty message from requirements
(no fake “production” numbers required in the architecture—placeholders fine).

## Responsive behavior
| Viewport | Approx width | Nav behavior | Main content |
|----------|--------------|--------------|--------------|
| Mobile | < 768px | Sidebar hidden; MobileNav via menu control | Single column; cards stack |
| Tablet | 768px–1024px | Sidebar visible (may be narrower) or collapsible—pick one and stick to it | 2-column card grid when space allows |
| Desktop | > 1024px | Sidebar visible and fixed/sticky in the shell | Cards in a multi-column grid; summary + activity side-by-side or stacked with max readable width |

Notes for implementers:
- Touch targets on mobile controls should be easy to tap (large enough menu button).
- Main content must remain scrollable; header should not crowd out content.
- Do not rely on hover-only actions for anything required on mobile.

## File targets (for later steps—do not create all here)
- src/components/dashboard/AppShell.tsx
- src/components/dashboard/Header.tsx
- src/components/dashboard/Sidebar.tsx
- src/components/dashboard/MobileNav.tsx
- src/components/dashboard/MetricCard.tsx
- src/components/dashboard/PortfolioSummary.tsx
- src/components/dashboard/RecentActivity.tsx

## Out of scope (prevent scope creep)
- Real Supabase/PostgreSQL data fetching and auth
- Charts libraries, map views, PDF export
- Additional routes beyond the agreed routing plan
- Design-system package extraction or animation-heavy UI
- Editing portfolio holdings

## Success criteria for this blueprint
- Every named component has one clear responsibility.
- Props are listed in plain language (no unexplained advanced patterns).
- Mobile / tablet / desktop nav behavior is explicit.
- Widget list matches investor dashboard home needs from requirements.
- Out-of-scope section blocks accidental mega-features.