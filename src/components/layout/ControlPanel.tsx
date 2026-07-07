import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCarCostStore } from '../../store/useCarCostStore';
import { getMakes, getModels, getYears, getVehicle } from '../../data/vehicles';
import { regions } from '../../data/regions';
import { Dropdown } from '../ui/Dropdown';
import { Toggle } from '../ui/Toggle';
import { Slider } from '../ui/Slider';
import UsedVehicleInputs from '../personalization/UsedVehicleInputs';
import HorizonToggle from '../dashboard/HorizonToggle';

export default function ControlPanel() {
  const { primaryConfig, setVehicle, setYear, setIsNew, setAnnualMileage, setRegion } = useCarCostStore();
  const [makes, setMakes] = useState<string[]>([]);
  const [availableModels, setAvailableModels] = useState<string[]>([]);
  const [availableYears, setAvailableYears] = useState<number[]>([]);

  useEffect(() => {
    setMakes(getMakes());
  }, []);

  useEffect(() => {
    if (primaryConfig.vehicle) {
      setAvailableModels(getModels(primaryConfig.vehicle.make));
      setAvailableYears(getYears(primaryConfig.vehicle.make, primaryConfig.vehicle.model));
    } else {
      setAvailableModels([]);
      setAvailableYears([]);
    }
  }, [primaryConfig.vehicle]);

  const handleMakeChange = (make: string) => {
    const models = getModels(make);
    if (models.length > 0) {
      const v = getVehicle(make, models[0]);
      setVehicle(v || null);
    }
  };

  const handleModelChange = (model: string) => {
    if (primaryConfig.vehicle) {
      const v = getVehicle(primaryConfig.vehicle.make, model);
      setVehicle(v || null);
    }
  };

  const regionOptions = regions.map(r => ({ value: r.abbreviation, label: `${r.state} (${r.abbreviation})` }));

  return (
    <div className="sticky top-0 z-50 glass-card p-4 rounded-b-2xl shadow-sm border-b md:px-8 mb-6">
      <div className="flex flex-col gap-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <Dropdown
            label="Make"
            placeholder="Select Make"
            value={primaryConfig.vehicle?.make || ''}
            options={makes.map(m => ({ value: m, label: m }))}
            onChange={handleMakeChange}
          />
          <Dropdown
            label="Model"
            placeholder="Select Model"
            value={primaryConfig.vehicle?.model || ''}
            options={availableModels.map(m => ({ value: m, label: m }))}
            onChange={handleModelChange}
            disabled={!primaryConfig.vehicle}
          />
          <Dropdown
            label="Year"
            placeholder="Select Year"
            value={primaryConfig.selectedYear?.toString() || ''}
            options={availableYears.map(y => ({ value: y.toString(), label: y.toString() }))}
            onChange={(val) => setYear(parseInt(val, 10))}
            disabled={!primaryConfig.vehicle}
          />
          
          <Toggle
            label="New vs Used"
            checked={primaryConfig.isNew}
            onChange={setIsNew}
          />
        </div>

        <AnimatePresence>
          {!primaryConfig.isNew && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <UsedVehicleInputs />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end mt-2">
          <Slider
            label="Annual Mileage"
            min={5000}
            max={30000}
            step={500}
            value={primaryConfig.annualMileage}
            onChange={setAnnualMileage}
            formatValue={(val) => `${val.toLocaleString()} mi`}
          />
          
          <Dropdown
            label="Region / State"
            placeholder="Select Region"
            value={primaryConfig.region?.abbreviation || ''}
            options={regionOptions}
            onChange={(val) => {
              const r = regions.find(reg => reg.abbreviation === val);
              setRegion(r || null);
            }}
          />

          <div className="flex flex-col">
            <span className="text-sm font-medium text-[var(--color-text-secondary)] mb-1">Horizon</span>
            <HorizonToggle />
          </div>
        </div>
      </div>
    </div>
  );
}
