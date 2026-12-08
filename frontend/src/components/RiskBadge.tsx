import type { Risk } from '../api/types'
import { RISK_LABEL } from '../lib/format'
import styles from './RiskBadge.module.css'

// Risk is always shown by colour AND text (НФТ-13)
export function RiskBadge({ risk, size = 'm' }: { risk: Risk; size?: 's' | 'm' | 'l' }) {
  return (
    <span className={`${styles.badge} ${styles[risk]} ${styles[size]}`}>
      <span className={styles.dot} aria-hidden />
      {RISK_LABEL[risk]}
    </span>
  )
}
