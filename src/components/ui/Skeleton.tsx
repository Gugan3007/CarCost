interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  variant?: 'text' | 'circle' | 'rect';
  count?: number;
  className?: string;
}

function resolveSize(value: string | number | undefined): string | undefined {
  if (value === undefined) return undefined;
  return typeof value === 'number' ? `${value}px` : value;
}

function SingleSkeleton({
  width,
  height,
  variant = 'rect',
  className = '',
}: Omit<SkeletonProps, 'count'>) {
  const baseClasses = 'skeleton';

  const variantClasses: Record<NonNullable<SkeletonProps['variant']>, string> = {
    text: 'rounded-md',
    circle: 'rounded-full',
    rect: 'rounded-xl',
  };

  const defaultDimensions: Record<
    NonNullable<SkeletonProps['variant']>,
    { width?: string; height: string }
  > = {
    text: { width: '100%', height: '16px' },
    circle: { width: '48px', height: '48px' },
    rect: { width: '100%', height: '80px' },
  };

  const v = variant ?? 'rect';
  const defaults = defaultDimensions[v];

  return (
    <div
      role="status"
      aria-label="Loading"
      className={`${baseClasses} ${variantClasses[v]} ${className}`}
      style={{
        width: resolveSize(width) ?? defaults.width,
        height: resolveSize(height) ?? defaults.height,
      }}
    />
  );
}

export function Skeleton({
  width,
  height,
  variant = 'rect',
  count = 1,
  className = '',
}: SkeletonProps) {
  if (count <= 1) {
    return (
      <SingleSkeleton
        width={width}
        height={height}
        variant={variant}
        className={className}
      />
    );
  }

  return (
    <div className="flex flex-col gap-2" role="status" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => (
        <SingleSkeleton
          key={i}
          width={width}
          height={height}
          variant={variant}
          className={className}
        />
      ))}
    </div>
  );
}
