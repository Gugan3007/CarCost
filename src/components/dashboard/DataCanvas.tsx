import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SegmentedControl } from '../ui/SegmentedControl';
import { CostChart } from './CostChart';
import { CostTable } from './CostTable';
import type { YearlyCostBreakdown } from '../../data/types';

/* ------------------------------------------------------------------ */
/*  Props                                                              */
/* ------------------------------------------------------------------ */

interface DataCanvasProps {
  data: YearlyCostBreakdown[];
  isReady: boolean;
}

/* ------------------------------------------------------------------ */
/*  View options                                                       */
/* ------------------------------------------------------------------ */

type ViewMode = 'chart' | 'table';

const VIEW_OPTIONS = [
  { value: 'chart' as const, label: 'Chart View' },
  { value: 'table' as const, label: 'Table View' },
];

/* ------------------------------------------------------------------ */
/*  Animation                                                          */
/* ------------------------------------------------------------------ */

const panelVariants = {
  enter: { opacity: 0, y: 12 },
  center: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

/* ------------------------------------------------------------------ */
/*  Empty state                                                        */
/* ------------------------------------------------------------------ */

function EmptyState() {
  return (
    <div className="flex h-80 flex-col items-center justify-center gap-3 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-8 w-8 text-gray-400 dark:text-gray-600"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 21V9" />
        </svg>
      </div>
      <div>
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
          No vehicle selected
        </p>
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-600">
          Select a vehicle to see the cost breakdown
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function DataCanvas({ data, isReady }: DataCanvasProps) {
  const [view, setView] = useState<ViewMode>('chart');

  const showFinancing = useMemo(
    () => data.some((y) => (y.financing ?? 0) > 0),
    [data],
  );

  return (
    <div
      className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900"
      role="region"
      aria-label="Cost breakdown visualization"
    >
      {/* Header bar */}
      <div className="flex flex-col items-start justify-between gap-3 border-b border-gray-200 px-6 py-4 sm:flex-row sm:items-center dark:border-gray-700">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">
          Cost Breakdown
        </h2>
        {isReady && (
          <SegmentedControl
            options={VIEW_OPTIONS}
            value={view}
            onChange={(v) => setView(v as ViewMode)}
            size="sm"
            aria-label="Switch between chart and table view"
          />
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {!isReady ? (
          <EmptyState />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              variants={panelVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.2, ease: 'easeInOut' }}
            >
              {view === 'chart' ? (
                <CostChart data={data} animate />
              ) : (
                <CostTable data={data} showFinancing={showFinancing} />
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
