import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { listPublishedPages } from '../pages/admin/landingPages'
import { isSupabaseConfigured } from '../lib/supabase'
import imagoLogo from '../assets/images/imagologo.webp'

const navLinks = [
  { to: '/', label: (t) => t('nav.home'), end: true },
  { dropdown: true, label: (t) => t('nav.services') },
  { to: '/los-angeles', label: () => 'Los Angeles' },
  { href: '/#services', label: (t) => t('nav.certifiedTranslations') },
  { href: '/#faq', label: (t) => t('nav.cities') },
  { href: '/#faq', label: (t) => t('nav.pricing') },
]

export default function Header() {
  const { t, toggleLang } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [landings, setLandings] = useState([])

  // Published landing pages that fill the "Services" dropdown.
  useEffect(() => {
    if (!isSupabaseConfigured) return
    let active = true
    listPublishedPages()
      .then((rows) => { if (active) setLandings(rows) })
      .catch(() => { if (active) setLandings([]) })
    return () => { active = false }
  }, [])

  return (
    <header className="sticky top-0 z-50 shadow-sm">

      {/* ── Top utility bar ── */}
      <div className="bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          {/* Phone */}
          <a
            href={`tel:${t('nav.phone')}`}
            className="flex items-center gap-1.5 text-xs font-medium text-brand-400 hover:text-white transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
            </svg>
            {t('nav.phone')}
          </a>

          {/* Right: lang + page builder + login */}
          <div className="flex items-center divide-x divide-white/20">
            <button
              onClick={toggleLang}
              className="pr-3 text-xs font-medium text-gray-300 hover:text-white transition-colors"
            >
              {t('nav.langSwitch')}
            </button>
            <Link
              to="/page-builder"
              className="px-3 text-xs font-medium text-brand-400 hover:text-white transition-colors"
            >
              Page Builder
            </Link>
            <Link
              to="/login"
              className="pl-3 text-xs font-medium text-gray-300 hover:text-white transition-colors"
            >
              Log in
            </Link>
          </div>
        </div>
      </div>

      {/* ── Main nav bar ── */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center shrink-0">
              <img
                src={imagoLogo}
                alt="Certified Translations Near Me"
                className="h-16 w-auto"
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map(({ to, href, label, end, dropdown }) => {
                if (dropdown) {
                  return (
                    <div key="landings-dropdown" className="relative group">
                      <button
                        type="button"
                        className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-navy-900 hover:bg-gray-50 group-hover:text-brand-500 transition-colors"
                      >
                        {label(t)}
                        <svg className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {/* pt-2 keeps a continuous hover bridge to the panel */}
                      <div className="absolute left-0 top-full pt-2 hidden group-hover:block group-focus-within:block min-w-[240px] z-50">
                        <div className="rounded-lg border border-gray-100 bg-white shadow-lg py-2 max-h-96 overflow-y-auto">
                          {landings.length === 0 ? (
                            <p className="px-4 py-2 text-sm text-gray-400">No published pages yet</p>
                          ) : (
                            landings.map((p) => (
                              <Link
                                key={p.slug}
                                to={`/p/${p.slug}`}
                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-brand-500 transition-colors"
                              >
                                {p.title}
                              </Link>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  )
                }
                return to ? (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-brand-500 bg-brand-50'
                          : 'text-gray-600 hover:text-navy-900 hover:bg-gray-50'
                      }`
                    }
                  >
                    {label(t)}
                  </NavLink>
                ) : (
                  <a
                    key={href}
                    href={href}
                    className="px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-navy-900 hover:bg-gray-50 transition-colors"
                  >
                    {label(t)}
                  </a>
                )
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-2">
              <Link
                to="/quote"
                className="px-4 py-2 text-sm font-semibold text-brand-500 border border-brand-500 rounded-lg hover:bg-brand-50 transition-colors"
              >
                {t('nav.getQuote')}
              </Link>
              <Link
                to="/order"
                className="flex items-center gap-1.5 px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                New Order
              </Link>
            </div>

            {/* Mobile: order btn + hamburger */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                to="/order"
                className="flex items-center gap-1 px-3 py-1.5 bg-brand-500 text-white text-xs font-semibold rounded-lg"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                New Order
              </Link>
              <button
                className="p-2 rounded-md text-gray-500 hover:bg-gray-100 transition-colors"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {menuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-4 space-y-0.5">
          {navLinks.map(({ to, href, label, end, dropdown }) => {
            if (dropdown) {
              return (
                <div key="landings-dropdown-mobile">
                  <p className="px-3 pt-2 pb-1 text-xs font-bold uppercase tracking-wider text-gray-400">
                    {label(t)}
                  </p>
                  {landings.length === 0 ? (
                    <p className="px-3 py-2 text-sm text-gray-400">No published pages yet</p>
                  ) : (
                    landings.map((p) => (
                      <Link
                        key={p.slug}
                        to={`/p/${p.slug}`}
                        onClick={() => setMenuOpen(false)}
                        className="block px-3 py-2.5 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        {p.title}
                      </Link>
                    ))
                  )}
                </div>
              )
            }
            return to ? (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive ? 'text-brand-500 bg-brand-50' : 'text-gray-700 hover:bg-gray-50'
                  }`
                }
              >
                {label(t)}
              </NavLink>
            ) : (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2.5 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {label(t)}
              </a>
            )
          })}
          <div className="pt-2 border-t border-gray-100 mt-2 flex flex-col gap-2">
            <Link
              to="/quote"
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center px-4 py-2.5 border border-brand-500 text-brand-500 text-sm font-semibold rounded-lg"
            >
              {t('nav.getQuote')}
            </Link>
            <Link
              to="/order"
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center px-4 py-2.5 bg-brand-500 text-white text-sm font-semibold rounded-lg"
            >
              New Order
            </Link>
          </div>
        </div>
      )}

    </header>
  )
}
