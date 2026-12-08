import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { spring } from '../lib/motion'
import styles from './StatTile.module.css'

interface Props {
  label: string
  value: ReactNode
  hint?: string
  tone?: 'default' | 'low' | 'medium' | 'high' | 'accent'
  index?: number
}

export function StatTile({ label, value, hint, tone = 'default', index = 0 }: Props) {
  return (
    <motion.div
      className={`${styles.tile} ${styles[tone]}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring, delay: index * 0.04 }}
    >
      <span className={styles.label}>{label}</span>
      <span className={`${styles.value} num`}>{value}</span>
      {hint && <span className={styles.hint}>{hint}</span>}
    </motion.div>
  )
}
