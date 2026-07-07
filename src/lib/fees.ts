import type { Region } from '../data/types';

/**
 * Calculate annual fees and taxes for a given ownership year.
 *
 * **Year 1 (new vehicle)**: includes one-time sales tax on MSRP.
 * **Every year**: registration fee + annual road tax.
 *
 * Some states have no sales tax (OR, NH, MT, DE, AK) — that's already
 * encoded as `salesTaxRate = 0` in their Region records.
 *
 * @param msrp    Manufacturer's suggested retail price
 * @param region  Owner's state/region data
 * @param isNew   Whether this is a brand-new purchase
 * @param year    Ownership year (1-indexed)
 */
export function calculateFeesAndTax(
  msrp: number,
  region: Region,
  isNew: boolean,
  year: number,
): number {
  let total = 0;

  // One-time sales tax on new vehicle in year 1 only
  if (isNew && year === 1) {
    total += msrp * region.salesTaxRate;
  }

  // Recurring annual fees
  total += region.registrationFee;
  total += region.annualRoadTax;

  return Math.round(total);
}
