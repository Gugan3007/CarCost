import type { Vehicle, VehicleConfig, Region } from '../data/types';
import { vehicles } from '../data/vehicles';
import { calculateTCO } from './tco';

export function findAlternatives(
  currentVehicle: Vehicle,
  currentTCO: number,
  horizon: number,
  region: Region,
  config: Partial<VehicleConfig>
): { vehicle: Vehicle; tco: number; savings: number }[] {
  
  // Find alternatives in the same body class
  const alternatives = vehicles.filter(v => 
    v.bodyClass === currentVehicle.bodyClass && 
    (v.make !== currentVehicle.make || v.model !== currentVehicle.model)
  );

  const results = alternatives.map(vehicle => {
    // Determine a valid year for the alternative (use the most recent year available)
    const selectedYear = vehicle.years[vehicle.years.length - 1];
    
    // Create a config for the alternative to calculate TCO
    const altConfig: VehicleConfig = {
      vehicle,
      selectedYear,
      isNew: config.isNew ?? true,
      currentMileage: config.currentMileage ?? 0,
      currentAge: config.currentAge ?? 0,
      condition: config.condition ?? 'good',
      annualMileage: config.annualMileage ?? 12000,
      commuteProfile: config.commuteProfile ?? 'mixed',
      region: region,
      financing: config.financing ?? { isFinanced: false, downPaymentPercent: 0, apr: 0, termMonths: 60 },
      horizon: horizon as 3 | 5 | 10
    };

    try {
      const altTCO = calculateTCO(altConfig);
      return {
        vehicle,
        tco: altTCO.totalCost,
        savings: currentTCO - altTCO.totalCost
      };
    } catch (e) {
      return null;
    }
  }).filter(Boolean) as { vehicle: Vehicle; tco: number; savings: number }[];

  // Sort by highest savings first
  results.sort((a, b) => b.savings - a.savings);

  // Return top 3 that actually save money (at least $1000)
  return results.filter(r => r.savings > 1000).slice(0, 3);
}
