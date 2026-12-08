import type { HistoryItem } from '../../api/types'
import { Card } from '../../components/Card'
import { RiskBadge } from '../../components/RiskBadge'
import { useI18n } from '../../i18n/useI18n'
import { SENSORS } from '../../lib/format'
import styles from './HistoryTable.module.css'
import { text } from './text'

export function HistoryTable({ items }: { items: HistoryItem[] }) {
  const { L, fmt, t } = useI18n()
  const tx = t(text)
  const col = tx.columns
  return (
    <Card>
      <p className="caption">{tx.shown(items.length, fmt.int(items.length))}</p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{col.date}</th>
              <th>{col.machine}</th>
              <th>{col.source}</th>
              <th>{col.type}</th>
              {SENSORS.map((s) => <th key={s.key} className={styles.numeric}>{L.sensors[s.key]}, {L.units[s.key]}</th>)}
              <th className={styles.numeric}>{col.probability}</th>
              <th>{col.risk}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td className="num">{fmt.dateTime(item.created_at)}</td>
                <td className={styles.name}>{item.machine_id ? L.machine(item.machine_id) : '—'}</td>
                <td>{L.sources[item.source]}</td>
                <td>{item.type}</td>
                {SENSORS.map((s) => <td key={s.key} className={`${styles.numeric} num`}>{fmt.num(item[s.key])}</td>)}
                <td className={`${styles.numeric} num`}>{fmt.percent(item.probability)}</td>
                <td><RiskBadge risk={item.risk} size="s" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
