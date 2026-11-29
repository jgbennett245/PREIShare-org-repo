import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'PREIShare Investor Dashboard',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  component: RootDocument,
})

function RootDocument() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="font-sans antialiased [overflow-wrap:anywhere] selection:bg-[rgba(79,184,178,0.24)]">
        <header className="border-b border-[var(--line)] bg-[var(--header-bg)] px-4 py-4">
          <div className="mx-auto max-w-7xl font-semibold text-[var(--sea-ink)]">
            PREIShare Investor Dashboard
          </div>
        </header>
        <Outlet />
        <Scripts />
      </body>
    </html>
  )
}
