-- Orders generated from our panel and synced to TSG (WooCommerce).
-- Mirrors the payload the PHP `collect_order_data()` sends to the
-- wc-order-sync `sync-order` endpoint. `order_tsg_id` links our row to the
-- WooCommerce order id (`order_id_source`); `quote_tsg_id` / `quote_id` keep
-- the trace back to the originating quote.
-- Requires 0002_quotes.sql (FK to public.quotes). Run in Supabase SQL Editor.

create extension if not exists "pgcrypto";

create table if not exists public.orders (
  id               uuid primary key default gen_random_uuid(),

  -- ── TSG traceability ──
  order_tsg_id     text unique,        -- WooCommerce order id (order_id_source)
  order_key        text,               -- WooCommerce order_key
  quote_tsg_id     text,               -- id_quote carried on the synced order
  quote_id         uuid references public.quotes(id) on delete set null,

  -- ── Lifecycle ── (mirrors WooCommerce statuses)
  status           text not null default 'pending',  -- pending | processing | completed | cancelled | refunded

  -- ── Customer ──
  customer_name    text,
  customer_email   text,
  customer_phone   text,

  -- ── Money ──
  currency         text not null default 'USD',
  subtotal         numeric(12,2),
  shipping_cost    numeric(12,2) not null default 0,
  total            numeric(12,2),
  speed            text not null default 'normal',

  -- ── Fulfilment ──
  shipping_method  text,
  customer_note    text,
  billing_address  jsonb not null default '{}'::jsonb,
  shipping_address jsonb not null default '{}'::jsonb,
  line_items       jsonb not null default '[]'::jsonb,  -- [{ item_name, tsg_product_id, quantity, subtotal, total, sku }]

  -- ── Sync tracking ──
  sync_status      text not null default 'pending',  -- pending | synced | error
  synced_at        timestamptz,
  sync_error       text,

  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index if not exists orders_status_idx        on public.orders (status);
create index if not exists orders_order_tsg_id_idx   on public.orders (order_tsg_id);
create index if not exists orders_quote_id_idx       on public.orders (quote_id);
create index if not exists orders_customer_email_idx on public.orders (customer_email);
create index if not exists orders_created_at_idx     on public.orders (created_at desc);

-- Reuses public.set_updated_at() from 0001/0002.
drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

-- ── Row Level Security ──
alter table public.orders enable row level security;

-- PROTOTYPE policy: anon full access (see note in 0002_quotes.sql).
drop policy if exists "anon manage orders" on public.orders;
create policy "anon manage orders"
  on public.orders for all
  to anon
  using (true)
  with check (true);

-- ── PRODUCTION hardening ──
--   drop policy "anon manage orders" on public.orders;
--   create policy "authenticated manage orders"
--     on public.orders for all
--     to authenticated using (true) with check (true);
