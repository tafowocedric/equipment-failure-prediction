import { useState } from 'react'
import { api, ApiError } from '../../api/client'
import type { BatchPrediction } from '../../api/types'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { FileDrop } from '../../components/FileDrop'
import { Notice } from '../../components/Notice'
import { useI18n } from '../../i18n/useI18n'
import styles from './Predict.module.css'
import { BatchResult } from './BatchResult'
import { text } from './text'

export function BatchMode() {
  const { L, t } = useI18n()
  const tx = t(text).batch
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<BatchPrediction | null>(null)
  const [error, setError] = useState<ApiError | null>(null)
  const [loading, setLoading] = useState(false)

  const run = async () => {
    setLoading(true)
    try {
      setResult(await api.upload<BatchPrediction>('/predict/batch', file))
      setError(null)
    } catch (e) {
      setResult(null)
      setError(e instanceof ApiError ? e : new ApiError(L.unexpected))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.stack}>
      <Card title={tx.fileTitle} subtitle={tx.fileSubtitle}>
        <div className={styles.stack}>
          <FileDrop file={file} onFile={(f) => { setFile(f); setError(null) }} />
          <div>
            <Button onClick={run} loading={loading} disabled={!file}>{tx.run}</Button>
          </div>
        </div>
      </Card>
      {error && <Notice kind="error" title={tx.failed} messages={error.messages} />}
      {result && <BatchResult result={result} />}
    </div>
  )
}
