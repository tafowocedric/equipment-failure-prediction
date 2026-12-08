import type { DataSummary } from '../../api/types'
import { useI18n } from '../../i18n/useI18n'
import { SENSORS } from '../../lib/format'
import styles from './Data.module.css'
import { text } from './text'

export function SensorTable({ sensors }: { sensors: DataSummary['sensors'] }) {
  const { L, fmt, t } = useI18n()
  const tx = t(text)
  return (
    <div className={styles.scroll}>
      <table className={`${styles.table} num`}>
        <thead>
          <tr>
            <th>{tx.sensor}</th>
            <th>{tx.min}</th>
            <th>{tx.max}</th>
            <th>{tx.mean}</th>
            <th>{tx.std}</th>
          </tr>
        </thead>
        <tbody>
          {SENSORS.filter((s) => sensors[s.key]).map(({ key }) => {
            const v = sensors[key]
            return (
              <tr key={key}>
                <td>{L.sensors[key]}<span className={styles.unit}>{L.units[key]}</span></td>
                <td>{fmt.fixed(v.min, 1)}</td>
                <td>{fmt.fixed(v.max, 1)}</td>
                <td>{fmt.fixed(v.mean, 2)}</td>
                <td>{fmt.fixed(v.std, 2)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
