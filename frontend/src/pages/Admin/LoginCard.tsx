import { Lock } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { ApiError, api } from '../../api/client'
import { Button } from '../../components/Button'
import { Notice } from '../../components/Notice'
import { useI18n } from '../../i18n/useI18n'
import { spring } from '../../lib/motion'
import styles from './LoginCard.module.css'
import { text } from './text'

// Admin functions are password-protected (НФТ-14); the backend checks the password
export function LoginCard({ onLogin }: { onLogin: (password: string) => void }) {
  const { L, t } = useI18n()
  const tx = t(text)
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState<string[] | null>(null)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!password) return setErrors([tx.enterPassword])
    setBusy(true)
    try {
      await api.post('/admin/login', {}, { 'X-Admin-Password': password })
      onLogin(password)
    } catch (err) {
      setErrors(err instanceof ApiError ? err.messages : [L.unexpected])
      setBusy(false)
    }
  }

  return (
    <div className={styles.wrap}>
      <motion.div className={styles.card} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={spring}>
        <span className={styles.lock}><Lock size={24} /></span>
        <div>
          <h2>{tx.loginTitle}</h2>
          <p className="caption">{tx.loginCaption}</p>
        </div>
        <form className={styles.form} onSubmit={submit}>
          <input type="password" placeholder={tx.password} autoComplete="current-password" autoFocus value={password} onChange={(e) => { setPassword(e.target.value); setErrors(null) }} aria-label={tx.password} />
          <Button type="submit" loading={busy} className={styles.button}>{tx.login}</Button>
        </form>
        {errors && <Notice kind="error" messages={errors} />}
      </motion.div>
    </div>
  )
}
