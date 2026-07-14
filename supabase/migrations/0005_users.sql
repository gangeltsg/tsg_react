-- Application users for the admin console (authentication + role management).
-- Passwords are stored as PBKDF2 hashes (never plaintext) computed client-side
-- in src/lib/crypto.js; `user_token` holds an HS256 JWT minted for the user.
-- Run this in Supabase → SQL Editor (or via the Supabase CLI).

create extension if not exists "pgcrypto";

-- Keep updated_at current on every write. Defined in 0001/0002; re-declared here
-- with `create or replace` so this migration is safe to run standalone.
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.users (
  id             uuid primary key default gen_random_uuid(),

  -- ── Identity ──
  name           text not null,
  email          text not null unique,
  password_hash  text not null,        -- pbkdf2$iterations$salt$hash (see lib/crypto.js)

  -- ── Access control ──
  role           text not null default 'customer'
                   check (role in ('administrator', 'editor', 'customer')),
  status         text not null default 'active'
                   check (status in ('active', 'invited', 'suspended')),

  -- ── Auth token ── (HS256 JWT minted for the user; used as a bearer token)
  user_token     text,

  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- Case-insensitive uniqueness on email (belt-and-suspenders alongside the
-- app lowercasing before insert).
create unique index if not exists users_email_lower_idx on public.users (lower(email));
create index if not exists users_role_idx       on public.users (role);
create index if not exists users_status_idx      on public.users (status);
create index if not exists users_created_at_idx  on public.users (created_at desc);

drop trigger if exists trg_users_updated_at on public.users;
create trigger trg_users_updated_at
  before update on public.users
  for each row execute function public.set_updated_at();

-- ── Row Level Security ──
alter table public.users enable row level security;

-- PROTOTYPE policy: the admin panel uses a mock/local login (not Supabase Auth),
-- so the browser talks to the DB with the anon key. This grants anon full access.
-- Fine for local/prototype use.
drop policy if exists "anon manage users" on public.users;
create policy "anon manage users"
  on public.users for all
  to anon
  using (true)
  with check (true);

-- ── PRODUCTION hardening (once real Supabase Auth is wired) ──
-- Replace the policy above with role-scoped policies, e.g.:
--
--   drop policy "anon manage users" on public.users;
--   create policy "authenticated read users"
--     on public.users for select to authenticated using (true);
--   create policy "admins manage users"
--     on public.users for all to authenticated
--     using (auth.jwt() ->> 'role' = 'administrator')
--     with check (auth.jwt() ->> 'role' = 'administrator');
--
-- and never expose `password_hash` to the client (use a view or column grants).
