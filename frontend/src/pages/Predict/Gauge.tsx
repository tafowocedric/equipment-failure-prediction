import { motion, useMotionValueEvent, useSpring, useTransform } from 'motion/react'
import { useEffect, useState } from 'react'
import type { Risk } from '../../api/types'
import { useI18n } from '../../i18n/useI18n'
import styles from './Gauge.module.css'
import { text } from './text'

const R = 52
const CIRCLE = 2 * Math.PI * R

// Critically damped spring: ring and number glide from the previous probability to the new one
export function Gauge({ probability, risk }: { probability: number; risk: Risk }) {
  const { fmt, t } = useI18n()
  const value = useSpring(0, { stiffness: 120, damping: 22 })
  const [shown, setShown] = useState(0)
  useMotionValueEvent(value, 'change', setShown)
  const offset = useTransform(value, (v) => CIRCLE * (1 - v))
  useEffect(() => { value.set(probability) }, [probability, value])

  return (
    <div className={styles.gauge} role="img" aria-label={`${t(text).result.probability}: ${fmt.percent(probability)}`}>
      <svg viewBox="0 0 120 120">
        <circle className={styles.track} cx="60" cy="60" r={R} />
        <motion.circle className={`${styles.ring} ${styles[risk]}`} cx="60" cy="60" r={R} strokeDasharray={CIRCLE} style={{ strokeDashoffset: offset }} />
      </svg>
      <div className={styles.center}>
        <span className={`${styles.value} num`}>{fmt.percent(shown)}</span>
        <span className={styles.label}>{t(text).result.probability}</span>
      </div>
    </div>
  )
}
