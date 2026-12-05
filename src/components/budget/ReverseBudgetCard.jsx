import React, { useState } from 'react';
import { PiggyBank, ArrowRight, ShieldCheck, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

export function ReverseBudgetCard() {
  const { reverseBudget, updateReverseBudgetConfig, metrics, settings } = useFinance();

  const [isEditing, setIsEditing] = useState(false);
  const [incomeInput, setIncomeInput] = useState(String(reverseBudget.monthlyIncome));
  const [savingsRateInput, setSavingsRateInput] = useState(String(reverseBudget.targetSavingsRate));

  const PRESETS = [
    { label: 'Starter (15%)', rate: 15 },
    { label: 'Balanced (25%)', rate: 25 },
    { label: '50/30/20 Rule (30%)', rate: 30 },
    { label: 'Aggressive FIRE (50%)', rate: 50 },
  ];

  const handleSave = (e) => {
    e.preventDefault();
    const inc = parseFloat(incomeInput) || 0;
    const rate = Math.min(90, Math.max(5, parseFloat(savingsRateInput) || 20));

    updateReverseBudgetConfig({
      enabled: true,
      monthlyIncome: inc,
      targetSavingsRate: rate,
    });
    setIsEditing(false);
  };

  // Spending versus Reverse Ceiling
  const totalSpent = metrics.monthlyExpense;
  const ceiling = reverseBudget.spendingCeiling;
  const remainingInCeiling = ceiling - totalSpent;
  const ceilingUsagePercent = ceiling > 0 ? Math.round((totalSpent / ceiling) * 100) : 0;
  const isCeilingExceeded = totalSpent > ceiling;

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-navy-900 to-navy-950 text-white rounded-2xl p-6 border border-indigo-500/30 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-indigo-900/60">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-400/30 flex items-center justify-center">
            <PiggyBank className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display font-extrabold text-lg text-cream-50">
                Reverse Budget Challenge
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Pay Yourself First
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Secure your savings goal before touching a single rupee for expenses
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="self-start sm:self-auto px-3 py-1.5 rounded-xl border border-indigo-400/40 text-indigo-300 hover:bg-indigo-900/50 text-xs font-semibold transition-colors"
        >
          {isEditing ? 'Cancel Edit' : 'Configure Strategy'}
        </button>
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="mt-5 space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Expected Monthly Inflow ({settings.currency})
              </label>
              <input
                type="number"
                value={incomeInput}
                onChange={(e) => setIncomeInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-navy-850 border border-indigo-900 text-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Target Savings Rate (%)
              </label>
              <input
                type="number"
                min="5"
                max="90"
                value={savingsRateInput}
                onChange={(e) => setSavingsRateInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-navy-850 border border-indigo-900 text-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">
              Quick Archetype Presets:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PRESETS.map((p) => (
                <button
                  type="button"
                  key={p.rate}
                  onClick={() => setSavingsRateInput(String(p.rate))}
                  className="py-1.5 px-2 rounded-lg bg-indigo-900/40 hover:bg-indigo-900/70 text-indigo-200 border border-indigo-800 text-xs font-medium text-center"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-navy-950 font-bold text-xs shadow-md transition-transform active:scale-95"
            >
              Lock Reverse Strategy
            </button>
          </div>
        </form>
      ) : (
        <div className="mt-5 space-y-4">
          {/* Strategy Visual Formula */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-navy-850/80 border border-indigo-900/50">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                1. Monthly Inflow
              </span>
              <p className="text-xl font-bold font-display text-white mt-1">
                {formatCurrency(reverseBudget.monthlyIncome, settings.currency)}
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5">Salary & earnings basis</p>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30">
              <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> 2. Pay Yourself ({reverseBudget.targetSavingsRate}%)
              </span>
              <p className="text-xl font-bold font-display text-emerald-300 mt-1">
                {formatCurrency(reverseBudget.targetSavingsAmount, settings.currency)}
              </p>
              <p className="text-[10px] text-emerald-400/80 mt-0.5">Direct into investments & goals</p>
            </div>

            <div className="p-3.5 rounded-xl bg-indigo-950/50 border border-indigo-500/30">
              <span className="text-[11px] font-semibold text-indigo-300 uppercase tracking-wider">
                3. Safe Spending Ceiling
              </span>
              <p className="text-xl font-bold font-display text-cream-50 mt-1">
                {formatCurrency(reverseBudget.spendingCeiling, settings.currency)}
              </p>
              <p className="text-[10px] text-indigo-300/80 mt-0.5">Maximum permitted monthly outgo</p>
            </div>
          </div>

          {/* Real-time Tracking Progress Against Reverse Ceiling */}
          <div className="p-4 rounded-xl bg-navy-900/90 border border-indigo-900/60">
            <div className="flex items-center justify-between text-xs mb-1.5 flex-wrap gap-2">
              <span className="text-slate-300 font-medium flex items-center gap-1.5">
                {isCeilingExceeded ? (
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                )}
                Spent so far: {formatCurrency(totalSpent, settings.currency)} of {formatCurrency(ceiling, settings.currency)} ceiling
              </span>
              <span className={`font-bold ${isCeilingExceeded ? 'text-rose-400' : 'text-emerald-400'}`}>
                {remainingInCeiling >= 0
                  ? `${formatCurrency(remainingInCeiling, settings.currency)} remaining buffer`
                  : `${formatCurrency(Math.abs(remainingInCeiling), settings.currency)} exceeded!`}
              </span>
            </div>

            <div className="w-full bg-navy-950 h-3 rounded-full overflow-hidden border border-indigo-900/80">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isCeilingExceeded
                    ? 'bg-rose-500'
                    : ceilingUsagePercent > 80
                    ? 'bg-amber-400'
                    : 'bg-gradient-to-r from-emerald-400 to-indigo-400'
                }`}
                style={{ width: `${Math.min(100, ceilingUsagePercent)}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
