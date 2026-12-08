import { Activity, Database, Factory, History, LineChart, ShieldCheck } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { NavLink, useLocation, useOutlet } from 'react-router-dom'
import { pageEnter, springFast } from '../lib/motion'
import styles from './Layout.module.css'
import { ServerStatus } from './ServerStatus'

export const NAV = [
  { to: '/', label: 'Обзор оборудования', icon: Factory },
  { to: '/predict', label: 'Прогноз', icon: Activity },
  { to: '/history', label: 'История', icon: History },
  { to: '/model', label: 'Модель', icon: LineChart },
  { to: '/data', label: 'Данные', icon: Database },
  { to: '/admin', label: 'Администрирование', icon: ShieldCheck },
]

export function Layout() {
  const location = useLocation()
  const outlet = useOutlet()

  return (
    <div className={styles.shell}>
      <nav className={styles.sidebar} aria-label="Разделы">
        <div className={styles.brand}>
          <img src="/favicon.svg" alt="" width={28} height={28} />
          <span>Прогноз отказов</span>
        </div>
        <ul className={styles.links}>
          {NAV.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink to={to} end className={styles.link}>
                {({ isActive }) => (
                  <>
                    {isActive && <motion.span layoutId="nav-active" className={styles.active} transition={springFast} />}
                    <Icon size={18} className={styles.icon} />
                    <span className={styles.label}>{label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
        <ServerStatus />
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
