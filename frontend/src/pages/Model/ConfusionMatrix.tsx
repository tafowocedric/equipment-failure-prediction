import { motion } from 'motion/react'
import type { Metrics } from '../../api/types'
import { useI18n } from '../../i18n/useI18n'
import { stagger } from '../../lib/motion'
import styles from './ConfusionMatrix.module.css'
import { text } from './text'

// Rows are the actual outcome, columns the prediction; correct cells green, errors red
export function ConfusionMatrix({ metrics }: { metrics: Metrics }) {
  const { fmt, t } = useI18n()
  const tx = t(text)
  const { tn, fp, fn, tp } = metrics.confusion
  const cells = [
    { value: tn, label: tx.cells.tn, ok: true, side: tx.actual.normal },
    { value: fp, label: tx.cells.fp, ok: false, side: null },
    { value: fn, label: tx.cells.fn, ok: false, side: tx.actual.failure },
    { value: tp, label: tx.cells.tp, ok: true, side: null },
  ]
  return (
    <>
      <div className={`${styles.grid} num`}>
        <span />
        <span className={styles.head}>{tx.predicted.normal}</span>
        <span className={styles.head}>{tx.predicted.failure}</span>
        {cells.map((cell, i) => (
          <Cell key={i} value={fmt.int(cell.value)} label={cell.label} ok={cell.ok} side={cell.side} index={i} />
        ))}
      </div>
      <p className={`caption ${styles.caption}`}>{tx.confusionCaption(tp, tp + fn, fp, fn)}</p>
    </>
  )
}

function Cell({ value, label, ok, index, side }: { value: string; label: string; ok: boolean; index: number; side: string | null }) {
  return (
    <>
      {side && <span className={styles.side}>{side}</span>}
      <motion.div className={`${styles.cell} ${ok ? styles.ok : styles.bad}`} {...stagger(index)}>
        <span className={styles.value}>{value}</span>
        <span className={styles.label}>{label}</span>
      </motion.div>
    </>
  )
}
