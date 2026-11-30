import type { ReactNode } from 'react'
import { Header } from './Header'
import { MobileNav } from './MobileNav'
import { Sidebar } from './Sidebar'
import { SignOutButton } from './SignOutButton'

export type AppShellProps = {
  children: ReactNode
  title?: string
}

/**
 * Shared frame for all /dashboard routes: header, optional sidebar region, main slot.
 */
export function AppShell({ children, title }: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header {...(title === undefined ? {} : { title })} actions={<SignOutButton />} />
      <MobileNav />

      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <main className="min-w-0 flex-1 p-4 md:p-6" id="main-content">
          {children}
        </main>
      </div>
    </div>
  )
}