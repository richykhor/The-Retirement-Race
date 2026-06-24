import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { SummaryCards } from './components/SummaryCards';
import { WealthChart } from './components/WealthChart';
import { MathExplanation } from './components/MathExplanation';
import { RiskAnalysis } from './components/RiskAnalysis';
import { Comparison } from './components/Comparison';
import { MarketHistory } from './components/MarketHistory';
import { Conclusion } from './components/Conclusion';
import { calculateDetailedFVA } from './lib/calculations';
import { Menu } from 'lucide-react';

export default function App() {
  const [initialCapital, setInitialCapital] = useState(10000);
  const [totalInvestment, setTotalInvestment] = useState(500);
  const [investmentYears, setInvestmentYears] = useState(30);
  const [epfPercentage, setEpfPercentage] = useState(50);
  const [epfRate, setEpfRate] = useState(5.5);
  const [stockRate, setStockRate] = useState(9.0);
  const [inflationRate, setInflationRate] = useState(3.0);
  const [crashPercent, setCrashPercent] = useState(30);
  
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Safe checks for intermediate empty inputs
  const safeInitialCapital = isNaN(initialCapital) ? 0 : initialCapital;
  const safeTotalInvestment = isNaN(totalInvestment) ? 0 : totalInvestment;
  const safeInvestmentYears = isNaN(investmentYears) ? 0 : investmentYears;
  const safeEpfPercentage = isNaN(epfPercentage) ? 0 : epfPercentage;

  // Calculations
  const stockPercentage = 100 - safeEpfPercentage;
  const epfMonthlyPmt = (safeEpfPercentage / 100) * safeTotalInvestment;
  const stockMonthlyPmt = (stockPercentage / 100) * safeTotalInvestment;
  const months = safeInvestmentYears * 12;
  
  const epfInitial = safeInitialCapital * (safeEpfPercentage / 100);
  const stockInitial = safeInitialCapital * (stockPercentage / 100);

  const epfRateAnnual = (isNaN(epfRate) ? 0 : epfRate) / 100;
  const stockRateAnnual = (isNaN(stockRate) ? 0 : stockRate) / 100;
  const inflationRateDec = (isNaN(inflationRate) ? 0 : inflationRate) / 100;

  const epf100Path = useMemo(() => calculateDetailedFVA(safeInitialCapital, safeTotalInvestment, epfRateAnnual, months), [safeInitialCapital, safeTotalInvestment, epfRateAnnual, months]);
  const stock100Path = useMemo(() => calculateDetailedFVA(safeInitialCapital, safeTotalInvestment, stockRateAnnual, months), [safeInitialCapital, safeTotalInvestment, stockRateAnnual, months]);
  
  const epfHybridPath = useMemo(() => calculateDetailedFVA(epfInitial, epfMonthlyPmt, epfRateAnnual, months), [epfInitial, epfMonthlyPmt, epfRateAnnual, months]);
  const stockHybridPath = useMemo(() => calculateDetailedFVA(stockInitial, stockMonthlyPmt, stockRateAnnual, months), [stockInitial, stockMonthlyPmt, stockRateAnnual, months]);
  
  const hybridPath = useMemo(() => {
    return epfHybridPath.map((epfVal, i) => {
      const stockVal = stockHybridPath[i] || { initial: 0, deposits: 0, interest: 0, total: 0 };
      return {
        initial: epfVal.initial + stockVal.initial,
        deposits: epfVal.deposits + stockVal.deposits,
        interest: epfVal.interest + stockVal.interest,
        total: epfVal.total + stockVal.total
      };
    });
  }, [epfHybridPath, stockHybridPath]);

  const epf100Final = epf100Path[months]?.total || 0;
  const stock100Final = stock100Path[months]?.total || 0;
  const hybridFinal = hybridPath[months]?.total || 0;
  const epfHybridFinal = epfHybridPath[months]?.total || 0;
  const stockHybridFinal = stockHybridPath[months]?.total || 0;
  
  const realValueHybrid = hybridFinal / Math.pow(1 + inflationRateDec, safeInvestmentYears);
  const volatilityScore = 1 + (stockPercentage / 100) * 9;

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div className={`fixed lg:static inset-y-0 left-0 z-30 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out`}>
        <Sidebar 
          initialCapital={initialCapital} setInitialCapital={setInitialCapital}
          totalInvestment={totalInvestment} setTotalInvestment={setTotalInvestment}
          investmentYears={investmentYears} setInvestmentYears={setInvestmentYears}
          epfPercentage={epfPercentage} setEpfPercentage={setEpfPercentage}
          epfRate={epfRate} setEpfRate={setEpfRate}
          stockRate={stockRate} setStockRate={setStockRate}
          inflationRate={inflationRate} setInflationRate={setInflationRate}
          isOpen={true}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto w-full">
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div className="flex items-center space-x-4">
            <button 
              className="p-2 -ml-2 text-slate-500 hover:text-slate-800 lg:hidden rounded-lg hover:bg-slate-100"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-indigo-900 font-display flex items-center">
                The Retirement Race <span className="ml-2 text-xl">🏁</span>
              </h1>
              <p className="text-xs text-slate-500 hidden sm:block uppercase tracking-wider font-semibold mt-1">EPF vs. S&P 500 – Educational Dashboard</p>
            </div>
          </div>
        </header>

        <main className="p-4 md:p-8 max-w-7xl mx-auto space-y-2">
          
          <SummaryCards 
            investmentYears={safeInvestmentYears}
            epfFinal={epf100Final}
            hybridFinal={hybridFinal}
            stockFinal={stock100Final}
          />
          
          <WealthChart 
             months={months}
             hybridPath={hybridPath}
             investmentYears={safeInvestmentYears}
          />

          <MathExplanation 
            investmentYears={safeInvestmentYears}
            months={months}
            epfMonthlyPmt={epfMonthlyPmt}
            stockMonthlyPmt={stockMonthlyPmt}
            epfRateAnnual={epfRateAnnual}
            stockRateAnnual={stockRateAnnual}
            inflationRate={inflationRateDec}
            epfHybridFinal={epfHybridFinal}
            stockHybridFinal={stockHybridFinal}
            hybridFinal={hybridFinal}
            realValueHybrid={realValueHybrid}
            initialCapital={safeInitialCapital}
          />

          <RiskAnalysis 
            crashPercent={crashPercent}
            setCrashPercent={setCrashPercent}
            epf100Final={epf100Final}
            stock100Final={stock100Final}
            epfHybridFinal={epfHybridFinal}
            stockHybridFinal={stockHybridFinal}
            hybridFinal={hybridFinal}
            volatilityScore={volatilityScore}
            inflationRate={inflationRateDec}
            investmentYears={safeInvestmentYears}
            realValueHybrid={realValueHybrid}
          />
          
          <MarketHistory />
          <Comparison />
          <Conclusion />

          <footer className="mt-12 py-8 border-t border-slate-200 text-center">
             <p className="text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed">
               Group Project by: Ho Jun Chi, Lee Jing Wei, Ku Yong Jie, Tan Qian Yin, Nurul Iman Hannani Binti Ridzuan (MTM3023 K1)
             </p>
          </footer>
        </main>
      </div>

    </div>
  );
}
