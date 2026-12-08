import { useState } from 'react'
import { PageHeader } from '../../components/PageHeader'
import { Segmented } from '../../components/Segmented'
import { useI18n } from '../../i18n/useI18n'
import { BatchMode } from './BatchMode'
import styles from './Predict.module.css'
import { SingleMode } from './SingleMode'
import { text } from './text'

type Mode = 'single' | 'batch'

export default function Predict() {
  const tx = useI18n().t(text)
  const [mode, setMode] = useState<Mode>('single')
  const modes = [{ value: 'single' as const, label: tx.modes.single }, { value: 'batch' as const, label: tx.modes.batch }]
  return (
    <>
      <PageHeader title={tx.title} subtitle={tx.subtitle} />
      <div className={styles.modes}>
        <Segmented options={modes} value={mode} onChange={setMode} label={tx.modes.label} />
      </div>
      {mode === 'single' ? <SingleMode /> : <BatchMode />}
    </>
  )
}
