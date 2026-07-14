import { useEffect, useState } from 'react'
import { ROLES, STATUSES } from './users'
import { Icon } from '../../components/admin/icons'

// Build the initial form from a user (edit) or defaults (create). The modal is
// keyed by user id in the parent, so it remounts per open and this runs fresh.
const initialForm = (user) =>
  user
    ? { name: user.name, email: user.email, password: '', role: user.role, status: user.status }
    : { name: '', email: '', password: '', role: 'customer', status: 'active' }

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400'

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="block mb-1 text-sm font-medium text-gray-700">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-gray-400">{hint}</span>}
    </label>
  )
}

// Create/edit dialog. Pass `user` to edit, or null/undefined to create.
export default function UserFormModal({ user, onClose, onSubmit }) {
  const isEdit = Boolean(user)
  const [form, setForm] = useState(() => initialForm(user))
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  // Close on Escape for keyboard users.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.name.trim()) return setError('Name is required.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError('Enter a valid email address.')
    if (!isEdit && form.password.length < 8) return setError('Password must be at least 8 characters.')
    if (isEdit && form.password && form.password.length < 8)
      return setError('New password must be at least 8 characters.')

    setSaving(true)
    try {
      await onSubmit(form)
      onClose()
    } catch (err) {
      setError(err.message || 'Something went wrong.')
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden />

      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-lg bg-white rounded-2xl border border-gray-200 shadow-xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">{isEdit ? 'Edit user' : 'Add user'}</h2>
            <p className="text-xs text-gray-500">
              {isEdit ? 'Update the account details below.' : 'Create a new account and access token.'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 -mr-2 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-100"
            aria-label="Close"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <Field label="Full name">
            <input className={inputClass} value={form.name} onChange={set('name')} placeholder="Jane Doe" autoFocus />
          </Field>

          <Field label="Email">
            <input
              className={inputClass}
              type="email"
              value={form.email}
              onChange={set('email')}
              placeholder="jane@example.com"
            />
          </Field>

          <Field
            label={isEdit ? 'New password' : 'Password'}
            hint={isEdit ? 'Leave blank to keep the current password.' : 'At least 8 characters.'}
          >
            <input
              className={inputClass}
              type="password"
              value={form.password}
              onChange={set('password')}
              placeholder={isEdit ? '••••••••' : ''}
              autoComplete="new-password"
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Role">
              <select className={inputClass} value={form.role} onChange={set('role')}>
                {ROLES.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Status">
              <select className={inputClass} value={form.status} onChange={set('status')}>
                {STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-600">{error}</p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-sm font-semibold text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 disabled:opacity-60 text-white text-sm font-semibold px-5 py-2 transition-colors"
            >
              {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Create user'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
