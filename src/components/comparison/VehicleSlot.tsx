import { useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useCarCostStore } from '../../store/useCarCostStore';
import { getMakes, getModels, getYears, getVehicle } from '../../data/vehicles';
import { formatCurrency } from '../../lib/format';
import type { VehicleConfig } from '../../data/types';

interface VehicleSlotProps {
  index: number;
  vehicleConfig: VehicleConfig | null;
  accentColor: string;
}



const ACCENT_TEXT_CLASSES: Record<string, string> = {
  indigo: 'text-indigo-400',
  emerald: 'text-emerald-400',
  amber: 'text-amber-400',
};

const ACCENT_BORDER_CLASSES: Record<string, string> = {
  indigo: 'border-indigo-500/30',
  emerald: 'border-emerald-500/30',
  amber: 'border-amber-500/30',
};

const ACCENT_BG_CLASSES: Record<string, string> = {
  indigo: 'bg-indigo-500/10',
  emerald: 'bg-emerald-500/10',
  amber: 'bg-amber-500/10',
};

export default function VehicleSlot({ index, vehicleConfig, accentColor }: VehicleSlotProps) {
  const { updateComparison, removeComparison } = useCarCostStore();

  const makes = useMemo(() => getMakes(), []);

  const models = useMemo(() => {
    if (!vehicleConfig?.vehicle?.make) return [];
    return getModels(vehicleConfig.vehicle.make);
  }, [vehicleConfig?.vehicle?.make]);

  const years = useMemo(() => {
    if (!vehicleConfig?.vehicle?.make || !vehicleConfig?.vehicle?.model) return [];
    return getYears(vehicleConfig.vehicle.make, vehicleConfig.vehicle.model);
  }, [vehicleConfig?.vehicle?.make, vehicleConfig?.vehicle?.model]);

  const handleMakeChange = useCallback(
    (make: string) => {
      // Just clear vehicle and set a dummy one so model dropdown works
      updateComparison(index, { 
        vehicle: { make, model: '', years: [], msrp: {}, bodyClass: 'sedan', fuelType: 'gas', mpg: 0, depreciationProfile: [], warrantyYears: 3, insuranceRiskTier: 'standard' } 
      });
    },
    [index, updateComparison]
  );

  const handleModelChange = useCallback(
    (model: string) => {
      if (!vehicleConfig?.vehicle) return;
      const v = getVehicle(vehicleConfig.vehicle.make, model);
      if (v) {
        updateComparison(index, { vehicle: v, selectedYear: v.years[v.years.length - 1] });
      }
    },
    [index, vehicleConfig?.vehicle, updateComparison]
  );

  const handleYearChange = useCallback(
    (year: number) => {
      updateComparison(index, { selectedYear: year });
    },
    [index, updateComparison]
  );

  const isConfigured = vehicleConfig?.vehicle?.make && vehicleConfig?.vehicle?.model && vehicleConfig?.selectedYear;


  const textClass = ACCENT_TEXT_CLASSES[accentColor] ?? 'text-indigo-400';
  const borderClass = ACCENT_BORDER_CLASSES[accentColor] ?? 'border-indigo-500/30';
  const bgClass = ACCENT_BG_CLASSES[accentColor] ?? 'bg-indigo-500/10';

  if (!vehicleConfig) {
    return (
      <div className="flex items-center justify-center min-h-[180px]">
        {/* Slot placeholder handled outside or user never sees this if slot not provided */}
      </div>
    );
  }

  return (
    <div className={`relative rounded-2xl border ${borderClass} ${bgClass} backdrop-blur-sm p-4 space-y-3`}>
      <button
        type="button"
        onClick={() => removeComparison(index)}
        aria-label={`Remove vehicle ${index + 1} from comparison`}
        className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-slate-700/60 text-slate-400 transition-colors hover:bg-red-500/20 hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
      >
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <span className={`text-xs font-semibold uppercase tracking-wider ${textClass}`}>
        Vehicle {index + 1}
      </span>

      <div className="space-y-2">
        <select
          value={vehicleConfig.vehicle?.make || ''}
          onChange={(e) => handleMakeChange(e.target.value)}
          aria-label={`Vehicle ${index + 1} make`}
          className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <option value="">Select Make</option>
          {makes.map((make: string) => (
            <option key={make} value={make}>{make}</option>
          ))}
        </select>

        <select
          value={vehicleConfig.vehicle?.model || ''}
          onChange={(e) => handleModelChange(e.target.value)}
          disabled={!vehicleConfig.vehicle?.make}
          aria-label={`Vehicle ${index + 1} model`}
          className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-white disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <option value="">Select Model</option>
          {models.map((model: string) => (
            <option key={model} value={model}>{model}</option>
          ))}
        </select>

        <select
          value={vehicleConfig.selectedYear || ''}
          onChange={(e) => handleYearChange(Number(e.target.value))}
          disabled={!vehicleConfig.vehicle?.model}
          aria-label={`Vehicle ${index + 1} year`}
          className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-white disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <option value="">Select Year</option>
          {years.map((year: number) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>

      {isConfigured && vehicleConfig.vehicle && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-lg bg-slate-900/50 p-3 space-y-1">
          <p className="text-sm font-semibold text-white">
            {vehicleConfig.selectedYear} {vehicleConfig.vehicle.make} {vehicleConfig.vehicle.model}
          </p>
          {vehicleConfig.vehicle.msrp[vehicleConfig.selectedYear] > 0 && (
            <p className={`text-sm font-mono ${textClass}`}>
              MSRP: {formatCurrency(vehicleConfig.vehicle.msrp[vehicleConfig.selectedYear])}
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
}
