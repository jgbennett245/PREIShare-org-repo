import type { ReactNode } from 'react'

type SidebarProps = {
  brandLabel?: string
  children?: ReactNode
}

/** Left navigation chrome for the investor dashboard shell. */
export function Sidebar({ brandLabel = 'PREIshare', children }: SidebarProps) {
  return (
    <aside
      className="dashboard-sidebar flex flex-col gap-6 border-b border-[var(--line)] bg-[var(--surface)] p-4 md:min-h-screen md:border-b-0 md:border-r md:p-6"
      aria-label="Investor navigation"
    >
      <div className="sidebar-brand text-lg font-semibold text-[var(--sea-ink)]">
        {brandLabel}
      </div>
      <nav className="sidebar-nav">
        {/* Placeholder links — full nav config + active states come in the next step */}
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0 md:flex-col">
          <li>
            <a
              className="block rounded-lg px-3 py-2 text-sm font-medium text-[var(--sea-ink)] hover:bg-[var(--surface-strong)]"
              href="/dashboard"
            >
              Home
            </a>
          </li>
          <li>
            <a
              className="block rounded-lg px-3 py-2 text-sm font-medium text-[var(--sea-ink)] hover:bg-[var(--surface-strong)]"
              href="/dashboard/portfolio"
            >
              Portfolio
            </a>
          </li>
          <li>
            <a
              className="block rounded-lg px-3 py-2 text-sm font-medium text-[var(--sea-ink)] hover:bg-[var(--surface-strong)]"
              href="/dashboard/deals"
            >
              Deals
            </a>
          </li>
          <li>
            <a
              className="block rounded-lg px-3 py-2 text-sm font-medium text-[var(--sea-ink)] hover:bg-[var(--surface-strong)]"
              href="/dashboard/profile"
            >
              Profile
            </a>
          </li>
        </ul>
        {children}
      </nav>
    </aside>
  )
}
