import type { ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

type AppShellProps = {
  children: ReactNode
}

/**
 * Shared investor chrome: sidebar + header + main content region.
 * Child routes render inside `children` (wired from the dashboard layout route).
 */
export function AppShell({ children }: AppShellProps) {
  return (
    <div
      className="app-shell min-h-screen gap-4 md:grid md:grid-cols-[16rem_minmax(0,1fr)]"
      data-area="dashboard-layout"
    >
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Sidebar />
      <div className="app-shell-main-column min-w-0">
        <Header />
        <main
          className="app-shell-content mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8"
          id="main-content"
          tabIndex={-1}
        >
          {children}
        </main>
      </div>
    </div>
  )
}