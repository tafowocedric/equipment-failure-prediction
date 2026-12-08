import type { Lang } from './labels'

// Number and date formats follow the chosen language (1 234,5 in Russian, 1,234.5 in English)
export function makeFormat(lang: Lang) {
  const locale = lang === 'ru' ? 'ru-RU' : 'en-GB'
  const dateTime = new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeStyle: 'short' })
  const time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' })

  return {
    num: (value: number, digits = 1) => new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(value),
    int: (value: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value),
    // Fixed digits (0,980 not 0,98) so table columns line up; metric() is for model scores
    fixed: (value: number, digits: number) => new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value),
    metric: (value: number) => new Intl.NumberFormat(locale, { minimumFractionDigits: 3, maximumFractionDigits: 3 }).format(value),
    percent: (share: number, digits = 1) => new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: digits, minimumFractionDigits: digits }).format(share),
    dateTime: (iso: string) => dateTime.format(new Date(iso)),
    time: (iso: string) => time.format(new Date(iso)),
  }
}

export type Format = ReturnType<typeof makeFormat>
