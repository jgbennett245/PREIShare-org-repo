export type ActivityItem = {
  id: string
  /** Already-formatted time label for display, e.g. "Mar 18 · 2:04 PM" */
  whenLabel: string
  description: string
  category?: string
}

export type RecentActivityProps = {
  title?: string
  items: ActivityItem[]
  emptyMessage?: string
}

/** MOCK PLACEHOLDER — replace with real activity feed later */
export const MOCK_RECENT_ACTIVITY: ActivityItem[] = [
  {
    id: 'a1',
    whenLabel: 'Mar 18 · 2:04 PM',
    description: 'Distribution posted for Riverfront Multifamily',
    category: 'Distribution',
  },
  {
    id: 'a2',
    whenLabel: 'Mar 17 · 11:20 AM',
    description: 'Quarterly report available for Cedar Retail Plaza',
    category: 'Document',
  },
  {
    id: 'a3',
    whenLabel: 'Mar 15 · 9:00 AM',
    description: 'Capital call reminder — Harbor Industrial',
    category: 'Notice',
  },
]

export function RecentActivity({
  title = 'Recent activity',
  items,
  emptyMessage = 'No recent activity to show yet.',
}: RecentActivityProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      {items.length === 0 ? (
        <p className="mt-4 text-sm text-slate-600">{emptyMessage}</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item.id} className="border-l-2 border-slate-200 pl-3">
              <p className="text-xs text-slate-500">{item.whenLabel}</p>
              <p className="text-sm font-medium text-slate-800">
                {item.description}
              </p>
              {item.category ? (
                <p className="text-xs text-slate-500">{item.category}</p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}