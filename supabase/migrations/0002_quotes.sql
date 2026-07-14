-- Quotes generated from our panel and synced to TSG (WooCommerce).
-- We keep the full quote here for traceability; `quote_tsg_id` links our row
-- to the quote id that lives on thespanishgroup.org (the PHP `idquote` /
-- `codequote` returned by the wc-order-sync `quote-info` endpoint).
-- Run this in Supabase → SQL Editor (or via the Supabase CLI).

create extension if not exists "pgcrypto";

-- Keep updated_at current on every write. Defined in 0001; re-declared here
-- with `create or replace` so this migration is safe to run standalone.
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.quotes (
  id              uuid primary key default gen_random_uuid(),

  -- ── TSG traceability ──
  quote_tsg_id    text unique,          -- `idquote` returned by TSG (null until synced)
  codequote       text,                 -- code used to build the TSG cart (?codequote=…)

  -- ── Lifecycle ──
  status          text not null default 'new',   -- new | sent | accepted | expired | converted

  -- ── Customer ──
  customer_name   text,
  customer_email  text,
  customer_phone  text,

  -- ── Quote detail ──
  service_name    text,
  tsg_product_id  text,                 -- external product id on TSG (tsg_product_id)
  quantity        integer not null default 1,
  pages           integer,
  speed           text not null default 'normal',  -- normal | rush | …
  source_language text,
  target_language text,
  unit_price      numeric(12,2),
  total           numeric(12,2),
  currency        text not null default 'USD',

  notes           text,
  details         jsonb not null default '{}'::jsonb,  -- full raw quote payload

  -- ── Sync tracking ──
  sync_status     text not null default 'pending',  -- pending | synced | error
  synced_at       timestamptz,
  sync_error      text,

  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists quotes_status_idx        on public.quotes (status);
create index if not exists quotes_quote_tsg_id_idx   on public.quotes (quote_tsg_id);
create index if not exists quotes_customer_email_idx on public.quotes (customer_email);
create index if not exists quotes_created_at_idx     on public.quotes (created_at desc);

drop trigger if exists trg_quotes_updated_at on public.quotes;
create trigger trg_quotes_updated_at
  before update on public.quotes
  for each row execute function public.set_updated_at();

-- ── Row Level Security ──
alter table public.quotes enable row level security;

-- PROTOTYPE policy: the admin panel uses a mock login (not Supabase Auth), so
-- the browser talks to the DB with the anon key. This grants anon full access.
-- Fine for local/prototype use.
drop policy if exists "anon manage quotes" on public.quotes;
create policy "anon manage quotes"
  on public.quotes for all
  to anon
  using (true)
  with check (true);

-- ── PRODUCTION hardening (once real Supabase Auth is wired) ──
-- Replace the policy above with:
--
--   drop policy "anon manage quotes" on public.quotes;
--   create policy "authenticated manage quotes"
--     on public.quotes for all
--     to authenticated using (true) with check (true);
