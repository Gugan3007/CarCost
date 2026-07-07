import { motion } from 'framer-motion';
import { useCarCostStore } from '../../store/useCarCostStore';
import { formatNumber } from '../../lib/format';
import type { Condition } from '../../data/types';

const CONDITIONS: { id: Condition; label: string }[] = [
  { id: 'excellent', label: 'Excellent' },
  { id: 'good', label: 'Good' },
  { id: 'fair', label: 'Fair' },
];

export default function UsedVehicleInputs() {
  const { primaryConfig, setCurrentMileage, setCurrentAge, setCondition } = useCarCostStore();

  return (
    <div className="space-y-5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 mt-3">
      <h4 className="text-sm font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider flex items-center gap-2">
        Used Vehicle Details
      </h4>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm text-[var(--color-text-secondary)]">Current Mileage</label>
          <span className="text-sm font-mono font-semibold text-amber-600 dark:text-amber-400">
            {formatNumber(primaryConfig.currentMileage)} mi
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={200000}
          step={1000}
          value={primaryConfig.currentMileage}
          onChange={(e) => setCurrentMileage(Number(e.target.value))}
          className="w-full accent-amber-500 cursor-pointer"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm text-[var(--color-text-secondary)]">Vehicle Age</label>
          <span className="text-sm font-mono font-semibold text-amber-600 dark:text-amber-400">
            {primaryConfig.currentAge} {primaryConfig.currentAge === 1 ? 'year' : 'years'}
          </span>
        </div>
        <input
          type="range"
          min={1}
          max={15}
          step={1}
          value={primaryConfig.currentAge}
          onChange={(e) => setCurrentAge(Number(e.target.value))}
          className="w-full accent-amber-500 cursor-pointer"
        />
      </div>

      <div className="space-y-2">
        <span className="text-sm text-[var(--color-text-secondary)]">Condition</span>
        <div className="inline-flex w-full rounded-lg bg-[var(--color-surface-secondary)] p-1">
          {CONDITIONS.map((condition) => {
            const selected = primaryConfig.condition === condition.id;
            return (
              <button
                key={condition.id}
                type="button"
                onClick={() => setCondition(condition.id)}
                className={`
                  relative flex-1 rounded-md py-2 text-sm font-medium transition-colors
                  ${selected ? 'text-white' : 'text-[var(--color-text-secondary)]'}
                `}
              >
                {selected && (
                  <motion.div
                    layoutId="condition-indicator"
                    className="absolute inset-0 rounded-md bg-amber-500"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{condition.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
