import { FileSpreadsheet, UploadCloud } from 'lucide-react'
import { useRef, useState } from 'react'
import { useI18n } from '../i18n/useI18n'
import styles from './FileDrop.module.css'

interface Props {
  file: File | null
  onFile: (file: File | null) => void
  hint?: string
}

// Drop a CSV here or click to choose one
export function FileDrop({ file, onFile, hint }: Props) {
  const { L } = useI18n()
  const input = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)

  return (
    <div
      className={`${styles.drop} ${over ? styles.over : ''}`}
      onClick={() => input.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); onFile(e.dataTransfer.files[0] ?? null) }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && input.current?.click()}
    >
      <input ref={input} type="file" accept=".csv" hidden onChange={(e) => onFile(e.target.files?.[0] ?? null)} />
      {file ? <FileSpreadsheet size={28} className={styles.icon} /> : <UploadCloud size={28} className={styles.icon} />}
      <strong>{file ? file.name : L.fileDrop.empty}</strong>
      <small>{file ? `${Math.max(1, Math.round(file.size / 1024))} ${L.fileDrop.kb}` : (hint ?? L.fileDrop.hint)}</small>
    </div>
  )
}
