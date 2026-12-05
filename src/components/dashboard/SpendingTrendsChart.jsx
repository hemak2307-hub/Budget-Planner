import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { TrendingUp, Calendar } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

export function SpendingTrendsChart() {
  const { transactions, settings } = useFinance();
  const [viewMode, setViewMode] = useState('daily'); // 'daily' | 'cumulative'

  const chartData = useMemo(() => {
    const now = new Date();
    const currYear = now.getFullYear();
    const currMonth = now.getMonth();
    const daysInMonth = new Date(currYear, currMonth + 1, 0).getDate();

    // Group expenses by day of the month
    const dailyMap = {};
    for (let d = 1; d <= daysInMonth; d++) {
      dailyMap[d] = 0;
    }

    transactions.forEach(t => {
      if (t.type === 'expense') {
        const d = new Date(t.date);
        if (d.getFullYear() === currYear && d.getMonth() === currMonth) {
          const day = d.getDate();
          dailyMap[day] = (dailyMap[day] || 0) + Number(t.amount);
        }
      }
    });

    let runningTotal = 0;
    const result = [];
    const today = now.getDate();

    for (let d = 1; d <= daysInMonth; d++) {
      const dailyAmt = dailyMap[d] || 0;
      runningTotal += dailyAmt;

      // Only plot up to today or show zero beyond
      result.push({
        day: `${d}`,
        displayDay: `${d} Nov`,
        daily: d <= today ? dailyAmt : null,
        cumulative: d <= today ? runningTotal : null,
      });
    }

    return result;
  }, [transactions]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const val = payload[0].value;
      return (
        <div className="bg-navy-950 text-white p-3 rounded-xl shadow-xl border border-navy-800 text-xs">
          <p className="font-semibold text-slate-300">{payload[0].payload.displayDay}</p>
          <p className="text-base font-bold text-lavender-400 mt-1 font-display">
            {formatCurrency(val, settings.currency)}
          </p>
          <p className="text-[10px] text-slate-400 capitalize">
            {viewMode === 'daily' ? 'Daily Spend' : 'Month Cumulative Spend'}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-bold text-navy-950 dark:text-cream-50 font-display flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-lavender-500" />
            Spending Velocity & Trajectory
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Day-by-day cash outflow for the current cycle
          </p>
        </div>

        <div className="flex items-center bg-cream-100 dark:bg-navy-800 p-1 rounded-xl text-xs font-semibold self-start sm:self-auto">
          <button
            onClick={() => setViewMode('daily')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              viewMode === 'daily'
                ? 'bg-white dark:bg-navy-900 text-navy-950 dark:text-cream-50 shadow-sm'
                : 'text-slate-500 hover:text-navy-900 dark:hover:text-cream-100'
            }`}
          >
            Daily Spend
          </button>
          <button
            onClick={() => setViewMode('cumulative')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              viewMode === 'cumulative'
                ? 'bg-white dark:bg-navy-900 text-navy-950 dark:text-cream-50 shadow-sm'
                : 'text-slate-500 hover:text-navy-900 dark:hover:text-cream-100'
            }`}
          >
            Cumulative Curve
          </button>
        </div>
      </div>

      <div className="h-64 sm:h-72 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <defs>
              <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.15)" />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: '#94A3B8' }}
              interval={viewMode === 'daily' ? 2 : 3}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: '#94A3B8' }}
              tickFormatter={(v) => (v >= 1000 ? `${v / 1000}k` : v)}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey={viewMode === 'daily' ? 'daily' : 'cumulative'}
              stroke="#8B5CF6"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#spendGradient)"
              connectNulls={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
