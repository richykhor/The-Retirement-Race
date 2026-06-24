import React from 'react';
import { formatCurrency } from '../lib/calculations';
import { Shield, Target, Rocket } from 'lucide-react';
import { motion } from 'motion/react';

interface SummaryCardsProps {
  investmentYears: number;
  epfFinal: number;
  hybridFinal: number;
  stockFinal: number;
}

export function SummaryCards({ investmentYears, epfFinal, hybridFinal, stockFinal }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mt-2">
      <motion.div 
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">100% EPF Path</h3>
        </div>
        <div>
          <p className="text-3xl font-bold text-slate-900 font-mono tracking-tight">{formatCurrency(epfFinal)}</p>
          <p className="text-xs text-slate-400 mt-2 font-medium">Wealth Protector Strategy ({investmentYears} Yrs)</p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="bg-white p-6 rounded-2xl border-2 border-emerald-500 shadow-md lg:scale-105 z-10 flex flex-col justify-between"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
          <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Your Hybrid Path</h3>
        </div>
        <div>
          <p className="text-3xl font-bold text-slate-900 font-mono tracking-tight">{formatCurrency(hybridFinal)}</p>
          <p className="text-xs text-emerald-600 font-semibold mt-2">Balanced Growth Optimizer ({investmentYears} Yrs)</p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2.5 h-2.5 rounded-full bg-orange-500"></div>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">100% S&P 500 Path</h3>
        </div>
        <div>
          <p className="text-3xl font-bold text-slate-900 font-mono tracking-tight">{formatCurrency(stockFinal)}</p>
          <p className="text-xs text-slate-400 mt-2 font-medium">Wealth Creator Strategy ({investmentYears} Yrs)</p>
        </div>
      </motion.div>
    </div>
  );
}
