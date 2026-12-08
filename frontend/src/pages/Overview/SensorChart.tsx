import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { MachineState } from '../../api/types'
import { useI18n } from '../../i18n/useI18n'
import styles from './SensorChart.module.css'
import { text } from './text'

interface Props {
  data: MachineState[]
  dataKey: 'probability' | 'air_temp_k' | 'process_temp_k' | 'rpm' | 'torque_nm' | 'tool_wear_min'
  label: string
  unit?: string
  color?: string
  format?: (value: number) => string
  domain?: [number, number]
}

const TICK = { fontSize: 11, fill: 'var(--text-3)' }

// One small time series chart: thin line, no dots, soft grid
export function SensorChart({ data, dataKey, label, unit, color = 'var(--accent)', format, domain }: Props) {
  const { fmt, t } = useI18n()
  const tx = t(text)
  const show = format ?? ((v: number) => `${fmt.num(v)}${unit ? ' ' + unit : ''}`)
  return (
    <figure className={styles.chart}>
      <figcaption className={styles.title}>{label}{unit && <span> · {unit}</span>}</figcaption>
      <ResponsiveContainer width="100%" height={150}>
        <LineChart data={data} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="var(--line)" vertical={false} />
          <XAxis dataKey="timestamp" tickFormatter={fmt.time} tick={TICK} tickLine={false} axisLine={false} minTickGap={40} />
          <YAxis domain={domain ?? ['auto', 'auto']} tickFormatter={(v: number) => (format ? format(v) : fmt.num(v))} tick={TICK} tickLine={false} axisLine={false} width={48} />
          <Tooltip
            labelFormatter={(v) => tx.timeLabel(fmt.time(String(v)))}
            formatter={(v) => [show(Number(v)), label]}
            contentStyle={{ background: 'var(--surface)', border: 'none', borderRadius: 10, boxShadow: 'var(--shadow-l)', fontSize: 12 }}
          />
          <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={false} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </figure>
  )
}
