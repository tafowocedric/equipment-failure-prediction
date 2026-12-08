// Spring presets. Critically damped (bounce 0) by default; bounce only after a physical gesture.
export const spring = { type: 'spring', bounce: 0, duration: 0.4 } as const
export const springFast = { type: 'spring', bounce: 0, duration: 0.3 } as const
export const springSheet = { type: 'spring', bounce: 0.15, duration: 0.35 } as const

// Page content rises gently into place
export const pageEnter = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
  transition: spring,
}

// Children of a list appear one after another
export const stagger = (index: number) => ({
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { ...spring, delay: Math.min(index, 12) * 0.025 },
})
