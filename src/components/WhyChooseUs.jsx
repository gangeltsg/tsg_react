import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function WhyChooseUs() {
  const { t } = useLanguage()
  const stats = t('whyChooseUs.stats')

  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-brand-500 text-sm font-semibold uppercase tracking-widest mb-2">Our Promise</p>
          <h2 className="text-3xl sm:text-4xl font-black text-navy-900">{t('whyChooseUs.title')}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
          {Array.isArray(stats) && stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center p-6 rounded-2xl border-2 border-gray-100 hover:border-brand-500 transition-colors group"
            >
              <div className="text-5xl sm:text-6xl font-black text-brand-500 mb-2 group-hover:scale-110 transition-transform">
                {stat.value}
              </div>
              <div className="text-navy-900 font-bold text-base mb-2">{stat.label}</div>
              <div className="text-gray-500 text-sm leading-relaxed">{stat.description}</div>
            </div>
          ))}
        </div>

        {/* Translation services description */}
        <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 mb-10">
          <h3 className="text-xl font-bold text-navy-900 mb-3">{t('translationServices.title')}</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{t('translationServices.description')}</p>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/quote"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-md transition-colors"
          >
            {t('whyChooseUs.btn1')}
          </Link>
          <a
            href="#faq"
            className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white font-bold rounded-md transition-colors"
          >
            {t('whyChooseUs.btn2')}
          </a>
          <Link
            to="/order"
            className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-brand-500 text-brand-500 hover:bg-brand-50 font-bold rounded-md transition-colors"
          >
            {t('whyChooseUs.btn3')}
          </Link>
        </div>
      </div>
    </section>
  )
}
