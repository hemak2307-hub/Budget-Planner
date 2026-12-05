import React, { useState, useMemo } from 'react';
import { Calculator, TrendingUp, Sparkles, Award, ArrowRight } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

export function WhatIfDidntSpend() {
  const { settings } = useFinance();

  const PRESET_HABITS = [
    { label: 'Daily Artisanal Coffee / Chai', amount: 250, freq: 'daily' },
    { label: 'Weekly Food Delivery / Swiggy Outing', amount: 950, freq: 'weekly' },
    { label: 'Weekend Nightclub / Social Dinners', amount: 3500, freq: 'weekly' },
    { label: 'Unused Streaming / OTT Subscriptions', amount: 1200, freq: 'monthly' },
    { label: 'Spontaneous E-Commerce Flash Orders', amount: 6000, freq: 'monthly' },
  ];

  const [habitName, setHabitName] = useState('Daily Cafe Coffee & Snacks');
  const [amountPerOccurrence, setAmountPerOccurrence] = useState('250');
  const [frequency, setFrequency] = useState('daily'); // 'daily' | '3x_week' | 'weekly' | 'monthly'
  const [expectedReturn, setExpectedReturn] = useState(12); // 12% index return

  // Compute monthly savings
  const monthlySavings = useMemo(() => {
    const cost = parseFloat(amountPerOccurrence) || 0;
    if (frequency === 'daily') return cost * 30;
    if (frequency === '3x_week') return cost * 13;
    if (frequency === 'weekly') return cost * 4.33;
    if (frequency === 'monthly') return cost;
    return cost;
  }, [amountPerOccurrence, frequency]);

  const yearlySavings = monthlySavings * 12;

  // Future Value of monthly SIP: FV = P * [((1 + i)^n - 1) / i] * (1 + i)
  const calculateSIPGrowth = (months, annualRate) => {
    const monthlyRate = annualRate / 100 / 12;
    if (monthlyRate === 0) return monthlySavings * months;
    return Math.round(
      monthlySavings *
      ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
      (1 + monthlyRate)
    );
  };

  const projections = useMemo(() => {
    return {
      year1: calculateSIPGrowth(12, expectedReturn),
      year3: calculateSIPGrowth(36, expectedReturn),
      year5: calculateSIPGrowth(60, expectedReturn),
      year10: calculateSIPGrowth(120, expectedReturn),
      year20: calculateSIPGrowth(240, expectedReturn),
    };
  }, [monthlySavings, expectedReturn]);

  return (
    <div className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-6 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-cream-200 dark:border-navy-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold">
              <Calculator className="w-4 h-4" />
            </span>
            <h3 className="font-display font-extrabold text-lg text-navy-950 dark:text-cream-50">
              Unique Tool #2: What If I Didn't Spend?
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Discover the life-changing compound wealth unlocked by cutting just one recurring habit
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Return Rate:</span>
          <select
            value={expectedReturn}
            onChange={(e) => setExpectedReturn(Number(e.target.value))}
            className="px-2.5 py-1 rounded-lg border border-cream-300 dark:border-navy-700 bg-cream-50 dark:bg-navy-850 text-xs font-bold text-navy-950 dark:text-cream-50"
          >
            <option value="10">10% (Index Funds)</option>
            <option value="12">12% (Equity Mutual Funds)</option>
            <option value="15">15% (Aggressive SIP)</option>
          </select>
        </div>
      </div>

      {/* Preset Habit Chips */}
      <div>
        <label className="block text-xs font-semibold text-slate-400 mb-2">
          Pick a Common Spending Habit to Test:
        </label>
        <div className="flex flex-wrap gap-2">
          {PRESET_HABITS.map(h => (
            <button
              key={h.label}
              onClick={() => {
                setHabitName(h.label);
                setAmountPerOccurrence(String(h.amount));
                setFrequency(h.freq);
              }}
              className="px-3 py-1.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-cream-50/60 dark:bg-navy-850 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-600 transition-colors"
            >
              {h.label} ({formatCurrency(h.amount, settings.currency)})
            </button>
          ))}
        </div>
      </div>

      {/* Parameters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Habit Description
          </label>
          <input
            type="text"
            value={habitName}
            onChange={(e) => setHabitName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-cream-50/40 dark:bg-navy-850 text-xs font-medium text-navy-950 dark:text-cream-50 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Amount Each Time ({settings.currency})
          </label>
          <input
            type="number"
            value={amountPerOccurrence}
            onChange={(e) => setAmountPerOccurrence(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-cream-50/40 dark:bg-navy-850 text-sm font-bold text-navy-950 dark:text-cream-50 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Frequency
          </label>
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs font-bold text-navy-950 dark:text-cream-50"
          >
            <option value="daily">Daily (30 times / month)</option>
            <option value="3x_week">3 Times a Week</option>
            <option value="weekly">Weekly (4.3 times / month)</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
      </div>

      {/* Compounding Projections Results Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-lavender-500/10 border border-emerald-500/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              Immediate Cash Conserved
            </span>
            <div className="flex items-baseline gap-3 mt-1">
              <h3 className="text-2xl font-black font-display text-emerald-600 dark:text-emerald-300">
                {formatCurrency(monthlySavings, settings.currency)}
                <span className="text-xs text-slate-500 font-normal"> / month</span>
              </h3>
              <span className="text-sm font-bold text-slate-600 dark:text-slate-300">
                ({formatCurrency(yearlySavings, settings.currency)} / year)
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-emerald-500/20">
          <div className="p-3 rounded-xl bg-white/80 dark:bg-navy-900/80 border border-cream-200 dark:border-navy-800 text-center">
            <span className="text-[10px] font-bold uppercase text-slate-400">1 Year SIP Value</span>
            <p className="text-base font-extrabold text-navy-950 dark:text-cream-50 font-display mt-0.5">
              {formatCurrency(projections.year1, settings.currency)}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white/80 dark:bg-navy-900/80 border border-cream-200 dark:border-navy-800 text-center">
            <span className="text-[10px] font-bold uppercase text-slate-400">3 Years SIP Value</span>
            <p className="text-base font-extrabold text-navy-950 dark:text-cream-50 font-display mt-0.5">
              {formatCurrency(projections.year3, settings.currency)}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white/80 dark:bg-navy-900/80 border border-cream-200 dark:border-navy-800 text-center">
            <span className="text-[10px] font-bold uppercase text-slate-400">5 Years SIP Value</span>
            <p className="text-base font-black text-emerald-600 dark:text-emerald-400 font-display mt-0.5">
              {formatCurrency(projections.year5, settings.currency)}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-center">
            <span className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">10 Years Compounded!</span>
            <p className="text-base font-black text-emerald-700 dark:text-emerald-300 font-display mt-0.5">
              {formatCurrency(projections.year10, settings.currency)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
