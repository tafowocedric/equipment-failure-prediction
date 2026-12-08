import type { DataSummary, ProductType } from '../../api/types'
import { StatTile } from '../../components/StatTile'
import { useI18n } from '../../i18n/useI18n'
import styles from './Data.module.css'
import { text } from './text'

const TYPES: ProductType[] = ['L', 'M', 'H']

export function SummaryTiles({ summary }: { summary: DataSummary }) {
  const { fmt, t } = useI18n()
  const tx = t(text)
  return (
    <div className={styles.tiles}>
      <StatTile index={0} label={tx.rows} value={fmt.int(summary.rows)} />
      {summary.failures !== undefined && <StatTile index={1} label={tx.failures} value={fmt.int(summary.failures)} tone="high" />}
      {summary.failure_share !== undefined && <StatTile index={2} label={tx.failureShare} value={fmt.percent(summary.failure_share)} />}
      {TYPES.map((type, i) => (
        <StatTile key={type} index={3 + i} label={`${tx.type} ${type}`} value={fmt.int(summary.type_counts[type] ?? 0)} hint={tx.typeHint[type]} />
      ))}
    </div>
  )
}
