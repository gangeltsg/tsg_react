import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

function AccordionItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-4 text-left gap-4 hover:text-brand-500 transition-colors"
      >
        <span className="font-semibold text-gray-800 text-sm sm:text-base pr-2">{question}</span>
        <span className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${isOpen ? 'border-brand-500 bg-brand-500' : 'border-gray-300'}`}>
          <svg
            className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180 text-white' : 'text-gray-400'}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      {isOpen && (
        <div className="pb-4 text-gray-600 text-sm leading-relaxed pr-10">
          {answer}
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  const { t } = useLanguage()
  const items = t('faq.items')
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section className="bg-white py-14 lg:py-20" id="faq">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-brand-500 text-sm font-semibold uppercase tracking-widest mb-2">FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-black text-navy-900">{t('faq.title')}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Accordion */}
          <div className="lg:col-span-3 bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            {Array.isArray(items) && items.map((item, i) => (
              <AccordionItem
                key={i}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
              />
            ))}
          </div>

          {/* CTA form box */}
          <div className="lg:col-span-2">
            <div className="bg-brand-50 border-2 border-brand-500 rounded-xl p-6 sticky top-24">
              <h3 className="font-black text-navy-900 text-xl mb-4 text-center">
                {t('faq.formTitle')}
              </h3>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                    {t('faq.formLabel')}
                  </label>
                  <select className="w-full px-3 py-2.5 border border-gray-200 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500">
                    <option value="">Select document type...</option>
                    <option value="birth">Birth Certificate</option>
                    <option value="marriage">Marriage Certificate</option>
                    <option value="diploma">Diploma / Degree</option>
                    <option value="passport">Passport</option>
                    <option value="legal">Legal Documents</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-md transition-colors text-sm"
                >
                  {t('faq.formBtn')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
