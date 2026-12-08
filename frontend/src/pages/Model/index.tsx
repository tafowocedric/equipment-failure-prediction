import { Link } from 'react-router-dom'
import { api } from '../../api/client'
import type { ModelInfo } from '../../api/types'
import { Card } from '../../components/Card'
import { Notice } from '../../components/Notice'
import { PageHeader } from '../../components/PageHeader'
import { Skeleton } from '../../components/Skeleton'
import { useI18n } from '../../i18n/useI18n'
import { useApi } from '../../lib/useApi'
import { ComparisonChart } from './ComparisonChart'
import { ComparisonTable } from './ComparisonTable'
import { ConfusionMatrix } from './ConfusionMatrix'
import { FeatureImportance } from './FeatureImportance'
import { MetricTiles } from './MetricTiles'
import styles from './Model.module.css'
import { text } from './text'

export default function Model() {
  const { L, fmt, t, lang } = useI18n()
  const tx = t(text)
  const { data: info, error, loading } = useApi(() => api.get<ModelInfo>('/model/info'), [lang])
  if (error) return <ModelError messages={error.messages} />
  if (loading && !info) return <ModelSkeleton />
  if (!info) return null
  const name = L.models[info.model_name] ?? info.model_name
  const threshold = fmt.percent(info.threshold, 0)
  return (
    <div className={styles.page}>
      <PageHeader title={tx.title} subtitle={`${name} · ${tx.trained}: ${fmt.dateTime(info.trained_at)}`} />
      <p className="caption">{tx.testCaption(fmt.int(info.rows.test), threshold)}</p>
      <MetricTiles metrics={info.metrics} />
      <Notice kind="info" messages={[tx.highRiskNote]} />
      <Card title={tx.compareTitle} subtitle={tx.compareSubtitle(threshold)}>
        <ComparisonTable info={info} />
        <ComparisonChart info={info} />
        <TunedNote info={info} />
      </Card>
      <div className={styles.grid}>
        <Card title={tx.confusionTitle} subtitle={tx.confusionSubtitle(name)}>
          <ConfusionMatrix metrics={info.metrics} />
        </Card>
        <Card title={tx.importanceTitle} subtitle={tx.importanceSubtitle}>
          <FeatureImportance items={info.feature_importance} />
        </Card>
      </div>
    </div>
  )
}

// Secondary: each model at the threshold tuned on the training data
function TunedNote({ info }: { info: ModelInfo }) {
  const { L, fmt, t } = useI18n()
  const tx = t(text)
  const parts = info.comparison.map((r) => tx.tunedPart(L.models[r.model] ?? r.model, fmt.num(r.tuned.threshold, 2), fmt.num(r.tuned.recall, 3)))
  return <p className={`caption ${styles.note}`}>{tx.tunedNote(parts.join('; '))}</p>
}

function ModelError({ messages }: { messages: string[] }) {
  const tx = useI18n().t(text)
  const [before, link, after] = tx.missingModel
  return (
    <div className={styles.page}>
      <PageHeader title={tx.title} />
      <Notice kind="error" messages={messages}>
        <p>{before}<Link to="/admin">{link}</Link>{after}</p>
      </Notice>
    </div>
  )
}

function ModelSkeleton() {
  return (
    <div className={styles.page}>
      <Skeleton height="3rem" width="40%" />
      <div className={styles.tiles}>
        {[0, 1, 2, 3].map((i) => <Skeleton key={i} height="6rem" />)}
      </div>
      <Skeleton height="22rem" />
    </div>
  )
}
