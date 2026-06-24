export interface InvestmentPlanInputs {
  totalInvestment: number;
  investmentYears: number;
  epfPercentage: number;
  epfRate: number;
  stockRate: number;
  inflationRate: number;
}

export interface StressTestInputs {
  crashPercent: number;
}

export interface CalculationResults {
  months: number;
  epfMonthlyPmt: number;
  stockMonthlyPmt: number;
  epf100Path: number[];
  stock100Path: number[];
  hybridPath: number[];
  epfHybridPath: number[];
  stockHybridPath: number[];
  realValueHybrid: number;
  volatilityScore: number;
}
