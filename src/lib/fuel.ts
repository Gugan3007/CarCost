import type { CommuteProfile, FuelType } from '../data/types';

// ─── Commute Profile Adjustments ─────────────────────────────────────────────
// City driving worsens MPG; highway improves it; weekend reduces total miles.
const COMMUTE_MPG_MULTIPLIER: Record<CommuteProfile, number> = {
  city: 0.85,
  highway: 1.12,
  mixed: 1.0,
  weekend: 1.05,
};

const COMMUTE_MILEAGE_MULTIPLIER: Record<CommuteProfile, number> = {
  city: 1.0,
  highway: 1.0,
  mixed: 1.0,
  weekend: 0.6,
};

/**
 * EPA conversion constant: kWh per 100 miles = 3380 / MPGe.
 * Source: US DOE fuel economy guidelines.
 */
const KWH_PER_100MI_FROM_MPGE = 3380;

/**
 * Calculate annual fuel / energy cost for a vehicle.
 *
 * - **Gas / Hybrid** → gallons consumed = effectiveMiles / effectiveMPG × gasPrice
 * - **EV** → kWh consumed = effectiveMiles × (kWh/100mi) / 100 × electricityPrice
 *
 * Hybrid vehicles receive a 15 % fuel efficiency bonus over their rated MPG
 * in city driving (regenerative braking advantage).
 */
export function calculateFuelCost(
  annualMiles: number,
  mpg: number,
  fuelPrice: number,
  commuteProfile: CommuteProfile,
  fuelType: FuelType,
  electricityPrice: number,
): number {
  const effectiveMiles = annualMiles * COMMUTE_MILEAGE_MULTIPLIER[commuteProfile];

  if (fuelType === 'ev') {
    // Convert MPGe to kWh/100mi
    const kwhPer100Mi = KWH_PER_100MI_FROM_MPGE / mpg;
    const totalKwh = (effectiveMiles / 100) * kwhPer100Mi;
    return Math.round(totalKwh * electricityPrice);
  }

  // Gas or hybrid
  let effectiveMpg = mpg * COMMUTE_MPG_MULTIPLIER[commuteProfile];

  // Hybrids get a city-driving regen bonus
  if (fuelType === 'hybrid' && commuteProfile === 'city') {
    effectiveMpg *= 1.15;
  }

  const gallonsConsumed = effectiveMiles / effectiveMpg;
  return Math.round(gallonsConsumed * fuelPrice);
}
