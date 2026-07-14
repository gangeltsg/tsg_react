// Config options + Supabase data access for application users.
import { requireSupabase } from '../../lib/supabase'
import { hashPassword, verifyPassword, signJwt } from '../../lib/crypto'

const TABLE = 'users'

// Never selected into the UI — password_hash stays server-side.
const COLUMNS = 'id, name, email, role, status, user_token, created_at, updated_at'

export const ROLES = [
  { value: 'administrator', label: 'Administrator', badge: 'bg-brand-50 text-brand-700' },
  { value: 'editor', label: 'Editor', badge: 'bg-indigo-50 text-indigo-600' },
  { value: 'customer', label: 'Customer', badge: 'bg-gray-100 text-gray-600' },
]

export const STATUSES = [
  { value: 'active', label: 'Active', badge: 'bg-green-50 text-green-600' },
  { value: 'invited', label: 'Invited', badge: 'bg-amber-50 text-amber-600' },
  { value: 'suspended', label: 'Suspended', badge: 'bg-red-50 text-red-500' },
]

export const roleMeta = (v) => ROLES.find((r) => r.value === v) ?? ROLES[2]
export const statusMeta = (v) => STATUSES.find((s) => s.value === v) ?? STATUSES[0]

// The JWT claims we embed for a user. Kept in one place so create/regenerate
// stay in sync.
const claimsFor = (user) => ({
  sub: user.id,
  email: user.email,
  name: user.name,
  role: user.role,
})

// List all users for the admin panel, newest first.
export async function listUsers() {
  const { data, error } = await requireSupabase()
    .from(TABLE)
    .select(COLUMNS)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

// Create a user: hash the password, insert, then mint a JWT now that we have an
// id and persist it back to the row (mirrors the insert-then-update flow in
// lib/orders.js).
export async function createUser(input) {
  const db = requireSupabase()

  const payload = {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    role: input.role || 'customer',
    status: input.status || 'active',
    password_hash: await hashPassword(input.password),
  }

  const { data: row, error } = await db.from(TABLE).insert(payload).select(COLUMNS).single()
  if (error) throw error

  const token = await signJwt(claimsFor(row))
  const { data: updated, error: tokenError } = await db
    .from(TABLE)
    .update({ user_token: token })
    .eq('id', row.id)
    .select(COLUMNS)
    .single()
  if (tokenError) throw tokenError
  return updated
}

// Update editable fields. Password is only re-hashed when a new one is given;
// the token is refreshed when identity/role claims change so it never drifts.
export async function updateUser(id, input) {
  const db = requireSupabase()

  const payload = {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    role: input.role,
    status: input.status,
  }
  if (input.password) payload.password_hash = await hashPassword(input.password)

  payload.user_token = await signJwt(claimsFor({ id, ...payload }))

  const { data, error } = await db
    .from(TABLE)
    .update(payload)
    .eq('id', id)
    .select(COLUMNS)
    .single()
  if (error) throw error
  return data
}

// Mint a fresh JWT for an existing user (e.g. to revoke the old one).
export async function regenerateToken(user) {
  const db = requireSupabase()
  const token = await signJwt(claimsFor(user))
  const { data, error } = await db
    .from(TABLE)
    .update({ user_token: token })
    .eq('id', user.id)
    .select(COLUMNS)
    .single()
  if (error) throw error
  return data
}

export async function deleteUser(id) {
  const { error } = await requireSupabase().from(TABLE).delete().eq('id', id)
  if (error) throw error
}

// Verify credentials for login. Returns { ok: true, user } on success, or
// { ok: false, code } where code is one of: invalid_credentials | suspended |
// invited. Throws only on unexpected/network errors so callers can distinguish
// "wrong password" from "the request failed". password_hash never leaves here.
export async function authenticateUser(email, password) {
  const db = requireSupabase()
  const normalized = email.trim().toLowerCase()

  const { data, error } = await db
    .from(TABLE)
    .select(`${COLUMNS}, password_hash`)
    .eq('email', normalized)
    .maybeSingle()
  if (error) throw error

  // Verify even when the user is missing (fixed-shape work) to avoid leaking,
  // via timing, whether the email exists.
  const ok = await verifyPassword(password, data?.password_hash ?? '')
  if (!data || !ok) return { ok: false, code: 'invalid_credentials' }

  if (data.status === 'suspended') return { ok: false, code: 'suspended' }
  if (data.status === 'invited') return { ok: false, code: 'invited' }

  // Strip password_hash before returning the session user.
  const user = { ...data }
  delete user.password_hash
  return { ok: true, user }
}
