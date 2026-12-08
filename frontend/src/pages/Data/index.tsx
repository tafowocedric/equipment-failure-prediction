import { api } from '../../api/client'
import type { DataSummary } from '../../api/types'
import { Card } from '../../components/Card'
import { Notice } from '../../components/Notice'
import { PageHeader } from '../../components/PageHeader'
import { Skeleton } from '../../components/Skeleton'
import { useI18n } from '../../i18n/useI18n'
import { useApi } from '../../lib/useApi'
import styles from './Data.module.css'
import { FailureModes } from './FailureModes'
import { SensorTable } from './SensorTable'
import { SummaryTiles } from './SummaryTiles'
import { text } from './text'
import { ValidateCard } from './ValidateCard'

export default function Data() {
  const tx = useI18n().t(text)
  return (
    <div className={styles.page}>
      <PageHeader title={tx.title} subtitle={tx.subtitle} />
      <TrainingData />
      <ValidateCard />
    </div>
  )
}

// Summary of the dataset the current model was trained on
function TrainingData() {
  const { t, lang } = useI18n()
  const tx = t(text)
  const { data, error, loading } = useApi(() => api.get<DataSummary>('/data/summary'), [lang])
  if (error) return <Notice kind="error" messages={error.messages} />
  if (loading && !data) return <DataSkeleton />
  if (!data) return null
  return (
    <>
      <SummaryTiles summary={data} />
      <div className={styles.grid}>
        <Card title={tx.sensorsTitle} subtitle={tx.sensorsSubtitle}>
          <SensorTable sensors={data.sensors} />
        </Card>
        {data.failure_modes && (
          <Card title={tx.modesTitle} subtitle={tx.modesSubtitle}>
            <FailureModes modes={data.failure_modes} />
          </Card>
        )}
      </div>
    </>
  )
}

function DataSkeleton() {
  return (
    <>
      <div className={styles.tiles}>
        {[0, 1, 2, 3, 4, 5].map((i) => <Skeleton key={i} height="5.5rem" />)}
      </div>
      <Skeleton height="16rem" />
    </>
  )
}
