-- Landing pages built with /admin/builder and served at /p/:slug.
-- Run this in Supabase → SQL Editor (or via the Supabase CLI).

create extension if not exists "pgcrypto";

create table if not exists public.landing_pages (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  slug        text not null unique,
  language    text not null default 'en',
  status      text not null default 'draft',   -- draft | published | archived
  components  jsonb not null default '[]'::jsonb,  -- ordered block keys
  content     jsonb not null default '{}'::jsonb,  -- { "hero.title": "…" }
  config      jsonb not null default '{}'::jsonb,  -- { "trustBar": { showMap: true } }
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists landing_pages_status_idx on public.landing_pages (status);

-- Keep updated_at current on every write.
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_landing_pages_updated_at on public.landing_pages;
create trigger trg_landing_pages_updated_at
  before update on public.landing_pages
  for each row execute function public.set_updated_at();

-- ── Row Level Security ──
alter table public.landing_pages enable row level security;

-- PROTOTYPE policy: the builder uses a mock login (not Supabase Auth), so the
-- browser talks to the DB with the anon key for both reading and writing.
-- This grants anon full access. Fine for local/prototype use.
drop policy if exists "anon manage landing_pages" on public.landing_pages;
create policy "anon manage landing_pages"
  on public.landing_pages for all
  to anon
  using (true)
  with check (true);

-- ── PRODUCTION hardening (recommended once real Supabase Auth is wired) ──
-- Replace the policy above with these two:
--
--   drop policy "anon manage landing_pages" on public.landing_pages;
--
--   -- Anyone can read only published pages (for the public /p/:slug route)
--   create policy "public read published"
--     on public.landing_pages for select
--     to anon using (status = 'published');
--
--   -- Only signed-in users can create/update/delete
--   create policy "authenticated manage"
--     on public.landing_pages for all
--     to authenticated using (true) with check (true);
