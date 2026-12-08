// Shapes of the backend responses (see backend/app/schemas.py)
export type Risk = 'low' | 'medium' | 'high'
export type ProductType = 'L' | 'M' | 'H'

export interface Reading {
  machine_id?: string | null
  type: ProductType
  air_temp_k: number
  process_temp_k: number
  rpm: number
  torque_nm: number
  tool_wear_min: number
}

export interface UnusualSensor {
  feature: string
  name_ru: string
  value: number
  normal_mean: number
  z_score: number
  direction: string
}

export interface Prediction {
  probability: number
  risk: Risk
  risk_ru: string
  warning: string | null
  unusual_sensors: UnusualSensor[]
}

export type RiskCounts = Record<Risk, number>

export interface BatchPrediction {
  rows: number
  risk_counts: RiskCounts
  high_risk_share: number
  results: (Reading & { probability: number; risk: Risk; risk_ru: string; product_id?: string; udi?: number })[]
}

export interface MachineState extends Reading {
  machine_id: string
  timestamp: string
  probability: number
  risk: Risk
  risk_ru: string
}

export interface FleetOverview {
  total: number
  risk_counts: RiskCounts
  high_risk_share: number
  machines: MachineState[]
}

export interface HistoryItem extends Reading {
  id: number
  created_at: string
  probability: number
  risk: Risk
  source: 'manual' | 'batch'
}

export interface Metrics {
  threshold: number
  precision: number
  recall: number
  f1: number
  roc_auc: number
  confusion: { tn: number; fp: number; fn: number; tp: number }
}

export interface ModelInfo {
  model_name: string
  threshold: number
  metrics: Metrics
  comparison: { model: string; train_seconds: number; tuned: Metrics; at_high_risk: Metrics }[]
  feature_importance: { feature: string; share: number }[]
  rows: { train: number; test: number }
  trained_at: string
}

export interface DataSummary {
  rows: number
  type_counts: Record<ProductType, number>
  sensors: Record<string, { min: number; max: number; mean: number; std: number }>
  failures?: number
  failure_share?: number
  failure_modes?: Record<string, number>
}

export interface Health {
  status: string
  model_loaded: boolean
}
