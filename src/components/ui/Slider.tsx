import { useCallback, useId, useMemo, type ChangeEvent } from 'react';

interface SliderProps {
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  label: string;
  formatValue?: (value: number) => string;
  disabled?: boolean;
  className?: string;
}

export function Slider({
  min,
  max,
  step = 1,
  value,
  onChange,
  label,
  formatValue,
  disabled = false,
  className = '',
}: SliderProps) {
  const id = useId();

  const percent = useMemo(() => {
    const range = max - min;
    if (range === 0) return 0;
    return ((value - min) / range) * 100;
  }, [value, min, max]);

  const displayValue = useMemo(
    () => (formatValue ? formatValue(value) : String(value)),
    [formatValue, value]
  );

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      onChange(Number(e.target.value));
    },
    [onChange]
  );

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div className="flex items-center justify-between">
        <label
          htmlFor={id}
          className="text-sm font-medium text-text-secondary"
        >
          {label}
        </label>
        <span className="tabular-nums text-sm font-semibold text-text-primary">
          {displayValue}
        </span>
      </div>

      <div className="relative flex items-center">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          disabled={disabled}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-label={label}
          className="focus-ring peer h-2 w-full cursor-pointer appearance-none rounded-full bg-surface-tertiary disabled:cursor-not-allowed disabled:opacity-50
            [&::-webkit-slider-thumb]:relative
            [&::-webkit-slider-thumb]:z-10
            [&::-webkit-slider-thumb]:h-5
            [&::-webkit-slider-thumb]:w-5
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:border-2
            [&::-webkit-slider-thumb]:border-accent
            [&::-webkit-slider-thumb]:bg-white
            [&::-webkit-slider-thumb]:shadow-md
            [&::-webkit-slider-thumb]:transition-transform
            [&::-webkit-slider-thumb]:duration-150
            [&::-webkit-slider-thumb]:hover:scale-110
            [&::-webkit-slider-thumb]:active:scale-95
            [&::-moz-range-thumb]:h-5
            [&::-moz-range-thumb]:w-5
            [&::-moz-range-thumb]:appearance-none
            [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:border-2
            [&::-moz-range-thumb]:border-accent
            [&::-moz-range-thumb]:bg-white
            [&::-moz-range-thumb]:shadow-md
            [&::-moz-range-thumb]:transition-transform
            [&::-moz-range-thumb]:duration-150
            [&::-moz-range-thumb]:hover:scale-110
            [&::-moz-range-thumb]:active:scale-95"
          style={{
            background: `linear-gradient(to right, var(--color-accent) 0%, var(--color-accent) ${percent}%, var(--color-surface-tertiary) ${percent}%, var(--color-surface-tertiary) 100%)`,
          }}
        />
      </div>

      <div className="flex justify-between">
        <span className="text-xs text-text-tertiary">
          {formatValue ? formatValue(min) : min}
        </span>
        <span className="text-xs text-text-tertiary">
          {formatValue ? formatValue(max) : max}
        </span>
      </div>
    </div>
  );
}
