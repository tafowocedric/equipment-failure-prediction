import { Activity, Database, Factory, History, LineChart, ShieldCheck } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { NavLink, useLocation, useOutlet } from 'react-router-dom'
import { useI18n } from '../i18n/useI18n'
import { pageEnter, springFast } from '../lib/motion'
import styles from './Layout.module.css'
import { LanguageSwitch } from './LanguageSwitch'
import { ServerStatus } from './ServerStatus'
import { ThemeSwitch } from './ThemeSwitch'

// Labels come from L.nav in the same order
const NAV = [
  { to: '/', icon: Factory },
  { to: '/predict', icon: Activity },
  { to: '/history', icon: History },
  { to: '/model', icon: LineChart },
  { to: '/data', icon: Database },
  { to: '/admin', icon: ShieldCheck },
]

export function Layout() {
  const { L } = useI18n()
  const location = useLocation()
  const outlet = useOutlet()

  return (
    <div className={styles.shell}>
      <nav className={styles.sidebar}>
        <div className={styles.brand}>
          <img src="/favicon.svg" alt="" width={28} height={28} />
          <span>{L.brand}</span>
        </div>
        <ul className={styles.links}>
          {NAV.map(({ to, icon: Icon }, i) => (
            <li key={to}>
              <NavLink to={to} end className={styles.link}>
                {({ isActive }) => (
                  <>
                    {isActive && <motion.span layoutId="nav-active" className={styles.active} transition={springFast} />}
                    <Icon size={18} className={styles.icon} />
                    <span className={styles.label}>{L.nav[i]}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className={styles.footer}>
          <div className={styles.switches}>
            <LanguageSwitch />
            <ThemeSwitch />
          </div>
          <ServerStatus />
        </div>
      </nav>
      <main className={styles.main}>
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} {...pageEnter}>
            {outlet}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}
