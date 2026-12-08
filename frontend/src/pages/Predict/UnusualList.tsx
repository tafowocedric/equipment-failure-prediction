import { motion } from 'motion/react'
import type { UnusualSensor } from '../../api/types'
import { useI18n } from '../../i18n/useI18n'
import { spring } from '../../lib/motion'
import styles from './UnusualList.module.css'
import { text } from './text'

const MAX_Z = 4

// Colour grows with the deviation: up to 2 — moderate, 2–3 — noticeable, above 3 — strong
const tone = (z: number) => (z >= 3 ? 'high' : z >= 2 ? 'medium' : 'low')

export function UnusualList({ sensors }: { sensors: UnusualSensor[] }) {
  const { L, fmt, t } = useI18n()
  const tx = t(text).unusual
  // Backend names are Russian only: take the name from the feature code
  const names: Record<string, string> = { ...L.sensors, ...L.features }
  return (
    <div className={styles.list}>
      <h3>{tx.title}</h3>
      {sensors.map((s) => {
        const z = Math.abs(s.z_score)
        return (
          <div key={s.feature} className={styles.row}>
            <div className={styles.head}>
              <span className={styles.name}>{names[s.feature] ?? s.name_ru}</span>
              <span className={`${styles.z} num`}>z = {fmt.num(s.z_score, 2)}</span>
            </div>
            <div className={styles.track}>
              <motion.div
                className={`${styles.bar} ${styles[tone(z)]}`}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(z / MAX_Z, 1) * 100}%` }}
                transition={spring}
              />
            </div>
            <small className="num">{tx.reading(fmt.num(s.value, 2), fmt.num(s.normal_mean, 2), s.z_score > 0 ? L.direction.above : L.direction.below)}</small>
          </div>
        )
      })}
      <small>{tx.caption}</small>
    </div>
  )
}
