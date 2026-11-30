import { createFileRoute } from '@tanstack/react-router'
import { PortfolioSummary } from '../../components/dashboard/PortfolioSummary'
import { RecentActivity } from '../../components/dashboard/RecentActivity'
import { StatsCard } from '../../components/dashboard/StatsCard'

export const Route = createFileRoute('/dashboard/')({
  component: DashboardHomePage,
})

const stats = [
  { label: 'Portfolio value', value: '$300,000', hint: 'Sample total' },
  { label: 'Investments', value: '3', hint: 'Sample holdings' },
  { label: 'Open deals', value: '4', hint: 'Sample count' },
]

function DashboardHomePage() {
  return (
    <div className="space-y-8">
      <section aria-labelledby="dashboard-home-heading">
        <h1 id="dashboard-home-heading">Welcome back</h1>
        <p className="mt-2 max-w-prose text-slate-600">
          Review your portfolio metrics and recent activity below.
        </p>
      </section>
      <section
        aria-label="Portfolio statistics"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {stats.map((stat) => (
          <StatsCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            hint={stat.hint}
          />
        ))}
      </section>
      <div className="grid gap-6 xl:grid-cols-2">
        <PortfolioSummary totalLabel="$300,000" isSampleData />
        <RecentActivity isSampleData />
      </div>
    </div>
  )
}