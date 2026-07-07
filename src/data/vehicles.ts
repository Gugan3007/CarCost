import type { Vehicle } from './types';

// Economy: retain ~80% year 1, ~68% year 2, ~58% year 3, ~50% year 4, ~43% year 5, ~37% year 6, ~32% year 7, ~28% year 8, ~25% year 9, ~22% year 10
const economyDepreciation = [1.0, 0.80, 0.68, 0.58, 0.50, 0.43, 0.37, 0.32, 0.28, 0.25, 0.22];
// Trucks/SUVs: better retention (~85% year 1, etc.)
const suvDepreciation = [1.0, 0.85, 0.75, 0.66, 0.58, 0.51, 0.45, 0.40, 0.36, 0.32, 0.29];
// Luxury: worse retention (~75% year 1, etc.)
const luxuryDepreciation = [1.0, 0.75, 0.62, 0.51, 0.42, 0.35, 0.29, 0.24, 0.20, 0.17, 0.15];
// Toyota/Lexus: best retention
const toyotaDepreciation = [1.0, 0.88, 0.79, 0.71, 0.64, 0.58, 0.52, 0.47, 0.43, 0.39, 0.35];
const lexusDepreciation = [1.0, 0.82, 0.72, 0.63, 0.55, 0.48, 0.42, 0.37, 0.33, 0.29, 0.26];
const teslaDepreciation = [1.0, 0.78, 0.65, 0.55, 0.47, 0.40, 0.34, 0.29, 0.25, 0.22, 0.19];

const baseYears = [2022, 2023, 2024, 2025];

export const vehicles: Vehicle[] = [
  // Toyota
  {
    make: 'Toyota', model: 'Camry', years: baseYears,
    msrp: { 2022: 26000, 2023: 27000, 2024: 28000, 2025: 29000 },
    bodyClass: 'sedan', fuelType: 'gas', mpg: 32,
    depreciationProfile: toyotaDepreciation, warrantyYears: 3, insuranceRiskTier: 'economy'
  },
  {
    make: 'Toyota', model: 'RAV4', years: baseYears,
    msrp: { 2022: 28000, 2023: 29000, 2024: 30000, 2025: 31000 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 30,
    depreciationProfile: toyotaDepreciation, warrantyYears: 3, insuranceRiskTier: 'standard'
  },
  {
    make: 'Toyota', model: 'Highlander', years: baseYears,
    msrp: { 2022: 37000, 2023: 38500, 2024: 40000, 2025: 41500 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 24,
    depreciationProfile: toyotaDepreciation, warrantyYears: 3, insuranceRiskTier: 'standard'
  },
  {
    make: 'Toyota', model: 'Corolla', years: baseYears,
    msrp: { 2022: 21000, 2023: 22000, 2024: 23000, 2025: 24000 },
    bodyClass: 'sedan', fuelType: 'gas', mpg: 35,
    depreciationProfile: toyotaDepreciation, warrantyYears: 3, insuranceRiskTier: 'economy'
  },
  // Honda
  {
    make: 'Honda', model: 'Civic', years: baseYears,
    msrp: { 2022: 23000, 2023: 24000, 2024: 25000, 2025: 26000 },
    bodyClass: 'sedan', fuelType: 'gas', mpg: 36,
    depreciationProfile: toyotaDepreciation, warrantyYears: 3, insuranceRiskTier: 'economy'
  },
  {
    make: 'Honda', model: 'CR-V', years: baseYears,
    msrp: { 2022: 29000, 2023: 30500, 2024: 32000, 2025: 33000 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 30,
    depreciationProfile: suvDepreciation, warrantyYears: 3, insuranceRiskTier: 'standard'
  },
  {
    make: 'Honda', model: 'Accord', years: baseYears,
    msrp: { 2022: 27000, 2023: 28000, 2024: 29000, 2025: 30000 },
    bodyClass: 'sedan', fuelType: 'gas', mpg: 32,
    depreciationProfile: economyDepreciation, warrantyYears: 3, insuranceRiskTier: 'economy'
  },
  // Ford
  {
    make: 'Ford', model: 'F-150', years: baseYears,
    msrp: { 2022: 34000, 2023: 35500, 2024: 37000, 2025: 39000 },
    bodyClass: 'truck', fuelType: 'gas', mpg: 20,
    depreciationProfile: suvDepreciation, warrantyYears: 3, insuranceRiskTier: 'standard'
  },
  {
    make: 'Ford', model: 'Mustang', years: baseYears,
    msrp: { 2022: 29000, 2023: 30500, 2024: 32000, 2025: 34000 },
    bodyClass: 'sports', fuelType: 'gas', mpg: 24,
    depreciationProfile: economyDepreciation, warrantyYears: 3, insuranceRiskTier: 'sport'
  },
  {
    make: 'Ford', model: 'Explorer', years: baseYears,
    msrp: { 2022: 35000, 2023: 36500, 2024: 38000, 2025: 39500 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 24,
    depreciationProfile: suvDepreciation, warrantyYears: 3, insuranceRiskTier: 'standard'
  },
  // Tesla
  {
    make: 'Tesla', model: 'Model 3', years: baseYears,
    msrp: { 2022: 45000, 2023: 42000, 2024: 40000, 2025: 39000 },
    bodyClass: 'sedan', fuelType: 'ev', mpg: 132,
    depreciationProfile: teslaDepreciation, warrantyYears: 4, insuranceRiskTier: 'ev'
  },
  {
    make: 'Tesla', model: 'Model Y', years: baseYears,
    msrp: { 2022: 55000, 2023: 48000, 2024: 45000, 2025: 44000 },
    bodyClass: 'suv', fuelType: 'ev', mpg: 122,
    depreciationProfile: teslaDepreciation, warrantyYears: 4, insuranceRiskTier: 'ev'
  },
  {
    make: 'Tesla', model: 'Model S', years: baseYears,
    msrp: { 2022: 90000, 2023: 85000, 2024: 80000, 2025: 75000 },
    bodyClass: 'luxury', fuelType: 'ev', mpg: 120,
    depreciationProfile: luxuryDepreciation, warrantyYears: 4, insuranceRiskTier: 'ev'
  },
  // BMW
  {
    make: 'BMW', model: '3 Series', years: baseYears,
    msrp: { 2022: 42000, 2023: 43000, 2024: 44000, 2025: 45000 },
    bodyClass: 'luxury', fuelType: 'gas', mpg: 28,
    depreciationProfile: luxuryDepreciation, warrantyYears: 4, insuranceRiskTier: 'luxury'
  },
  {
    make: 'BMW', model: 'X3', years: baseYears,
    msrp: { 2022: 45000, 2023: 46500, 2024: 48000, 2025: 49500 },
    bodyClass: 'luxury', fuelType: 'gas', mpg: 25,
    depreciationProfile: luxuryDepreciation, warrantyYears: 4, insuranceRiskTier: 'luxury'
  },
  {
    make: 'BMW', model: 'X5', years: baseYears,
    msrp: { 2022: 61000, 2023: 63000, 2024: 65000, 2025: 67000 },
    bodyClass: 'luxury', fuelType: 'gas', mpg: 23,
    depreciationProfile: luxuryDepreciation, warrantyYears: 4, insuranceRiskTier: 'luxury'
  },
  // Mercedes
  {
    make: 'Mercedes', model: 'C-Class', years: baseYears,
    msrp: { 2022: 43000, 2023: 44000, 2024: 45000, 2025: 46000 },
    bodyClass: 'luxury', fuelType: 'gas', mpg: 27,
    depreciationProfile: luxuryDepreciation, warrantyYears: 4, insuranceRiskTier: 'luxury'
  },
  {
    make: 'Mercedes', model: 'GLC', years: baseYears,
    msrp: { 2022: 45000, 2023: 46500, 2024: 48000, 2025: 49500 },
    bodyClass: 'luxury', fuelType: 'gas', mpg: 25,
    depreciationProfile: luxuryDepreciation, warrantyYears: 4, insuranceRiskTier: 'luxury'
  },
  {
    make: 'Mercedes', model: 'E-Class', years: baseYears,
    msrp: { 2022: 55000, 2023: 56500, 2024: 58000, 2025: 59500 },
    bodyClass: 'luxury', fuelType: 'gas', mpg: 26,
    depreciationProfile: luxuryDepreciation, warrantyYears: 4, insuranceRiskTier: 'luxury'
  },
  // Chevrolet
  {
    make: 'Chevrolet', model: 'Silverado', years: baseYears,
    msrp: { 2022: 35000, 2023: 36500, 2024: 38000, 2025: 40000 },
    bodyClass: 'truck', fuelType: 'gas', mpg: 19,
    depreciationProfile: suvDepreciation, warrantyYears: 3, insuranceRiskTier: 'standard'
  },
  {
    make: 'Chevrolet', model: 'Equinox', years: baseYears,
    msrp: { 2022: 27000, 2023: 28500, 2024: 30000, 2025: 31000 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 28,
    depreciationProfile: economyDepreciation, warrantyYears: 3, insuranceRiskTier: 'standard'
  },
  {
    make: 'Chevrolet', model: 'Malibu', years: baseYears,
    msrp: { 2022: 24000, 2023: 25000, 2024: 26000, 2025: 27000 },
    bodyClass: 'sedan', fuelType: 'gas', mpg: 30,
    depreciationProfile: economyDepreciation, warrantyYears: 3, insuranceRiskTier: 'economy'
  },
  // Hyundai
  {
    make: 'Hyundai', model: 'Elantra', years: baseYears,
    msrp: { 2022: 20500, 2023: 21000, 2024: 22000, 2025: 23000 },
    bodyClass: 'sedan', fuelType: 'gas', mpg: 35,
    depreciationProfile: economyDepreciation, warrantyYears: 5, insuranceRiskTier: 'economy'
  },
  {
    make: 'Hyundai', model: 'Tucson', years: baseYears,
    msrp: { 2022: 26000, 2023: 27500, 2024: 29000, 2025: 30000 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 28,
    depreciationProfile: suvDepreciation, warrantyYears: 5, insuranceRiskTier: 'standard'
  },
  {
    make: 'Hyundai', model: 'Santa Fe', years: baseYears,
    msrp: { 2022: 31000, 2023: 32500, 2024: 34000, 2025: 35500 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 25,
    depreciationProfile: suvDepreciation, warrantyYears: 5, insuranceRiskTier: 'standard'
  },
  // Kia
  {
    make: 'Kia', model: 'Forte', years: baseYears,
    msrp: { 2022: 19000, 2023: 19500, 2024: 20000, 2025: 21000 },
    bodyClass: 'sedan', fuelType: 'gas', mpg: 34,
    depreciationProfile: economyDepreciation, warrantyYears: 5, insuranceRiskTier: 'economy'
  },
  {
    make: 'Kia', model: 'Sportage', years: baseYears,
    msrp: { 2022: 27000, 2023: 28500, 2024: 30000, 2025: 31500 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 27,
    depreciationProfile: suvDepreciation, warrantyYears: 5, insuranceRiskTier: 'standard'
  },
  {
    make: 'Kia', model: 'Telluride', years: baseYears,
    msrp: { 2022: 34000, 2023: 36000, 2024: 38000, 2025: 40000 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 23,
    depreciationProfile: suvDepreciation, warrantyYears: 5, insuranceRiskTier: 'standard'
  },
  // Subaru
  {
    make: 'Subaru', model: 'Outback', years: baseYears,
    msrp: { 2022: 28000, 2023: 29500, 2024: 31000, 2025: 32500 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 29,
    depreciationProfile: suvDepreciation, warrantyYears: 3, insuranceRiskTier: 'standard'
  },
  {
    make: 'Subaru', model: 'Forester', years: baseYears,
    msrp: { 2022: 26000, 2023: 27500, 2024: 29000, 2025: 30500 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 29,
    depreciationProfile: suvDepreciation, warrantyYears: 3, insuranceRiskTier: 'standard'
  },
  {
    make: 'Subaru', model: 'Crosstrek', years: baseYears,
    msrp: { 2022: 24000, 2023: 25500, 2024: 27000, 2025: 28500 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 30,
    depreciationProfile: suvDepreciation, warrantyYears: 3, insuranceRiskTier: 'standard'
  },
  // Lexus
  {
    make: 'Lexus', model: 'ES', years: baseYears,
    msrp: { 2022: 40000, 2023: 41000, 2024: 42000, 2025: 43000 },
    bodyClass: 'luxury', fuelType: 'gas', mpg: 26,
    depreciationProfile: lexusDepreciation, warrantyYears: 4, insuranceRiskTier: 'luxury'
  },
  {
    make: 'Lexus', model: 'RX', years: baseYears,
    msrp: { 2022: 47000, 2023: 48500, 2024: 50000, 2025: 51500 },
    bodyClass: 'luxury', fuelType: 'gas', mpg: 24,
    depreciationProfile: lexusDepreciation, warrantyYears: 4, insuranceRiskTier: 'luxury'
  },
  {
    make: 'Lexus', model: 'NX', years: baseYears,
    msrp: { 2022: 39000, 2023: 40500, 2024: 42000, 2025: 43500 },
    bodyClass: 'luxury', fuelType: 'gas', mpg: 28,
    depreciationProfile: lexusDepreciation, warrantyYears: 4, insuranceRiskTier: 'luxury'
  },
  // Audi
  {
    make: 'Audi', model: 'A4', years: baseYears,
    msrp: { 2022: 39000, 2023: 40500, 2024: 42000, 2025: 43500 },
    bodyClass: 'luxury', fuelType: 'gas', mpg: 27,
    depreciationProfile: luxuryDepreciation, warrantyYears: 4, insuranceRiskTier: 'luxury'
  },
  {
    make: 'Audi', model: 'Q5', years: baseYears,
    msrp: { 2022: 44000, 2023: 45000, 2024: 46000, 2025: 47500 },
    bodyClass: 'luxury', fuelType: 'gas', mpg: 25,
    depreciationProfile: luxuryDepreciation, warrantyYears: 4, insuranceRiskTier: 'luxury'
  },
  {
    make: 'Audi', model: 'Q7', years: baseYears,
    msrp: { 2022: 56000, 2023: 57000, 2024: 58000, 2025: 59500 },
    bodyClass: 'luxury', fuelType: 'gas', mpg: 21,
    depreciationProfile: luxuryDepreciation, warrantyYears: 4, insuranceRiskTier: 'luxury'
  },
  // Nissan
  {
    make: 'Nissan', model: 'Altima', years: baseYears,
    msrp: { 2022: 25000, 2023: 26000, 2024: 27000, 2025: 28000 },
    bodyClass: 'sedan', fuelType: 'gas', mpg: 32,
    depreciationProfile: economyDepreciation, warrantyYears: 3, insuranceRiskTier: 'economy'
  },
  {
    make: 'Nissan', model: 'Rogue', years: baseYears,
    msrp: { 2022: 27000, 2023: 28500, 2024: 30000, 2025: 31500 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 31,
    depreciationProfile: suvDepreciation, warrantyYears: 3, insuranceRiskTier: 'standard'
  },
  {
    make: 'Nissan', model: 'Sentra', years: baseYears,
    msrp: { 2022: 20000, 2023: 21000, 2024: 22000, 2025: 23000 },
    bodyClass: 'sedan', fuelType: 'gas', mpg: 33,
    depreciationProfile: economyDepreciation, warrantyYears: 3, insuranceRiskTier: 'economy'
  },
  // Jeep
  {
    make: 'Jeop', model: 'Wrangler', years: baseYears,
    msrp: { 2022: 31000, 2023: 32500, 2024: 34000, 2025: 35500 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 20,
    depreciationProfile: suvDepreciation, warrantyYears: 3, insuranceRiskTier: 'standard'
  },
  {
    make: 'Jeep', model: 'Grand Cherokee', years: baseYears,
    msrp: { 2022: 38000, 2023: 39000, 2024: 40000, 2025: 41500 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 22,
    depreciationProfile: suvDepreciation, warrantyYears: 3, insuranceRiskTier: 'standard'
  },
  {
    make: 'Jeep', model: 'Compass', years: baseYears,
    msrp: { 2022: 27000, 2023: 28500, 2024: 30000, 2025: 31000 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 25,
    depreciationProfile: economyDepreciation, warrantyYears: 3, insuranceRiskTier: 'standard'
  },
  // Volkswagen
  {
    make: 'Volkswagen', model: 'Jetta', years: baseYears,
    msrp: { 2022: 20500, 2023: 21500, 2024: 22000, 2025: 23000 },
    bodyClass: 'sedan', fuelType: 'gas', mpg: 33,
    depreciationProfile: economyDepreciation, warrantyYears: 4, insuranceRiskTier: 'economy'
  },
  {
    make: 'Volkswagen', model: 'Tiguan', years: baseYears,
    msrp: { 2022: 27000, 2023: 28500, 2024: 30000, 2025: 31500 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 26,
    depreciationProfile: suvDepreciation, warrantyYears: 4, insuranceRiskTier: 'standard'
  },
  {
    make: 'Volkswagen', model: 'Atlas', years: baseYears,
    msrp: { 2022: 34000, 2023: 35000, 2024: 36000, 2025: 37500 },
    bodyClass: 'suv', fuelType: 'gas', mpg: 22,
    depreciationProfile: suvDepreciation, warrantyYears: 4, insuranceRiskTier: 'standard'
  },
  // Rivian
  {
    make: 'Rivian', model: 'R1S', years: baseYears,
    msrp: { 2022: 75000, 2023: 78000, 2024: 78000, 2025: 79000 },
    bodyClass: 'suv', fuelType: 'ev', mpg: 71,
    depreciationProfile: teslaDepreciation, warrantyYears: 5, insuranceRiskTier: 'ev'
  },
  {
    make: 'Rivian', model: 'R1T', years: baseYears,
    msrp: { 2022: 73000, 2023: 75000, 2024: 75000, 2025: 76000 },
    bodyClass: 'truck', fuelType: 'ev', mpg: 73,
    depreciationProfile: teslaDepreciation, warrantyYears: 5, insuranceRiskTier: 'ev'
  }
];

export const getMakes = (): string[] => {
  const makes = new Set(vehicles.map(v => v.make));
  return Array.from(makes).sort();
};

export const getModels = (make: string): string[] => {
  return vehicles.filter(v => v.make === make).map(v => v.model).sort();
};

export const getYears = (make: string, model: string): number[] => {
  const v = vehicles.find(v => v.make === make && v.model === model);
  return v ? [...v.years].sort((a, b) => b - a) : [];
};

export const getVehicle = (make: string, model: string): Vehicle | undefined => {
  return vehicles.find(v => v.make === make && v.model === model);
};
