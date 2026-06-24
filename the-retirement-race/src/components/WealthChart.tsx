import React, { useMemo } from 'react';
import {
  ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { formatCurrency, DetailedPath } from '../lib/calculations';

interface WealthChartProps {
  months: number;
  hybridPath: DetailedPath[];
  investmentYears: number;
}

export function WealthChart({ months, hybridPath, investmentYears }: WealthChartProps) {
  
  const data = useMemo(() => {
    const chartData = [];
    for (let m = 0; m <= months; m += 12) {
      const point = hybridPath[m];
      if (point) {
        chartData.push({
          year: m / 12,
          'Initial Balance': point.initial,
          'Deposits': point.deposits,
          'Accrued Interest': point.interest,
          'Balance': point.total,
        });
      }
    }
    if (months > 0 && months % 12 !== 0 && hybridPath[months]) {
       const point = hybridPath[months];
       chartData.push({
         year: parseFloat((months / 12).toFixed(1)),
         'Initial Balance': point.initial,
         'Deposits': point.deposits,
         'Accrued Interest': point.interest,
         'Balance': point.total,
       });
    }
    return chartData;
  }, [months, hybridPath]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-slate-200 rounded-lg shadow-xl text-sm min-w-[200px]">
          <p className="font-semibold text-slate-700 mb-2 border-b pb-2">Year {label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="flex justify-between gap-4 font-medium py-1">
              <span>{entry.name}:</span>
              <span>{formatCurrency(entry.value)}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm mb-8 flex flex-col relative overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          Hybrid Portfolio Breakdown
        </h2>
      </div>
      
      <div className="h-[400px] w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
              dataKey="year" 
              tick={{ fontSize: 12, fill: '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: '#cbd5e1' }}
              tickFormatter={(val) => `Yr ${val}`}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: '#cbd5e1' }}
              tickFormatter={(val) => `RM ${(val / 1000).toFixed(0)}k`}
              width={80}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Bar dataKey="Initial Balance" stackId="a" fill="#0ea5e9" />
            <Bar dataKey="Deposits" stackId="a" fill="#bae6fd" />
            <Bar dataKey="Accrued Interest" stackId="a" fill="#f97316" />
            <Line type="monotone" dataKey="Balance" stroke="#16a34a" strokeWidth={3} dot={{ r: 4, fill: '#fff', strokeWidth: 2 }} activeDot={{ r: 6 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
