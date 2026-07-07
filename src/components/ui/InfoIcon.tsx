import { Tooltip } from './Tooltip';

interface InfoIconProps {
  content: string;
  className?: string;
}

export function InfoIcon({ content, className = '' }: InfoIconProps) {
  return (
    <Tooltip content={content}>
      <button
        type="button"
        aria-label={`Info: ${content}`}
        className={`focus-ring inline-flex h-4 w-4 items-center justify-center rounded-full border border-border text-[10px] font-bold leading-none text-text-tertiary transition-colors hover:border-accent hover:text-accent ${className}`}
      >
        ?
      </button>
    </Tooltip>
  );
}
