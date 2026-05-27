import { useLanguage } from '../context/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="bg-white">
      {/* Top badges bar */}
      <div className="bg-brand-500 text-white text-xs font-semibold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap justify-center gap-4 sm:gap-8">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {t('hero.badge1')}
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {t('hero.badge2')}
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {t('hero.badge3')}
          </span>
        </div>
      </div>

      {/* Main hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#hero-form"
                className="inline-flex items-center justify-center px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-md transition-colors text-sm sm:text-base"
              >
                {t('hero.btn1')}
              </a>
              <a
                href="#hero-form"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-brand-500 text-brand-500 hover:bg-brand-50 font-semibold rounded-md transition-colors text-sm sm:text-base"
              >
                {t('hero.btn2')}
              </a>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 pt-4 border-t border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-black text-brand-500">100%</div>
                <div className="text-xs text-gray-500 font-medium">{t('trustBar.acceptanceLabel')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-brand-500">4.9/5</div>
                <div className="text-xs text-gray-500 font-medium">{t('trustBar.ratingLabel')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-brand-500">123+</div>
                <div className="text-xs text-gray-500 font-medium">Languages</div>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div id="hero-form" className="bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden">
            <div className="bg-brand-500 px-6 py-4">
              <h2 className="text-white text-lg font-bold text-center">{t('hero.form.title')}</h2>
            </div>
            <form className="px-6 py-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                    {t('hero.form.firstName')}
                  </label>
                  <input
                    type="text"
                    placeholder={t('hero.form.firstName')}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                    {t('hero.form.lastName')}
                  </label>
                  <input
                    type="text"
                    placeholder={t('hero.form.lastName')}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  {t('hero.form.email')}
                </label>
                <input
                  type="email"
                  placeholder={t('hero.form.email')}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  {t('hero.form.phone')}
                </label>
                <input
                  type="tel"
                  placeholder={t('hero.form.phone')}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
              {/* File upload */}
              <div className="border-2 border-dashed border-gray-200 rounded-md p-4 text-center hover:border-brand-500 transition-colors cursor-pointer">
                <svg className="w-8 h-8 text-gray-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p className="text-xs text-gray-400">Click to upload or drag & drop</p>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-md transition-colors text-sm tracking-wide"
              >
                {t('hero.form.submit')}
              </button>
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500 pt-1">
                <svg className="w-4 h-4 text-brand-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                </svg>
                <span>{t('hero.form.callUs')}:</span>
                <a href={`tel:${t('hero.form.callPhone')}`} className="text-brand-500 font-semibold">
                  {t('hero.form.callPhone')}
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
