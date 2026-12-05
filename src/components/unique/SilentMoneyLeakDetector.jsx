import React from 'react';
import { ShieldAlert, RefreshCw, AlertTriangle, Coffee, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency, formatDate } from '../../utils/formatters';

export function SilentMoneyLeakDetector() {
  const { silentMoneyLeaks, settings } = useFinance();

  const {
    subscriptions,
    monthlySubsCost,
    annualSubsCost,
    microTxs,
    microTotal,
    microCount,
    annualMicroEstimate,
    totalPotentialAnnualSavings,
  } = silentMoneyLeaks;

  return (
    <div className="space-y-6">
      {/* Leak Impact Summary Banner */}
      <div className="bg-gradient-to-br from-rose-500/10 via-navy-900 to-navy-950 text-white rounded-2xl p-6 border border-rose-500/30 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-extrabold text-lg text-cream-50">
                  Silent Money Leak Detector
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 uppercase">
                  Algorithm Active
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Detects forgotten recurring memberships, auto-debits, and repetitive micro-expenses
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right shrink-0">
            <span className="text-[11px] font-semibold text-rose-300 uppercase tracking-wider">
              Identified Annual Drain
            </span>
            <p className="text-2xl sm:text-3xl font-black font-display text-rose-400">
              {formatCurrency(annualSubsCost + annualMicroEstimate, settings.currency)}
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">
              Potential 1-year recovery from pruning
            </p>
          </div>
        </div>
      </div>

      {/* Grid: 1. Recurring Subscriptions & 2. Micro Transactions (<₹250) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recurring Subscriptions Box */}
        <div className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-rose-500" />
              <h4 className="text-sm font-bold text-navy-950 dark:text-cream-50 font-display">
                Detected Subscriptions & Auto-Debits ({subscriptions.length})
              </h4>
            </div>
            <span className="text-xs font-bold text-rose-600 dark:text-rose-400">
              {formatCurrency(monthlySubsCost, settings.currency)}/mo
            </span>
          </div>

          {subscriptions.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400">
              No auto-recurring subscriptions flagged in transactions
            </div>
          ) : (
            <div className="divide-y divide-cream-200 dark:divide-navy-800">
              {subscriptions.map(sub => (
                <div key={sub.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-semibold text-navy-950 dark:text-cream-50">{sub.title}</p>
                    <p className="text-[10px] text-slate-400">
                      Auto-debit recurring • Last billed {formatDate(sub.date, 'short')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-rose-600 dark:text-rose-400 font-display">
                      {formatCurrency(sub.amount, settings.currency)}/mo
                    </p>
                    <span className="text-[10px] text-slate-400">
                      {formatCurrency(sub.amount * 12, settings.currency)}/yr
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-500/20 text-xs text-slate-600 dark:text-slate-300">
            💡 <strong>Pruning Recommendation:</strong> Review streaming services. Cancelling just 2 unused subscriptions saves ~{formatCurrency(7500, settings.currency)} every single year.
          </div>
        </div>

        {/* Micro Transactions Box */}
        <div className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Coffee className="w-4 h-4 text-amber-500" />
              <h4 className="text-sm font-bold text-navy-950 dark:text-cream-50 font-display">
                Repetitive Micro-Transactions (&le;₹250)
              </h4>
            </div>
            <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
              {microCount} swipes ({formatCurrency(microTotal, settings.currency)})
            </span>
          </div>

          {microCount === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400">
              No repetitive small transactions detected this month
            </div>
          ) : (
            <div className="divide-y divide-cream-200 dark:divide-navy-800 max-h-56 overflow-y-auto pr-1">
              {microTxs.map(tx => (
                <div key={tx.id} className="py-2 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-medium text-navy-950 dark:text-cream-50">{tx.title}</p>
                    <p className="text-[10px] text-slate-400">{formatDate(tx.date, 'short')} • Micro-outflow</p>
                  </div>
                  <span className="font-bold text-amber-600 dark:text-amber-400 font-display">
                    {formatCurrency(tx.amount, settings.currency)}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-500/20 text-xs text-slate-600 dark:text-slate-300">
            ☕ <strong>The Latte Effect:</strong> You've spent {formatCurrency(microTotal, settings.currency)} on small coffees, teas, and snacks. Over a year, this small habit totals ~{formatCurrency(annualMicroEstimate, settings.currency)}!
          </div>
        </div>
      </div>
    </div>
  );
}
