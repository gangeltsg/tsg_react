// Browser-side password hashing (PBKDF2) and JWT (HS256) signing via Web Crypto.
//
// NOTE: In this prototype the admin panel talks to Supabase with the anon key,
// so hashing and signing happen in the browser. For production, move both to a
// server (e.g. a Supabase Edge Function) so the JWT secret never ships to the
// client and password_hash is never exposed. Everything here uses the standard
// Web Crypto API — no dependencies.

const enc = new TextEncoder()

// The signing secret. In the browser this is only as safe as the bundle, so
// treat tokens minted here as prototype-grade. Override via .env.local.
const JWT_SECRET = import.meta.env.VITE_JWT_SECRET || 'tsg-dev-secret-change-me'

const PBKDF2_ITERATIONS = 100_000

// ── helpers ──────────────────────────────────────────────────────────────
function toHex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

function fromHex(hex) {
  const out = new Uint8Array(hex.length / 2)
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16)
  return out
}

function bufToBase64Url(buf) {
  let bin = ''
  for (const b of new Uint8Array(buf)) bin += String.fromCharCode(b)
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function jsonToBase64Url(obj) {
  return bufToBase64Url(enc.encode(JSON.stringify(obj)))
}

// ── password hashing (PBKDF2-SHA256) ───────────────────────────────────────
async function derive(password, salt, iterations) {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    keyMaterial,
    256,
  )
  return new Uint8Array(bits)
}

// Returns a self-describing string: `pbkdf2$<iterations>$<saltHex>$<hashHex>`.
export async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const hash = await derive(password, salt, PBKDF2_ITERATIONS)
  return `pbkdf2$${PBKDF2_ITERATIONS}$${toHex(salt)}$${toHex(hash)}`
}

// Constant-time-ish comparison of a candidate password against a stored hash.
export async function verifyPassword(password, stored) {
  try {
    const [scheme, iterations, saltHex, hashHex] = String(stored).split('$')
    if (scheme !== 'pbkdf2') return false
    const hash = await derive(password, fromHex(saltHex), Number(iterations))
    return toHex(hash) === hashHex
  } catch {
    return false
  }
}

// ── JWT (HS256) ────────────────────────────────────────────────────────────
// Mints a signed token. `payload` claims are merged over `iat`/`exp`.
export async function signJwt(payload, { expiresInSeconds = 60 * 60 * 24 * 7 } = {}) {
  const now = Math.floor(Date.now() / 1000)
  const header = { alg: 'HS256', typ: 'JWT' }
  const body = { iat: now, exp: now + expiresInSeconds, ...payload }
  const signingInput = `${jsonToBase64Url(header)}.${jsonToBase64Url(body)}`

  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(JWT_SECRET),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, enc.encode(signingInput))
  return `${signingInput}.${bufToBase64Url(signature)}`
}
