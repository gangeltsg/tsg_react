// Config options + Supabase data access for landing pages.
import { requireSupabase } from '../../lib/supabase'

const TABLE = 'landing_pages'

export const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
]

export const STATUSES = [
  { value: 'draft', label: 'Draft', badge: 'bg-amber-50 text-amber-600' },
  { value: 'published', label: 'Published', badge: 'bg-green-50 text-green-600' },
  { value: 'archived', label: 'Archived', badge: 'bg-gray-100 text-gray-500' },
]

export function slugify(value) {
  return (
    String(value)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'untitled'
  )
}

// Columns we read/write. `content`/`config`/`components` are jsonb.
const COLUMNS = 'id, title, slug, language, status, components, content, config, updated_at'

// List all pages for the builder, newest first.
export async function listPages() {
  const { data, error } = await requireSupabase()
    .from(TABLE)
    .select(COLUMNS)
    .order('updated_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

// Insert (no id) or update (with id). Returns the saved row.
export async function savePage(record, id) {
  const payload = {
    title: record.title,
    slug: record.slug,
    language: record.language,
    status: record.status,
    components: record.components,
    content: record.content,
    config: record.config,
  }
  const db = requireSupabase()
  const query = id
    ? db.from(TABLE).update(payload).eq('id', id)
    : db.from(TABLE).insert(payload)
  const { data, error } = await query.select(COLUMNS).single()
  if (error) throw error
  return data
}

export async function deletePage(id) {
  const { error } = await requireSupabase().from(TABLE).delete().eq('id', id)
  if (error) throw error
}

// Published pages only, for public navigation menus. Lightweight columns.
export async function listPublishedPages() {
  const { data, error } = await requireSupabase()
    .from(TABLE)
    .select('title, slug')
    .eq('status', 'published')
    .order('title', { ascending: true })
  if (error) throw error
  return data ?? []
}

// Fetch a single page by slug for the public /p/:slug route.
export async function getPageBySlug(slug) {
  const { data, error } = await requireSupabase()
    .from(TABLE)
    .select(COLUMNS)
    .eq('slug', slug)
    .maybeSingle()
  if (error) throw error
  return data
}

// Fetch a single page by id for the builder's edit route.
export async function getPageById(id) {
  const { data, error } = await requireSupabase()
    .from(TABLE)
    .select(COLUMNS)
    .eq('id', id)
    .maybeSingle()
  if (error) throw error
  return data
}
