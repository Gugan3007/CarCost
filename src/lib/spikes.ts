import type { SpikeEvent, Vehicle } from '../data/types';

/**
 * Generate cost-spike events for a vehicle across the ownership horizon.
 *
 * Spikes are predictable, large-ticket maintenance events that aren't
 * smoothed into the annual maintenance averages. They help users
 * anticipate years with unexpectedly high costs.
 *
 * @param vehicle        Vehicle specification
 * @param annualMileage  Miles driven per year
 * @param horizon        Ownership horizon in years
 * @param startAge       Vehicle age at purchase (0 for new)
 * @param startMileage   Odometer at purchase (0 for new)
 */
export function generateSpikes(
  vehicle: Vehicle,
  annualMileage: number,
  horizon: number,
  startAge: number,
  startMileage: number,
): SpikeEvent[] {
  const spikes: SpikeEvent[] = [];

  // Helper: which ownership year does a given odometer reading fall in?
  function mileageToYear(targetMiles: number): number {
    if (targetMiles <= startMileage) return 0;
    return Math.ceil((targetMiles - startMileage) / annualMileage);
  }

  // Helper: which ownership year does a given vehicle age correspond to?
  function ageToOwnershipYear(targetAge: number): number {
    return targetAge - startAge;
  }

  function addSpike(
    year: number,
    title: string,
    description: string,
    estimatedCost: number,
    severity: SpikeEvent['severity'],
  ): void {
    if (year >= 1 && year <= horizon) {
      spikes.push({ year, title, description, estimatedCost, severity });
    }
  }

  // ── Warranty Expiry ──────────────────────────────────────────────────────
  const warrantyExpiryYear = ageToOwnershipYear(vehicle.warrantyYears);
  addSpike(
    warrantyExpiryYear,
    'Warranty Expires',
    `Your ${vehicle.warrantyYears}-year manufacturer warranty ends. Consider an extended warranty or set aside funds for future repairs.`,
    0,
    'warning',
  );

  // ── Tire Replacement (~40k miles) ────────────────────────────────────────
  const tireIntervalMiles = 40_000;
  let tireCheckMiles = startMileage > 0
    ? Math.ceil(startMileage / tireIntervalMiles) * tireIntervalMiles
    : tireIntervalMiles;
  while (tireCheckMiles <= startMileage + annualMileage * horizon) {
    const year = mileageToYear(tireCheckMiles);
    const tireCost = vehicle.bodyClass === 'truck' || vehicle.bodyClass === 'luxury' ? 1200 : 800;
    addSpike(year, 'Tire Replacement', `New set of tires recommended at ~${(tireCheckMiles / 1000).toFixed(0)}k miles.`, tireCost, 'info');
    tireCheckMiles += tireIntervalMiles;
  }

  // ── Brake Replacement (~50k miles) ───────────────────────────────────────
  if (vehicle.fuelType !== 'ev') {
    const brakeIntervalMiles = 50_000;
    let brakeCheckMiles = startMileage > 0
      ? Math.ceil(startMileage / brakeIntervalMiles) * brakeIntervalMiles
      : brakeIntervalMiles;
    while (brakeCheckMiles <= startMileage + annualMileage * horizon) {
      const year = mileageToYear(brakeCheckMiles);
      addSpike(year, 'Brake Service', `Full brake pad and rotor service around ${(brakeCheckMiles / 1000).toFixed(0)}k miles.`, 650, 'info');
      brakeCheckMiles += brakeIntervalMiles;
    }
  } else {
    // EV brakes last much longer due to regen braking — flag at 100k
    const evBrakeMiles = 100_000;
    let evBrakeCheck = startMileage > 0
      ? Math.ceil(startMileage / evBrakeMiles) * evBrakeMiles
      : evBrakeMiles;
    while (evBrakeCheck <= startMileage + annualMileage * horizon) {
      const year = mileageToYear(evBrakeCheck);
      addSpike(year, 'EV Brake Inspection', `Brake inspection recommended at ${(evBrakeCheck / 1000).toFixed(0)}k miles (longer intervals thanks to regenerative braking).`, 350, 'info');
      evBrakeCheck += evBrakeMiles;
    }
  }

  // ── 30k Mile Service ─────────────────────────────────────────────────────
  const service30k = 30_000;
  let check30k = startMileage >= service30k
    ? Math.ceil(startMileage / service30k) * service30k
    : service30k;
  if (check30k === startMileage) check30k += service30k;
  while (check30k <= startMileage + annualMileage * horizon) {
    const year = mileageToYear(check30k);
    addSpike(year, '30K Mile Service', `Major service interval at ${(check30k / 1000).toFixed(0)}k miles: transmission fluid, spark plugs, comprehensive inspection.`, vehicle.fuelType === 'ev' ? 400 : 800, 'info');
    check30k += 30_000;
  }

  // ── 60k Mile Service ─────────────────────────────────────────────────────
  const service60k = 60_000;
  let check60k = startMileage >= service60k
    ? Math.ceil(startMileage / service60k) * service60k
    : service60k;
  if (check60k === startMileage) check60k += service60k;
  while (check60k <= startMileage + annualMileage * horizon) {
    const year = mileageToYear(check60k);
    addSpike(year, '60K Mile Service', `Major milestone at ${(check60k / 1000).toFixed(0)}k miles: suspension, timing components, major fluid flush.`, vehicle.fuelType === 'ev' ? 600 : 1500, 'warning');
    check60k += 60_000;
  }

  // ── 100k Mile Service ────────────────────────────────────────────────────
  const service100k = 100_000;
  let check100k = startMileage >= service100k
    ? Math.ceil(startMileage / service100k) * service100k
    : service100k;
  if (check100k === startMileage) check100k += service100k;
  while (check100k <= startMileage + annualMileage * horizon) {
    const year = mileageToYear(check100k);
    addSpike(year, '100K Mile Major Service', `Critical milestone at ${(check100k / 1000).toFixed(0)}k miles: timing belt, water pump, major powertrain inspection.`, vehicle.fuelType === 'ev' ? 800 : 2500, 'critical');
    check100k += 100_000;
  }

  // ── Timing Belt (Gas vehicles, ~80k-100k miles) ──────────────────────────
  if (vehicle.fuelType === 'gas') {
    const timingBeltMiles = 90_000;
    let timingCheck = startMileage >= timingBeltMiles
      ? Math.ceil(startMileage / timingBeltMiles) * timingBeltMiles
      : timingBeltMiles;
    if (timingCheck === startMileage) timingCheck += timingBeltMiles;
    while (timingCheck <= startMileage + annualMileage * horizon) {
      const year = mileageToYear(timingCheck);
      addSpike(year, 'Timing Belt Replacement', `Timing belt/chain service critical at ~${(timingCheck / 1000).toFixed(0)}k miles. Failure can cause catastrophic engine damage.`, 1200, 'critical');
      timingCheck += timingBeltMiles;
    }
  }

  // ── EV Battery Degradation (year 7-8 of vehicle life) ───────────────────
  if (vehicle.fuelType === 'ev') {
    const batteryDegYear = 8;
    const ownershipYear = ageToOwnershipYear(batteryDegYear);
    addSpike(
      ownershipYear,
      'Battery Degradation Notice',
      'EV battery capacity typically drops to ~85-90% by year 8. Range reduction expected; battery replacement is possible but costly ($5,000–$15,000).',
      0,
      'warning',
    );

    // Potential battery replacement at year 10+
    const batteryReplaceYear = ageToOwnershipYear(10);
    addSpike(
      batteryReplaceYear,
      'Potential Battery Replacement',
      'If battery capacity has dropped below 70%, replacement may be warranted. Costs vary by manufacturer.',
      8000,
      'critical',
    );
  }

  // Sort by year, then severity
  const severityOrder: Record<SpikeEvent['severity'], number> = {
    critical: 0,
    warning: 1,
    info: 2,
  };
  spikes.sort((a, b) => a.year - b.year || severityOrder[a.severity] - severityOrder[b.severity]);

  return spikes;
}
