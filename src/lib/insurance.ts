import type { InsuranceRiskTier } from '../data/types';

// ─── Risk Tier Multipliers ───────────────────────────────────────────────────
const RISK_TIER_MULTIPLIER: Record<InsuranceRiskTier, number> = {
  economy: 0.82,
  standard: 1.0,
  sport: 1.35,
  luxury: 1.45,
  ev: 0.95,
};

/**
 * Insurance decreases as the vehicle ages and depreciates.
 * We model a gentle decay: each year the age-discount deepens by ~2.5 %,
 * capped at 25 % discount after 10 years.
 */
function ageDiscount(vehicleAge: number): number {
  const discount = Math.min(vehicleAge * 0.025, 0.25);
  return 1 - discount;
}

/**
 * Vehicles worth more attract higher premiums because comprehensive /
 * collision coverage scales with replacement cost.
 * We add a value-proportional surcharge: 0.8 % of vehicle value above $25 k.
 */
function valueSurcharge(vehicleValue: number): number {
  const threshold = 25_000;
  if (vehicleValue <= threshold) return 0;
  return (vehicleValue - threshold) * 0.008;
}

/**
 * Calculate the annual insurance premium.
 *
 * @param baseRate        Region's base annual insurance premium
 * @param riskTier        Vehicle's insurance risk tier
 * @param regionMultiplier Region-specific multiplier (e.g. 1.0 average, 1.4 high-risk state)
 * @param vehicleAge      Current age of the vehicle in years
 * @param vehicleValue    Current market value of the vehicle
 */
export function calculateInsurance(
  baseRate: number,
  riskTier: InsuranceRiskTier,
  regionMultiplier: number,
  vehicleAge: number,
  vehicleValue: number,
): number {
  const tierMultiplier = RISK_TIER_MULTIPLIER[riskTier];
  const ageFactor = ageDiscount(vehicleAge);
  const surcharge = valueSurcharge(vehicleValue);

  const premium = baseRate * tierMultiplier * regionMultiplier * ageFactor + surcharge;

  // Floor: insurance never drops below $600/yr even for old econoboxes
  return Math.round(Math.max(premium, 600));
}
