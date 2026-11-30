import { createFileRoute } from '@tanstack/react-router'
import { MetricCard } from '../../components/dashboard/MetricCard'
import {
  PortfolioSummary,
  type PortfolioHolding,
} from '../../components/dashboard/PortfolioSummary'
import {
  RecentActivity,
  type ActivityItem,
} from '../../components/dashboard/RecentActivity'

export const Route = createFileRoute('/dashboard/')({
  component: DashboardHome,
})

const demoMetrics = [
  { label: 'Portfolio value', value: '—', hint: 'Connect data to see live totals' },
  { label: 'Active investments', value: '—', hint: 'No investments loaded yet' },
  { label: 'Distributions (YTD)', value: '—', hint: 'Figures appear after sync' },
]

function DashboardHome() {
  const portfolioItems: unknown[] = []
  const activityItems: unknown[] = []
  const holdings = parsePortfolioHoldings(portfolioItems)
  const activities = parseActivityItems(activityItems)

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Investor dashboard</h1>
        <p className="text-sm text-neutral-600">
          Your PREIshare home base for portfolio metrics and recent activity.
        </p>
      </header>

      <section aria-label="Key metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {demoMetrics.map((metric) => (
          <MetricCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
            hint={metric.hint}
          />
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <PortfolioSummary
            holdings={holdings}
            emptyMessage="No portfolio holdings to show yet. When your account is linked, summaries will appear here."
          />
        </div>
        <div className="lg:col-span-2">
          <RecentActivity
            items={activities}
            emptyMessage="No recent activity yet. Distributions, documents, and updates will list here."
          />
        </div>
      </section>
    </div>
  )
}

function parsePortfolioHoldings(items: unknown[]): PortfolioHolding[] {
  return items.map((item, index) => {
    if (!isPortfolioHolding(item)) {
      throw new TypeError(`Invalid portfolio holding at index ${index}.`)
    }

    return item
  })
}

function isPortfolioHolding(item: unknown): item is PortfolioHolding {
  return (
    typeof item === 'object' &&
    item !== null &&
    'id' in item &&
    typeof item.id === 'string' &&
    'name' in item &&
    typeof item.name === 'string' &&
    'allocationLabel' in item &&
    typeof item.allocationLabel === 'string'
  )
}

function parseActivityItems(items: unknown[]): ActivityItem[] {
  return items.map((item, index) => {
    if (!isActivityItem(item)) {
      throw new TypeError(`Invalid activity item at index ${index}.`)
    }

    return item
  })
}

function isActivityItem(item: unknown): item is ActivityItem {
  return (
    typeof item === 'object' &&
    item !== null &&
    'id' in item &&
    typeof item.id === 'string' &&
    'whenLabel' in item &&
    typeof item.whenLabel === 'string' &&
    'description' in item &&
    typeof item.description === 'string' &&
    (!('category' in item) || typeof item.category === 'string')
  )
}