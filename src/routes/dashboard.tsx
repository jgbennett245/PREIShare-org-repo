import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
  component: HomePage,
})

const summaryCards = [
  { label: 'Portfolio value', value: 'Sample' },
  { label: 'Investments', value: 'Sample' },
  { label: 'Open deals', value: 'Sample' },
]

function HomePage() {
  return (
    <main className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-8">
      <h1 className="m-0 text-3xl font-semibold text-[var(--sea-ink)]">Home</h1>

      <section
        aria-label="Portfolio overview"
        className="grid gap-4 sm:grid-cols-3"
      >
        {summaryCards.map(({ label, value }) => (
          <article
            key={label}
            className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5"
          >
            <h2 className="m-0 text-sm font-medium text-[var(--sea-ink-soft)]">
              {label}
            </h2>
            <p className="mb-1 mt-3 text-2xl font-semibold text-[var(--sea-ink)]">
              {value}
            </p>
            <span className="text-sm text-[var(--sea-ink-soft)]">Mock</span>
          </article>
        ))}
      </section>

      <section aria-labelledby="portfolio-summary-title">
        <h2
          id="portfolio-summary-title"
          className="text-xl font-semibold text-[var(--sea-ink)]"
        >
          Portfolio summary
        </h2>
        <p className="text-[var(--sea-ink-soft)]">
          Sample portfolio overview. No live investor data is connected.
        </p>
      </section>

      <section aria-labelledby="recent-activity-title">
        <h2
          id="recent-activity-title"
          className="text-xl font-semibold text-[var(--sea-ink)]"
        >
          Recent activity
        </h2>
        <p className="text-[var(--sea-ink-soft)]">Sample activity placeholder.</p>
      </section>
    </main>
  )
}
