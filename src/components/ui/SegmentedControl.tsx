import { motion } from 'framer-motion';

interface SegmentedOption {
  value: string;
  label: string;
}

type SegmentedSize = 'sm' | 'md' | 'lg';

interface SegmentedControlProps {
  options: SegmentedOption[];
  value: string;
  onChange: (value: string) => void;
  size?: SegmentedSize;
  className?: string;
}

const sizeStyles: Record<SegmentedSize, string> = {
  sm: 'text-xs px-3 py-1',
  md: 'text-sm px-4 py-1.5',
  lg: 'text-base px-5 py-2',
};

const containerSizeStyles: Record<SegmentedSize, string> = {
  sm: 'p-0.5',
  md: 'p-1',
  lg: 'p-1',
};

export function SegmentedControl({
  options,
  value,
  onChange,
  size = 'md',
  className = '',
}: SegmentedControlProps) {
  return (
    <div
      role="radiogroup"
      className={`inline-flex rounded-full bg-surface-tertiary ${containerSizeStyles[size]} ${className}`}
    >
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(option.value)}
            className={`focus-ring relative z-10 cursor-pointer rounded-full font-medium transition-colors duration-200 ${
              sizeStyles[size]
            } ${
              isActive
                ? 'text-text-primary'
                : 'text-text-tertiary hover:text-text-secondary'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="segmented-active"
                className="absolute inset-0 rounded-full bg-surface-primary shadow-sm"
                transition={{
                  type: 'spring',
                  stiffness: 500,
                  damping: 35,
                }}
              />
            )}
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
