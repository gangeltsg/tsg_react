import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function AboutSection() {
  const { t } = useLanguage()

  return (
    <section className="bg-gray-50 py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left content */}
          <div className="space-y-5">
            <p className="text-brand-500 text-sm font-semibold uppercase tracking-widest">About Us</p>
            <h2 className="text-3xl sm:text-4xl font-black text-navy-900 leading-tight">
              {t('about.title')}
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              {t('about.description1')}
            </p>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              {t('about.description2')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                to="/quote"
                className="inline-flex items-center justify-center px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-md transition-colors text-sm"
              >
                {t('about.btn1')}
              </Link>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-brand-500 text-brand-500 hover:bg-brand-50 font-semibold rounded-md transition-colors text-sm"
              >
                {t('about.btn2')}
              </a>
            </div>
          </div>

          {/* Right form */}
          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-brand-500 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="font-bold text-navy-900 text-lg">{t('about.form.title')}</h3>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                    {t('about.form.firstName')}
                  </label>
                  <input
                    type="text"
                    placeholder={t('about.form.firstName')}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                    {t('about.form.lastName')}
                  </label>
                  <input
                    type="text"
                    placeholder={t('about.form.lastName')}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  {t('about.form.email')}
                </label>
                <input
                  type="email"
                  placeholder={t('about.form.email')}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-md transition-colors text-sm"
              >
                {t('about.form.submit')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
