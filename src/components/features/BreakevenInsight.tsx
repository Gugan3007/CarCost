import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCarCostStore } from '../../store/useCarCostStore';
import { formatCurrency } from '../../lib/format';

function estimateUsedSavings(msrp: number, horizon: number): number {
  const newDepreciation = msrp * 0.15 * Math.min(horizon, 5);
  const usedDepreciation = msrp * 0.08 * Math.min(horizon, 5);
  const depreciationSavings = newDepreciation - usedDepreciation;
  const insuranceSavings = msrp * 0.005 * horizon;
  return Math.round(depreciationSavings + insuranceSavings);
}

export default function BreakevenInsight() {
  const [isDismissed, setIsDismissed] = useState(false);
  const { primaryConfig } = useCarCostStore();

  const isUsed = !primaryConfig.isNew;
  const msrp = primaryConfig.vehicle?.msrp[primaryConfig.selectedYear] || 0;
  const horizon = primaryConfig.horizon;

  const savings = useMemo(() => {
    if (isUsed || msrp <= 0) return 0;
    return estimateUsedSavings(msrp, horizon);
  }, [isUsed, msrp, horizon]);

  const shouldShow = !isUsed && !isDismissed && savings > 1000 && primaryConfig.vehicle;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden"
        >
          <div className="relative rounded-xl border border-sky-500/20 bg-sky-500/10 p-4 mb-2 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            <div>
              <span className="inline-block text-xs font-semibold text-sky-500 uppercase tracking-wider mb-1">
                New vs Used Insight
              </span>
              <p className="text-sm text-[var(--color-text-secondary)]">
                A 2-year-old used version of this {primaryConfig.vehicle?.make} {primaryConfig.vehicle?.model} could save you approximately{' '}
                <span className="font-bold text-sky-500">{formatCurrency(savings)}</span> over your {horizon}-year ownership horizon.
              </p>
            </div>
            <button
              onClick={() => setIsDismissed(true)}
              className="text-xs font-medium bg-sky-500 text-white px-3 py-1.5 rounded-lg hover:bg-sky-600 transition-colors whitespace-nowrap"
            >
              Dismiss
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
