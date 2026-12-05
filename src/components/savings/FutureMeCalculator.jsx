import React, { useState, useMemo } from 'react';
import { Sparkles, TrendingUp, Clock, Hourglass, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

export function FutureMeCalculator() {
  const { goals, settings, metrics } = useFinance();
  const [purchaseAmount, setPurchaseAmount] = useState('15000');
  const [annualReturnRate, setAnnualReturnRate] = useState(12); // standard equity mutual fund benchmark
  const [selectedGoalId, setSelectedGoalId] = useState(goals[0]?.id || '');

  const amount = Math.max(0, parseFloat(purchaseAmount) || 0);

  // Future Value of single lump sum invested at rate r for t years
  // FV = PV * (1 + r)^t
  const futureValues = useMemo(() => {
    const r = annualReturnRate / 100;
    return {
      year1: Math.round(amount * Math.pow(1 + r, 1)),
      year3: Math.round(amount * Math.pow(1 + r, 3)),
      year5: Math.round(amount * Math.pow(1 + r, 5)),
      year10: Math.round(amount * Math.pow(1 + r, 10)),
      year20: Math.round(amount * Math.pow(1 + r, 20)),
    };
  }, [amount, annualReturnRate]);

  // Goal delay calculation
  const targetGoal = goals.find(g => g.id === selectedGoalId) || goals[0];
  const goalDelayDays = useMemo(() => {
    if (!targetGoal) return 0;
    // Monthly net savings velocity (assumed average monthly surplus or ₹30k baseline)
    const monthlySurplus = Math.max(10000, metrics.netSavings || 30000);
    const dailySavingsVelocity = monthlySurplus / 30;
    return Math.round(amount / dailySavingsVelocity);
  }, [amount, targetGoal, metrics.netSavings]);

  // Life Energy Hours (Opportunity Cost of working hours)
  // Assuming 160 hours per work month
  const lifeEnergyHours = useMemo(() => {
    const monthlyIncome = Math.max(20000, metrics.monthlyIncome || 120000);
    const hourlyWage = monthlyIncome / 160;
    return (amount / hourlyWage).toFixed(1);
  }, [amount, metrics.monthlyIncome]);

  return (
    <div className="relative overflow-hidden bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-cream-200 dark:border-navy-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-lavender-500/15 text-lavender-600 dark:text-lavender-400 font-bold">
              <Sparkles className="w-4 h-4" />
            </span>
            <h3 className="font-display font-extrabold text-lg text-navy-950 dark:text-cream-50">
              Unique Tool #5: Future Me Calculator
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Visualize the true generational opportunity cost and goal postponement of any purchase
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Assumed Return:</span>
          <select
            value={annualReturnRate}
            onChange={(e) => setAnnualReturnRate(Number(e.target.value))}
            className="px-2.5 py-1 rounded-lg border border-cream-300 dark:border-navy-700 bg-cream-50 dark:bg-navy-850 text-xs font-bold text-navy-950 dark:text-cream-50"
          >
            <option value="8">8% (Conservative Debt/Gold)</option>
            <option value="12">12% (Nifty 50 Index / Equity)</option>
            <option value="15">15% (High-Growth Midcaps)</option>
          </select>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Input Parameters Column */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Contemplated Expense Amount ({settings.currency})
            </label>
            <input
              type="number"
              value={purchaseAmount}
              onChange={(e) => setPurchaseAmount(e.target.value)}
              placeholder="e.g. 15000"
              className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-cream-50/50 dark:bg-navy-850 text-base font-extrabold text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500 font-display"
            />
          </div>

          {/* Quick presets */}
          <div className="flex flex-wrap gap-2">
            {[2500, 8000, 15000, 30000, 75000].map(val => (
              <button
                key={val}
                type="button"
                onClick={() => setPurchaseAmount(String(val))}
                className="px-2.5 py-1 rounded-lg border border-cream-300 dark:border-navy-700 bg-cream-100/60 dark:bg-navy-800 text-[11px] font-bold text-slate-700 dark:text-slate-300 hover:bg-lavender-500 hover:text-white transition-colors"
              >
                {formatCurrency(val, settings.currency)}
              </button>
            ))}
          </div>

          {goals.length > 0 && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Select Active Goal to Simulate Delay
              </label>
              <select
                value={selectedGoalId}
                onChange={(e) => setSelectedGoalId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs font-semibold text-navy-950 dark:text-cream-50"
              >
                {goals.map(g => (
                  <option key={g.id} value={g.id}>
                    {g.title} ({formatCurrency(g.targetAmount, settings.currency)})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Life Energy Opportunity Cost Card */}
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
            <span className="font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1.5 uppercase tracking-wider text-[10px]">
              <Clock className="w-3.5 h-3.5" /> Life Energy Traded
            </span>
            <p className="text-xl font-extrabold text-amber-800 dark:text-amber-300 font-display mt-1">
              {lifeEnergyHours} hours of your life
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-[11px] mt-0.5 leading-relaxed">
              Based on your monthly income of {formatCurrency(metrics.monthlyIncome, settings.currency)}, you must work {lifeEnergyHours} hours solely to pay for this purchase.
            </p>
          </div>
        </div>

        {/* Projections & Simulator Results Column */}
        <div className="lg:col-span-7 space-y-4">
          {/* Goal Delay Alert Card */}
          {targetGoal && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3">
              <Hourglass className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider">
                  Goal Timeline Impact
                </h4>
                <p className="text-sm font-extrabold text-navy-950 dark:text-cream-50 mt-0.5">
                  Spending this delays "{targetGoal.title}" by approx.{' '}
                  <span className="text-rose-600 dark:text-rose-400 underline">{goalDelayDays} days</span>!
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  At your current savings surplus, it will take {goalDelayDays} days of disciplined saving just to recover this sum.
                </p>
              </div>
            </div>
          )}

          {/* Compounding Growth Grid */}
          <div className="p-4 rounded-xl bg-cream-50 dark:bg-navy-850 border border-cream-200 dark:border-navy-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-500" /> What this amount grows to if invested ({annualReturnRate}%):
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-lg bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 text-center">
                <span className="text-[10px] text-slate-400 font-bold uppercase">In 3 Years</span>
                <p className="text-sm font-extrabold text-navy-950 dark:text-cream-50 font-display mt-0.5">
                  {formatCurrency(futureValues.year3, settings.currency)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 text-center">
                <span className="text-[10px] text-slate-400 font-bold uppercase">In 5 Years</span>
                <p className="text-sm font-extrabold text-navy-950 dark:text-cream-50 font-display mt-0.5">
                  {formatCurrency(futureValues.year5, settings.currency)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 text-center">
                <span className="text-[10px] text-slate-400 font-bold uppercase">In 10 Years</span>
                <p className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 font-display mt-0.5">
                  {formatCurrency(futureValues.year10, settings.currency)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-center">
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase">In 20 Years</span>
                <p className="text-sm font-black text-emerald-700 dark:text-emerald-300 font-display mt-0.5">
                  {formatCurrency(futureValues.year20, settings.currency)}
                </p>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-3 text-center">
              💡 By choosing not to spend {formatCurrency(amount, settings.currency)}, Future You gains{' '}
              <strong className="text-emerald-600 dark:text-emerald-400">
                +{formatCurrency(futureValues.year10 - amount, settings.currency)}
              </strong> in compound interest over 10 years.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
