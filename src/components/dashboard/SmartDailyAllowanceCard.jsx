import React from 'react';
import { Calendar, AlertCircle, CheckCircle2, TrendingDown, Sparkles, ArrowRight } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

export function SmartDailyAllowanceCard({ onNavigateToReverseBudget }) {
  const { smartDailyAllowance, settings, reverseBudget } = useFinance();

  const {
    dailyAllowance,
    daysLeft,
    remainingToSpend,
    todaySpent,
    todayRemaining,
    isOverToday,
    effectiveCeiling
  } = smartDailyAllowance;

  const usagePercent = dailyAllowance > 0
    ? Math.min(100, Math.round((todaySpent / dailyAllowance) * 100))
    : 100;

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-850 to-indigo-950 text-white rounded-2xl p-6 shadow-xl border border-navy-700/60">
      {/* Background ambient decorative orb */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-lavender-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10">
        {/* Header Tag */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-lavender-500/20 text-lavender-400 border border-lavender-400/30">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-lavender-300">
              Smart Daily Allowance
            </span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-navy-800/80 border border-navy-700 text-[11px] text-slate-300">
            <Calendar className="w-3.5 h-3.5 text-lavender-400" />
            <span>{daysLeft} days left in cycle</span>
          </div>
        </div>

        {/* Main Metric Spotlight */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs text-slate-400 font-medium">Safe To Spend Today</p>
            <div className="flex items-baseline gap-2 mt-1">
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-cream-50">
                {formatCurrency(dailyAllowance, settings.currency)}
              </h2>
              <span className="text-xs text-slate-400">/ day</span>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-xs text-slate-400">Spent Today</p>
            <p className={`text-lg font-bold font-display mt-0.5 ${isOverToday ? 'text-rose-400' : 'text-emerald-400'}`}>
              {formatCurrency(todaySpent, settings.currency)}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-400 flex items-center gap-1">
              {isOverToday ? (
                <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              )}
              {isOverToday ? 'Over daily target' : 'Within safe envelope'}
            </span>
            <span className="font-semibold text-slate-200">
              {todayRemaining >= 0
                ? `${formatCurrency(todayRemaining, settings.currency)} remaining today`
                : `${formatCurrency(Math.abs(todayRemaining), settings.currency)} exceeded`}
            </span>
          </div>
          <div className="w-full bg-navy-800/90 h-2.5 rounded-full overflow-hidden border border-navy-700/50">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isOverToday
                  ? 'bg-gradient-to-r from-amber-500 to-rose-500'
                  : 'bg-gradient-to-r from-emerald-500 to-teal-400'
              }`}
              style={{ width: `${Math.min(100, usagePercent)}%` }}
            />
          </div>
        </div>

        {/* Dynamic Context & Advice Footer */}
        <div className="mt-4 pt-3.5 border-t border-navy-800/80 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
          <div className="text-slate-300">
            Total safe spend pool remaining:{' '}
            <span className="font-bold text-cream-100">
              {formatCurrency(remainingToSpend, settings.currency)}
            </span>
            {reverseBudget.enabled && (
              <span className="text-lavender-400 ml-1 font-medium">
                (Reverse Budget ceiling active)
              </span>
            )}
          </div>
          {onNavigateToReverseBudget && (
            <button
              onClick={onNavigateToReverseBudget}
              className="text-lavender-400 hover:text-lavender-300 flex items-center gap-1 font-semibold group"
            >
              Adjust Ceiling <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
