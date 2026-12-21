import { createContext, useContext, useEffect, useState } from 'react'
import { TRANSLATIONS } from '../data/translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('brahmani_lang')
      if (saved === 'en' || saved === 'gu' || saved === 'hi') {
        return saved
      }
    } catch {
      // Ignore storage access restrictions
    }
    return 'en'
  })

  useEffect(() => {
    try {
      localStorage.setItem('brahmani_lang', lang)
    } catch {
      // Ignore storage access restrictions
    }
    document.documentElement.lang = lang
  }, [lang])

  const copy = TRANSLATIONS[lang] || TRANSLATIONS.en

  return (
    <LanguageContext.Provider value={{ lang, setLang, copy }}>
      {children}
    </LanguageContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return ctx
}
