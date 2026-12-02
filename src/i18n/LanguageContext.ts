import { createContext } from 'react'
import type { Dictionary, Language } from './translations'

export interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
  t: Dictionary
}

// The actual value is provided by <LanguageProvider>.
export const LanguageContext = createContext<LanguageContextValue | null>(null)
