import { useState } from 'react'
import { ApiError, api } from '../../api/client'
import type { DataSummary } from '../../api/types'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { FileDrop } from '../../components/FileDrop'
import { Notice } from '../../components/Notice'
import { useI18n } from '../../i18n/useI18n'
import styles from './Data.module.css'
import { text } from './text'

type Result = { ok: true; summary: DataSummary } | { ok: false; messages: string[] }

// A bad file only shows a list of messages; the page keeps working (Т-2)
export function ValidateCard() {
  const { L, t } = useI18n()
  const tx = t(text)
  const [file, setFile] = useState<File | null>(null)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<Result | null>(null)

  const check = async () => {
    if (!file) return
    setBusy(true)
    try {
      const res = await api.upload<{ valid: boolean; summary: DataSummary }>('/data/validate', file)
      setResult({ ok: true, summary: res.summary })
    } catch (e) {
      setResult({ ok: false, messages: e instanceof ApiError ? e.messages : [L.unexpected] })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card title={tx.checkTitle} subtitle={tx.checkSubtitle}>
      <div className={styles.stack}>
        <FileDrop file={file} onFile={(f) => { setFile(f); setResult(null) }} />
        <div className={styles.row}>
          <Button onClick={check} loading={busy} disabled={!file}>{tx.check}</Button>
        </div>
        {result?.ok === true && <Notice kind="success" title={tx.passed}><UploadedFacts summary={result.summary} /></Notice>}
        {result?.ok === false && <Notice kind="error" title={tx.failed} messages={result.messages} />}
      </div>
    </Card>
  )
}

function UploadedFacts({ summary }: { summary: DataSummary }) {
  const { fmt, t } = useI18n()
  const tx = t(text)
  const types = (['L', 'M', 'H'] as const).map((t) => `${t}: ${fmt.int(summary.type_counts[t] ?? 0)}`).join(', ')
  return (
    <div className={`${styles.facts} num`}>
      <span>{tx.rows}: {fmt.int(summary.rows)}</span>
      {summary.failures !== undefined && <span>{tx.failures}: {fmt.int(summary.failures)} ({fmt.percent(summary.failure_share ?? 0)})</span>}
      <span>{tx.types}: {types}</span>
    </div>
  )
}
