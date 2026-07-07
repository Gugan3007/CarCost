export const PILLAR_COLORS = {
  depreciation: '#f59e0b',
  fuel: '#10b981',
  insurance: '#0ea5e9',
  maintenance: '#f43f5e',
  fees: '#8b5cf6',
  financing: '#6366f1',
} as const;

export const PILLAR_LABELS = {
  depreciation: 'Depreciation',
  fuel: 'Fuel / Energy',
  insurance: 'Insurance',
  maintenance: 'Maintenance',
  fees: 'Fees & Taxes',
  financing: 'Financing',
} as const;

export type PillarKey = keyof typeof PILLAR_COLORS;

export const PILLAR_KEYS: readonly PillarKey[] = [
  'depreciation',
  'fuel',
  'insurance',
  'maintenance',
  'fees',
  'financing',
] as const;

export const BASE_PILLAR_KEYS: readonly Exclude<PillarKey, 'financing'>[] = [
  'depreciation',
  'fuel',
  'insurance',
  'maintenance',
  'fees',
] as const;

/** Class average TCO benchmarks (5-year) by vehicle type for delta calculations */
export const CLASS_BENCHMARKS: Record<string, number> = {
  sedan: 35_000,
  suv: 45_000,
  truck: 50_000,
  coupe: 38_000,
  hatchback: 32_000,
  van: 42_000,
  convertible: 40_000,
  wagon: 36_000,
  electric: 30_000,
  hybrid: 33_000,
  default: 37_000,
} as const;

/** Horizon scale factors for benchmark adjustment */
export const HORIZON_BENCHMARK_SCALE: Record<number, number> = {
  3: 0.55,
  5: 1.0,
  10: 2.15,
} as const;
