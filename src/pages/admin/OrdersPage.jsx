import { useMemo, useState } from 'react'
import { PageHeader, Card, Badge, StatCard, SearchInput, EmptyState } from '../../components/admin/ui'

const ORDERS = [
  { id: 'TSG-1042', client: 'María González', service: 'Certified Translation', total: '$180', date: '2026-07-08', status: 'In Progress' },
  { id: 'TSG-1041', client: 'John Carter', service: 'Legal Document', total: '$240', date: '2026-07-07', status: 'Completed' },
  { id: 'TSG-1040', client: 'Lucía Fernández', service: 'Immigration Docs', total: '$120', date: '2026-07-07', status: 'Pending' },
  { id: 'TSG-1039', client: 'David Kim', service: 'Academic Records', total: '$95', date: '2026-07-06', status: 'Completed' },
  { id: 'TSG-1038', client: 'Sarah Johnson', service: 'Business Contract', total: '$320', date: '2026-07-05', status: 'In Progress' },
  { id: 'TSG-1037', client: 'Ahmed Hassan', service: 'Birth Certificate', total: '$75', date: '2026-07-04', status: 'Cancelled' },
]

const STATUS_TONE = {
  'In Progress': 'bg-blue-50 text-blue-600',
  Completed: 'bg-green-50 text-green-600',
  Pending: 'bg-amber-50 text-amber-600',
  Cancelled: 'bg-red-50 text-red-500',
}
const FILTERS = ['All', 'Pending', 'In Progress', 'Completed', 'Cancelled']

const STATS = [
  { label: 'Open Orders', value: '128', delta: '+12%', up: true },
  { label: 'Completed (MTD)', value: '342', delta: '+8%', up: true },
  { label: 'Avg. Turnaround', value: '2.1d', delta: '-0.3d', up: true },
  { label: 'Revenue (MTD)', value: '$24.8k', delta: '+21%', up: true },
]

export default function OrdersPage() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ORDERS.filter((o) => {
      const matchesFilter = filter === 'All' || o.status === filter
      const matchesQuery =
        !q || o.id.toLowerCase().includes(q) || o.client.toLowerCase().includes(q)
      return matchesFilter && matchesQuery
    })
  }, [query, filter])

  return (
    <>
      <PageHeader title="Orders" subtitle="Track and manage translation orders." />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {STATS.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-brand-500 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <SearchInput value={query} onChange={setQuery} placeholder="Search orders…" />
      </div>

      {rows.length === 0 ? (
        <EmptyState title="No orders found" hint="Adjust the filters or search term." />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b border-gray-100">
                  <th className="px-5 py-3 font-medium">Order</th>
                  <th className="px-5 py-3 font-medium">Client</th>
                  <th className="px-5 py-3 font-medium">Service</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Total</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((o) => (
                  <tr key={o.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60">
                    <td className="px-5 py-3 font-semibold text-gray-800">{o.id}</td>
                    <td className="px-5 py-3 text-gray-700">{o.client}</td>
                    <td className="px-5 py-3 text-gray-600">{o.service}</td>
                    <td className="px-5 py-3 text-gray-500">{o.date}</td>
                    <td className="px-5 py-3 font-semibold text-gray-800">{o.total}</td>
                    <td className="px-5 py-3">
                      <Badge tone={STATUS_TONE[o.status]}>{o.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </>
  )
}
