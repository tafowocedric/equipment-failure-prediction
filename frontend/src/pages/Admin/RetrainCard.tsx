import { useState } from 'react'
import { ApiError, api } from '../../api/client'
import type { Metrics } from '../../api/types'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { FileDrop } from '../../components/FileDrop'
import { Notice } from '../../components/Notice'
import { useI18n } from '../../i18n/useI18n'
import styles from './Admin.module.css'
import { text } from './text'

interface RetrainResult {
  model_name: string
  metrics: Metrics
  trained_at: string
}

// Training takes about 15 s; the old model keeps working until the new one is saved
export function RetrainCard({ password, onDone }: { password: string; onDone: () => void }) {
  const { L, fmt, t } = useI18n()
  const tx = t(text)
  const [file, setFile] = useState<File | null>(null)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<RetrainResult | null>(null)
  const [errors, setErrors] = useState<string[] | null>(null)

  const retrain = async () => {
    setBusy(true)
    setResult(null)
    setErrors(null)
    try {
      setResult(await api.upload<RetrainResult>('/admin/retrain', file, { 'X-Admin-Password': password }))
      setFile(null)
      onDone()
    } catch (e) {
      setErrors(e instanceof ApiError ? e.messages : [L.unexpected])
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card title={tx.retrainTitle}>
      <div className={styles.stack}>
        <p className={styles.text}>{tx.retrainText}</p>
        <FileDrop file={file} onFile={setFile} hint={tx.fileHint} />
        <div className={styles.row}>
          <Button onClick={retrain} loading={busy}>{tx.retrain}</Button>
        </div>
        {busy && <Notice kind="info" messages={[tx.training]} />}
        {errors && <Notice kind="error" title={tx.retrainFailed} messages={errors} />}
        {result && (
          <Notice kind="success" title={tx.updated(L.models[result.model_name] ?? result.model_name)}>
            <p className="num">{tx.result(fmt.metric(result.metrics.precision), fmt.metric(result.metrics.recall), fmt.metric(result.metrics.roc_auc), fmt.dateTime(result.trained_at))}</p>
          </Notice>
        )}
      </div>
    </Card>
  )
}
