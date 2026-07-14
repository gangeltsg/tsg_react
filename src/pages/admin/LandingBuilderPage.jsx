import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { DEFAULT_COMPONENT_KEYS } from './componentRegistry'
import { LANGUAGES, slugify, savePage, getPageById } from './landingPages'
import { isSupabaseConfigured } from '../../lib/supabase'
import PageSettings from './components/PageSettings'
import ComponentPalette from './components/ComponentPalette'
import Inspector from './components/Inspector'
import LivePreview from './components/LivePreview'

const EMPTY_FORM = { title: '', slug: '', language: 'en', status: 'draft' }

// `pageId` comes from the route (/admin/builder/:id). The parent keys this
// component by id, so each page edits in a fresh instance — no manual resets.
export default function LandingBuilderPage({ pageId = null }) {
  const navigate = useNavigate()
  const [form, setForm] = useState(EMPTY_FORM)
  const [slugTouched, setSlugTouched] = useState(false)
  const [selectedKeys, setSelectedKeys] = useState(DEFAULT_COMPONENT_KEYS)
  const [content, setContent] = useState({}) // { 'hero.title': 'custom', ... }
  const [config, setConfig] = useState({}) // { trustBar: { title, showMap, ... } }
  const [selectedBlock, setSelectedBlock] = useState(null) // block being edited (null = list view)
  const [loading, setLoading] = useState(!!pageId)
  const [loadError, setLoadError] = useState(
    isSupabaseConfigured ? '' : 'Supabase is not configured — set the env vars to save pages.',
  )
  const [saving, setSaving] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [notice, setNotice] = useState('')

  // Load the page to edit (if any). setState only runs async in .then/.catch.
  useEffect(() => {
    if (!pageId || !isSupabaseConfigured) return
    let active = true
    getPageById(pageId)
      .then((page) => {
        if (!active) return
        if (page) {
          setForm({ title: page.title, slug: page.slug, language: page.language, status: page.status })
          setSlugTouched(true)
          setSelectedKeys(page.components)
          setContent(page.content ?? {})
          setConfig(page.config ?? {})
          setEditingId(page.id)
        } else {
          setLoadError('That landing page no longer exists.')
        }
        setLoading(false)
      })
      .catch((err) => {
        if (!active) return
        setLoadError(err.message)
        setLoading(false)
      })
    return () => { active = false }
  }, [pageId])

  // ── Metadata form (auto-slug from title until the user edits the slug) ──
  const handleFormChange = (next) => {
    if (next.slug !== form.slug) {
      setSlugTouched(true)
      setForm(next)
    } else if (next.title !== form.title && !slugTouched) {
      setForm({ ...next, slug: slugify(next.title) })
    } else {
      setForm(next)
    }
  }

  // ── Component selection ──
  const addComponent = (key) =>
    setSelectedKeys((keys) => (keys.includes(key) ? keys : [...keys, key]))

  const removeComponent = (key) => {
    setSelectedKeys((keys) => keys.filter((k) => k !== key))
    setSelectedBlock((cur) => (cur === key ? null : cur))
  }

  const moveComponent = (key, dir) =>
    setSelectedKeys((keys) => {
      const i = keys.indexOf(key)
      const j = i + dir
      if (i < 0 || j < 0 || j >= keys.length) return keys
      const next = [...keys]
      ;[next[i], next[j]] = [next[j], next[i]]
      return next
    })

  const flash = (msg) => {
    setNotice(msg)
    setTimeout(() => setNotice(''), 3000)
  }

  const handleSave = async () => {
    if (!form.title.trim()) {
      flash('Please enter a title first.')
      return
    }
    if (selectedKeys.length === 0) {
      flash('Add at least one block to the page.')
      return
    }

    const slug = form.slug || slugify(form.title)
    const record = { ...form, slug, components: selectedKeys, content, config }
    const wasEditing = editingId

    setSaving(true)
    try {
      const saved = await savePage(record, wasEditing)
      flash(wasEditing ? 'Page updated in Supabase.' : 'Page saved to Supabase.')
      setSaving(false)
      // New pages get a permanent edit URL so further saves update them.
      if (!wasEditing) navigate(`/admin/builder/${saved.id}`, { replace: true })
    } catch (err) {
      // 23505 = unique_violation on the slug.
      const msg = err.code === '23505' ? 'That slug already exists — choose another.' : err.message
      flash(`Save failed: ${msg}`)
      setSaving(false)
    }
  }

  const handleDownload = async () => {
    const slug = form.slug || slugify(form.title || 'landing')
    const { buildHtml, downloadHtml } = await import('./exportHtml')
    const html = buildHtml({ title: form.title, language: form.language, selectedKeys, content, config })
    downloadHtml(`${slug}.html`, html)
  }

  const langLabel = (v) => LANGUAGES.find((l) => l.value === v)?.label ?? v

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-gray-500">
        Loading page…
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      {/* ── Topbar ── */}
      <header className="sticky top-0 z-10 h-14 flex items-center justify-between px-6 bg-white border-b border-gray-200">
        <div className="flex items-center gap-3">
          <Link to="/admin/pages" className="text-sm text-gray-500 hover:text-brand-500">← Pages</Link>
          <span className="text-gray-300">/</span>
          <h1 className="text-base font-bold">{editingId ? 'Edit landing page' : 'New landing page'}</h1>
        </div>
        <div className="flex items-center gap-3">
          {notice && <span className="text-xs font-medium text-brand-600">{notice}</span>}
          {editingId && (
            <Link
              to="/admin/builder"
              className="text-sm font-semibold text-gray-600 hover:text-brand-500 transition-colors"
            >
              New page
            </Link>
          )}
          <button
            onClick={handleDownload}
            className="rounded-full border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-semibold px-4 py-2 transition-colors"
          >
            Download HTML
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="rounded-full bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white text-sm font-semibold px-5 py-2 transition-colors"
          >
            {saving ? 'Saving…' : editingId ? 'Update page' : 'Save page'}
          </button>
        </div>
      </header>

      {loadError && (
        <div className="px-6 py-2 bg-amber-50 border-b border-amber-200 text-xs text-amber-700">
          {loadError}
        </div>
      )}

      {/* ── Body ── */}
      <div className="flex-1 grid lg:grid-cols-[380px_1fr] min-h-0">
        {/* Left: two views — block list, or the selected block's inspector */}
        <div className="border-r border-gray-200 bg-white overflow-y-auto relative">
          {selectedBlock ? (
            /* ── Inspector sidemenu ── */
            <div className="p-5 space-y-5">
              <button
                onClick={() => setSelectedBlock(null)}
                className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-brand-500 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                  <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 010 1.06L9.06 10l3.73 3.71a.75.75 0 11-1.06 1.06l-4.24-4.24a.75.75 0 010-1.06l4.24-4.24a.75.75 0 011.06 0z" clipRule="evenodd" />
                </svg>
                Back to blocks
              </button>

              <Inspector
                blockKey={selectedBlock}
                config={config}
                content={content}
                language={form.language}
                onConfigChange={setConfig}
                onContentChange={setContent}
              />
            </div>
          ) : (
            /* ── Landing settings + block list ── */
            <div className="p-5 space-y-6">
              <Panel title="Page settings">
                <PageSettings value={form} onChange={handleFormChange} />
              </Panel>

              <Panel title="Blocks">
                <ComponentPalette
                  selectedKeys={selectedKeys}
                  selectedBlock={selectedBlock}
                  onSelect={setSelectedBlock}
                  onAdd={addComponent}
                  onRemove={removeComponent}
                  onMove={moveComponent}
                />
              </Panel>

              <Link
                to="/admin/pages"
                className="block text-center text-sm font-semibold text-gray-500 hover:text-brand-500 border border-dashed border-gray-200 rounded-lg py-2.5 transition-colors"
              >
                Manage all pages →
              </Link>
            </div>
          )}
        </div>

        {/* Right: live preview */}
        <div className="flex flex-col min-w-0">
          <div className="flex items-center justify-between px-5 py-2.5 border-b border-gray-200 bg-white/70 backdrop-blur text-xs text-gray-500">
            <span className="font-semibold">Live preview</span>
            <span>{form.title || 'Untitled page'} · {langLabel(form.language)}</span>
          </div>
          <div className="flex-1 overflow-y-auto bg-white">
            <LivePreview selectedKeys={selectedKeys} language={form.language} content={content} config={config} withLayout />
          </div>
        </div>
      </div>
    </div>
  )
}

function Panel({ title, children }) {
  return (
    <section>
      <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">{title}</h2>
      {children}
    </section>
  )
}
