import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { STATUSES, LANGUAGES, listPages, deletePage } from './landingPages'
import { isSupabaseConfigured } from '../../lib/supabase'
import { PageHeader, Card, Badge } from '../../components/admin/ui'
import { Icon } from '../../components/admin/icons'

const langLabel = (v) => LANGUAGES.find((l) => l.value === v)?.label ?? v
const statusMeta = (v) => STATUSES.find((s) => s.value === v) ?? STATUSES[0]

export default function LandingPagesListPage() {
  const [pages, setPages] = useState([])
  const [status, setStatus] = useState(isSupabaseConfigured ? 'loading' : 'unconfigured')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isSupabaseConfigured) return
    let active = true
    listPages()
      .then((rows) => { if (active) { setPages(rows); setStatus('ready') } })
      .catch((err) => { if (active) { setError(err.message); setStatus('error') } })
    return () => { active = false }
  }, [])

  const handleDelete = async (page) => {
    if (!window.confirm(`Delete “${page.title}”? This cannot be undone.`)) return
    try {
      await deletePage(page.id)
      setPages((prev) => prev.filter((p) => p.id !== page.id))
    } catch (err) {
      setError(`Delete failed: ${err.message}`)
    }
  }

  return (
    <>
      <PageHeader title="Landing Pages" subtitle="Manage and build landing pages from reusable blocks.">
        <Link
          to="/admin/builder"
          className="inline-flex items-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold px-5 py-2 transition-colors"
        >
          <Icon name="plus" className="h-4 w-4" />
          New landing page
        </Link>
      </PageHeader>

      {status === 'unconfigured' && (
        <Notice>Supabase is not configured — set the env vars to load pages.</Notice>
      )}
      {status === 'error' && <Notice>Couldn’t load pages: {error}</Notice>}
      {error && status === 'ready' && <Notice>{error}</Notice>}

      {status === 'loading' && <p className="text-sm text-gray-500">Loading pages…</p>}

      {status === 'ready' && pages.length === 0 && (
        <div className="text-center border border-dashed border-gray-300 rounded-xl bg-white py-16">
          <p className="font-bold text-gray-800">No landing pages yet</p>
          <p className="mt-1 text-sm text-gray-500">Create your first page in the builder.</p>
          <Link
            to="/admin/builder"
            className="inline-block mt-4 rounded-full bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold px-5 py-2"
          >
            + New landing page
          </Link>
        </div>
      )}

      {status === 'ready' && pages.length > 0 && (
        <>
        <div className="grid grid-cols-4 gap-4 my-4">
          <Card className="overflow-hidden bg-white p-3">
            <h2>Total</h2>
          </Card>
          <Card className="overflow-hidden bg-white p-3"></Card>
          <Card className="overflow-hidden bg-white p-3"></Card>
          <Card className="overflow-hidden bg-white p-3"></Card>
        </div>
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b border-gray-100">
                  <th className="px-5 py-3 font-medium">Title</th>
                  <th className="px-5 py-3 font-medium">Slug</th>
                  <th className="px-5 py-3 font-medium">Language</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Blocks</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pages.map((page) => {
                  const meta = statusMeta(page.status)
                  return (
                    <tr key={page.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60">
                      <td className="px-5 py-3 font-semibold text-gray-800">{page.title}</td>
                      <td className="px-5 py-3 font-mono text-xs text-gray-500">/{page.slug}</td>
                      <td className="px-5 py-3 text-gray-600">{langLabel(page.language)}</td>
                      <td className="px-5 py-3">
                        <Badge tone={meta.badge}>{meta.label}</Badge>
                      </td>
                      <td className="px-5 py-3 text-gray-600">{page.components?.length ?? 0}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-3">
                          <a href={`/p/${page.slug}`} target="_blank" rel="noreferrer" className="font-semibold text-gray-600 hover:text-brand-500">View</a>
                          <Link to={`/admin/builder/${page.id}`} className="font-semibold text-gray-600 hover:text-brand-500">Edit</Link>
                          <button onClick={() => handleDelete(page)} className="font-semibold text-gray-400 hover:text-red-500">Delete</button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>
        </>
      )}
    </>
  )
}

function Notice({ children }) {
  return (
    <div className="mb-4 rounded-lg bg-amber-50 border border-amber-200 px-4 py-2.5 text-sm text-amber-700">
      {children}
    </div>
  )
}
