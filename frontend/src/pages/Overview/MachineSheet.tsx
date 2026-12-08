import { api } from '../../api/client'
import type { MachineState } from '../../api/types'
import { Notice } from '../../components/Notice'
import { RiskBadge } from '../../components/RiskBadge'
import { Sheet } from '../../components/Sheet'
import { Skeleton } from '../../components/Skeleton'
import { useI18n } from '../../i18n/useI18n'
import { SENSORS } from '../../lib/format'
import { useApi } from '../../lib/useApi'
import { SensorChart } from './SensorChart'
import styles from './MachineSheet.module.css'
import { text } from './text'

const RISK_COLOR = { high: 'var(--high)', medium: 'var(--medium)', low: 'var(--low)' }

// ФТ-17: last 24 hours (144 readings every 10 minutes) of the selected machine
export function MachineSheet({ machine, onClose }: { machine: MachineState | null; onClose: () => void }) {
  const { L, fmt, t } = useI18n()
  const tx = t(text)
  const id = machine?.machine_id
  const { data, error, loading } = useApi(() => (id ? api.get<MachineState[]>(`/fleet/${encodeURIComponent(id)}/readings`, { limit: 144 }) : Promise.resolve([])), [id])
  return (
    <Sheet open={!!machine} onClose={onClose} title={id ? L.machine(id) : ''}>
      {machine && (
        <div className={styles.content}>
          <div className={styles.summary}>
            <RiskBadge risk={machine.risk} size="l" />
            <span className={`${styles.probability} num`}>{fmt.percent(machine.probability)}</span>
            <span className="caption">{tx.sheetMeta(machine.type, fmt.dateTime(machine.timestamp))}</span>
          </div>
          <dl className={styles.readings}>
            {SENSORS.map((s) => (
              <div key={s.key}>
                <dt>{L.sensors[s.key]}</dt>
                <dd className="num">{fmt.num(machine[s.key])} {L.units[s.key]}</dd>
              </div>
            ))}
          </dl>
          {error && <Notice kind="error" messages={error.messages} />}
          {loading || !data ? (
            <div className={styles.charts}>{[0, 1, 2].map((i) => <Skeleton key={i} height="12rem" />)}</div>
          ) : (
            <div className={styles.charts}>
              <SensorChart data={data} dataKey="probability" label={tx.failureProbability} color={RISK_COLOR[machine.risk]} format={(v) => fmt.percent(v, 0)} domain={[0, 1]} />
              {SENSORS.map((s) => <SensorChart key={s.key} data={data} dataKey={s.key} label={L.sensors[s.key]} unit={L.units[s.key]} />)}
            </div>
          )}
          <p className="caption">{tx.sheetCaption}</p>
        </div>
      )}
    </Sheet>
  )
}
