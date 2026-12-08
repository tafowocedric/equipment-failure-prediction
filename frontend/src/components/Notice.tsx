import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { spring } from '../lib/motion'
import styles from './Notice.module.css'

const ICONS = { info: Info, success: CheckCircle2, warning: AlertTriangle, error: XCircle }

interface Props {
  kind?: keyof typeof ICONS
  title?: string
  messages?: string[]
  children?: ReactNode
}

// Status, success, warning and error messages share one look
export function Notice({ kind = 'info', title, messages, children }: Props) {
  const Icon = ICONS[kind]
  return (
    <motion.div
      role={kind === 'error' || kind === 'warning' ? 'alert' : 'status'}
      className={`${styles.notice} ${styles[kind]}`}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={spring}
    >
      <Icon size={20} className={styles.icon} />
      <div className={styles.body}>
        {title && <strong>{title}</strong>}
        {messages && messages.length > 1 ? (
          <ul>{messages.map((m) => <li key={m}>{m}</li>)}</ul>
        ) : (
          messages?.[0] && <p>{messages[0]}</p>
        )}
        {children}
      </div>
    </motion.div>
  )
}
