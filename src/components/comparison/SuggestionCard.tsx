import { motion, AnimatePresence } from 'framer-motion';

interface SuggestionCardProps {
  alternativeModel: string;
  savingsPercent: number;
  onDismiss: () => void;
}

export default function SuggestionCard({
  alternativeModel,
  savingsPercent,
  onDismiss,
}: SuggestionCardProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="relative overflow-hidden rounded-xl border border-emerald-500/20 bg-emerald-500/5
          backdrop-blur-sm pl-4"
        role="alert"
      >
        {/* Accent left border */}
        <div
          className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500"
          aria-hidden="true"
        />

        <div className="flex items-start gap-3 p-4 pl-3">
          {/* Icon */}
          <div className="flex-shrink-0 mt-0.5">
            <svg
              className="h-5 w-5 text-emerald-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <p className="text-sm text-emerald-100 leading-relaxed">
              Consider the{' '}
              <span className="font-semibold text-emerald-400">
                {alternativeModel}
              </span>{' '}
              — same class, ~
              <span className="font-semibold text-emerald-400">
                {savingsPercent}%
              </span>{' '}
              lower 5-year cost
            </p>
          </div>

          {/* Dismiss */}
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss suggestion"
            className="flex-shrink-0 flex h-6 w-6 items-center justify-center rounded-full
              text-slate-400 transition-colors hover:bg-slate-700/50 hover:text-slate-200
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
