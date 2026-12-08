import type { BatchPrediction } from '../../api/types'
import type { Labels } from '../../i18n/labels'
import { SENSORS } from '../../lib/format'
import type { text } from './text'

export type BatchRow = BatchPrediction['results'][number] & { row: number; name?: string }
type BatchText = (typeof text)['ru']['batch']

// Row number is kept so rows can still be named after sorting
export function withRows(results: BatchPrediction['results']): BatchRow[] {
  return results.map((r, i) => ({ ...r, row: i + 1, name: r.machine_id ?? r.product_id ?? undefined }))
}

const cell = (value: string | number) => {
  const text = String(value)
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

// CSV in the chosen language, with a BOM so Excel opens Cyrillic correctly
export function downloadCsv(rows: BatchRow[], L: Labels, tx: BatchText) {
  const header = [tx.row, tx.machine, tx.type, ...SENSORS.map((s) => `${L.sensors[s.key]}, ${L.units[s.key]}`), tx.probability, tx.risk]
  const lines = rows.map((r) => [r.row, r.name ?? '', r.type, ...SENSORS.map((s) => r[s.key]), r.probability, L.risk[r.risk]].map(cell).join(','))
  const blob = new Blob(['﻿' + [header.map(cell).join(','), ...lines].join('\r\n')], { type: 'text/csv;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = tx.fileName
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}
