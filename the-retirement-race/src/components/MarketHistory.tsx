import React from 'react';
import { History, TrendingDown, Clock, AlertOctagon } from 'lucide-react';

export function MarketHistory() {
  const crashes = [
    { event: "1929 Great Depression", reason: "Economic collapse, Bank failures", drop: "-86.00%", fallTime: "2.8 yrs", recoveryTime: "25 yrs", totalUnderwater: "~28 yrs (to 1954)" },
    { event: "1973-1974 Stagflation", reason: "High inflation, Oil crisis", drop: "-48.20%", fallTime: "1.7 yrs", recoveryTime: "5.8 yrs", totalUnderwater: "~7.5 yrs" },
    { event: "1987 Black Monday", reason: "Algorithmic trading crash", drop: "-33.50%", fallTime: "3 mos", recoveryTime: "1.8 yrs", totalUnderwater: "~2 yrs" },
    { event: "2000 Dot-com Bubble", reason: "Tech overvaluation burst", drop: "-49.10%", fallTime: "2.5 yrs", recoveryTime: "4.5 yrs", totalUnderwater: "~7 yrs (to 2007)" },
    { event: "2008 Global Financial Crisis", reason: "Housing bubble & derivatives", drop: "-56.80%", fallTime: "1.4 yrs", recoveryTime: "4.0 yrs", totalUnderwater: "~5.5 yrs (to 2013)" },
    { event: "2020 COVID-19 Crash", reason: "Global lockdowns & panic", drop: "-33.90%", fallTime: "33 days", recoveryTime: "5 mos", totalUnderwater: "~6 mos (V-shaped)" },
    { event: "2022 Inflation & Rate Hikes", reason: "Aggressive Fed tightening", drop: "-25.40%", fallTime: "9 mos", recoveryTime: "1.2 yrs", totalUnderwater: "~2 yrs (to 2024)" },
  ];

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm mb-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-rose-100 text-rose-700 rounded-lg">
          <History className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">The Reality of Maximum Drawdowns (MDD)</h2>
      </div>

      <div className="mb-8 p-5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-700 leading-relaxed">
        Investing in the S&P 500 means accepting <strong>Maximum Drawdown (MDD)</strong>. In finance, a drop of more than 20% from a historical high is a "Bear Market." 
        During this time, your net worth shrinks, and the timeline to "break even" is often unknown. Let's compare this volatile reality against the EPF's steady compounding.
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-10">
        <div className="bg-white border border-rose-100 rounded-2xl p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-sm font-bold text-rose-700 uppercase tracking-wider mb-4">
            <AlertOctagon className="w-4 h-4" /> The Math Trap (Asymmetric Returns)
          </h3>
          <p className="text-sm text-slate-600 mb-4 leading-relaxed">
            If EPF gives you a 5% dividend, your capital perfectly grows by 5%. But percentage losses and gains in the stock market are asymmetric.
          </p>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-rose-50 rounded-lg text-sm">
              <span className="font-medium text-slate-700">If S&P 500 drops <span className="font-bold text-rose-600">50%</span></span>
              <span className="font-bold text-emerald-600">You need +100% to break even</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-rose-50 rounded-lg text-sm">
              <span className="font-medium text-slate-700">If S&P 500 drops <span className="font-bold text-rose-600">80%</span></span>
              <span className="font-bold text-emerald-600">You need +400% to break even</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-4 italic">
            This is why massive drawdowns are the ultimate wealth killer. Recovering from a deep crash requires exponential, heroic gains just to get back to zero.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">
            <Clock className="w-4 h-4 text-slate-500" /> The "Lost Decades" Risk
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            If you bought the S&P 500 at its peak in 2000 (Dot-com bubble), it took until 2007 just to recover. Shortly after, the 2008 Financial Crisis hit, slashing assets by half again. You wouldn't break even again until 2013.
          </p>
          <div className="mt-4 p-4 bg-slate-800 text-white rounded-xl">
             <p className="text-sm font-medium leading-relaxed">
               For 13 years (2000-2013), S&P 500 capital returns were practically <span className="text-rose-400 font-bold">0%</span>.
               <br/><br/>
               Meanwhile, the EPF uninterruptedly compounded at <span className="text-emerald-400 font-bold">5%-6%</span> annually.
             </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto border border-slate-200 rounded-2xl">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead className="bg-slate-50">
            <tr>
              <th className="py-4 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">Historical Event</th>
              <th className="py-4 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">Cause</th>
              <th className="py-4 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">Max Drawdown</th>
              <th className="py-4 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">Time to Bottom</th>
              <th className="py-4 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">Time Underwater (Total)</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {crashes.map((crash, index) => (
              <tr key={index} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="py-3 px-4 font-semibold text-slate-800 text-sm">{crash.event}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{crash.reason}</td>
                <td className="py-3 px-4 text-sm font-bold text-rose-600">{crash.drop}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{crash.fallTime}</td>
                <td className="py-3 px-4 text-sm font-medium text-slate-700">{crash.totalUnderwater}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
