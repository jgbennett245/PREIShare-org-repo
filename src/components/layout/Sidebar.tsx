import { NavItems } from './NavItems'

type SidebarProps = {
  brandLabel?: string
}

/** Left navigation chrome for the investor dashboard shell. */
export function Sidebar({ brandLabel = 'PREIshare' }: SidebarProps) {
  return (
    <aside
      className="dashboard-sidebar flex flex-col gap-6 border-b border-[var(--line)] bg-[var(--surface)] p-4 md:min-h-screen md:border-b-0 md:border-r md:p-6"
      aria-label="Investor navigation"
    >
      <div className="sidebar-brand text-lg font-semibold text-[var(--sea-ink)]">
        {brandLabel}
      </div>
      <NavItems />
    </aside>
  )
}
