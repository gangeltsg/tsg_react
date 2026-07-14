import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { PageHeader, Card, Badge, StatCard, SearchInput, EmptyState } from '../../components/admin/ui'
import { Icon } from '../../components/admin/icons'
import { isSupabaseConfigured } from '../../lib/supabase'
import {
  ROLES,
  roleMeta,
  statusMeta,
  listUsers,
  createUser,
  updateUser,
  deleteUser,
  regenerateToken,
} from './users'
import UserFormModal from './UserFormModal'

const ROLE_FILTERS = [{ value: 'all', label: 'All' }, ...ROLES]

export default function UsersPage() {
  const queryClient = useQueryClient()
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [modal, setModal] = useState(null) // null | { user } | { user: null } (create)
  const [actionError, setActionError] = useState('')

  const {
    data: users = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['users'],
    queryFn: listUsers,
    enabled: isSupabaseConfigured,
  })

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['users'] })

  const createMut = useMutation({ mutationFn: createUser, onSuccess: invalidate })
  const updateMut = useMutation({
    mutationFn: ({ id, values }) => updateUser(id, values),
    onSuccess: invalidate,
  })
  const deleteMut = useMutation({ mutationFn: deleteUser, onSuccess: invalidate })
  const tokenMut = useMutation({ mutationFn: regenerateToken, onSuccess: invalidate })

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return users.filter((u) => {
      const matchesRole = roleFilter === 'all' || u.role === roleFilter
      const matchesQuery =
        !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      return matchesRole && matchesQuery
    })
  }, [users, query, roleFilter])

  const stats = useMemo(
    () => [
      { label: 'Total users', value: users.length },
      { label: 'Administrators', value: users.filter((u) => u.role === 'administrator').length },
      { label: 'Active', value: users.filter((u) => u.status === 'active').length },
      { label: 'Suspended', value: users.filter((u) => u.status === 'suspended').length },
    ],
    [users],
  )

  const handleSubmit = async (values) => {
    setActionError('')
    if (modal?.user) {
      await updateMut.mutateAsync({ id: modal.user.id, values })
    } else {
      await createMut.mutateAsync(values)
    }
  }

  const handleDelete = async (user) => {
    if (!window.confirm(`Delete “${user.name}”? This cannot be undone.`)) return
    setActionError('')
    try {
      await deleteMut.mutateAsync(user.id)
    } catch (err) {
      setActionError(`Delete failed: ${err.message}`)
    }
  }

  const handleRegenerate = async (user) => {
    if (!window.confirm(`Regenerate the access token for “${user.name}”? The old token stops working.`)) return
    setActionError('')
    try {
      await tokenMut.mutateAsync(user)
    } catch (err) {
      setActionError(`Couldn’t regenerate token: ${err.message}`)
    }
  }

  return (
    <>
      <PageHeader title="Users" subtitle="Manage administrators, editors and customers.">
        <button
          onClick={() => setModal({ user: null })}
          disabled={!isSupabaseConfigured}
          className="inline-flex items-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white text-sm font-semibold px-5 py-2 transition-colors"
        >
          <Icon name="plus" className="h-4 w-4" />
          Add user
        </button>
      </PageHeader>

      {!isSupabaseConfigured && (
        <Notice>Supabase is not configured — set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to manage users.</Notice>
      )}
      {isError && <Notice>Couldn’t load users: {error.message}</Notice>}
      {actionError && <Notice>{actionError}</Notice>}

      {isSupabaseConfigured && (
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex flex-wrap gap-2">
          {ROLE_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setRoleFilter(f.value)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                roleFilter === f.value
                  ? 'bg-brand-500 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <SearchInput value={query} onChange={setQuery} placeholder="Search users…" />
      </div>

      {isLoading ? (
        <p className="text-sm text-gray-500">Loading users…</p>
      ) : rows.length === 0 ? (
        <EmptyState
          title="No users found"
          hint={users.length === 0 ? 'Add your first user to get started.' : 'Try a different search or filter.'}
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b border-gray-100">
                  <th className="px-5 py-3 font-medium">Name</th>
                  <th className="px-5 py-3 font-medium">Email</th>
                  <th className="px-5 py-3 font-medium">Role</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Token</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((u) => (
                  <tr key={u.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold">
                          {(u.name || '?').charAt(0).toUpperCase()}
                        </div>
                        <span className="font-semibold text-gray-800">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-gray-600">{u.email}</td>
                    <td className="px-5 py-3">
                      <Badge tone={roleMeta(u.role).badge}>{roleMeta(u.role).label}</Badge>
                    </td>
                    <td className="px-5 py-3">
                      <Badge tone={statusMeta(u.status).badge}>{statusMeta(u.status).label}</Badge>
                    </td>
                    <td className="px-5 py-3">
                      <TokenCell token={u.user_token} />
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <IconButton title="Edit" name="edit" onClick={() => setModal({ user: u })} />
                        <IconButton title="Regenerate token" name="key" onClick={() => handleRegenerate(u)} />
                        <IconButton title="Delete" name="trash" danger onClick={() => handleDelete(u)} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {modal && (
        <UserFormModal
          key={modal.user?.id ?? 'new'}
          user={modal.user}
          onClose={() => setModal(null)}
          onSubmit={handleSubmit}
        />
      )}
    </>
  )
}

// Truncated JWT with a copy-to-clipboard button.
function TokenCell({ token }) {
  const [copied, setCopied] = useState(false)
  if (!token) return <span className="text-gray-300">—</span>

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(token)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard blocked — no-op */
    }
  }

  return (
    <button
      onClick={copy}
      title="Copy token"
      className="inline-flex items-center gap-1.5 font-mono text-xs text-gray-500 hover:text-brand-600"
    >
      <span className="max-w-[7rem] truncate">{token.slice(0, 16)}…</span>
      <Icon name={copied ? 'check' : 'copy'} className="h-3.5 w-3.5" />
    </button>
  )
}

function IconButton({ name, title, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      title={title}
      aria-label={title}
      className={`p-2 rounded-lg text-gray-500 hover:bg-gray-100 ${
        danger ? 'hover:text-red-500' : 'hover:text-brand-600'
      }`}
    >
      <Icon name={name} className="h-4 w-4" />
    </button>
  )
}

function Notice({ children }) {
  return (
    <div className="mb-4 rounded-lg bg-amber-50 border border-amber-200 px-4 py-2.5 text-sm text-amber-700">
      {children}
    </div>
  )
}
