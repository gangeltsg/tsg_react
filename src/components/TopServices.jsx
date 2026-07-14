import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

const SERVICE_ICONS = [
  // Certified translation - document with checkmark
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" key="cert">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>,
  // Business - building
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" key="biz">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>,
  // Legal - scales
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" key="legal">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
  </svg>,
  // Languages - globe
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" key="globe">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
]

export default function TopServices() {
  const { t } = useLanguage()
  const items = t('services.items')

  return (
    <section id="services" className="bg-white py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-brand-500 text-sm font-semibold uppercase tracking-widest mb-2">What we offer</p>
          <h2 className="text-3xl sm:text-4xl font-black text-navy-900">{t('services.title')}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.isArray(items) && items.map((service, i) => (
            <div
              key={i}
              className="group bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-lg hover:border-brand-500 transition-all duration-300 flex flex-col"
            >
              <div className="w-16 h-16 rounded-xl bg-brand-100 flex items-center justify-center mb-4 group-hover:bg-brand-500 transition-colors">
                <span className="text-brand-500 group-hover:text-white transition-colors">
                  {SERVICE_ICONS[i]}
                </span>
              </div>
              <h3 className="font-bold text-navy-900 text-base mb-2">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed flex-1">{service.description}</p>
              <Link
                to="/order"
                className="inline-flex items-center gap-1 text-brand-500 text-sm font-semibold mt-4 hover:text-brand-600 transition-colors"
              >
                Learn more
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
