// ─── Fuel & Body Classifications ─────────────────────────────────────────────

export type FuelType = 'gas' | 'hybrid' | 'ev';

export type BodyClass = 'sedan' | 'suv' | 'truck' | 'sports' | 'luxury';

export type InsuranceRiskTier = 'economy' | 'standard' | 'sport' | 'luxury' | 'ev';

export type Condition = 'excellent' | 'good' | 'fair';

export type CommuteProfile = 'city' | 'highway' | 'mixed' | 'weekend';

// ─── Vehicle ─────────────────────────────────────────────────────────────────

export interface Vehicle {
  make: string;
  model: string;
  years: number[];
  msrp: Record<number, number>;
  bodyClass: BodyClass;
  fuelType: FuelType;
  mpg: number;
  depreciationProfile: number[];
  warrantyYears: number;
  insuranceRiskTier: InsuranceRiskTier;
}

// ─── Region / State ──────────────────────────────────────────────────────────

export interface Region {
  state: string;
  abbreviation: string;
  gasPrice: number;
  electricityPrice: number;
  salesTaxRate: number;
  registrationFee: number;
  annualRoadTax: number;
  insuranceBaseRate: number;
  insuranceMultiplier: number;
}

// ─── Cost Breakdown ──────────────────────────────────────────────────────────

export interface YearlyCostBreakdown {
  year: number;
  depreciation: number;
  fuel: number;
  insurance: number;
  maintenance: number;
  fees: number;
  financing: number;
  total: number;
  cumulativeTotal: number;
}

// ─── Spike Events ────────────────────────────────────────────────────────────

export interface SpikeEvent {
  year: number;
  title: string;
  description: string;
  estimatedCost: number;
  severity: 'info' | 'warning' | 'critical';
}

// ─── Pillar Costs ────────────────────────────────────────────────────────────

export interface PillarCosts {
  depreciation: number;
  insurance: number;
  maintenance: number;
  fuel: number;
  fees: number;
}

// ─── Financing ───────────────────────────────────────────────────────────────

export interface FinancingConfig {
  isFinanced: boolean;
  downPaymentPercent: number;
  apr: number;
  termMonths: number;
}

// ─── Vehicle Configuration ───────────────────────────────────────────────────

export interface VehicleConfig {
  vehicle: Vehicle | null;
  selectedYear: number;
  isNew: boolean;
  currentMileage: number;
  currentAge: number;
  condition: Condition;
  annualMileage: number;
  commuteProfile: CommuteProfile;
  region: Region | null;
  financing: FinancingConfig;
  horizon: 3 | 5 | 10;
}

// ─── TCO Result ──────────────────────────────────────────────────────────────

export interface TCOResult {
  yearlyBreakdowns: YearlyCostBreakdown[];
  totalCost: number;
  costPerMile: number;
  effectiveMonthlyCost: number;
  resaleValue: number;
  totalInterest: number;
  monthlyPayment: number;
  spikes: SpikeEvent[];
}
