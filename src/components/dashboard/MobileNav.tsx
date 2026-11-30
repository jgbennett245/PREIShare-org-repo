import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { dashboardNavItems } from '../layout/navConfig'

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative z-50 md:hidden">
      <button
        type="button"
        className="rounded border px-3 py-2 text-sm"
        aria-expanded={open}
        aria-controls="mobile-dashboard-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close menu' : 'Open menu'}
      </button>
      {open ? (
        <nav
          id="mobile-dashboard-menu"
          aria-label="Dashboard"
          className="absolute left-0 right-0 top-full mt-2 rounded border bg-white p-3 shadow-md"
        >
          <ul className="space-y-2">
            {dashboardNavItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="block rounded px-3 py-2 text-sm"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  )
}