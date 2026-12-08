import { Download } from 'lucide-react'
import { motion } from 'motion/react'
import { useMemo } from 'react'
import type { BatchPrediction } from '../../api/types'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { StatTile } from '../../components/StatTile'
import { useI18n } from '../../i18n/useI18n'
import { spring } from '../../lib/motion'
import { downloadCsv, withRows } from './batch'
import { BatchTable } from './BatchTable'
import styles from './BatchResult.module.css'
import { text } from './text'

export function BatchResult({ result }: { result: BatchPrediction }) {
  const { L, fmt, t } = useI18n()
  const tx = t(text).batch
  const rows = useMemo(() => withRows(result.results), [result])
  const top = useMemo(() => [...rows].sort((a, b) => b.probability - a.probability).slice(0, 100), [rows])
  const { low, medium, high } = result.risk_counts

  return (
    <motion.div className={styles.result} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={spring}>
      <div className={styles.tiles}>
        <StatTile label={tx.rows} value={fmt.int(result.rows)} index={0} />
        <StatTile label={L.risk.low} value={fmt.int(low)} tone="low" index={1} />
        <StatTile label={L.risk.medium} value={fmt.int(medium)} tone="medium" index={2} />
        <StatTile label={L.risk.high} value={fmt.int(high)} tone="high" index={3} />
        <StatTile label={tx.share} value={fmt.percent(result.high_risk_share)} tone="high" index={4} />
      </div>
      <Card
        title={tx.topTitle}
        subtitle={tx.topSubtitle(fmt.int(top.length))}
        actions={<Button variant="secondary" icon={<Download size={16} />} onClick={() => downloadCsv(rows, L, tx)}>{tx.download}</Button>}
      >
        <BatchTable rows={top} />
      </Card>
    </motion.div>
  )
}
