import type { Metrics } from '../../api/types'
import { StatTile } from '../../components/StatTile'
import { useI18n } from '../../i18n/useI18n'
import styles from './Model.module.css'
import { text } from './text'

// Recall and ROC-AUC have targets in the ТЗ (НФТ-5, НФТ-6): green when met, red when not
export function MetricTiles({ metrics }: { metrics: Metrics }) {
  const { fmt, t } = useI18n()
  const tx = t(text)
  const m3 = (value: number) => fmt.metric(value)
  return (
    <div className={styles.tiles}>
      <StatTile index={0} label={tx.precision} value={m3(metrics.precision)} hint={tx.precisionHint} />
      <StatTile index={1} label={tx.recall} value={m3(metrics.recall)} hint={tx.recallHint} tone={metrics.recall >= 0.8 ? 'low' : 'high'} />
      <StatTile index={2} label={tx.f1} value={m3(metrics.f1)} hint={tx.f1Hint} />
      <StatTile index={3} label="ROC-AUC" value={m3(metrics.roc_auc)} hint={tx.aucHint} tone={metrics.roc_auc >= 0.9 ? 'low' : 'high'} />
    </div>
  )
}
