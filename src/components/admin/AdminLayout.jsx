import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import adminLogo from '../../assets/images/imagologo.webp'
import { Icon } from './icons'

// Single source of truth for the admin sidebar. Every admin page shares this
// layout, so adding a page is just adding an entry here plus a nested route.
export const ADMIN_NAV = [
  { to: '/admin/users', label: 'Users', icon: 'users' },
  { to: '/admin/pages', label: 'Landing Pages', icon: 'layers' },
  { to: '/admin/orders', label: 'Orders', icon: 'box' },
  { to: '/admin/quotes', label: 'Quotes', icon: 'chat' },
  { to: '/admin/settings', label: 'Settings', icon: 'settings' },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const initials = (user?.name ?? 'A').charAt(0).toUpperCase()

  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-900">
      {/* ── Mobile overlay ── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`fixed z-40 inset-y-0 left-0 w-64 shrink-0 flex flex-col bg-brand-700 text-white transition-transform duration-200 md:static md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 flex items-center gap-2.5 px-5 border-b border-white/10">
          <img src={adminLogo} alt="TSG" className="h-8 rounded bg-white/95 p-1" />
          <div className="leading-tight">
            <p className="font-bold text-sm">The Spanish Group</p>
            <p className="text-[11px] text-white/60">Admin Console</p>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {ADMIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-white text-brand-700 shadow-sm'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon name={item.icon} className="h-5 w-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-white/10">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="h-9 w-9 shrink-0 rounded-full bg-white/15 flex items-center justify-center text-sm font-bold">
              {initials}
            </div>
            <div className="min-w-0 leading-tight">
              <p className="text-sm font-semibold truncate">{user?.name ?? 'Admin'}</p>
              <p className="text-[11px] text-white/55 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="mt-1 w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-white/75 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Icon name="logout" className="h-5 w-5" />
            Log out
          </button>
        </div>
      </aside>

      {/* ── Main column ── */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 flex items-center justify-between px-4 sm:px-6 bg-white border-b border-gray-200">
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 -ml-2 text-gray-600 hover:text-brand-600"
            aria-label="Open menu"
          >
            <Icon name="menu" className="h-6 w-6" />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block leading-tight">
              <p className="text-sm font-semibold">{user?.name}</p>
              <p className="text-xs text-gray-500">{user?.role ?? 'Administrator'}</p>
            </div>
            <div className="h-9 w-9 rounded-full bg-brand-500 text-white flex items-center justify-center text-sm font-bold">
              {initials}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-8xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
