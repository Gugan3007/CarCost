// ─── Maintenance Schedule Data ────────────────────────────────────────────────
// Cost brackets based on cumulative mileage and general vehicle age.
// These represent average annual maintenance costs for gas-powered vehicles;
// the lib/maintenance.ts calculator adjusts for EV/hybrid and driving style.

export interface MaintenanceBracket {
  /** Cumulative mileage lower bound (inclusive) */
  minMiles: number;
  /** Cumulative mileage upper bound (exclusive, Infinity for last bracket) */
  maxMiles: number;
  /** Minimum typical annual maintenance cost ($) */
  minCost: number;
  /** Maximum typical annual maintenance cost ($) */
  maxCost: number;
  /** Typical maintenance items in this bracket */
  typicalServices: string[];
}

export const maintenanceBrackets: MaintenanceBracket[] = [
  {
    minMiles: 0,
    maxMiles: 15_000,
    minCost: 300,
    maxCost: 500,
    typicalServices: [
      'Oil change (1–2×)',
      'Tire rotation',
      'Wiper blades',
      'Multi-point inspection',
      'Cabin air filter',
    ],
  },
  {
    minMiles: 15_000,
    maxMiles: 30_000,
    minCost: 600,
    maxCost: 900,
    typicalServices: [
      'Oil change (2×)',
      'Brake pad inspection',
      'Engine air filter',
      'Tire rotation & balance',
      'Coolant top-off',
      'Battery test',
    ],
  },
  {
    minMiles: 30_000,
    maxMiles: 60_000,
    minCost: 1_000,
    maxCost: 1_500,
    typicalServices: [
      'Major service interval',
      'Transmission fluid change',
      'Spark plugs (gas)',
      'Brake pad replacement',
      'New tires (set of 4)',
      'Power steering fluid',
      'Coolant flush',
    ],
  },
  {
    minMiles: 60_000,
    maxMiles: 100_000,
    minCost: 1_500,
    maxCost: 2_500,
    typicalServices: [
      'Timing belt / chain service',
      'Suspension inspection & repair',
      'CV joints / axle boots',
      'Water pump',
      'Alternator inspection',
      'Brake rotor replacement',
      'Major fluid flush (all)',
    ],
  },
  {
    minMiles: 100_000,
    maxMiles: Infinity,
    minCost: 2_000,
    maxCost: 3_500,
    typicalServices: [
      'Major engine service',
      'Transmission rebuild/replace',
      'Catalytic converter',
      'A/C compressor',
      'Struts / shocks replacement',
      'Exhaust system repair',
      'Electrical system diagnostics',
    ],
  },
];

// ─── Age-Based Surcharge Tiers ───────────────────────────────────────────────
// Beyond mileage, older vehicles tend to need more maintenance due to
// rubber degradation, seal aging, etc.

export interface AgeSurcharge {
  minAge: number;
  maxAge: number;
  surcharge: number; // additional $ per year
}

export const ageSurcharges: AgeSurcharge[] = [
  { minAge: 0, maxAge: 3, surcharge: 0 },
  { minAge: 4, maxAge: 6, surcharge: 150 },
  { minAge: 7, maxAge: 9, surcharge: 350 },
  { minAge: 10, maxAge: Infinity, surcharge: 600 },
];

/**
 * Look up the base annual maintenance cost given cumulative mileage and age.
 * Returns the midpoint of the applicable mileage bracket plus any age surcharge.
 */
export function getMaintenanceCost(cumulativeMiles: number, vehicleAge: number): number {
  // Find mileage bracket
  const bracket = maintenanceBrackets.find(
    (b) => cumulativeMiles >= b.minMiles && cumulativeMiles < b.maxMiles,
  ) ?? maintenanceBrackets[maintenanceBrackets.length - 1];

  // Midpoint of bracket range
  const baseCost = (bracket.minCost + bracket.maxCost) / 2;

  // Find age surcharge
  const ageEntry = ageSurcharges.find(
    (a) => vehicleAge >= a.minAge && vehicleAge <= a.maxAge,
  ) ?? ageSurcharges[ageSurcharges.length - 1];

  return baseCost + ageEntry.surcharge;
}
