import React from 'react';
import { Lightbulb, Shield, Target, Scale } from 'lucide-react';

export function Conclusion() {
  return (
    <div className="bg-slate-900 rounded-3xl p-6 md:p-10 border border-slate-800 shadow-xl mb-8 text-white text-center sm:text-left relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 p-16 opacity-5 pointer-events-none">
         <Lightbulb className="w-64 h-64 text-white" />
      </div>

      <div className="relative z-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center justify-center sm:justify-start gap-4 text-indigo-400">
          <Lightbulb className="w-8 h-8" />
          Investment Conclusion & Allocation Strategy
        </h2>

        <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-10 max-w-4xl border-b border-slate-800 pb-8">
          While the <strong className="text-emerald-400">S&P 500</strong> historically provides higher terminal wealth, it comes with high volatility and severe drawdown risks. <strong className="text-emerald-400">EPF</strong> offers zero volatility and guaranteed capital, but at the cost of lower returns and extreme illiquidity until retirement.
          <br /><br />
          Investors do not need to make an extreme "either/or" choice. You can construct a hybrid portfolio optimized around these three dimensions:
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-2xl">
            <div className="w-12 h-12 bg-rose-500/10 text-rose-400 rounded-full flex items-center justify-center mb-6 mx-auto sm:mx-0">
              <Scale className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-3">1. Risk Tolerance</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              You should only increase your S&P 500 allocation if you can sleep soundly during a 30%-50% market collapse and resolutely avoid panic selling. If your emotions are easily affected by paper losses, EPF provides an invaluable psychological comfort zone.
            </p>
          </div>

          <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-2xl">
            <div className="w-12 h-12 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center mb-6 mx-auto sm:mx-0">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-3">2. Time Horizon & Age</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Young investors have decades to outlast bear markets and should maximize their exposure to index funds. Conversely, those approaching retirement cannot afford a 5-to-7-year "underwater" period and must shift their core capital back to risk-free assets like EPF.
            </p>
          </div>

          <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-2xl">
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mb-6 mx-auto sm:mx-0">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-3">3. The 'Barbell' Strategy</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Use EPF as your indestructible <strong>"defensive core"</strong> to secure a guaranteed baseline. Use the S&P 500 as an aggressive <strong>"growth engine"</strong> to strive for wealth accumulation. Depending on your financial goals, establish a golden ratio (e.g., 50/50 or 70/30).
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
