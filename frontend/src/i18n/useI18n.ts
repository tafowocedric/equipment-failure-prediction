import { useContext, useMemo } from 'react'
import { makeFormat } from './format'
import { LABELS, type Lang } from './labels'
import { LanguageContext } from './context'

// Page text is written as { ru: {...}, en: {...} } and picked with t(text)
export type Texts<T> = Record<Lang, T>

export function useI18n() {
  const { lang, setLang } = useContext(LanguageContext)
  const fmt = useMemo(() => makeFormat(lang), [lang])
  return { lang, setLang, L: LABELS[lang], fmt, t: <T,>(texts: Texts<T>) => texts[lang] }
}
