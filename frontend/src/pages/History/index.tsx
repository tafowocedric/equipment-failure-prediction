import { Download } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { api } from '../../api/client'
import type { HistoryItem } from '../../api/types'
import button from '../../components/Button.module.css'
import { Card } from '../../components/Card'
import { Notice } from '../../components/Notice'
import { PageHeader } from '../../components/PageHeader'
import { Segmented } from '../../components/Segmented'
import { Skeleton } from '../../components/Skeleton'
import { useI18n } from '../../i18n/useI18n'
import { springFast } from '../../lib/motion'
import { useApi } from '../../lib/useApi'
import { HistoryEmpty } from './HistoryEmpty'
import styles from './History.module.css'
import { HistoryTable } from './HistoryTable'
import { text } from './text'

type Source = 'all' | HistoryItem['source']

export default function History() {
  const { L, t } = useI18n()
  const tx = t(text)
  const sources: { value: Source; label: string }[] = [{ value: 'all', label: L.all }, { value: 'manual', label: L.sources.manual }, { value: 'batch', label: L.sources.batch }]
  const [machineInput, setMachineInput] = useState('')
  const [machine, setMachine] = useState('')
  const [source, setSource] = useState<Source>('all')

  // Wait until typing pauses before asking the server
  useEffect(() => {
    const timer = setTimeout(() => setMachine(machineInput.trim()), 300)
    return () => clearTimeout(timer)
  }, [machineInput])

  const params = { machine_id: machine || undefined, source: source === 'all' ? undefined : source }
  const { data, error, loading } = useApi(() => api.get<HistoryItem[]>('/history', { ...params, limit: 500 }), [machine, source])

  const download = (
    <motion.a className={`${button.button} ${button.secondary}`} href={api.url('/history/export', params)} download whileTap={{ scale: 0.97 }} transition={springFast}>
      <Download size={16} /> {tx.download}
    </motion.a>
  )

  return (
    <>
      <PageHeader title={tx.title} subtitle={tx.subtitle} actions={download} />
      <div className={styles.filters}>
        <label className={styles.machine}>
          <span>{tx.machine}</span>
          <input value={machineInput} onChange={(e) => setMachineInput(e.target.value)} placeholder={tx.machineHint} />
        </label>
        <Segmented options={sources} value={source} onChange={setSource} label={tx.source} />
      </div>
      {error && <Notice kind="error" messages={error.messages} />}
      {!error && loading && !data && (
        <Card>
          <div className={styles.skeletons}>{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} height="2rem" />)}</div>
        </Card>
      )}
      {!error && data && (data.length === 0 ? <HistoryEmpty filtered={Boolean(machine) || source !== 'all'} /> : <HistoryTable items={data} />)}
    </>
  )
}
