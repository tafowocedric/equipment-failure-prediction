import { useI18n } from '../i18n/useI18n'
import type { Lang } from '../i18n/labels'
import { Segmented } from './Segmented'

export function LanguageSwitch() {
  const { lang, setLang } = useI18n()
  const options: { value: Lang; label: string }[] = [
    { value: 'ru', label: 'RU' },
    { value: 'en', label: 'EN' },
  ]
  return <Segmented options={options} value={lang} onChange={setLang} label="Язык / Language" />
}
