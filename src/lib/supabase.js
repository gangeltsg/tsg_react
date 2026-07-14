import { createClient } from '@supabase/supabase-js'

// Browser-safe: the anon key is meant to be public and is guarded by
// Row Level Security policies on the database side.
const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(url && anonKey)

// Null when env vars are missing so the app still builds; data functions
// throw a clear error if used without configuration.
export const supabase = isSupabaseConfigured ? createClient(url, anonKey) : null

export function requireSupabase() {
  if (!supabase) {
    throw new Error(
      'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local',
    )
  }
  return supabase
}
