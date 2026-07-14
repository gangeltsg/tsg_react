import { LanguageContext } from './LanguageContext'
import { useLanguage } from './LanguageContext'

/**
 * Wraps a set of page sections and overrides the `t()` function
 * so that components transparently resolve keys from a namespace prefix.
 *
 * e.g. <PageNamespaceProvider namespace="losAngeles">
 *   components calling t('hero.title') will get losAngeles.hero.title
 * </PageNamespaceProvider>
 */
export function PageNamespaceProvider({ namespace, children }) {
  const { lang, toggleLang, t: baseT } = useLanguage()

  const t = (key) => {
    const nsKey = `${namespace}.${key}`
    const result = baseT(nsKey)
    // If the key wasn't found (returns the key itself), fall back to the root key
    return result === nsKey ? baseT(key) : result
  }

  return (
    <LanguageContext.Provider value={{ t, lang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}
