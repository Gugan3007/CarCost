import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  icon?: ReactNode;
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  'aria-label'?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-white hover:bg-accent-hover active:bg-accent-hover shadow-sm shadow-accent/25',
  secondary:
    'bg-surface-tertiary text-text-primary hover:bg-border active:bg-border',
  ghost:
    'bg-transparent text-text-secondary hover:bg-surface-tertiary active:bg-border',
  outline:
    'bg-transparent text-text-primary border border-border hover:border-accent hover:text-accent active:bg-surface-tertiary',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'text-xs px-3 py-1.5 gap-1.5 rounded-lg',
  md: 'text-sm px-4 py-2 gap-2 rounded-xl',
  lg: 'text-base px-6 py-2.5 gap-2.5 rounded-xl',
};

function Spinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        className="opacity-25"
      />
      <path
        d="M4 12a8 8 0 018-8"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        className="opacity-75"
      />
    </svg>
  );
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  loading = false,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  'aria-label': ariaLabel,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      aria-label={ariaLabel}
      aria-busy={loading}
      whileTap={isDisabled ? undefined : { scale: 0.97 }}
      className={`focus-ring inline-flex cursor-pointer items-center justify-center font-semibold transition-colors duration-150 ${
        variantStyles[variant]
      } ${sizeStyles[size]} ${
        isDisabled ? 'cursor-not-allowed opacity-50' : ''
      } ${className}`}
    >
      {loading ? (
        <Spinner />
      ) : (
        icon && <span className="flex shrink-0">{icon}</span>
      )}
      <span>{children}</span>
    </motion.button>
  );
}
