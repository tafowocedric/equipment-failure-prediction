import { SearchX } from 'lucide-react'
import type { MachineState } from '../../api/types'
import { Skeleton } from '../../components/Skeleton'
import { useI18n } from '../../i18n/useI18n'
import { MachineCard } from './MachineCard'
import styles from './Overview.module.css'
import { text } from './text'

interface Props {
  machines: MachineState[] | null
  onSelect: (machine: MachineState) => void
}

export function MachineGrid({ machines, onSelect }: Props) {
  const tx = useI18n().t(text)
  if (!machines) return <div className={styles.grid}>{[0, 1, 2, 3, 4, 5].map((i) => <Skeleton key={i} height="11rem" />)}</div>
  if (!machines.length) {
    return (
      <div className={styles.empty}>
        <SearchX size={28} />
        <strong>{tx.emptyTitle}</strong>
        <span>{tx.emptyHint}</span>
      </div>
    )
  }
  return (
    <div className={styles.grid}>
      {machines.map((m, i) => <MachineCard key={m.machine_id} machine={m} index={i} onClick={() => onSelect(m)} />)}
    </div>
  )
}
