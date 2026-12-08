import type { ModelInfo } from '../../api/types'
import type { ApiError } from '../../api/client'
import { Card } from '../../components/Card'
import { Notice } from '../../components/Notice'
import { Skeleton } from '../../components/Skeleton'
import { useI18n } from '../../i18n/useI18n'
import styles from './Admin.module.css'
import { text } from './text'

interface Props {
  info: ModelInfo | null
  error: ApiError | null
  loading: boolean
}

export function CurrentModelCard({ info, error, loading }: Props) {
  const { L, fmt, t } = useI18n()
  const tx = t(text)
  return (
    <Card title={tx.currentModel} subtitle={info ? `${tx.trained}: ${fmt.dateTime(info.trained_at)}` : undefined}>
      {error ? (
        <Notice kind="warning" messages={error.messages}>
          <p>{tx.noModel}</p>
        </Notice>
      ) : loading && !info ? (
        <Skeleton height="5rem" />
      ) : info && (
        <div className={`${styles.facts} num`}>
          <Fact label={tx.model} value={L.models[info.model_name] ?? info.model_name} />
          <Fact label={tx.precision} value={fmt.metric(info.metrics.precision)} />
          <Fact label={tx.recall} value={fmt.metric(info.metrics.recall)} />
          <Fact label="ROC-AUC" value={fmt.metric(info.metrics.roc_auc)} />
        </div>
      )}
    </Card>
  )
}

export function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.fact}>
      <span className={styles.factLabel}>{label}</span>
      <span className={styles.factValue}>{value}</span>
    </div>
  )
}
