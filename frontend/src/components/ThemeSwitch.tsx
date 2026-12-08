import { Moon, Sun } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useI18n } from '../i18n/useI18n'
import { applyTheme, initialTheme, type Theme } from '../lib/theme'
import { Segmented } from './Segmented'

export function ThemeSwitch() {
  const { L } = useI18n()
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const options: { value: Theme; label: ReactNode; title: string }[] = [
    { value: 'light', label: <Sun size={15} />, title: L.theme.light },
    { value: 'dark', label: <Moon size={15} />, title: L.theme.dark },
  ]
  const change = (next: Theme) => {
    setTheme(next)
    applyTheme(next)
  }
  return <Segmented options={options} value={theme} onChange={change} label={L.theme.label} />
}
