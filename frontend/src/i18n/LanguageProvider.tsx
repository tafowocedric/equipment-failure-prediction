import { useEffect, useState, type ReactNode } from 'react'
import { setApiLanguage } from '../api/client'
import { LanguageContext } from './context'
import type { Lang } from './labels'

// Russian is the default (НФТ-12); the choice is remembered in the browser
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('lang') === 'en' ? 'en' : 'ru'))
  setApiLanguage(lang)

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
}
