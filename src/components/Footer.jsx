import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import logo from '../assets/images/logo.webp'

const NAV_LINKS = [
  { label: (t) => t('nav.home'),            to: '/' },
  { label: () => 'Los Angeles',              to: '/los-angeles' },
  { label: (t) => t('nav.certifiedTranslations'), href: '/#services' },
  { label: (t) => t('nav.getQuote'),         to: '/quote' },
  { label: () => 'New Order',               to: '/order' },
  { label: (t) => t('nav.pricing'),          href: '/#faq' },
]

const SocialLinks = [
  {
    name: 'Facebook',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    name: 'Twitter / X',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-2.47 12.31 12.31 0 00-7.6 0A4.83 4.83 0 014.41 6.69 26.47 26.47 0 003 12a26.47 26.47 0 001.41 5.31 4.83 4.83 0 003.77 2.47 12.31 12.31 0 007.6 0 4.83 4.83 0 003.77-2.47A26.47 26.47 0 0021 12a26.47 26.47 0 00-1.41-5.31zM10 15V9l5 3-5 3z" />
      </svg>
    ),
  },
]

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 py-12">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-4">
            <div className="leading-none">
              <img
                src={logo}
                alt="Certified Translations Near Me"
                className="h-14 w-auto"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Professional certified translation services in 120+ languages. Fast, accurate, and guaranteed acceptance.
            </p>
            {/* ATA Badge */}
            <div className="flex items-center gap-2 bg-navy-800 rounded-lg px-3 py-2 w-fit">
              <div className="w-8 h-8 bg-brand-500 rounded-full flex items-center justify-center">
                <span className="text-white font-black text-xs">ATA</span>
              </div>
              <span className="text-xs text-gray-300 font-medium">{t('footer.certText')}</span>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-bold text-white">{t('footer.letsSocial')}</h4>
            <div className="flex flex-wrap gap-3">
              {SocialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-9 h-9 rounded-full bg-navy-800 hover:bg-brand-500 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <a
              href={`tel:${t('nav.phone')}`}
              className="flex items-center gap-2 text-sm text-gray-300 hover:text-brand-500 transition-colors"
            >
              <svg className="w-4 h-4 text-brand-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
              </svg>
              {t('nav.phone')}
            </a>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="font-bold text-white">{t('footer.siteNavigation')}</h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {NAV_LINKS.map((link, i) => (
                <li key={i}>
                  {link.to ? (
                    <Link
                      to={link.to}
                      className="text-sm text-gray-400 hover:text-brand-500 transition-colors"
                    >
                      {link.label(t)}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-brand-500 transition-colors"
                    >
                      {link.label(t)}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-navy-800 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">{t('footer.legal')}</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-500 text-xs hover:text-brand-500 transition-colors">
              {t('footer.privacy')}
            </a>
            <a href="#" className="text-gray-500 text-xs hover:text-brand-500 transition-colors">
              {t('footer.terms')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
