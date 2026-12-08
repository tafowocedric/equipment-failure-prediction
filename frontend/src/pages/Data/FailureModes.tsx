import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useI18n } from '../../i18n/useI18n'
import { axisTick, tooltipStyle } from '../../lib/chartTheme'
import { text } from './text'

// One record can have several failure modes, so the sum may exceed the failure count
export function FailureModes({ modes }: { modes: Record<string, number> }) {
  const { fmt, t } = useI18n()
  const tx = t(text)
  const rows = Object.entries(modes).map(([code, count]) => ({ name: tx.modes[code] ?? code, count })).sort((a, b) => b.count - a.count)
  return (
    <ResponsiveContainer width="100%" height={rows.length * 36 + 32}>
      <BarChart data={rows} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid horizontal={false} stroke="var(--line)" />
        <XAxis type="number" allowDecimals={false} tick={axisTick} axisLine={false} tickLine={false} />
        <YAxis type="category" dataKey="name" width={170} tick={axisTick} axisLine={false} tickLine={false} />
        <Tooltip {...tooltipStyle} formatter={(v) => [fmt.int(Number(v)), tx.cases]} />
        <Bar dataKey="count" fill="var(--high)" radius={[0, 4, 4, 0]} barSize={18} animationDuration={600} />
      </BarChart>
    </ResponsiveContainer>
  )
}
