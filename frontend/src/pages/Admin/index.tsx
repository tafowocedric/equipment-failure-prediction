import { LogOut } from 'lucide-react'
import { useState } from 'react'
import { api } from '../../api/client'
import type { ModelInfo } from '../../api/types'
import { Button } from '../../components/Button'
import { PageHeader } from '../../components/PageHeader'
import { useI18n } from '../../i18n/useI18n'
import { useApi } from '../../lib/useApi'
import styles from './Admin.module.css'
import { CurrentModelCard } from './CurrentModelCard'
import { LoginCard } from './LoginCard'
import { RetrainCard } from './RetrainCard'
import { text } from './text'

// Kept for the browser tab only, so a page reload stays unlocked
const KEY = 'admin-password'

export default function Admin() {
  const [password, setPassword] = useState(() => sessionStorage.getItem(KEY))
  const login = (value: string) => { sessionStorage.setItem(KEY, value); setPassword(value) }
  const logout = () => { sessionStorage.removeItem(KEY); setPassword(null) }
  const tx = useI18n().t(text)

  if (!password) {
    return (
      <div className={styles.page}>
        <PageHeader title={tx.title} />
        <LoginCard onLogin={login} />
      </div>
    )
  }
  return <AdminPanel password={password} onLogout={logout} />
}

function AdminPanel({ password, onLogout }: { password: string; onLogout: () => void }) {
  const { t, lang } = useI18n()
  const tx = t(text)
  const { data, error, loading, reload } = useApi(() => api.get<ModelInfo>('/model/info'), [lang])
  return (
    <div className={styles.page}>
      <PageHeader
        title={tx.title}
        subtitle={tx.subtitle}
        actions={<Button variant="secondary" icon={<LogOut size={16} />} onClick={onLogout}>{tx.logout}</Button>}
      />
      <div className={styles.grid}>
        <CurrentModelCard info={data} error={error} loading={loading} />
        <RetrainCard password={password} onDone={reload} />
      </div>
    </div>
  )
}
