import { useState } from 'react'
import { api, ApiError } from '../../api/client'
import type { Prediction } from '../../api/types'
import { Notice } from '../../components/Notice'
import { useI18n } from '../../i18n/useI18n'
import { SingleForm, toReading, type FormValues } from './SingleForm'
import { SingleResult } from './SingleResult'
import styles from './Predict.module.css'
import { text } from './text'

const EMPTY: FormValues = { machine_id: '', type: 'M', air_temp_k: '', process_temp_k: '', rpm: '', torque_nm: '', tool_wear_min: '' }

// One machine: the form on the left, the result on the right (stacked on narrow screens)
export function SingleMode() {
  const { L, t } = useI18n()
  const tx = t(text)
  const [values, setValues] = useState<FormValues>(EMPTY)
  const [result, setResult] = useState<Prediction | null>(null)
  const [error, setError] = useState<ApiError | null>(null)
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    setLoading(true)
    try {
      setResult(await api.post<Prediction>('/predict', toReading(values)))
      setError(null)
    } catch (e) {
      // An old result next to an error would look like the answer for the new values
      setResult(null)
      setError(e instanceof ApiError ? e : new ApiError(L.unexpected))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.grid}>
      <div className={styles.stack}>
        <SingleForm values={values} onChange={setValues} onSubmit={submit} loading={loading} />
        {error && <Notice kind="error" title={tx.form.invalid} messages={error.messages} />}
      </div>
      <SingleResult result={result} />
    </div>
  )
}
