import type { FormEvent } from 'react'
import type { ProductType } from '../../api/types'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { useI18n } from '../../i18n/useI18n'
import { SENSORS, type SensorKey } from '../../lib/format'
import styles from './SingleForm.module.css'
import { text } from './text'

export type FormValues = { machine_id: string; type: ProductType } & Record<SensorKey, string>

const PRESETS: { key: 'normal' | 'worn'; values: Omit<FormValues, 'machine_id'> }[] = [
  { key: 'normal', values: { type: 'M', air_temp_k: '300', process_temp_k: '310', rpm: '1500', torque_nm: '40', tool_wear_min: '100' } },
  { key: 'worn', values: { type: 'L', air_temp_k: '302', process_temp_k: '311', rpm: '1300', torque_nm: '65', tool_wear_min: '225' } },
]

// Empty inputs are left out, so the server answers «значение не указано» (Т-10)
export function toReading(values: FormValues) {
  const body: Record<string, string | number> = { type: values.type }
  if (values.machine_id.trim()) body.machine_id = values.machine_id.trim()
  for (const { key } of SENSORS) if (values[key].trim() !== '') body[key] = Number(values[key])
  return body
}

interface Props {
  values: FormValues
  onChange: (values: FormValues) => void
  onSubmit: () => void
  loading: boolean
}

export function SingleForm({ values, onChange, onSubmit, loading }: Props) {
  const { L, t } = useI18n()
  const tx = t(text).form
  const set = (key: keyof FormValues, value: string) => onChange({ ...values, [key]: value })
  const submit = (e: FormEvent) => { e.preventDefault(); onSubmit() }

  return (
    <Card title={tx.title} subtitle={tx.subtitle}>
      <div className={styles.presets}>
        {PRESETS.map((p) => (
          <Button key={p.key} type="button" variant="secondary" onClick={() => onChange({ ...values, ...p.values })}>{tx[p.key]}</Button>
        ))}
      </div>
      <form className={styles.form} onSubmit={submit} noValidate>
        <label className={styles.field}>
          <span>{tx.machine} <small>{tx.optional}</small></span>
          <input value={values.machine_id} onChange={(e) => set('machine_id', e.target.value)} placeholder={tx.machineHint} />
        </label>
        <label className={styles.field}>
          <span>{tx.type}</span>
          <select value={values.type} onChange={(e) => set('type', e.target.value)}>
            {Object.entries(L.types).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
          </select>
        </label>
        {SENSORS.map((s) => (
          <label key={s.key} className={styles.field}>
            <span>{L.sensors[s.key]}, <small>{L.units[s.key]}</small></span>
            <input className="num" type="number" step="any" inputMode="decimal" value={values[s.key]} onChange={(e) => set(s.key, e.target.value)} />
          </label>
        ))}
        <Button type="submit" loading={loading} className={styles.submit}>{tx.submit}</Button>
      </form>
    </Card>
  )
}
