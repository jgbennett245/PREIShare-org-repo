import type { ReactNode } from 'react'
import { useRouterState } from '@tanstack/react-router'
import { getPageTitle } from './navConfig'

type HeaderProps = {
  children?: ReactNode
}

/** Top bar: page title + optional actions / user slot. */
export function Header({ children }: HeaderProps) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const title = getPageTitle(pathname)

  return (
    <header className="dashboard-header flex min-h-16 items-center justify-between gap-4 border-b border-[var(--line)] bg-[var(--header-bg)] px-4 py-4 sm:px-6 lg:px-8">
      <h1 className="header-title m-0 text-xl font-semibold text-[var(--sea-ink)]">
        {title}
      </h1>
      <div className="header-actions flex items-center gap-3">{children}</div>
    </header>
  )
}