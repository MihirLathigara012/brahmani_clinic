import { useEffect, useState } from 'react'
import { TRANSLATIONS } from '../data/translations'
import { LanguageContext } from './languageStore'

const STORAGE_KEY = 'brahmani_clinic_lang'
const VALID_LANGS = new Set(['en', 'gu', 'hi'])

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      return saved && VALID_LANGS.has(saved) ? saved : 'en'
    } catch {
      return 'en'
    }
  })

  const setLanguage = (code) => {
    if (!VALID_LANGS.has(code)) return
    setLanguageState(code)
    try {
      window.localStorage.setItem(STORAGE_KEY, code)
    } catch {
      // ignore storage restrictions
    }
  }

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const value = {
    language,
    setLanguage,
    t: TRANSLATIONS[language],
  }

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}
