import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import TranslatorMap from './TranslatorMap'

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

      {/* Hero – map full bleed, content overlaid on left */}
      <div className="relative isolate overflow-hidden" style={{ minHeight: 620 }}>

        {/* Map: absolute full bleed – isolated stacking context so Leaflet's internal
            z-indexes (400–800) don't bleed out and override the content overlay */}
        <div className="absolute inset-0" style={{ zIndex: 0, isolation: 'isolate' }}>
          <TranslatorMap lngOffset={-0.042} />
        </div>

        {/* Gradient overlay: opaque white on left, fades to transparent */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,0.98) 30%, rgba(255,255,255,0.88) 50%, rgba(255,255,255,0.30) 68%, rgba(255,255,255,0) 80%)',
          }}
        />

        {/* Content: absolute so it always floats above the map */}
        <div className="absolute inset-0 z-10 flex items-center pointer-events-none">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">
            <div className="max-w-lg space-y-6 py-16 pointer-events-auto">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 leading-tight">
                {t('hero.title')}
              </h1>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                {t('hero.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/order"
                  className="inline-flex items-center justify-center px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-md transition-colors text-sm sm:text-base"
                >
                  {t('hero.btn1')}
                </Link>
                <Link
                  to="/quote"
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-brand-500 text-brand-500 hover:bg-brand-50 font-semibold rounded-md transition-colors text-sm sm:text-base"
                >
                  {t('hero.btn2')}
                </Link>
              </div>

              {/* Stats row */}
              <div className="flex flex-wrap gap-6 pt-4 border-t border-gray-200">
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

              {/* Legend */}
              <div className="flex items-center gap-5 text-xs font-medium text-gray-400">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 rounded-full bg-brand-500 border-2 border-white shadow-sm" />
                  Your location
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block w-5 h-5 rounded-full bg-white border-2 border-brand-500 shadow-sm" />
                  Available translator
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
