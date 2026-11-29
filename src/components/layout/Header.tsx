import type { ReactNode } from 'react'

type HeaderProps = {
  title?: string
  children?: ReactNode
}

/** Top bar: page title + optional actions / user slot. */
export function Header({ title = 'Investor Dashboard', children }: HeaderProps) {
  return (
    <header className="dashboard-header flex min-h-16 items-center justify-between gap-4 border-b border-[var(--line)] bg-[var(--header-bg)] px-4 py-4 sm:px-6 lg:px-8">
      <h1 className="header-title m-0 text-xl font-semibold text-[var(--sea-ink)]">
        {title}
      </h1>
      <div className="header-actions flex items-center gap-3">{children}</div>
    </header>
  )
}