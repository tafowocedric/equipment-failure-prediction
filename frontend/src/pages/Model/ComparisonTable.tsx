import { motion } from 'motion/react'
import type { ModelInfo } from '../../api/types'
import { useI18n } from '../../i18n/useI18n'
import { stagger } from '../../lib/motion'
import styles from './ComparisonTable.module.css'
import { text } from './text'

// Each model at the same cut-off 0.70, so the rows are comparable
export function ComparisonTable({ info }: { info: ModelInfo }) {
  const { L, fmt, t } = useI18n()
  const tx = t(text)
  const m3 = (value: number) => fmt.metric(value)
  return (
    <div className={styles.wrap}>
      <table className={`${styles.table} num`}>
        <thead>
          <tr>
            <th>{tx.model}</th>
            <th>{tx.precision}</th>
            <th>{tx.recall}</th>
            <th>{tx.f1}</th>
            <th>ROC-AUC</th>
            <th>{tx.trainTime}</th>
          </tr>
        </thead>
        <tbody>
          {info.comparison.map((row, i) => {
            const m = row.at_high_risk
            const chosen = row.model === info.model_name
            return (
              <motion.tr key={row.model} className={chosen ? styles.chosen : undefined} {...stagger(i)}>
                <td>
                  <span className={styles.name}>
                    {L.models[row.model] ?? row.model}
                    {chosen && <span className={styles.pill}>{tx.chosen}</span>}
                  </span>
                </td>
                <td>{m3(m.precision)}</td>
                <td>{m3(m.recall)}</td>
                <td>{m3(m.f1)}</td>
                <td>{m3(m.roc_auc)}</td>
                <td>{fmt.num(row.train_seconds, 2)}</td>
              </motion.tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
