import { Gauge as GaugeIcon } from 'lucide-react'
import { motion } from 'motion/react'
import type { Prediction } from '../../api/types'
import { Card } from '../../components/Card'
import { Notice } from '../../components/Notice'
import { RiskBadge } from '../../components/RiskBadge'
import { useI18n } from '../../i18n/useI18n'
import { spring } from '../../lib/motion'
import { Gauge } from './Gauge'
import styles from './SingleResult.module.css'
import { text } from './text'
import { UnusualList } from './UnusualList'

export function SingleResult({ result }: { result: Prediction | null }) {
  const tx = useI18n().t(text).result
  if (!result) {
    return (
      <Card title={tx.title}>
        <div className={styles.empty}>
          <GaugeIcon size={32} />
          <p>{tx.empty}</p>
        </div>
      </Card>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={spring}>
      <Card title={tx.title} subtitle={tx.saved}>
        <div className={styles.body}>
          <div className={styles.summary}>
            <Gauge probability={result.probability} risk={result.risk} />
            <RiskBadge risk={result.risk} size="l" />
          </div>
          {result.risk === 'high' && <Notice kind="warning" title={tx.warningTitle} messages={[tx.warning]} />}
          {result.unusual_sensors.length > 0 && <UnusualList sensors={result.unusual_sensors} />}
        </div>
      </Card>
    </motion.div>
  )
}
