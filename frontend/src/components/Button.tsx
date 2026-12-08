import { motion } from 'motion/react'
import type { ComponentProps, ReactNode } from 'react'
import { springFast } from '../lib/motion'
import styles from './Button.module.css'

interface Props extends Omit<ComponentProps<typeof motion.button>, 'children'> {
  variant?: 'primary' | 'secondary' | 'ghost'
  loading?: boolean
  icon?: ReactNode
  children?: ReactNode
}

// Press feedback starts on pointer-down, not on release
export function Button({ variant = 'primary', loading, icon, children, disabled, className, ...rest }: Props) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      transition={springFast}
      className={`${styles.button} ${styles[variant]} ${className ?? ''}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <span className={styles.spinner} aria-hidden /> : icon}
      {children}
    </motion.button>
  )
}
