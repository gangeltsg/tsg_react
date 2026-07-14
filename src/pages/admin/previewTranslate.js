import { en } from '../../locales/en'
import { es } from '../../locales/es'

const translations = { en, es }

function resolve(lang, key) {
  let result = translations[lang]
  for (const k of key.split('.')) result = result?.[k]
  return result
}

// Current value of a scalar content field (for pre-filling editor inputs).
export function getBaseValue(lang, key) {
  const value = resolve(lang, key)
  return typeof value === 'string' ? value : ''
}

// A `t()` that prefers user overrides, falling back to base translations.
// `overrides` is a flat map of full key ("hero.title") -> string.
export function makeT(lang, overrides = {}) {
  return (key) => {
    const override = overrides[key]
    if (override != null && override !== '') return override
    return resolve(lang, key) ?? key
  }
}
