import { useLanguage } from '../context/LanguageContext'

export default function LanguagesSection() {
  const { t } = useLanguage()
  const items = t('languages.items')

  return (
    <section className="bg-brand-500 py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-2">
          {t('languages.title')}
        </h2>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 mb-4">
          {t('languages.number')}
        </h2>
        <p className="text-white/80 text-sm sm:text-base mb-10 max-w-xl mx-auto">
          {t('languages.subtitle')}
        </p>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {Array.isArray(items) && items.map((lang, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 bg-white/15 hover:bg-white/25 rounded-xl px-5 py-3 transition-colors"
            >
              <span className="text-3xl">{lang.flag}</span>
              <span className="text-white text-xs font-semibold">{lang.name}</span>
            </div>
          ))}
          <div className="flex flex-col items-center gap-2 bg-white/15 hover:bg-white/25 rounded-xl px-5 py-3 transition-colors">
            <span className="text-3xl font-black text-white">+113</span>
            <span className="text-white text-xs font-semibold">More</span>
          </div>
        </div>
      </div>
    </section>
  )
}
