import { History } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '../../components/Card'
import { useI18n } from '../../i18n/useI18n'
import styles from './HistoryEmpty.module.css'
import { text } from './text'

export function HistoryEmpty({ filtered }: { filtered: boolean }) {
  const tx = useI18n().t(text).empty
  return (
    <Card>
      <div className={styles.empty}>
        <History size={32} />
        <strong>{filtered ? tx.filtered : tx.title}</strong>
        <p>{filtered ? tx.hintFiltered : tx.hint}<Link to="/predict">{tx.link}</Link>{tx.after}</p>
      </div>
    </Card>
  )
}
