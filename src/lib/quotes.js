// Supabase data access + TSG sync orchestration for quotes.
import { requireSupabase } from './supabase'
import { syncQuoteToTsg } from './tsgSync'

const TABLE = 'quotes'

// Maps our semantic fields to the TSG meta field ids (mirrors the PHP
// `$key_values`). Each known key becomes an entry inside `extra_values`.
// NOTE: `customer_phone` and `customer_lada` intentionally share id 5 to match
// the source mapping.
export const TSG_KEY_VALUES = {
  customer_email: 4,
  customer_name: 2,
  customer_lastname: 3,
  customer_phone: 5,
  customer_lada: 5,
  customer_language: 11,
  pair_language: 100,
  origen: 102,
  date: 103,
  user_agent: 106,
}

// Turn a flat { key: value } map into the `extra_values` array TSG expects,
// attaching the meta field id for each known key. Unknown keys are ignored.
export function buildExtraValues(values = {}) {
  return Object.entries(TSG_KEY_VALUES).map(([key, id]) => ({
    id,
    key,
    value: values[key] ?? '',
  }))
}

// Build the payload TSG expects for creating a quote, so a server-side proxy can
// forward it to the wc-order-sync quote endpoint untouched.
function toTsgQuoteData(input) {
  return {
    customer_name: input.customerName,
    customer_email: input.customerEmail,
    customer_phone: input.customerPhone,
    service_name: input.serviceName,
    tsg_product_id: input.tsgProductId,
    quantity: input.quantity ?? 1,
    pages: input.pages,
    speed: input.speed || 'normal',
    source_language: input.sourceLanguage,
    target_language: input.targetLanguage,
    notes: input.notes,
    details: input.details || {},
    // All the mapped fields, nested under `extra_values`.
    extra_values: buildExtraValues(input.extraValues),
    // Richer client/browser fingerprint for analytics + fraud checks.
    browser_info: input.browserInfo || {},
  }
}

// Create a quote request from our site.
//
// Order matters: we push to TSG FIRST and only persist to Supabase once TSG
// returns a successful response. If the TSG call fails it throws here and
// nothing is written locally, so we never end up with an orphan quote that
// TSG never saw.
//
// The one exception is when no quote sync URL is configured (local/dev): the
// sync is skipped and the row is saved as sync_status='pending' for a later
// retry, so the form still works without TSG wired up.
export async function createQuote(input) {
  const db = requireSupabase()

  // 1. Create the quote on TSG. Throws on failure → no Supabase write.
  const sync = await syncQuoteToTsg(toTsgQuoteData(input))

  // 2. Persist locally with whatever TSG gave us back.
  const payload = {
    status: 'new',
    customer_name: input.customerName || null,
    customer_email: input.customerEmail || null,
    customer_phone: input.customerPhone || null,
    service_name: input.serviceName || null,
    tsg_product_id: input.tsgProductId || null,
    quantity: input.quantity ?? 1,
    pages: input.pages ?? null,
    speed: input.speed || 'normal',
    source_language: input.sourceLanguage || null,
    target_language: input.targetLanguage || null,
    unit_price: input.unitPrice ?? null,
    total: input.total ?? null,
    currency: input.currency || 'USD',
    notes: input.notes || null,
    details: {
      ...(input.details || {}),
      extra_values: buildExtraValues(input.extraValues),
      ...(input.browserInfo ? { browser_info: input.browserInfo } : {}),
      ...(sync.response ? { tsg_response: sync.response } : {}),
    },
    quote_tsg_id: sync.tsgId,
    codequote: sync.codequote,
    sync_status: sync.skipped ? 'pending' : 'synced',
    synced_at: sync.skipped ? null : new Date().toISOString(),
    sync_error: null,
  }

  const { data: row, error } = await db.from(TABLE).insert(payload).select().single()
  if (error) throw error
  return row
}

// List quotes for the admin panel, newest first.
export async function listQuotes() {
  const { data, error } = await requireSupabase()
    .from(TABLE)
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

// Statuses the lifecycle uses (see 0002_quotes.sql). 'all' means no filter.
export const QUOTE_STATUSES = ['new', 'sent', 'accepted', 'expired', 'converted']

// Paginated + filterable list for the admin table. Filtering, searching and
// paging all run in Postgres via `.range()` + an exact `count`, so the browser
// only ever pulls one page of rows.
//
//   page      1-based page number
//   pageSize  rows per page
//   status    one of QUOTE_STATUSES, or 'all'
//   search    matches name / email / service / TSG id (case-insensitive)
//
// Returns { rows, total, page, pageSize, pageCount }.
export async function listQuotesPaged({
  page = 1,
  pageSize = 10,
  status = 'all',
  search = '',
} = {}) {
  const from = (page - 1) * pageSize
  const to = from + pageSize - 1

  let query = requireSupabase()
    .from(TABLE)
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to)

  if (status && status !== 'all') query = query.eq('status', status)

  // Strip characters that would break PostgREST's `or` filter grammar.
  const term = search.trim().replace(/[,()]/g, '')
  if (term) {
    const like = `%${term}%`
    query = query.or(
      [
        `customer_name.ilike.${like}`,
        `customer_email.ilike.${like}`,
        `service_name.ilike.${like}`,
        `quote_tsg_id.ilike.${like}`,
      ].join(','),
    )
  }

  const { data, error, count } = await query
  if (error) throw error

  const total = count ?? 0
  return {
    rows: data ?? [],
    total,
    page,
    pageSize,
    pageCount: Math.max(1, Math.ceil(total / pageSize)),
  }
}
