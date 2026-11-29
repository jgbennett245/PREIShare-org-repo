import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <main>
      <h1>PREIShare</h1>
      <p>Investor dashboard shell - starter home route.</p>
    </main>
  )
}