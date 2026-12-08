import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { ModelInfo } from '../../api/types'
import { useI18n } from '../../i18n/useI18n'
import { axisTick, tooltipStyle } from '../../lib/chartTheme'
import { text } from './text'

// Horizontal bars, largest share on top
export function FeatureImportance({ items }: { items: ModelInfo['feature_importance'] }) {
  const { L, fmt, t } = useI18n()
  const labels: Record<string, string> = { ...L.sensors, ...L.features }
  const rows = [...items].sort((a, b) => b.share - a.share).map((f) => ({ name: labels[f.feature] ?? f.feature, share: f.share }))
  return (
    <ResponsiveContainer width="100%" height={rows.length * 30 + 40}>
      <BarChart data={rows} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid horizontal={false} stroke="var(--line)" />
        <XAxis type="number" tick={axisTick} axisLine={false} tickLine={false} tickFormatter={(v: number) => fmt.percent(v, 0)} />
        <YAxis type="category" dataKey="name" width={160} tick={axisTick} axisLine={false} tickLine={false} />
        <Tooltip {...tooltipStyle} formatter={(v) => [fmt.percent(Number(v), 1), t(text).importanceShare]} />
        <Bar dataKey="share" fill="var(--accent)" radius={[0, 4, 4, 0]} barSize={16} animationDuration={600} />
      </BarChart>
    </ResponsiveContainer>
  )
}
