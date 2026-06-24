import React from 'react';
import { CheckCircle2, XCircle, BarChart3, ShieldCheck } from 'lucide-react';

export function Comparison() {
  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm mb-8">
      <h2 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
        <BarChart3 className="w-6 h-6 text-indigo-600" />
        EPF vs S&P 500 Index Comparison
      </h2>

      {/* Historical Table */}
      <div className="mb-10 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-slate-200">
              <th className="py-4 px-4 text-sm font-bold text-slate-500 uppercase tracking-wider">Comparison Dimension</th>
              <th className="py-4 px-4 text-sm font-bold text-slate-500 uppercase tracking-wider">EPF (Traditional Account)</th>
              <th className="py-4 px-4 text-sm font-bold text-slate-500 uppercase tracking-wider">S&P 500 (Total Return)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
              <td className="py-4 px-4 font-bold text-slate-800">Longest Historical Avg Return</td>
              <td className="py-4 px-4 font-mono font-semibold text-blue-700">7.41% <span className="text-xs text-slate-400 font-sans">(73 years)</span></td>
              <td className="py-4 px-4 font-mono font-semibold text-orange-700">10.02% <span className="text-xs text-slate-400 font-sans">(98 years)</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        
        {/* EPF Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Employees Provident Fund (EPF)</h3>
          </div>

          <div>
            <h4 className="text-sm font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4" /> Pros
            </h4>
            <ul className="space-y-3 text-sm text-slate-600 leading-relaxed list-none pl-0">
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-emerald-500 before:font-bold">
                <strong className="text-slate-800">Capital Preservation:</strong> Legally mandated min 2.5% dividend. Principal is strictly protected.
              </li>
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-emerald-500 before:font-bold">
                <strong className="text-slate-800">Zero Volatility:</strong> Continuous upward trajectory. Exceptional psychological comfort.
              </li>
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-emerald-500 before:font-bold">
                <strong className="text-slate-800">Tax Efficiency:</strong> Contributions provide income tax relief; dividends are tax-free.
              </li>
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-emerald-500 before:font-bold">
                <strong className="text-slate-800">Forced Savings:</strong> Prevents premature liquidation during market panics.
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-rose-600 uppercase tracking-wider flex items-center gap-2 mb-3">
              <XCircle className="w-4 h-4" /> Cons
            </h4>
            <ul className="space-y-3 text-sm text-slate-600 leading-relaxed list-none pl-0">
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-rose-400 before:font-bold">
                <strong className="text-slate-800">Extreme Illiquidity:</strong> Predominantly locked until retirement age. Cannot be easily accessed for immediate ventures.
              </li>
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-rose-400 before:font-bold">
                <strong className="text-slate-800">Lower Absolute Returns:</strong> Historically trails behind major global equity indices.
              </li>
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-rose-400 before:font-bold">
                <strong className="text-slate-800">Currency Risk:</strong> Heavily tied to MYR, offering limited hedging against local currency depreciation.
              </li>
            </ul>
          </div>
        </div>

        {/* S&P 500 Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="p-2 bg-orange-100 text-orange-700 rounded-lg">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">S&P 500 Index</h3>
          </div>

          <div>
            <h4 className="text-sm font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4" /> Pros
            </h4>
            <ul className="space-y-3 text-sm text-slate-600 leading-relaxed list-none pl-0">
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-emerald-500 before:font-bold">
                <strong className="text-slate-800">Superior Compounding:</strong> Significantly higher annualized returns over extended horizons.
              </li>
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-emerald-500 before:font-bold">
                <strong className="text-slate-800">Absolute Flexibility:</strong> Capital can be deployed, scaled back, or liquidated instantly.
              </li>
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-emerald-500 before:font-bold">
                <strong className="text-slate-800">Currency Diversification:</strong> Direct exposure to USD, hedging against emerging market currency fluctuations.
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-rose-600 uppercase tracking-wider flex items-center gap-2 mb-3">
              <XCircle className="w-4 h-4" /> Cons
            </h4>
            <ul className="space-y-3 text-sm text-slate-600 leading-relaxed list-none pl-0">
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-rose-400 before:font-bold">
                <strong className="text-slate-800">High Volatility:</strong> Subjected to severe market corrections. Drawdowns of 20%-40% are a certainty.
              </li>
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-rose-400 before:font-bold">
                <strong className="text-slate-800">Future Is Unwritten:</strong> Historical performance does not guarantee future results. Macroeconomic stagnation is a risk.
              </li>
              <li className="pl-5 relative before:content-['•'] before:absolute before:left-0 before:text-rose-400 before:font-bold">
                <strong className="text-slate-800">Behavioural Tax:</strong> High liquidity demands immense emotional discipline at market bottoms.
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
