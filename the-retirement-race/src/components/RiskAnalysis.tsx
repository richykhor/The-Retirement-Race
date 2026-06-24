import React from 'react';
import { AlertTriangle, TrendingDown, ShieldAlert } from 'lucide-react';
import { formatCurrency } from '../lib/calculations';

interface RiskAnalysisProps {
  crashPercent: number;
  setCrashPercent: (val: number) => void;
  epf100Final: number;
  stock100Final: number;
  epfHybridFinal: number;
  stockHybridFinal: number;
  hybridFinal: number;
  volatilityScore: number;
  inflationRate: number;
  investmentYears: number;
  realValueHybrid: number;
}

export function RiskAnalysis({
  crashPercent, setCrashPercent,
  epf100Final, stock100Final,
  epfHybridFinal, stockHybridFinal, hybridFinal,
  volatilityScore, inflationRate, investmentYears, realValueHybrid
}: RiskAnalysisProps) {
  
  // Recalculate values after crash
  const epfCrashValue = epf100Final; // EPF is protected
  const simulatedCrashFactor = 1 - (crashPercent / 100);
  const stockCrashValue = stock100Final * simulatedCrashFactor;
  const hybridCrashValue = epfHybridFinal + (stockHybridFinal * simulatedCrashFactor);

  const lossHybrid = hybridFinal - hybridCrashValue;
  const lossStock = stock100Final - stockCrashValue;

  return (
    <div className="grid lg:grid-cols-2 gap-6 items-stretch pb-6">
      {/* Stress Test */}
      <div className="bg-rose-50 border border-rose-100 rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-bold text-rose-800 uppercase tracking-wider flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Stress Test: Market Crash
            </h4>
            <span className="text-[10px] font-bold px-2 py-1 bg-rose-200 text-rose-900 rounded-md">-{crashPercent}% Drop</span>
          </div>
          
          <p className="text-sm text-rose-700 leading-snug mb-2 opacity-90">
            A crash at retirement reduces your Hybrid value to <span className="font-bold">{formatCurrency(hybridCrashValue)}</span>. Notice how EPF remains stable as your portfolio's anchor.
          </p>

          <p className="text-xs text-rose-800 leading-relaxed mb-6 bg-rose-100/50 p-3 rounded-lg border border-rose-200">
            <strong className="block mb-1">Warning: Sequence of Returns Risk</strong>
            If you retire right before a massive crash, your final amount shrinks drastically. Even if the market rebounds 4 years later, you must sell at the bottom to fund your living expenses, permanently eliminating your chance to break even. EPF's forced preservation design completely prevents this risk.
          </p>

          <div className="mb-6">
            <input 
              type="range" min="0" max="60" step="5" 
              value={crashPercent} onChange={(e) => setCrashPercent(Number(e.target.value))}
              className="w-full h-1.5 bg-rose-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-3 gap-3">
          <div className="bg-white/80 p-3 rounded-xl border border-rose-100 text-center flex flex-col justify-between">
            <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">100% EPF</p>
            <p className="text-sm font-mono font-bold text-slate-800">Protected</p>
          </div>
          <div className="bg-white/80 p-3 rounded-xl border border-rose-200 text-center flex flex-col justify-between">
            <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Hybrid</p>
            <p className="text-sm font-mono font-bold text-rose-600">-{formatCurrency(lossHybrid).replace('RM ', '')}</p>
          </div>
          <div className="bg-white/80 p-3 rounded-xl border border-rose-200 text-center flex flex-col justify-between">
            <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">100% S&P 500</p>
            <p className="text-sm font-mono font-bold text-rose-700">-{formatCurrency(lossStock).replace('RM ', '')}</p>
          </div>
        </div>
      </div>

      {/* Inflation Row */}
      <div className="bg-slate-800 text-white rounded-2xl p-6 md:p-8 flex flex-col justify-between relative shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-2">
             <TrendingDown className="w-4 h-4 text-indigo-400" />
             <h4 className="text-sm font-bold text-indigo-300 uppercase tracking-wider">Real Purchasing Power</h4>
          </div>
          <p className="text-xs text-slate-400 opacity-80 mt-1 mb-8">
            Inflation adjusted ({(inflationRate * 100).toFixed(1)}% YoY)
          </p>
        </div>

        <div>
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-3 mb-2">
            <span className="text-4xl font-mono font-bold tracking-tight">{formatCurrency(realValueHybrid)}</span>
            <span className="text-sm text-slate-400 line-through decoration-slate-500/50">
               {formatCurrency(hybridFinal)}
            </span>
          </div>
          
          <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 font-medium leading-relaxed italic">
            In {new Date().getFullYear() + investmentYears}, your hybrid wealth will have the same purchasing power as {formatCurrency(realValueHybrid)} does today.
          </div>
        </div>
      </div>

      <div className="w-full lg:col-span-2">
        {/* Volatility Indicator */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm">
          <div className="flex items-center space-x-3 mb-2">
            <ShieldAlert className="w-5 h-5 text-slate-500" />
            <h3 className="text-sm font-bold tracking-wider text-slate-700 uppercase">Volatility Exposure</h3>
          </div>
          <p className="text-sm text-slate-500 mb-6 leading-relaxed max-w-2xl">
            Mathematical relationship between S&P 500 allocation and risk exposure. Higher S&P 500 percentage increases potential yield but widens standard deviation of outcomes.
          </p>
          
          <div className="mb-2 flex justify-between text-xs font-bold uppercase tracking-widest text-slate-500">
            <span>Low Risk</span>
            <span className="text-slate-800">Score: {volatilityScore.toFixed(1)}/10</span>
            <span>High Risk</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden flex">
            <div 
              className="h-full bg-slate-800 transition-all duration-500 ease-out"
              style={{ width: `${(volatilityScore / 10) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
