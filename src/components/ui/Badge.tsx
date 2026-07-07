import { type ReactNode } from 'react';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success:
    'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
  warning:
    'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
  danger:
    'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400',
  info:
    'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400',
  neutral:
    'bg-surface-tertiary text-text-secondary',
};

export function Badge({
  variant = 'neutral',
  children,
  icon,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold leading-5 ${variantStyles[variant]} ${className}`}
    >
      {icon && <span className="flex shrink-0">{icon}</span>}
      {children}
    </span>
  );
}
