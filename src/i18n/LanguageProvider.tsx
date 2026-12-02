import { useEffect, useState, type ReactNode } from 'react'
import { LanguageContext } from './LanguageContext'
import { translations, type Language } from './translations'

const STORAGE_KEY = 'portfolio-language'

function getInitialLanguage(): Language {
  // 1. A language the visitor picked earlier
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'sv') return saved
  } catch {
    // Storage can be blocked (private mode etc.) – just ignore it
  }
  // 2. The browser's language
  return navigator.language.toLowerCase().startsWith('sv') ? 'sv' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = language
    try {
      localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // Ignore storage errors
    }
  }, [language])

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: translations[language] }}
    >
      {children}
    </LanguageContext.Provider>
  )
}
