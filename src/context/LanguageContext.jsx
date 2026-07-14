import { createContext, useContext, useState } from 'react'
import { en } from '../locales/en'
import { es } from '../locales/es'

const translations = { en, es }

export const LanguageContext = createContext()

export function LanguageProvider({ children, initialLang = 'en' }) {
  const [lang, setLang] = useState(initialLang)

  const toggleLang = () => setLang((l) => (l === 'en' ? 'es' : 'en'))

  const t = (key) => {
    const keys = key.split('.')
    let result = translations[lang]
    for (const k of keys) {
      result = result?.[k]
    }
    return result ?? key
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
