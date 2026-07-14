import { createContext, useContext, useState } from 'react'
import { isSupabaseConfigured } from '../lib/supabase'
import { authenticateUser } from '../pages/admin/users'

// ── Mock credentials ──
// Used only when Supabase is NOT configured, so local prototyping/demo still
// works without a database. Once VITE_SUPABASE_* are set, login authenticates
// against the public.users table instead.
const MOCK_USER = {
  email: 'admin@tsg.org',
  password: 'admin123',
  name: 'Admin',
  role: 'administrator',
}

const STORAGE_KEY = 'tsg_auth_user'

// Human-readable messages per failure code returned by authenticateUser().
const AUTH_MESSAGES = {
  invalid_credentials: 'Invalid email or password.',
  suspended: 'Your account has been suspended. Contact an administrator.',
  invited: 'Your account hasn’t been activated yet. Ask an administrator to activate it.',
}

export const AuthContext = createContext()

function loadStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadStoredUser)

  const persist = (sessionUser) => {
    setUser(sessionUser)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionUser))
  }

  // Async. Returns { ok: true } or { ok: false, message } — never throws.
  const login = async (email, password) => {
    // Fallback path: no Supabase configured → mock credentials.
    if (!isSupabaseConfigured) {
      const emailMatches = email.trim().toLowerCase() === MOCK_USER.email
      if (!emailMatches || password !== MOCK_USER.password) {
        return { ok: false, message: 'Invalid email or password.' }
      }
      persist({ email: MOCK_USER.email, name: MOCK_USER.name, role: MOCK_USER.role })
      return { ok: true }
    }

    // Supabase-backed authentication.
    try {
      const result = await authenticateUser(email, password)
      if (!result.ok) {
        return { ok: false, message: AUTH_MESSAGES[result.code] ?? 'Unable to sign in.' }
      }
      persist({
        id: result.user.id,
        name: result.user.name,
        email: result.user.email,
        role: result.user.role,
        token: result.user.user_token,
      })
      return { ok: true }
    } catch (err) {
      // Network / unexpected DB errors land here.
      return { ok: false, message: err.message || 'Sign-in failed. Please try again.' }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
