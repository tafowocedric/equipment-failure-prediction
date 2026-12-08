import { Segmented } from '../../components/Segmented'
import { useI18n } from '../../i18n/useI18n'
import type { RiskFilter, TypeFilter } from './index'
import styles from './Overview.module.css'
import { text } from './text'

const RISK_VALUES: RiskFilter[] = ['all', 'low', 'medium', 'high']
const TYPE_VALUES: TypeFilter[] = ['all', 'L', 'M', 'H']

interface Props {
  risk: RiskFilter
  type: TypeFilter
  onRisk: (value: RiskFilter) => void
  onType: (value: TypeFilter) => void
}

export function FleetFilters({ risk, type, onRisk, onType }: Props) {
  const { L, t } = useI18n()
  const tx = t(text)
  const riskOptions = RISK_VALUES.map((v) => ({ value: v, label: v === 'all' ? L.all : L.riskShort[v] }))
  const typeOptions = TYPE_VALUES.map((v) => ({ value: v, label: v === 'all' ? L.all : v }))
  return (
    <div className={styles.filters}>
      <div className={styles.filter}>
        <span>{tx.riskFilter}</span>
        <Segmented label={tx.riskFilterAria} options={riskOptions} value={risk} onChange={onRisk} />
      </div>
      <div className={styles.filter}>
        <span>{tx.typeFilter}</span>
        <Segmented label={tx.typeFilterAria} options={typeOptions} value={type} onChange={onType} />
      </div>
    </div>
  )
}
