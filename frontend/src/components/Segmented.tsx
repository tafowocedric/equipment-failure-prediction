import { motion } from 'motion/react'
import { useId, type ReactNode } from 'react'
import { springFast } from '../lib/motion'
import styles from './Segmented.module.css'

interface Option<T> {
  value: T
  label: ReactNode
  title?: string
}

interface Props<T> {
  options: Option<T>[]
  value: T
  onChange: (value: T) => void
  label?: string
}

// The selected pill slides between options instead of jumping
export function Segmented<T extends string>({ options, value, onChange, label }: Props<T>) {
  const id = useId()
  return (
    <div className={styles.group} role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          role="radio"
          aria-checked={option.value === value}
          aria-label={option.title}
          title={option.title}
          className={styles.option}
          onClick={() => onChange(option.value)}
        >
          {option.value === value && <motion.span layoutId={id} className={styles.pill} transition={springFast} />}
          <span className={styles.text}>{option.label}</span>
        </button>
      ))}
    </div>
  )
}
