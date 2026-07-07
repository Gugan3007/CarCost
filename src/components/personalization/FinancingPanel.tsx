import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCarCostStore } from '../../store/useCarCostStore';
import { formatCurrency } from '../../lib/format';

const LOAN_TERMS = [36, 48, 60, 72] as const;

function calculateMonthlyPayment(
  principal: number,
  annualRate: number,
  termMonths: number
): number {
  if (annualRate === 0) return principal / termMonths;
  const monthlyRate = annualRate / 100 / 12;
  return (
    (principal * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) /
    (Math.pow(1 + monthlyRate, termMonths) - 1)
  );
}

export default function FinancingPanel() {
  const { primaryConfig, setFinancing } = useCarCostStore();
  const financing = primaryConfig.financing;
  const msrp = primaryConfig.vehicle?.msrp[primaryConfig.selectedYear] || 0;
  
  // Calculate current value of used car roughly based on depreciation curve
  const currentValue = useMemo(() => {
    if (primaryConfig.isNew) return msrp;
    const retain = primaryConfig.vehicle?.depreciationProfile[primaryConfig.currentAge] || 0.2;
    return msrp * retain;
  }, [msrp, primaryConfig.isNew, primaryConfig.currentAge, primaryConfig.vehicle]);

  const financials = useMemo(() => {
    const downPayment = currentValue * (financing.downPaymentPercent / 100);
    const amountFinanced = currentValue - downPayment;
    const monthly = calculateMonthlyPayment(amountFinanced, financing.apr, financing.termMonths);
    const totalPaid = monthly * financing.termMonths;
    const totalInterest = totalPaid - amountFinanced;

    return {
      downPayment,
      amountFinanced,
      monthly,
      totalInterest,
      totalPaid,
    };
  }, [currentValue, financing]);

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-5 space-y-4 shadow-sm">
      <h3 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">
        Payment Method
      </h3>

      <div
        className="inline-flex rounded-lg bg-[var(--color-surface-secondary)] p-1 w-full"
        role="radiogroup"
      >
        {(['cash', 'financed'] as const).map((option) => {
          const selected = option === 'financed' ? financing.isFinanced : !financing.isFinanced;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setFinancing({ isFinanced: option === 'financed' })}
              className={`
                relative rounded-md px-5 py-2 text-sm font-medium transition-colors duration-200 flex-1
                focus-visible:outline-none
                ${selected ? 'text-white' : 'text-[var(--color-text-secondary)]'}
              `}
            >
              {selected && (
                <motion.div
                  layoutId="financing-toggle"
                  className="absolute inset-0 rounded-md bg-[var(--color-accent)]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 capitalize">{option}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {financing.isFinanced && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="space-y-5 pt-2">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm text-[var(--color-text-secondary)]">Down Payment</label>
                  <span className="text-sm font-mono font-semibold text-[var(--color-accent)]">
                    {financing.downPaymentPercent}% ({formatCurrency(financials.downPayment)})
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={50}
                  step={5}
                  value={financing.downPaymentPercent}
                  onChange={(e) => setFinancing({ downPaymentPercent: Number(e.target.value) })}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm text-[var(--color-text-secondary)]">Interest Rate (APR)</label>
                  <span className="text-sm font-mono font-semibold text-[var(--color-accent)]">
                    {financing.apr.toFixed(2)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={15}
                  step={0.25}
                  value={financing.apr}
                  onChange={(e) => setFinancing({ apr: Number(e.target.value) })}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <span className="text-sm text-[var(--color-text-secondary)]">Loan Term</span>
                <div className="inline-flex w-full rounded-lg bg-[var(--color-surface-secondary)] p-1">
                  {LOAN_TERMS.map((term) => {
                    const selected = financing.termMonths === term;
                    return (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setFinancing({ termMonths: term })}
                        className={`
                          relative flex-1 rounded-md py-2 text-sm font-medium transition-colors
                          ${selected ? 'text-white' : 'text-[var(--color-text-secondary)]'}
                        `}
                      >
                        {selected && (
                          <motion.div
                            layoutId="loan-term-indicator"
                            className="absolute inset-0 rounded-md bg-[var(--color-accent)]"
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          />
                        )}
                        <span className="relative z-10">{term}mo</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-3 gap-3 rounded-xl bg-[var(--color-surface-secondary)] p-4"
              >
                <div className="text-center">
                  <p className="text-xs text-[var(--color-text-tertiary)] mb-1">Monthly</p>
                  <p className="text-sm md:text-base font-bold font-mono">{formatCurrency(financials.monthly)}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-[var(--color-text-tertiary)] mb-1">Interest</p>
                  <p className="text-sm md:text-base font-bold font-mono text-[var(--color-maintenance)]">{formatCurrency(financials.totalInterest)}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-[var(--color-text-tertiary)] mb-1">Financed</p>
                  <p className="text-sm md:text-base font-bold font-mono">{formatCurrency(financials.amountFinanced)}</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
