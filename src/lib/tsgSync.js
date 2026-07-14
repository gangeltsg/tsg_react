// Client for talking to TSG (thespanishgroup.org, WooCommerce wc-order-sync).
//
// Matches the PHP plugin's contract:
//   • sync-order  → POST { api_key, order_data }          (create/sync an order)
//   • quote-info  → GET  { api_key, codequote, speed }    (LOOK UP a quote by code)
//
// ── Two hard blockers when calling TSG straight from the browser ──
//  1. Cloudflare: the endpoints sit behind a Cloudflare "managed challenge"
//     that returns HTTP 403 to any non-browser/cross-origin request (verified).
//     The existing PHP plugin only works because TSG allowlists those server
//     IPs. A browser fetch is blocked before it reaches WordPress.
//  2. CORS: the challenge/response carries no Access-Control-Allow-* headers,
//     so the browser's preflight fails and fetch() throws regardless.
//  Plus: a VITE_ secret is bundled into public JS — the api_key would leak.
//
// => These calls must run from a SERVER-SIDE PROXY (e.g. a Supabase Edge
//    Function) whose IP TSG allowlists. Point the URLs at that proxy; it holds
//    the api_key and forwards to TSG. If a URL is unset, sync is skipped and the
//    record stays sync_status='pending' for a later retry.

const ORDER_SYNC_URL = import.meta.env.VITE_TSG_ORDER_SYNC_URL
// CREATE a new quote → …/wc-order-sync/v1/quotes (handle_new_quote).
const NEW_QUOTE_URL = import.meta.env.VITE_TSG_NEW_QUOTE_URL
// LOOK UP an existing quote by code → …/wc-order-sync/v1/quote-info (handle_get_quote).
const QUOTE_SYNC_URL = import.meta.env.VITE_TSG_QUOTE_SYNC_URL
// Only used when the URL points at a raw TSG endpoint (not a proxy that injects
// the key itself). WARNING: exposed in the browser bundle — prefer a proxy.
const API_KEY =
  import.meta.env.VITE_TSG_ORDER_SYNC_SECRET_KEY || import.meta.env.VITE_API_SECRET_KEY

export const isTsgOrderSyncConfigured = Boolean(ORDER_SYNC_URL)
export const isTsgNewQuoteConfigured = Boolean(NEW_QUOTE_URL)
export const isTsgQuoteSyncConfigured = Boolean(QUOTE_SYNC_URL)

async function postJson(url, payload) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const text = await res.text()
  let data
  try {
    data = text ? JSON.parse(text) : {}
  } catch {
    data = { raw: text }
  }
  if (!res.ok) {
    const err = new Error(data?.message || `TSG responded ${res.status}`)
    err.httpStatus = res.status
    err.response = data
    throw err
  }
  return data
}

// Push an order to sync-order. Body matches the PHP `execute_async_sync()`:
// { api_key, order_data }. Returns the TSG order id when TSG echoes it.
export async function syncOrderToTsg(orderData) {
  if (!ORDER_SYNC_URL) return { skipped: true, tsgId: null, response: null }
  const data = await postJson(ORDER_SYNC_URL, { api_key: API_KEY, order_data: orderData })
  const tsgId = data?.order_id ?? data?.tsg_order_id ?? data?.id ?? null
  return { skipped: false, tsgId: tsgId != null ? String(tsgId) : null, response: data }
}

// Create a quote on TSG. Hits the dedicated create endpoint (handle_new_quote)
// with POST { api_key, quote_data }. TSG creates the quote on its side and
// echoes back its id (quote_id) — and, when available, a codequote — which we
// persist so the quote can later be looked up / turned into a cart
// (?codequote=…). Throws on any non-2xx so the caller can abort the Supabase
// write — we only save once TSG confirms.
export async function syncQuoteToTsg(quoteData) {
  if (!NEW_QUOTE_URL) return { skipped: true, tsgId: null, codequote: null, response: null }
  const data = await postJson(NEW_QUOTE_URL, { api_key: API_KEY, quote_data: quoteData })
  const tsgId = data?.quote_id ?? data?.idquote ?? data?.id ?? null
  const codequote = data?.codequote ?? null
  return {
    skipped: false,
    tsgId: tsgId != null ? String(tsgId) : null,
    codequote: codequote != null ? String(codequote) : null,
    response: data,
  }
}

// Look up an existing quote by its code — mirrors PHP `info_quote_by_code()`:
// { api_key, codequote, speed }.
export async function fetchTsgQuoteByCode({ codequote, speed = 'normal' }) {
  if (!QUOTE_SYNC_URL) return { skipped: true, quote: null, idquote: null, response: null }
  const data = await postJson(QUOTE_SYNC_URL, { api_key: API_KEY, codequote, speed })
  return { skipped: false, quote: data?.quote ?? null, idquote: data?.idquote ?? null, response: data }
}
