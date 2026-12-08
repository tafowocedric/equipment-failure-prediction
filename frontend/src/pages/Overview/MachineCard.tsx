import { motion } from 'motion/react'
import type { MachineState } from '../../api/types'
import { RiskBadge } from '../../components/RiskBadge'
import { useI18n } from '../../i18n/useI18n'
import { springFast, stagger } from '../../lib/motion'
import styles from './MachineCard.module.css'
import { text } from './text'

interface Props {
  machine: MachineState
  index: number
  onClick: () => void
}

export function MachineCard({ machine: m, index, onClick }: Props) {
  const { L, fmt, t } = useI18n()
  const tx = t(text)
  const readings = [
    { label: tx.wear, value: `${fmt.int(m.tool_wear_min)} ${L.units.tool_wear_min}` },
    { label: tx.torque, value: `${fmt.num(m.torque_nm)} ${L.units.torque_nm}` },
    { label: tx.speed, value: `${fmt.int(m.rpm)} ${L.units.rpm}` },
  ]
  return (
    <motion.button
      className={`${styles.card} ${styles[m.risk]}`}
      onClick={onClick}
      aria-label={tx.openCharts(L.machine(m.machine_id), L.risk[m.risk])}
      {...stagger(index)}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98, transition: springFast }}
    >
      <div className={styles.top}>
        <strong className={styles.name}>{L.machine(m.machine_id)}</strong>
        <RiskBadge risk={m.risk} size="s" />
      </div>
      <div className={styles.probability}>
        <span className={`${styles.value} num`}>{fmt.percent(m.probability)}</span>
        <span className={styles.caption}>{tx.probability}</span>
      </div>
      <dl className={styles.readings}>
        {readings.map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd className="num">{r.value}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.meta}>{tx.cardMeta(m.type, fmt.time(m.timestamp))}</div>
    </motion.button>
  )
}
