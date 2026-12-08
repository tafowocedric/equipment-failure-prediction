import { useEffect, useState } from 'react'
import { api } from '../api/client'
import type { Health } from '../api/types'
import styles from './Layout.module.css'

type State = 'checking' | 'ok' | 'no-model' | 'down'

const TEXT: Record<State, string> = {
  checking: 'Проверка сервера…',
  ok: 'Сервер работает',
  'no-model': 'Модель не обучена',
  down: 'Сервер недоступен',
}

// Checks the backend every 15 seconds so a stopped server is noticed at once
export function ServerStatus() {
  const [state, setState] = useState<State>('checking')

  useEffect(() => {
    const check = () =>
      api.get<Health>('/health')
        .then((h) => setState(h.model_loaded ? 'ok' : 'no-model'))
        .catch(() => setState('down'))
    check()
    const timer = setInterval(check, 15000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className={styles.status} data-state={state}>
      <span className={styles.statusDot} />
      {TEXT[state]}
    </div>
  )
}
