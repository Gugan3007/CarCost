import type { Condition } from '../data/types';

// ─── Condition Multipliers ───────────────────────────────────────────────────
// Excellent cars retain slightly more value; fair cars lose more.
const CONDITION_MULTIPLIERS: Record<Condition, number> = {
  excellent: 1.05,
  good: 1.0,
  fair: 0.88,
};

export interface DepreciationResult {
  /** The dollar amount of depreciation incurred each year of the ownership horizon. */
  yearlyDepreciation: number[];
  /** The vehicle's residual (market) value at the end of each ownership year. */
  residualValues: number[];
}

/**
 * Calculate year-over-year depreciation and residual values.
 *
 * For **new** vehicles, the curve starts at year 0 (purchase at MSRP).
 * For **used** vehicles, the curve is entered at `currentAge` and the
 * starting value is adjusted by the `condition` modifier.
 *
 * If the ownership horizon extends beyond the depreciation profile array,
 * the final retention rate is linearly extrapolated downward at 2 pp / year
 * (floored at 5 % of MSRP).
 */
export function calculateDepreciation(
  msrp: number,
  depreciationProfile: number[],
  years: number,
  isUsed: boolean,
  currentAge: number,
  condition: Condition,
): DepreciationResult {
  const conditionMultiplier = CONDITION_MULTIPLIERS[condition];

  // Build the full retention curve we'll walk over.
  // depreciationProfile[0] is the fraction retained after year 1.
  const effectiveProfile = extendProfile(depreciationProfile, currentAge + years);

  const yearlyDepreciation: number[] = [];
  const residualValues: number[] = [];

  // Determine the vehicle's value at the start of ownership.
  let previousValue: number;
  if (isUsed && currentAge > 0) {
    // Start value = MSRP × retention-at-currentAge × condition modifier
    const retentionAtStart = effectiveProfile[currentAge - 1] ?? 1;
    previousValue = msrp * retentionAtStart * conditionMultiplier;
  } else {
    previousValue = msrp;
  }

  for (let i = 0; i < years; i++) {
    const ageAtEndOfYear = (isUsed ? currentAge : 0) + i + 1;
    const retentionAtEnd = effectiveProfile[ageAtEndOfYear - 1] ?? 0.05;
    let endValue = msrp * retentionAtEnd;

    // For used vehicles, maintain the condition modifier throughout.
    if (isUsed) {
      endValue *= conditionMultiplier;
    }

    // Floor residual at 5 % of MSRP
    endValue = Math.max(endValue, msrp * 0.05);

    const depreciation = Math.max(0, previousValue - endValue);
    yearlyDepreciation.push(Math.round(depreciation));
    residualValues.push(Math.round(endValue));

    previousValue = endValue;
  }

  return { yearlyDepreciation, residualValues };
}

/**
 * Extend a depreciation profile to cover at least `requiredYears` entries.
 * Extrapolates linearly, dropping by 2 percentage-points per year beyond
 * the provided data, floored at 0.05 (5 %).
 */
function extendProfile(profile: number[], requiredYears: number): number[] {
  if (profile.length >= requiredYears) return profile;

  const extended = [...profile];
  while (extended.length < requiredYears) {
    const last = extended[extended.length - 1];
    extended.push(Math.max(0.05, last - 0.02));
  }
  return extended;
}
