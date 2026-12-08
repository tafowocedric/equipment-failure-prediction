import { X } from 'lucide-react'
import { AnimatePresence, motion, type PanInfo } from 'motion/react'
import { useEffect, type ReactNode } from 'react'
import { useI18n } from '../i18n/useI18n'
import { spring, springSheet } from '../lib/motion'
import styles from './Sheet.module.css'

interface Props {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

// Side panel: slides in from the right and leaves the same way; drag it right to close
export function Sheet({ open, onClose, title, children }: Props) {
  const { L } = useI18n()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // Close when thrown far or fast enough; otherwise the spring brings it back
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x + info.velocity.x * 0.2 > 160) onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className={styles.scrim} onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={spring} />
          <motion.aside
            className={styles.sheet}
            role="dialog"
            aria-label={title}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={springSheet}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{ left: 0.05, right: 0.6 }}
            onDragEnd={onDragEnd}
          >
            <header className={styles.header}>
              <h2>{title}</h2>
              <button className={styles.close} onClick={onClose} aria-label={L.close}><X size={18} /></button>
            </header>
            <div className={styles.body}>{children}</div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
