import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SpikeEvent } from '../../data/types';
import { formatCurrency } from '../../lib/format';

interface SpikeRadarProps {
  spikes: SpikeEvent[];
  horizon: number;
}

const SEVERITY_COLORS = {
  info: { bg: '#0ea5e9', ring: 'rgba(14, 165, 233, 0.2)' },
  warning: { bg: '#f59e0b', ring: 'rgba(245, 158, 11, 0.2)' },
  critical: { bg: '#f43f5e', ring: 'rgba(244, 63, 94, 0.2)' },
};

export default function SpikeRadar({ spikes, horizon }: SpikeRadarProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  if (spikes.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 shadow-sm">
        <h3 className="mb-2 text-sm font-semibold text-[var(--color-text-primary)]">Expense Spike Radar</h3>
        <div className="flex h-28 items-center justify-center">
          <div className="text-sm text-[var(--color-text-secondary)] bg-green-500/10 text-green-500 px-4 py-2 rounded-lg font-medium">
            ✓ No major expense spikes predicted
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 shadow-sm relative overflow-visible">
      <h3 className="mb-6 text-sm font-semibold text-[var(--color-text-primary)]">Expense Spike Radar</h3>

      <div className="relative h-24">
        {spikes.map((spike, i) => {
          const markerId = `spike-${i}`;
          const pct = ((spike.year - 0.5) / horizon) * 100;
          const colors = SEVERITY_COLORS[spike.severity];
          const isActive = activeId === markerId;

          return (
            <div
              key={markerId}
              className="absolute"
              style={{ left: `${pct}%`, bottom: 0, transform: 'translateX(-50%)' }}
            >
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute bottom-full z-50 mb-3 w-56 -translate-x-1/2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 shadow-xl"
                    style={{ left: '50%' }}
                  >
                    <p className="text-sm font-semibold text-[var(--color-text-primary)]">{spike.title}</p>
                    <p className="mt-1 text-xs text-[var(--color-text-secondary)]">{spike.description}</p>
                    <p className="mt-2 text-xs font-semibold text-[var(--color-text-primary)]">
                      Est. impact: <span className="text-[var(--color-accent)]">{formatCurrency(spike.estimatedCost)}</span>
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                type="button"
                className="group relative flex cursor-pointer items-center justify-center rounded-full"
                style={{ width: 24, height: 24 }}
                onClick={() => setActiveId(isActive ? null : markerId)}
              >
                <div
                  className="absolute inset-0 rounded-full transition-transform group-hover:scale-110"
                  style={{ backgroundColor: colors.ring }}
                />
                <div
                  className="relative z-10 flex items-center justify-center rounded-full shadow-sm"
                  style={{ width: 12, height: 12, backgroundColor: colors.bg }}
                />
              </motion.button>
            </div>
          );
        })}
      </div>

      <div className="relative mt-2">
        <div className="h-1.5 w-full rounded-full bg-[var(--color-border)]" />
        <div className="relative mt-2 flex justify-between">
          {Array.from({ length: horizon }, (_, i) => i + 1).map((year) => (
            <div key={year} className="flex flex-col items-center">
              <div className="h-2 w-px bg-[var(--color-border)]" />
              <span className="mt-1 text-[10px] text-[var(--color-text-tertiary)]">Yr {year}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
