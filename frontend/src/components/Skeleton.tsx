import styles from './Skeleton.module.css'

// Grey placeholder shaped like the content that is loading
export function Skeleton({ height = '1rem', width = '100%' }: { height?: string; width?: string }) {
  return <div className={styles.skeleton} style={{ height, width }} aria-hidden />
}
