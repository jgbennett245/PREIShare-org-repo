# Investor Dashboard Information Architecture

## Brief summary

Sprint 3 delivers a responsive investor dashboard shell for one investor. It
contains four pages, reusable UI placeholders, and mock values only; it does
not include authentication or live backend data. The investor should be able
to scan a portfolio snapshot, browse open deals, and review profile details
through persistent navigation. At desktop widths, the home page shows a
portfolio snapshot and recent-activity placeholder above the fold; at a
390 px viewport, navigation remains reachable and content has no horizontal
overflow. All mock portfolio, deal, and profile values are labeled "Mock" or
"Sample".

The scope is limited to Home, Portfolio, Deals, and Profile. Authentication
and authorization, live portfolio or deals data, payments, e-signing, admin
tools, account switching, notifications, messaging, search, a full brand
system, and deployment or CI hardening are out of scope. UI copy is English,
and the investor sees one mock portfolio.

## URL map

Use a nested `/dashboard/...` URL structure that can map cleanly to
file-based routes in a later implementation. All four pages share the
dashboard application shell.

| Page | URL | Relationship |
|---|---|---|
| Home | `/dashboard` | Dashboard landing page |
| Portfolio | `/dashboard/portfolio` | Child page under the dashboard |
| Deals | `/dashboard/deals` | Child page under the dashboard |
| Profile | `/dashboard/profile` | Child page under the dashboard |

These are planned URLs, not a requirement to implement routes in this
information-architecture document.

## Page purpose

| Page | Purpose |
|---|---|
| Home | Give the investor an at-a-glance portfolio overview and a preview of recent activity. |
| Portfolio | Let the investor review a mock list of holdings and their values and changes. |
| Deals | Let the investor browse mock open or available deals and their basic details. |
| Profile | Let the investor review mock personal and account details. |

## Navigation label

Show these four destinations in persistent dashboard navigation. Use a left
sidebar on desktop; on mobile, use a collapsed menu or stacked navigation
that keeps every destination reachable. In the implementation, keep labels
and URLs together in one `NavItems` configuration; the sidebar renders that
configuration and does not define a second navigation list.

| Page | Label |
|---|---|
| Home | Home |
| Portfolio | Portfolio |
| Deals | Deals |
| Profile | Profile |

## Page-component mapping

Each route has one page-level component responsible for its heading and
composition. Page-specific content belongs to the single content component
listed for that page; shared shell components are composed once by `AppShell`.

| Page | Page-level component | Page-specific content |
|---|---|---|
| Home | `HomePage` | Three `StatsCard` instances, `PortfolioSummary`, and `RecentActivity` |
| Portfolio | `PortfolioPage` | `PortfolioTable` |
| Deals | `DealsPage` | `DealsList` |
| Profile | `ProfilePage` | `ProfileCard` |

## Primary content

| Page | Primary content |
|---|---|
| Home | Three portfolio summary cards, a portfolio summary placeholder, and a recent-activity list placeholder. |
| Portfolio | Holdings table shell with mock name, value, and change columns. |
| Deals | Open-deals list shell with mock deal name, location, and status. |
| Profile | Profile card shell with mock name, email, and account fields. |

## Shared shell and constraints

- Each page has a distinct page heading, a shared header, and a main content
  region.
- Persistent navigation links to all four pages without opening a new tab.
- The layout remains usable at a 390 px viewport without horizontal overflow
  or overlapping content.
- Do not add pages or navigation destinations beyond the four listed above.
