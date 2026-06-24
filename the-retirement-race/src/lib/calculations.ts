export interface DetailedPath {
  initial: number;
  deposits: number;
  interest: number;
  total: number;
}

export function calculateDetailedFVA(
  initialCapital: number,
  monthlyPmt: number,
  annualRate: number,
  totalMonths: number
): DetailedPath[] {
  if (totalMonths < 0) return [];
  
  // Calculate exact effective monthly interest rate to perfectly align with the expected annual CAGR.
  // (1 + r_monthly)^12 - 1 = annualRate
  const monthlyRate = Math.pow(1 + annualRate, 1 / 12) - 1;
  const values: DetailedPath[] = [];
  
  let currentTotal = initialCapital;
  let cumulativeDeposits = 0;
  
  values.push({
    initial: initialCapital,
    deposits: 0,
    interest: 0,
    total: currentTotal
  });

  for (let m = 1; m <= totalMonths; m++) {
    const interestForMonth = currentTotal * monthlyRate;
    currentTotal += interestForMonth + monthlyPmt;
    cumulativeDeposits += monthlyPmt;
    
    values.push({
      initial: initialCapital,
      deposits: cumulativeDeposits,
      interest: currentTotal - initialCapital - cumulativeDeposits,
      total: currentTotal
    });
  }
  return values;
}

export function formatCurrency(value: number): string {
  return `RM ${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
