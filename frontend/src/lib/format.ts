import type { Risk } from '../api/types'

// Codes only; the words for them are in i18n/labels.ts
export const RISKS: Risk[] = ['low', 'medium', 'high']

// The 5 sensors in the order shown in forms, tables and charts
export const SENSORS = [
  { key: 'air_temp_k' },
  { key: 'process_temp_k' },
  { key: 'rpm' },
  { key: 'torque_nm' },
  { key: 'tool_wear_min' },
] as const

export type SensorKey = (typeof SENSORS)[number]['key']
