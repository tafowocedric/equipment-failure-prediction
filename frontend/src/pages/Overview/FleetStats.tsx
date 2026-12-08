import type { FleetOverview } from '../../api/types'
import { Skeleton } from '../../components/Skeleton'
import { StatTile } from '../../components/StatTile'
import { useI18n } from '../../i18n/useI18n'
import styles from './Overview.module.css'
import { text } from './text'

// Counts are for the whole fleet; filters change only the list below
export function FleetStats({ fleet }: { fleet: FleetOverview | null }) {
  const { L, fmt, t } = useI18n()
  const tx = t(text)
  if (!fleet) return <div className={styles.stats}>{[0, 1, 2, 3, 4].map((i) => <Skeleton key={i} height="5.5rem" />)}</div>
  const { total, risk_counts: counts, high_risk_share: share } = fleet
  return (
    <div className={styles.stats}>
      <StatTile label={tx.total} value={fmt.int(total)} index={0} />
      <StatTile label={L.risk.low} value={fmt.int(counts.low)} tone="low" hint={tx.hintLow} index={1} />
      <StatTile label={L.risk.medium} value={fmt.int(counts.medium)} tone="medium" hint={tx.hintMedium} index={2} />
      <StatTile label={L.risk.high} value={fmt.int(counts.high)} tone="high" hint={tx.hintHigh} index={3} />
      <StatTile label={tx.highShare} value={fmt.percent(share)} tone={counts.high ? 'high' : 'default'} index={4} />
    </div>
  )
}
