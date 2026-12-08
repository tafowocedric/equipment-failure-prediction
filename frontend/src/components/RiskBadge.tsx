import type { Risk } from '../api/types'
import { useI18n } from '../i18n/useI18n'
import styles from './RiskBadge.module.css'

// Risk is always shown by colour AND text (НФТ-13)
export function RiskBadge({ risk, size = 'm' }: { risk: Risk; size?: 's' | 'm' | 'l' }) {
  const { L } = useI18n()
  return (
    <span className={`${styles.badge} ${styles[risk]} ${styles[size]}`}>
      <span className={styles.dot} aria-hidden />
      {L.risk[risk]}
    </span>
  )
}
