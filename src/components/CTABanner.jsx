import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function CTABanner() {
  const { t } = useLanguage()

  return (
    <section className="bg-brand-500 py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-3">
          {t('ctaBanner.title')}
        </h2>
        <p className="text-white/85 text-sm sm:text-base mb-8 max-w-xl mx-auto">
          {t('ctaBanner.subtitle')}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/quote"
            className="inline-flex items-center justify-center px-7 py-3 bg-white text-brand-500 font-bold rounded-md hover:bg-gray-50 transition-colors text-sm"
          >
            {t('ctaBanner.btn1')}
          </Link>
          <Link
            to="/order"
            className="inline-flex items-center justify-center px-7 py-3 border-2 border-white text-white font-bold rounded-md hover:bg-white/10 transition-colors text-sm"
          >
            {t('ctaBanner.btn2')}
          </Link>
        </div>
      </div>
    </section>
  )
}
