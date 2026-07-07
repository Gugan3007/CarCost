import { useId } from 'react';
import { motion } from 'framer-motion';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  disabled?: boolean;
  className?: string;
}

export function Toggle({
  checked,
  onChange,
  label,
  disabled = false,
  className = '',
}: ToggleProps) {
  const id = useId();

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`focus-ring relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out disabled:cursor-not-allowed disabled:opacity-50 ${
          checked ? 'bg-accent' : 'bg-surface-tertiary'
        }`}
      >
        <motion.span
          aria-hidden="true"
          layout
          transition={{
            type: 'spring',
            stiffness: 700,
            damping: 30,
          }}
          className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-md ring-0 ${
            checked ? 'ml-5' : 'ml-0'
          }`}
        />
      </button>
      <label
        htmlFor={id}
        className={`text-sm font-medium select-none ${
          disabled ? 'text-text-tertiary' : 'text-text-secondary'
        }`}
      >
        {label}
      </label>
    </div>
  );
}
