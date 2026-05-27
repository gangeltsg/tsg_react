import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function Header() {
  const { t, toggleLang, lang } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1">
              <span className="text-xl font-black text-navy-900">The</span>
              <span className="text-xl font-black text-brand-500">Spanish</span>
              <span className="text-xl font-black text-navy-900">Group</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-brand-500 transition-colors">
              {t('nav.home')}
            </a>
            <a href="#services" className="text-sm font-medium text-gray-700 hover:text-brand-500 transition-colors">
              {t('nav.certifiedTranslations')}
            </a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-brand-500 transition-colors">
              {t('nav.cities')}
            </a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-brand-500 transition-colors">
              {t('nav.pricing')}
            </a>
          </nav>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${t('nav.phone')}`}
              className="flex items-center gap-1.5 text-sm font-semibold text-green-600 hover:text-green-700"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
              </svg>
              {t('nav.phone')}
            </a>
            <button
              onClick={toggleLang}
              className="px-3 py-1.5 text-xs font-semibold border-2 border-brand-500 text-brand-500 rounded-full hover:bg-brand-50 transition-colors"
            >
              {t('nav.langSwitch')}
            </button>
            <a
              href="#hero-form"
              className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold rounded-md transition-colors"
            >
              {t('nav.getQuote')}
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleLang}
              className="px-2 py-1 text-xs font-semibold border border-brand-500 text-brand-500 rounded-full"
            >
              {t('nav.langSwitch')}
            </button>
            <button
              className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 pb-4 space-y-3 pt-3">
          <a href="#" className="block py-2 text-sm font-medium text-gray-700" onClick={() => setMenuOpen(false)}>
            {t('nav.home')}
          </a>
          <a href="#services" className="block py-2 text-sm font-medium text-gray-700" onClick={() => setMenuOpen(false)}>
            {t('nav.certifiedTranslations')}
          </a>
          <a href="#" className="block py-2 text-sm font-medium text-gray-700" onClick={() => setMenuOpen(false)}>
            {t('nav.cities')}
          </a>
          <a href="#" className="block py-2 text-sm font-medium text-gray-700" onClick={() => setMenuOpen(false)}>
            {t('nav.pricing')}
          </a>
          <a
            href={`tel:${t('nav.phone')}`}
            className="flex items-center gap-2 py-2 text-sm font-semibold text-green-600"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
            </svg>
            {t('nav.phone')}
          </a>
          <a
            href="#hero-form"
            className="block w-full text-center px-4 py-2.5 bg-brand-500 text-white text-sm font-semibold rounded-md"
            onClick={() => setMenuOpen(false)}
          >
            {t('nav.getQuote')}
          </a>
        </div>
      )}
    </header>
  )
}
