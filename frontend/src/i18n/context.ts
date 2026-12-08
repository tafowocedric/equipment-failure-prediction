import { createContext } from 'react'
import type { Lang } from './labels'

export const LanguageContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({ lang: 'ru', setLang: () => {} })
