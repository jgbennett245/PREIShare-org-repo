# Investor Dashboard Component Plan

## Scope and ownership rules

This inventory covers the mock-data dashboard shell only. Use mock values or
placeholders; do not connect to a backend. The IA-to-component mapping below
keeps one owner for each responsibility:

- `AppShell` composes the shared layout once. `Header` and `Sidebar` render
  their own regions; neither defines the other region's content.
- `NavItems` is the single source of navigation labels and URLs. `Sidebar`
  renders it; `Header` and page components do not duplicate it.
- Each page-level component owns its page heading and composition only.
  Page-specific content is rendered by its named content component.
- Content components display the provided mock content only. They do not
  fetch, mutate, or own page layout.

## Component inventory

| Name | One-sentence responsibility | Page(s) used | Must NOT do |
|---|---|---|---|
| `AppShell` | Compose the shared header, sidebar, and route content region into the responsive dashboard frame. | Home, Portfolio, Deals, Profile | Fetch data, define route-specific content, duplicate navigation labels or URLs, or render multiple copies of shared regions. |
| `Header` | Render the shared dashboard top bar and application identity. | Home, Portfolio, Deals, Profile | Define or render the full navigation list, own page headings, render page content, or fetch user/account data. |
| `Sidebar` | Render the dashboard navigation in the desktop sidebar and the chosen reachable mobile navigation presentation. | Home, Portfolio, Deals, Profile | Define its own labels or URLs, render page content, or own the overall shell layout. |
| `NavItems` (configuration) | Provide the single list of the four navigation labels and their URLs for the sidebar to render. | Home, Portfolio, Deals, Profile (through `Sidebar`) | Render UI, manage responsive layout, include destinations beyond the four IA pages, or duplicate navigation definitions elsewhere. |
| `HomePage` | Provide the Home route heading and compose its three summary cards, portfolio summary, and recent activity. | Home | Define the shared shell, duplicate child content rendering, fetch data, or add additional dashboard sections or destinations. |
| `StatsCard` | Display one mock portfolio metric as a value paired with its label. | Home (three instances) | Fetch or calculate data, render multiple metrics, own page layout, or duplicate the portfolio summary placeholder. |
| `PortfolioSummary` | Display the Home page's mock portfolio-summary placeholder separately from its individual metric cards. | Home | Render metric cards or the holdings table, fetch portfolio data, or own the Home page heading or layout. |
| `RecentActivity` | Display a clearly labeled mock recent-activity list on Home. | Home | Fetch or generate live activity, add notifications or messaging, or own page layout. |
| `PortfolioPage` | Provide the Portfolio route heading and place the holdings table in its page content. | Portfolio | Define the shared shell, implement holdings rows itself, fetch data, or add portfolio switching. |
| `PortfolioTable` | Display mock holdings rows using name, value, and change columns. | Portfolio | Fetch or mutate holdings, own page layout, or display deal, profile, or summary-card content. |
| `DealsPage` | Provide the Deals route heading and place the open-deals list in its page content. | Deals | Define the shared shell, implement deal rows itself, fetch data, or add deal-management controls. |
| `DealsList` | Display mock open-deal rows with name, location, and status. | Deals | Fetch or mutate deals, own page layout, or add search, payments, or admin actions. |
| `ProfilePage` | Provide the Profile route heading and place the profile card in its page content. | Profile | Define the shared shell, implement profile fields itself, fetch or update account data, or add authentication. |
| `ProfileCard` | Display the mock name, email, and account fields specified for the Profile page. | Profile | Fetch or update profile data, own page layout, or expose authentication controls. |

## IA coverage

| IA route | Page-level component | Page-specific content |
|---|---|---|
| `/dashboard` | `HomePage` | Three `StatsCard` instances, `PortfolioSummary`, and `RecentActivity` |
| `/dashboard/portfolio` | `PortfolioPage` | `PortfolioTable` |
| `/dashboard/deals` | `DealsPage` | `DealsList` |
| `/dashboard/profile` | `ProfilePage` | `ProfileCard` |

All four routes use the same `AppShell`, which composes one `Header` and one
`Sidebar`. The route-to-file mapping is deferred to implementation; this plan
does not add routes or require a particular file layout.
