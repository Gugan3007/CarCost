import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCarCostStore } from '../../store/useCarCostStore';

export default function MobileNav() {
  const { primaryConfig, isNew } = useCarCostStore(state => ({
    primaryConfig: state.primaryConfig,
    isNew: state.primaryConfig.isNew,
  }));
  const [expanded, setExpanded] = React.useState(false);

  const vehicle = primaryConfig.vehicle;
  const summary = vehicle 
    ? `${primaryConfig.selectedYear} ${vehicle.make} ${vehicle.model} · ${primaryConfig.annualMileage.toLocaleString()} mi/yr`
    : 'Select a vehicle';

  return (
    <div className="md:hidden sticky top-0 z-50 glass-card border-b shadow-sm">
      <div 
        className="px-4 py-3 flex justify-between items-center cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">
            {isNew ? 'New' : 'Used'} Vehicle
          </span>
          <span className="text-sm font-medium truncate max-w-[250px]">
            {summary}
          </span>
        </div>
        <button className="text-sm font-medium text-[var(--color-accent)] focus-ring px-2 py-1 rounded">
          {expanded ? 'Close' : 'Configure'}
        </button>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[var(--color-border-subtle)]"
          >
            <div className="p-4 flex flex-col gap-4">
              <p className="text-xs text-[var(--color-text-secondary)]">
                Use the desktop version for full configuration options.
              </p>
              {/* Could add simplified mobile controls here, but ControlPanel handles responsiveness */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
