// ─── Formatters ──────────────────────────────────────────────────────────────
// All formatters use Intl.NumberFormat for consistent locale-aware output.

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const currencyCompactFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  compactDisplay: 'short',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const numberFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const percentFormatter = new Intl.NumberFormat('en-US', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

/**
 * Format a number as a full currency string.
 * @example formatCurrency(12345) → "$12,345"
 */
export function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

/**
 * Format a number as a compact currency string.
 * @example formatCurrencyCompact(12345) → "$12.3K"
 */
export function formatCurrencyCompact(value: number): string {
  return currencyCompactFormatter.format(value);
}

/**
 * Format a number with thousands separators.
 * @example formatNumber(12345) → "12,345"
 */
export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

/**
 * Format a decimal as a percentage string.
 * @example formatPercent(0.123) → "12.3%"
 */
export function formatPercent(value: number): string {
  return percentFormatter.format(value);
}
