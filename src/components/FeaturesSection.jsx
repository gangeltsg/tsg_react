import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function FeaturesSection() {
  const { t } = useLanguage()
  const items = t('features.items')

  return (
    <section className="bg-navy-900 py-14 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
              {t('features.title')}{' '}
              <span className="text-brand-500">{t('features.titleBold')}</span>
            </h2>

            <ul className="space-y-4">
              {Array.isArray(items) && items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-brand-500 flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-gray-300 text-sm sm:text-base leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                to="/order"
                className="inline-flex items-center justify-center px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-md transition-colors text-sm"
              >
                {t('features.btn1')}
              </Link>
              <Link
                to="/quote"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white hover:bg-white/10 font-semibold rounded-md transition-colors text-sm"
              >
                {t('features.btn2')}
              </Link>
            </div>
          </div>

          {/* Right image placeholder */}
          <div className="relative lg:flex items-center justify-center hidden">
            <div className="w-full aspect-square max-w-md rounded-2xl bg-navy-800 overflow-hidden flex items-center justify-center relative">
              {/* Decorative geometric shapes */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500 opacity-20 rounded-bl-full" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-brand-500 opacity-20 rounded-tr-full" />
              <div className="text-center z-10 px-8">
                <div className="text-7xl font-black text-brand-500 opacity-30">123</div>
                <div className="text-white font-bold text-xl mt-2 opacity-60">Languages</div>
                <svg className="w-24 h-24 text-brand-500 opacity-20 mx-auto mt-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0014.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
