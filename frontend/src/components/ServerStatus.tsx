import { useEffect, useState } from 'react'
import { api } from '../api/client'
import type { Health } from '../api/types'
import { useI18n } from '../i18n/useI18n'
import styles from './Layout.module.css'

type State = 'checking' | 'ok' | 'noModel' | 'down'

// Checks the backend every 15 seconds so a stopped server is noticed at once
export function ServerStatus() {
  const { L } = useI18n()
  const [state, setState] = useState<State>('checking')

  useEffect(() => {
    const check = () =>
      api.get<Health>('/health')
        .then((h) => setState(h.model_loaded ? 'ok' : 'noModel'))
        .catch(() => setState('down'))
    check()
    const timer = setInterval(check, 15000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className={styles.status} data-state={state}>
      <span className={styles.statusDot} />
      {L.status[state]}
    </div>
  )
}
