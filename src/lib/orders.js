// Supabase data access + TSG sync orchestration for orders.
import { requireSupabase } from './supabase'
import { syncOrderToTsg } from './tsgSync'

const TABLE = 'orders'

// Build the payload TSG expects (mirrors the PHP `collect_order_data()`), so a
// server-side proxy can forward it to …/wc-order-sync/v1/sync-order untouched.
function toTsgOrderData(row, payload) {
  return {
    order_id_source: row.id, // our id until TSG assigns its own
    status: payload.status,
    currency: payload.currency,
    total: payload.total,
    shipping_cost: payload.shipping_cost,
    billing_email: payload.customer_email,
    billing_full_name: payload.customer_name,
    billing_address: payload.billing_address,
    shipping_address: payload.shipping_address,
    customer_note: payload.customer_note,
    shipping_method: payload.shipping_method,
    line_items: payload.line_items,
    id_quote: payload.quote_tsg_id,
    speed: payload.speed,
  }
}

// Create an order: persist to Supabase first (traceability), then best-effort
// push to TSG. A sync failure never loses the saved order.
export async function createOrder(input) {
  const db = requireSupabase()

  const payload = {
    status: input.status || 'pending',
    quote_id: input.quoteId || null,
    quote_tsg_id: input.quoteTsgId || null,
    customer_name: input.customerName || null,
    customer_email: input.customerEmail || null,
    customer_phone: input.customerPhone || null,
    currency: input.currency || 'USD',
    subtotal: input.subtotal ?? null,
    shipping_cost: input.shippingCost ?? 0,
    total: input.total ?? null,
    speed: input.speed || 'normal',
    shipping_method: input.shippingMethod || null,
    customer_note: input.customerNote || null,
    billing_address: input.billingAddress || {},
    shipping_address: input.shippingAddress || {},
    line_items: input.lineItems || [],
    sync_status: 'pending',
  }

  const { data: row, error } = await db.from(TABLE).insert(payload).select().single()
  if (error) throw error

  try {
    const result = await syncOrderToTsg(toTsgOrderData(row, payload))
    if (result.skipped) return row
    const { data: updated } = await db
      .from(TABLE)
      .update({
        order_tsg_id: result.tsgId,
        sync_status: 'synced',
        synced_at: new Date().toISOString(),
        sync_error: null,
      })
      .eq('id', row.id)
      .select()
      .single()
    return updated ?? row
  } catch (err) {
    await db
      .from(TABLE)
      .update({ sync_status: 'error', sync_error: err.message })
      .eq('id', row.id)
    return { ...row, sync_status: 'error', sync_error: err.message }
  }
}

// List orders for the admin panel, newest first.
export async function listOrders() {
  const { data, error } = await requireSupabase()
    .from(TABLE)
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}
