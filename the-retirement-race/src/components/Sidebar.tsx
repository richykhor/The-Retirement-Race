import React from 'react';
import { PiggyBank } from 'lucide-react';

interface SidebarProps {
  initialCapital: number;
  setInitialCapital: (val: number) => void;
  totalInvestment: number;
  setTotalInvestment: (val: number) => void;
  investmentYears: number;
  setInvestmentYears: (val: number) => void;
  epfPercentage: number;
  setEpfPercentage: (val: number) => void;
  epfRate: number;
  setEpfRate: (val: number) => void;
  stockRate: number;
  setStockRate: (val: number) => void;
  inflationRate: number;
  setInflationRate: (val: number) => void;
  isOpen?: boolean;
}

export function Sidebar({
  initialCapital, setInitialCapital,
  totalInvestment, setTotalInvestment,
  investmentYears, setInvestmentYears,
  epfPercentage, setEpfPercentage,
  epfRate, setEpfRate,
  stockRate, setStockRate,
  inflationRate, setInflationRate,
  isOpen = true
}: SidebarProps) {
  
  const stockPercentage = 100 - epfPercentage;
  const epfMonthly = (epfPercentage / 100) * totalInvestment;
  const stockMonthly = (stockPercentage / 100) * totalInvestment;

  return (
    <div className={`w-full lg:w-80 bg-white border-r border-slate-200 h-full overflow-y-auto flex-shrink-0 transition-all ${isOpen ? 'block' : 'hidden lg:block'}`}>
      <div className="p-6">
        <div className="flex flex-col mb-8 mt-2">
          <h2 className="text-xl font-bold tracking-tight text-indigo-900 flex items-center gap-2">
            <PiggyBank className="w-5 h-5" /> Investment Engine
          </h2>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">
            Define your configuration
          </p>
        </div>

        <div className="space-y-6 flex-1">
          {/* Base Settings */}
          <div className="space-y-4">
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700 uppercase">Initial Capital</label>
              <div className="flex items-center bg-slate-100 rounded-lg px-3 py-2 border border-slate-200">
                <span className="text-slate-400 mr-2 border-r border-slate-200 pr-2">RM</span>
                <input 
                  type="number" 
                  value={Number.isNaN(initialCapital) ? '' : initialCapital} 
                  onChange={(e) => setInitialCapital(parseFloat(e.target.value))}
                  className="bg-transparent w-full font-mono font-medium outline-none text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-3 mt-4">
              <label className="text-xs font-bold text-slate-700 uppercase">Monthly Surplus</label>
              <div className="flex items-center bg-slate-100 rounded-lg px-3 py-2 border border-slate-200">
                <span className="text-slate-400 mr-2 border-r border-slate-200 pr-2">RM</span>
                <input 
                  type="number" 
                  value={Number.isNaN(totalInvestment) ? '' : totalInvestment} 
                  onChange={(e) => setTotalInvestment(parseFloat(e.target.value))}
                  className="bg-transparent w-full font-mono font-medium outline-none text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-3 mt-4">
              <label className="text-xs font-bold text-slate-700 uppercase">Duration (Years)</label>
              <div className="flex items-center bg-slate-100 rounded-lg px-3 py-2 border border-slate-200">
                <input 
                  type="number" 
                  value={Number.isNaN(investmentYears) ? '' : investmentYears} 
                  onChange={(e) => setInvestmentYears(parseFloat(e.target.value))}
                  className="bg-transparent w-full font-mono font-medium outline-none text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Allocation */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <label className="text-xs font-bold text-slate-700 uppercase flex justify-between">
              <span>Asset Allocation Split</span>
            </label>
            
            <div className="grid grid-cols-2 gap-1 rounded-lg overflow-hidden border border-slate-200">
              <div className="bg-blue-50 p-2 text-center">
                <p className="text-[10px] text-blue-700 font-bold uppercase">EPF (Safe)</p>
                <p className="text-lg font-bold text-blue-900">{epfPercentage}%</p>
              </div>
              <div className="bg-orange-50 p-2 text-center">
                <p className="text-[10px] text-orange-700 font-bold uppercase">S&P 500 (Risk)</p>
                <p className="text-lg font-bold text-orange-900">{stockPercentage}%</p>
              </div>
            </div>

            <div className="space-y-3 mt-4">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Adjust Selection (EPF%)</label>
              <div className="flex items-center bg-slate-100 rounded-lg px-3 py-2 border border-slate-200">
                <input 
                  type="number" 
                  value={Number.isNaN(epfPercentage) ? '' : epfPercentage} 
                  onChange={(e) => setEpfPercentage(parseFloat(e.target.value))}
                  className="bg-transparent w-full font-mono font-medium outline-none text-slate-800"
                />
                <span className="text-slate-400 ml-2 border-l border-slate-200 pl-2">%</span>
              </div>
            </div>
            
            <div className="flex justify-between text-xs font-mono font-medium text-slate-700 pt-2 px-1">
              <span>RM {Number.isNaN(epfMonthly) ? 0 : epfMonthly.toFixed(2)}</span>
              <span>RM {Number.isNaN(stockMonthly) ? 0 : stockMonthly.toFixed(2)}</span>
            </div>
          </div>

          {/* Advanced Rates */}
          <div className="space-y-3 pt-6 border-t border-slate-100">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase">EPF Dividend (%)</label>
              <div className="flex items-center bg-slate-100 rounded-lg px-3 py-2 border border-slate-200">
                <input 
                  type="number" 
                  value={Number.isNaN(epfRate) ? '' : epfRate} 
                  onChange={(e) => setEpfRate(parseFloat(e.target.value))}
                  className="bg-transparent w-full font-mono font-medium outline-none text-slate-800"
                />
                <span className="text-slate-400 ml-2 border-l border-slate-200 pl-2">%</span>
              </div>
            </div>

            <div className="space-y-2 mt-4">
              <label className="text-xs font-bold text-slate-700 uppercase">S&P 500 Return (%)</label>
              <div className="flex items-center bg-slate-100 rounded-lg px-3 py-2 border border-slate-200">
                <input 
                  type="number" 
                  value={Number.isNaN(stockRate) ? '' : stockRate} 
                  onChange={(e) => setStockRate(parseFloat(e.target.value))}
                  className="bg-transparent w-full font-mono font-medium outline-none text-slate-800"
                />
                <span className="text-slate-400 ml-2 border-l border-slate-200 pl-2">%</span>
              </div>
            </div>

            <div className="space-y-2 mt-4">
              <label className="text-xs font-bold text-slate-700 uppercase">Inflation Rate (%)</label>
              <div className="flex items-center bg-slate-100 rounded-lg px-3 py-2 border border-slate-200">
                <input 
                  type="number" 
                  value={Number.isNaN(inflationRate) ? '' : inflationRate} 
                  onChange={(e) => setInflationRate(parseFloat(e.target.value))}
                  className="bg-transparent w-full font-mono font-medium outline-none text-slate-800"
                />
                <span className="text-slate-400 ml-2 border-l border-slate-200 pl-2">%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100">
          <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100/50">
            <p className="text-[11px] text-indigo-700/80 font-medium leading-relaxed italic">
              "Diversification is the only free lunch in investing." — Harry Markowitz
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
