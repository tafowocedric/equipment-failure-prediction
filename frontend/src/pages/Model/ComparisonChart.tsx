import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { ModelInfo } from '../../api/types'
import { useI18n } from '../../i18n/useI18n'
import { axisTick, tooltipStyle } from '../../lib/chartTheme'
import { text } from './text'

// Grouped bars: one group per model, one bar per metric
export function ComparisonChart({ info }: { info: ModelInfo }) {
  const { L, fmt, t } = useI18n()
  const tx = t(text)
  const series = [
    { key: 'precision', name: tx.precision, color: 'var(--accent)' },
    { key: 'recall', name: tx.recall, color: 'var(--low)' },
    { key: 'f1', name: tx.f1, color: 'var(--medium)' },
    { key: 'roc_auc', name: 'ROC-AUC', color: 'var(--text-3)' },
  ]
  const rows = info.comparison.map((row) => ({ model: L.models[row.model] ?? row.model, ...row.at_high_risk }))
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={rows} margin={{ top: 16, right: 8, left: -16, bottom: 0 }} barCategoryGap="24%">
        <CartesianGrid vertical={false} stroke="var(--line)" />
        <XAxis dataKey="model" tick={axisTick} axisLine={false} tickLine={false} />
        <YAxis domain={[0, 1]} ticks={[0, 0.2, 0.4, 0.6, 0.8, 1]} tick={axisTick} axisLine={false} tickLine={false} tickFormatter={(v: number) => fmt.num(v, 1)} />
        <Tooltip {...tooltipStyle} formatter={(v) => fmt.metric(Number(v))} />
        <Legend itemSorter={null} wrapperStyle={{ fontSize: 13, color: 'var(--text-2)' }} iconType="circle" iconSize={8} />
        {series.map((s) => (
          <Bar key={s.key} dataKey={s.key} name={s.name} fill={s.color} radius={[4, 4, 0, 0]} animationDuration={600} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}
