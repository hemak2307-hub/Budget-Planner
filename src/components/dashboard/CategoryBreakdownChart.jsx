import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip
} from 'recharts';
import { PieChart as PieIcon, Layers, Scale } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { CATEGORIES, getCategoryById } from '../../constants/categories';
import { formatCurrency } from '../../utils/formatters';

export function CategoryBreakdownChart() {
  const { metrics, settings } = useFinance();
  const [viewType, setViewType] = useState('categories'); // 'categories' | 'needWant'

  // Category view data
  const categoryData = useMemo(() => {
    return Object.entries(metrics.categoryTotals)
      .map(([catId, amount]) => {
        const cat = getCategoryById(catId);
        return {
          id: catId,
          name: cat.name,
          value: amount,
          color: cat.color,
        };
      })
      .filter(item => item.value > 0)
      .sort((a, b) => b.value - a.value);
  }, [metrics.categoryTotals]);

  // Need vs Want 50/30/20 data
  const needWantData = useMemo(() => {
    return [
      {
        id: 'needs',
        name: 'Needs (Living Essentials)',
        value: metrics.needSpend,
        color: '#10B981', // Emerald
        targetPercent: 50,
      },
      {
        id: 'wants',
        name: 'Wants (Discretionary & Fun)',
        value: metrics.wantSpend,
        color: '#EC4899', // Pink / Rose
        targetPercent: 30,
      },
      {
        id: 'savings',
        name: 'Savings & Surplus (Future Wealth)',
        value: Math.max(0, metrics.netSavings),
        color: '#8B5CF6', // Lavender
        targetPercent: 20,
      }
    ].filter(item => item.value > 0);
  }, [metrics.needSpend, metrics.wantSpend, metrics.netSavings]);

  const activeData = viewType === 'categories' ? categoryData : needWantData;

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const total = activeData.reduce((sum, item) => sum + item.value, 0);
      const percent = total > 0 ? Math.round((data.value / total) * 100) : 0;

      return (
        <div className="bg-navy-950 text-white p-3 rounded-xl shadow-xl border border-navy-800 text-xs">
          <p className="font-semibold text-slate-300">{data.name}</p>
          <p className="text-base font-bold mt-0.5 font-display" style={{ color: data.color }}>
            {formatCurrency(data.value, settings.currency)}
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {percent}% of tracked spending
            {data.targetPercent && ` (Target: ${data.targetPercent}%)`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        <div>
          <h3 className="text-base font-bold text-navy-950 dark:text-cream-50 font-display flex items-center gap-2">
            <PieIcon className="w-4 h-4 text-lavender-500" />
            Spending Distribution
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {viewType === 'categories'
              ? 'Categorical expense allocation'
              : '50/30/20 Need vs Want discipline'}
          </p>
        </div>

        <div className="flex items-center bg-cream-100 dark:bg-navy-800 p-1 rounded-xl text-xs font-semibold self-start sm:self-auto">
          <button
            onClick={() => setViewType('categories')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              viewType === 'categories'
                ? 'bg-white dark:bg-navy-900 text-navy-950 dark:text-cream-50 shadow-sm'
                : 'text-slate-500 hover:text-navy-900 dark:hover:text-cream-100'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Categories</span>
          </button>
          <button
            onClick={() => setViewType('needWant')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              viewType === 'needWant'
                ? 'bg-white dark:bg-navy-900 text-navy-950 dark:text-cream-50 shadow-sm'
                : 'text-slate-500 hover:text-navy-900 dark:hover:text-cream-100'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>Need vs Want</span>
          </button>
        </div>
      </div>

      {activeData.length === 0 ? (
        <div className="h-64 flex flex-col items-center justify-center text-slate-400 text-xs">
          <PieIcon className="w-8 h-8 stroke-1 mb-2 text-slate-300" />
          No expense transactions recorded yet
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Donut Chart */}
          <div className="md:col-span-6 h-56 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip content={<CustomTooltip />} />
                <Pie
                  data={activeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {activeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            {/* Center Summary Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Total
              </span>
              <span className="text-sm font-extrabold text-navy-950 dark:text-cream-50 font-display">
                {formatCurrency(metrics.monthlyExpense, settings.currency)}
              </span>
            </div>
          </div>

          {/* Breakdown Legend List */}
          <div className="md:col-span-6 space-y-2 max-h-56 overflow-y-auto pr-1">
            {activeData.map((item) => {
              const total = activeData.reduce((sum, it) => sum + it.value, 0);
              const percent = total > 0 ? Math.round((item.value / total) * 100) : 0;

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-2 rounded-xl bg-cream-50 dark:bg-navy-850 border border-cream-200/80 dark:border-navy-800 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="font-medium text-slate-700 dark:text-slate-300 truncate">
                      {item.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-bold text-navy-950 dark:text-cream-50 font-display">
                      {formatCurrency(item.value, settings.currency)}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 px-1.5 py-0.5 rounded bg-cream-200/60 dark:bg-navy-700">
                      {percent}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
