export interface LoanResult {
  /** Fixed monthly payment amount */
  monthlyPayment: number;
  /** Total interest paid over the life of the loan */
  totalInterest: number;
  /** Interest portion attributed to each year (1-indexed by position) */
  yearlyInterest: number[];
}

/**
 * Calculate a fixed-rate auto loan using standard amortization.
 *
 * Formula: M = P × [r(1+r)^n] / [(1+r)^n − 1]
 *
 * where:
 *   P = principal (loan amount after down payment)
 *   r = monthly interest rate (APR / 12)
 *   n = total number of monthly payments
 *
 * @param principal   Loan amount (MSRP minus down payment)
 * @param apr         Annual percentage rate (e.g. 0.065 for 6.5 %)
 * @param termMonths  Loan term in months (e.g. 60)
 */
export function calculateLoanPayment(
  principal: number,
  apr: number,
  termMonths: number,
): LoanResult {
  // Edge case: no financing needed
  if (principal <= 0 || termMonths <= 0) {
    return { monthlyPayment: 0, totalInterest: 0, yearlyInterest: [] };
  }

  // Edge case: 0 % APR (promotional financing)
  if (apr === 0) {
    const monthlyPayment = Math.round((principal / termMonths) * 100) / 100;
    const totalYears = Math.ceil(termMonths / 12);
    return {
      monthlyPayment,
      totalInterest: 0,
      yearlyInterest: Array.from({ length: totalYears }, () => 0),
    };
  }

  const monthlyRate = apr / 12;
  const factor = Math.pow(1 + monthlyRate, termMonths);
  const monthlyPayment = principal * (monthlyRate * factor) / (factor - 1);

  // Walk the amortization schedule month-by-month to attribute interest per year
  const yearlyInterest: number[] = [];
  let balance = principal;
  let yearInterestAccumulator = 0;
  let totalInterest = 0;

  for (let month = 1; month <= termMonths; month++) {
    const interestPortion = balance * monthlyRate;
    const principalPortion = monthlyPayment - interestPortion;

    yearInterestAccumulator += interestPortion;
    totalInterest += interestPortion;
    balance = Math.max(0, balance - principalPortion);

    // At the end of each 12-month block (or the final month), flush the accumulator
    if (month % 12 === 0 || month === termMonths) {
      yearlyInterest.push(Math.round(yearInterestAccumulator));
      yearInterestAccumulator = 0;
    }
  }

  return {
    monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    totalInterest: Math.round(totalInterest),
    yearlyInterest,
  };
}
