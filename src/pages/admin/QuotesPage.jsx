import { useEffect, useState } from 'react'
import { PageHeader, Card, Badge, SearchInput, EmptyState } from '../../components/admin/ui'
import { isSupabaseConfigured } from '../../lib/supabase'
import { listQuotesPaged } from '../../lib/quotes'

const STATUS_TONE = {
  new: 'bg-blue-50 text-blue-600',
  sent: 'bg-amber-50 text-amber-600',
  accepted: 'bg-green-50 text-green-600',
  expired: 'bg-gray-100 text-gray-500',
  converted: 'bg-brand-50 text-brand-600',
}
// value goes to the query, label shows on the pill button.
const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'sent', label: 'Sent' },
  { value: 'accepted', label: 'Accepted' },
  { value: 'converted', label: 'Converted' },
  { value: 'expired', label: 'Expired' },
]
const PAGE_SIZES = [10, 25, 50, 100]

const fmtDate = (iso) => (iso ? new Date(iso).toLocaleDateString() : '—')
const fmtMoney = (v, currency = 'USD') =>
  v == null ? '—' : new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(v)

export default function QuotesPage() {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const [rows, setRows] = useState([])
  const [total, setTotal] = useState(0)
  const [pageCount, setPageCount] = useState(1)
  const [status, setStatus] = useState(isSupabaseConfigured ? 'loading' : 'unconfigured')
  const [error, setError] = useState('')

  // Filter / page-size / search changes all send us back to the first page.
  const changeFilter = (value) => {
    setFilter(value)
    setPage(1)
  }
  const changePageSize = (value) => {
    setPageSize(value)
    setPage(1)
  }
  const changeQuery = (value) => {
    setQuery(value)
    setPage(1)
  }

  // Debounce the search box so typing doesn't fire a query per keystroke.
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 300)
    return () => clearTimeout(t)
  }, [query])

  useEffect(() => {
    if (!isSupabaseConfigured) return
    let active = true
    listQuotesPaged({ page, pageSize, status: filter, search: debouncedQuery })
      .then((res) => {
        if (!active) return
        setRows(res.rows)
        setTotal(res.total)
        setPageCount(res.pageCount)
        setStatus('ready')
      })
      .catch((err) => {
        if (!active) return
        setError(err.message || 'Failed to load quotes.')
        setStatus('error')
      })
    return () => {
      active = false
    }
  }, [page, pageSize, filter, debouncedQuery])

  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  return (
    <>
      <PageHeader title="Quotes" subtitle="Review quote requests and follow up with clients." />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => changeFilter(f.value)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                filter === f.value
                  ? 'bg-brand-500 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <SearchInput value={query} onChange={changeQuery} placeholder="Search quotes…" />
      </div>

      {status === 'unconfigured' ? (
        <EmptyState
          title="Supabase not configured"
          hint="Set the Supabase env vars to load quotes."
        />
      ) : status === 'error' ? (
        <EmptyState title="Couldn’t load quotes" hint={error} />
      ) : status === 'loading' ? (
        <EmptyState title="Loading quotes…" hint="Fetching the latest requests." />
      ) : rows.length === 0 ? (
        <EmptyState title="No quotes found" hint="Adjust the filters or search term." />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b border-gray-100">
                  <th className="px-5 py-3 font-medium">Client</th>
                  <th className="px-5 py-3 font-medium">Service</th>
                  <th className="px-5 py-3 font-medium">Pages</th>
                  <th className="px-5 py-3 font-medium">Total</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item) => (
                  <tr key={item.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60">
                    <td className="px-5 py-3">
                      <p className="font-medium text-gray-800">{item.customer_name || '—'}</p>
                      <p className="text-xs text-gray-500">{item.customer_email || ''}</p>
                    </td>
                    <td className="px-5 py-3 text-gray-600">{item.service_name || '—'}</td>
                    <td className="px-5 py-3 text-gray-600">{item.pages ?? '—'}</td>
                    <td className="px-5 py-3 font-semibold text-gray-800">
                      {fmtMoney(item.total, item.currency)}
                    </td>
                    <td className="px-5 py-3 text-gray-500">{fmtDate(item.created_at)}</td>
                    <td className="px-5 py-3">
                      <Badge tone={STATUS_TONE[item.status]}>{item.status}</Badge>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button className="font-semibold text-gray-600 hover:text-brand-500 mr-3">View</button>
                      <button className="font-semibold text-brand-600 hover:text-brand-700">Send quote</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination footer */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-3 border-t border-gray-100">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Rows per page</span>
              <select
                value={pageSize}
                onChange={(e) => changePageSize(Number(e.target.value))}
                className="rounded-lg border border-gray-200 bg-white px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400"
              >
                {PAGE_SIZES.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">
                {from}–{to} of {total}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="px-2 text-sm text-gray-500">
                  Page {page} of {pageCount}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                  disabled={page >= pageCount}
                  className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </Card>
      )}
    </>
  )
}
