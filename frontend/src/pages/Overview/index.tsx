import { RefreshCw } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { api } from '../../api/client'
import type { FleetOverview, MachineState, ProductType, Risk } from '../../api/types'
import { Button } from '../../components/Button'
import { Notice } from '../../components/Notice'
import { PageHeader } from '../../components/PageHeader'
import { useI18n } from '../../i18n/useI18n'
import { useApi } from '../../lib/useApi'
import { pageEnter } from '../../lib/motion'
import { FleetFilters } from './FleetFilters'
import { FleetStats } from './FleetStats'
import { MachineGrid } from './MachineGrid'
import { MachineSheet } from './MachineSheet'
import styles from './Overview.module.css'
import { text } from './text'

export type RiskFilter = Risk | 'all'
export type TypeFilter = ProductType | 'all'

const param = (value: string) => (value === 'all' ? undefined : value)

export default function Overview() {
  const { L, t } = useI18n()
  const tx = t(text)
  const [risk, setRisk] = useState<RiskFilter>('all')
  const [type, setType] = useState<TypeFilter>('all')
  const [selected, setSelected] = useState<MachineState | null>(null)
  const { data, error, loading, reload } = useApi(() => api.get<FleetOverview>('/fleet', { risk: param(risk), type: param(type) }), [risk, type])
  // The warning must name every high-risk machine, even when a filter hides them
  const all = useApi(() => api.get<FleetOverview>('/fleet', { risk: 'high' }), [data])
  const highNames = all.data?.machines.map((m) => L.machine(m.machine_id)) ?? []

  return (
    <motion.div className={styles.page} {...pageEnter}>
      <PageHeader
        title={tx.title}
        subtitle={tx.subtitle}
        actions={<Button variant="secondary" icon={<RefreshCw size={16} />} loading={loading && !!data} onClick={reload}>{L.refresh}</Button>}
      />
      {error && <Notice kind="error" messages={error.messages} />}
      {highNames.length > 0 && (
        <Notice kind="warning" title={tx.highRisk(highNames.join(', '))} messages={[tx.checkAdvice]} />
      )}
      <FleetStats fleet={data} />
      <p className="caption">{tx.simulated}</p>
      <FleetFilters risk={risk} type={type} onRisk={setRisk} onType={setType} />
      <MachineGrid machines={data?.machines ?? null} onSelect={setSelected} />
      <MachineSheet machine={selected} onClose={() => setSelected(null)} />
    </motion.div>
  )
}
