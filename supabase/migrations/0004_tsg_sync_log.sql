-- Traceability log for every exchange with TSG (WooCommerce) —
-- outbound (we → TSG: create quote / sync order) and inbound (TSG → us).
-- Lets the panel show "when did this order sync, what did TSG answer, did it
-- fail and why". Optional but recommended for debugging the integration.
-- Requires 0002_quotes.sql / 0003_orders.sql. Run in Supabase SQL Editor.

create extension if not exists "pgcrypto";

create table if not exists public.tsg_sync_log (
  id           uuid primary key default gen_random_uuid(),

  entity_type  text not null,          -- 'order' | 'quote'
  entity_id    uuid,                   -- our orders.id / quotes.id (nullable)
  tsg_id       text,                   -- order_tsg_id / quote_tsg_id

  direction    text not null default 'outbound',  -- outbound | inbound
  endpoint     text,                   -- TARGET_API_URL / TSG_API_URL_GETQUOTE
  status       text not null,          -- success | error
  http_status  integer,
  request      jsonb,                  -- payload we sent (omit api_key)
  response     jsonb,                  -- body TSG returned
  error        text,

  created_at   timestamptz not null default now()
);

create index if not exists tsg_sync_log_entity_idx     on public.tsg_sync_log (entity_type, entity_id);
create index if not exists tsg_sync_log_created_at_idx  on public.tsg_sync_log (created_at desc);

-- ── Row Level Security ──
alter table public.tsg_sync_log enable row level security;

-- PROTOTYPE policy: anon full access (see note in 0002_quotes.sql).
drop policy if exists "anon manage tsg_sync_log" on public.tsg_sync_log;
create policy "anon manage tsg_sync_log"
  on public.tsg_sync_log for all
  to anon
  using (true)
  with check (true);

-- ── PRODUCTION hardening ──
--   drop policy "anon manage tsg_sync_log" on public.tsg_sync_log;
--   create policy "authenticated read tsg_sync_log"
--     on public.tsg_sync_log for select
--     to authenticated using (true);
