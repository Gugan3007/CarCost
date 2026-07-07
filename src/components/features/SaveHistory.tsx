import { motion, AnimatePresence } from 'framer-motion';
import { useCarCostStore } from '../../store/useCarCostStore';


export default function SaveHistory() {
  const { primaryConfig, loadFromHistory, savedHistory, saveToHistory, removeFromHistory } = useCarCostStore();

  const handleSave = () => {
    saveToHistory();
  };

  if (savedHistory.length === 0) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">
          Recent Configurations
        </h4>
        <button 
          onClick={handleSave}
          disabled={!primaryConfig.vehicle}
          className="text-xs text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] font-medium disabled:opacity-50"
        >
          Save Current
        </button>
      </div>
      <div
        className="flex gap-2 overflow-x-auto pb-1"
        role="list"
        aria-label="Recent vehicle configurations"
      >
        <AnimatePresence>
          {savedHistory.map((config, idx) => {
            if (!config.vehicle) return null;
            const id = `${config.selectedYear}-${config.vehicle.make}-${config.vehicle.model}-${idx}`;
            
            const isActive = primaryConfig.vehicle?.make === config.vehicle.make &&
              primaryConfig.vehicle?.model === config.vehicle.model &&
              primaryConfig.selectedYear === config.selectedYear;

            return (
              <motion.div
                key={id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, width: 0 }}
                transition={{ duration: 0.2 }}
                role="listitem"
                className="flex-shrink-0"
              >
                <div
                  className={`
                    group flex items-center gap-1.5 rounded-full border px-3 py-1.5
                    text-xs font-medium transition-colors
                    ${
                      isActive
                        ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-accent)]'
                        : 'border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-tertiary)]'
                    }
                  `}
                >
                  <button
                    type="button"
                    onClick={() => loadFromHistory(config)}
                    className="whitespace-nowrap focus-visible:outline-none"
                    aria-label={`Load ${config.selectedYear} ${config.vehicle.model} configuration`}
                  >
                    {config.selectedYear} {config.vehicle.model}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromHistory(idx);
                    }}
                    aria-label={`Remove ${config.selectedYear} ${config.vehicle.model} from history`}
                    className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-full
                      text-[var(--color-text-tertiary)] opacity-0 transition-opacity group-hover:opacity-100
                      hover:bg-red-500/20 hover:text-red-500
                      focus-visible:outline-none focus-visible:opacity-100"
                  >
                    ✕
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
