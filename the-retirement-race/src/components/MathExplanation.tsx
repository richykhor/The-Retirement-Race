import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Calculator } from 'lucide-react';
import { formatCurrency } from '../lib/calculations';

interface MathExplanationProps {
  investmentYears: number;
  months: number;
  epfMonthlyPmt: number;
  stockMonthlyPmt: number;
  epfRateAnnual: number;
  stockRateAnnual: number;
  inflationRate: number;
  epfHybridFinal: number;
  stockHybridFinal: number;
  hybridFinal: number;
  realValueHybrid: number;
  initialCapital: number;
}

export function MathExplanation({
  investmentYears, months, epfMonthlyPmt, stockMonthlyPmt,
  epfRateAnnual, stockRateAnnual, inflationRate,
  epfHybridFinal, stockHybridFinal, hybridFinal, realValueHybrid, initialCapital
}: MathExplanationProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Use the effective monthly rate mathematically equivalent to the annual CAGR
  const epfMonthlyRate = Math.pow(1 + epfRateAnnual, 1 / 12) - 1;
  const stockMonthlyRate = Math.pow(1 + stockRateAnnual, 1 / 12) - 1;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden mb-8 shadow-sm">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 px-6 bg-white hover:bg-slate-50 transition-colors focus:outline-none"
      >
        <div className="flex items-center text-slate-700 font-bold uppercase tracking-wider text-xs">
          <Calculator className="w-4 h-4 mr-3 text-slate-500" />
          Mathematical Formula Step-by-Step
        </div>
        {isOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
      </button>

      {isOpen && (
        <div className="p-6 border-t border-slate-200 text-sm text-slate-700 space-y-6">
          
          <div className="space-y-4">
            <h4 className="font-bold text-lg text-slate-800">1. Future Value of an Investment (FV)</h4>
            <p className="leading-relaxed">Because your deposits happen monthly, we must use a <strong className="text-slate-800">Monthly Interest Rate</strong>. However, to ensure your final return exactly matches the stated <em>Annual Return (CAGR)</em> over a year, we calculate the exact effective monthly rate using <code className="bg-slate-100 text-slate-700 font-mono text-xs p-1 rounded">r = (1 + Annual Rate)^(1/12) - 1</code>.</p>
            
            <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-center text-lg overflow-x-auto shadow-inner">
              FV = C × (1 + r)^n + P × [ (1 + r)^n - 1 ] / r
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-100">
              <ul className="space-y-2 list-disc list-inside">
                <li><strong className="text-slate-800">FV</strong> = Future Value</li>
                <li><strong className="text-slate-800">C</strong> = Initial Capital</li>
                <li><strong className="text-slate-800">P</strong> = Monthly Payment</li>
              </ul>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong className="text-slate-800">r</strong> = Effective Monthly Rate</li>
                <li><strong className="text-slate-800">n</strong> = Total months ({investmentYears} yrs × 12 = <span className="font-semibold">{months}</span>)</li>
              </ul>
            </div>

            <div className="space-y-4 mt-6">
              <div>
                <h5 className="font-semibold text-blue-700 mb-2">Your EPF Portion Calculation:</h5>
                <code className="block bg-blue-50 text-blue-800 p-3 rounded border border-blue-100 overflow-x-auto whitespace-nowrap">
                  {`FV_EPF = Initial × (1 + ${epfMonthlyRate.toFixed(5)})^${months} + ${epfMonthlyPmt.toFixed(2)} × [ (1 + ${epfMonthlyRate.toFixed(5)})^${months} - 1 ] / ${epfMonthlyRate.toFixed(5)} = RM ${epfHybridFinal.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`}
                </code>
              </div>

              <div>
                <h5 className="font-semibold text-orange-700 mb-2">Your S&P 500 Portion Calculation:</h5>
                <code className="block bg-orange-50 text-orange-800 p-3 rounded border border-orange-100 overflow-x-auto whitespace-nowrap">
                  {`FV_S&P500 = Initial × (1 + ${stockMonthlyRate.toFixed(5)})^${months} + ${stockMonthlyPmt.toFixed(2)} × [ (1 + ${stockMonthlyRate.toFixed(5)})^${months} - 1 ] / ${stockMonthlyRate.toFixed(5)} = RM ${stockHybridFinal.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`}
                </code>
              </div>

              <div className="bg-emerald-50 text-emerald-800 p-4 rounded border border-emerald-100 font-semibold">
                Total Hybrid Value = RM {epfHybridFinal.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} + RM {stockHybridFinal.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})} = {formatCurrency(hybridFinal)}
              </div>
            </div>
          </div>

          <hr className="border-slate-200" />

          <div className="space-y-4">
             <h4 className="font-bold text-lg text-slate-800">2. Real vs. Nominal Value (Inflation Adjustment)</h4>
             
             <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-center text-lg overflow-x-auto shadow-inner">
              Real Value = Nominal Value / (1 + i)^t
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-100">
              <ul className="space-y-2 list-disc list-inside">
                <li><strong className="text-slate-800">Nominal Value</strong> = {formatCurrency(hybridFinal)}</li>
              </ul>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong className="text-slate-800">i</strong> = Annual Inflation Rate ({(inflationRate * 100).toFixed(1)}%)</li>
                <li><strong className="text-slate-800">t</strong> = Total years ({investmentYears})</li>
              </ul>
            </div>

            <div className="bg-indigo-50 text-indigo-800 p-4 rounded border border-indigo-100 font-semibold overflow-x-auto">
                <code className="bg-transparent text-indigo-800 text-base">
                Real Value = {hybridFinal.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2})} / (1 + {inflationRate})^{investmentYears} = {formatCurrency(realValueHybrid)}
                </code>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
