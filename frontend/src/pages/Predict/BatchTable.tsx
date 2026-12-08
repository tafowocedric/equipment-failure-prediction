import { RiskBadge } from '../../components/RiskBadge'
import { useI18n } from '../../i18n/useI18n'
import { SENSORS } from '../../lib/format'
import type { BatchRow } from './batch'
import styles from './BatchTable.module.css'
import { text } from './text'

export function BatchTable({ rows }: { rows: BatchRow[] }) {
  const { L, fmt, t } = useI18n()
  const tx = t(text).batch
  return (
    <div className={styles.scroll}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>{tx.machine}</th>
            <th>{tx.type}</th>
            {SENSORS.map((s) => <th key={s.key} className={styles.numeric}>{L.sensors[s.key]}, {L.units[s.key]}</th>)}
            <th className={styles.numeric}>{tx.probability}</th>
            <th>{tx.risk}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.row}>
              <td className={styles.name}>{r.name ? L.machine(r.name) : tx.rowName(r.row)}</td>
              <td>{r.type}</td>
              {SENSORS.map((s) => <td key={s.key} className={`${styles.numeric} num`}>{fmt.num(r[s.key])}</td>)}
              <td className={`${styles.numeric} num`}>{fmt.percent(r.probability)}</td>
              <td><RiskBadge risk={r.risk} size="s" /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
