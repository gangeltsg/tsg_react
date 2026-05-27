import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function Testimonials() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const total = 3

  return (
    <section className="bg-gray-50 py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-brand-500 text-sm font-semibold uppercase tracking-widest mb-2">What clients say</p>
          <h2 className="text-3xl sm:text-4xl font-black text-navy-900">{t('testimonials.title')}</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">{t('testimonials.subtitle')}</p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-md p-8 sm:p-10 relative">
            {/* Quote icon */}
            <svg className="w-10 h-10 text-brand-100 absolute top-6 left-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>

            <div className="mt-4 flex flex-col sm:flex-row gap-6 items-start">
              {/* Avatar */}
              <div className="shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-500 to-navy-900 flex items-center justify-center text-white font-black text-xl">
                  I
                </div>
              </div>
              {/* Quote */}
              <div>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base italic">
                  "{t('testimonials.quote')}"
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div>
                    <p className="font-bold text-navy-900 text-sm">{t('testimonials.author')}</p>
                    <div className="flex gap-0.5 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Dots navigation */}
            <div className="flex justify-center gap-2 mt-6">
              {[...Array(total)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${i === active ? 'bg-brand-500' : 'bg-gray-300'}`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="text-center mt-6">
            <a
              href="#ratings"
              className="inline-flex items-center gap-2 text-brand-500 font-semibold text-sm hover:text-brand-600 transition-colors"
            >
              {t('testimonials.viewMore')}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
