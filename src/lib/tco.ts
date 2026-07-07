import type { VehicleConfig, TCOResult, YearlyCostBreakdown } from '../data/types';
import { calculateDepreciation } from './depreciation';
import { calculateFuelCost } from './fuel';
import { calculateInsurance } from './insurance';
import { calculateMaintenance } from './maintenance';
import { calculateFeesAndTax } from './fees';
import { calculateLoanPayment } from './financing';
import { generateSpikes } from './spikes';

export function calculateTCO(config: VehicleConfig): TCOResult {
  if (!config.vehicle || !config.region) {
    throw new Error('Vehicle and Region must be selected to calculate TCO');
  }

  const { vehicle, region, isNew, horizon, annualMileage, commuteProfile, financing } = config;
  const currentAge = isNew ? 0 : config.currentAge;
  const startMileage = isNew ? 0 : config.currentMileage;
  const baseMsrp = vehicle.msrp[config.selectedYear] || Object.values(vehicle.msrp)[0];
  
  // Calculate Depreciation
  const { yearlyDepreciation, residualValues } = calculateDepreciation(
    baseMsrp,
    vehicle.depreciationProfile,
    horizon,
    !isNew,
    currentAge,
    config.condition
  );

  // Calculate Financing if applicable
  let monthlyPayment = 0;
  let totalInterest = 0;
  let yearlyInterest: number[] = new Array(horizon).fill(0);
  
  if (financing.isFinanced) {
    // Current value of the car (approximate based on depreciation curve if used, or msrp if new)
    const currentValue = isNew ? baseMsrp : (baseMsrp * (vehicle.depreciationProfile[currentAge] || 0.2));
    const principal = currentValue * (1 - (financing.downPaymentPercent / 100));
    
    const loanResult = calculateLoanPayment(principal, financing.apr, financing.termMonths);
    monthlyPayment = loanResult.monthlyPayment;
    totalInterest = loanResult.totalInterest;
    yearlyInterest = loanResult.yearlyInterest;
  }

  const yearlyBreakdowns: YearlyCostBreakdown[] = [];
  let cumulativeTotal = 0;
  let totalCost = 0;

  for (let year = 1; year <= horizon; year++) {
    const ageForYear = currentAge + year;
    const cumulativeMilesForYear = startMileage + (annualMileage * year);
    const vehicleValue = residualValues[year - 1]; // Value at start of the year

    const depreciation = yearlyDepreciation[year - 1];
    
    const fuel = calculateFuelCost(
      annualMileage,
      vehicle.mpg,
      region.gasPrice,
      commuteProfile,
      vehicle.fuelType,
      region.electricityPrice
    );
    
    const insurance = calculateInsurance(
      region.insuranceBaseRate,
      vehicle.insuranceRiskTier,
      region.insuranceMultiplier,
      ageForYear,
      vehicleValue
    );
    
    const maintenance = calculateMaintenance(
      ageForYear,
      currentAge,
      cumulativeMilesForYear,
      commuteProfile,
      vehicle.fuelType
    );
    
    const fees = calculateFeesAndTax(baseMsrp, region, isNew, year);
    
    const financingInterest = yearlyInterest[year - 1] || 0;

    const yearlyTotal = depreciation + fuel + insurance + maintenance + fees + financingInterest;
    cumulativeTotal += yearlyTotal;
    totalCost += yearlyTotal;

    yearlyBreakdowns.push({
      year,
      depreciation,
      fuel,
      insurance,
      maintenance,
      fees,
      financing: financingInterest,
      total: yearlyTotal,
      cumulativeTotal
    });
  }

  const totalMiles = annualMileage * horizon;
  const costPerMile = totalCost / totalMiles;
  const effectiveMonthlyCost = totalCost / (horizon * 12);
  const resaleValue = residualValues[horizon - 1];
  
  const spikes = generateSpikes(vehicle, annualMileage, horizon, currentAge, startMileage);

  return {
    yearlyBreakdowns,
    totalCost,
    costPerMile,
    effectiveMonthlyCost,
    resaleValue,
    totalInterest,
    monthlyPayment,
    spikes
  };
}
