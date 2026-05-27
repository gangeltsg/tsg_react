import { useLanguage } from '../context/LanguageContext'

export default function TranslationProcess() {
  const { t } = useLanguage()
  const steps = t('process.steps')

  return (
    <section className="bg-gray-50 py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-brand-500 text-sm font-semibold uppercase tracking-widest mb-2">How it works</p>
          <h2 className="text-3xl sm:text-4xl font-black text-navy-900">{t('process.title')}</h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-1/2 -translate-x-1/2 w-2/3 h-0.5 bg-brand-500 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 relative z-10">
            {Array.isArray(steps) && steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                {/* Step circle */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full bg-brand-500 flex flex-col items-center justify-center shadow-lg">
                    <span className="text-white/60 text-xs font-bold leading-none">STEP</span>
                    <span className="text-white text-3xl font-black leading-none">{step.number}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="lg:hidden absolute top-1/2 -right-4 -translate-y-1/2 hidden sm:block">
                      <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 w-full">
                  <h3 className="font-bold text-navy-900 text-sm mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-10">
          <a
            href="#hero-form"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-md transition-colors"
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  )
}
