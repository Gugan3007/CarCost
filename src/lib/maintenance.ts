import type { CommuteProfile, FuelType } from '../data/types';
import { getMaintenanceCost } from '../data/maintenance';

// ─── Driving Style Modifiers ─────────────────────────────────────────────────
const COMMUTE_MAINTENANCE_MULTIPLIER: Record<CommuteProfile, number> = {
  city: 1.15,    // More stop-and-go → more brake wear, more frequent service
  highway: 0.95, // Steady cruising is gentler on components
  mixed: 1.0,
  weekend: 0.85, // Lower total usage, less cumulative wear
};

// EVs have dramatically lower maintenance: no oil, no transmission fluid,
// fewer brake pad replacements (regen braking), no timing belts.
const FUEL_TYPE_MAINTENANCE_MULTIPLIER: Record<FuelType, number> = {
  gas: 1.0,
  hybrid: 0.82,  // Some EV benefit, but still has ICE components
  ev: 0.55,
};

/**
 * Calculate annual maintenance cost based on vehicle age, mileage, and usage.
 *
 * The base cost is looked up from a mileage-bracket table (see data/maintenance.ts),
 * then adjusted for commute profile and powertrain type.
 *
 * @param vehicleAge     Age at the END of the current ownership year
 * @param startAge       Age when the owner acquired the vehicle
 * @param cumulativeMiles Total mileage on the odometer at end of year
 * @param commuteProfile  How the vehicle is primarily driven
 * @param fuelType        Powertrain type
 */
export function calculateMaintenance(
  vehicleAge: number,
  startAge: number,
  cumulativeMiles: number,
  commuteProfile: CommuteProfile,
  fuelType: FuelType,
): number {
  const baseCost = getMaintenanceCost(cumulativeMiles, vehicleAge);

  const commuteMultiplier = COMMUTE_MAINTENANCE_MULTIPLIER[commuteProfile];
  const fuelMultiplier = FUEL_TYPE_MAINTENANCE_MULTIPLIER[fuelType];

  // Older vehicles that are past their prime need proportionally more attention.
  // We add a gentle age surcharge once the vehicle is > 6 years old.
  const effectiveAge = vehicleAge - startAge;
  const ageSurcharge = effectiveAge > 6 ? (effectiveAge - 6) * 75 : 0;

  const totalCost = baseCost * commuteMultiplier * fuelMultiplier + ageSurcharge;

  return Math.round(totalCost);
}
