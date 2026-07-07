import { type ReactNode } from 'react';
import { AnimatedNumber } from '../shared/AnimatedNumber';
import { Badge } from './Badge';
import { Skeleton } from './Skeleton';
import { Card } from './Card';

interface StatCardProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta?: number;
  icon?: ReactNode;
  sparklineData?: number[];
  loading?: boolean;
  className?: string;
}

function MiniSparkline({ data }: { data: number[] }) {
  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 80;
  const height = 32;
  const padding = 2;

  const points = data
    .map((v, i) => {
      const x = padding + (i / (data.length - 1)) * (width - padding * 2);
      const y = height - padding - ((v - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(' ');

  const fillPoints = `${padding},${height - padding} ${points} ${width - padding},${height - padding}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.15" />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={fillPoints} fill="url(#sparkFill)" />
      <polyline
        points={points}
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StatCard({
  label,
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  delta,
  icon,
  sparklineData,
  loading = false,
  className = '',
}: StatCardProps) {
  if (loading) {
    return (
      <Card variant="elevated" padding="lg" className={className}>
        <div className="flex flex-col gap-3">
          <Skeleton variant="text" width="60%" height={14} />
          <Skeleton variant="text" width="45%" height={48} />
          <Skeleton variant="text" width="30%" height={20} />
        </div>
      </Card>
    );
  }

  const deltaVariant = delta !== undefined && delta >= 0 ? 'success' : 'danger';
  const deltaSign = delta !== undefined && delta >= 0 ? '+' : '';

  return (
    <Card variant="elevated" padding="lg" className={className}>
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1 min-w-0">
          <span className="text-xs font-medium uppercase tracking-wider text-text-tertiary">
            {label}
          </span>
          <div className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
            <AnimatedNumber
              value={value}
              prefix={prefix}
              suffix={suffix}
              decimals={decimals}
            />
          </div>
          {delta !== undefined && (
            <div className="mt-1">
              <Badge variant={deltaVariant}>
                {deltaSign}
                {delta.toFixed(1)}%
              </Badge>
            </div>
          )}
        </div>
        <div className="flex flex-col items-end gap-2 shrink-0">
          {icon && (
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              {icon}
            </div>
          )}
          {sparklineData && sparklineData.length > 1 && (
            <MiniSparkline data={sparklineData} />
          )}
        </div>
      </div>
    </Card>
  );
}
