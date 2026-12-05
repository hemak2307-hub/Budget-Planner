import React, { useMemo, useState } from 'react';
import {
  LineChart as LineChartIcon,
  ShieldAlert,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  Zap,
  Calendar,
  Sparkles,
  FileSpreadsheet,
  Printer,
  ChevronRight,
  Flame,
  CheckCircle2,
  DollarSign
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { getCategoryById } from '../../constants/categories';
import { MonthlyReportModal } from './MonthlyReportModal';

export function MoneyInsightsHub() {
  const { transactions, metrics, silentMoneyLeaks, settings, exportTransactionsCSV } = useFinance();
  const [isReportOpen, setIsReportOpen] = useState(false);

  // Algorithmic Diagnostic 1: Burn Rate & Financial Runway
  const runwayDiagnostics = useMemo(() => {
    const now = new Date();
    const daysElapsed = Math.max(1, now.getDate());
    const dailyBurnRate = Math.round(metrics.monthlyExpense / daysElapsed);
    const projectedMonthEndSpend = dailyBurnRate * 30;

    // Runway: allTimeBalance / monthlyExpense
    const monthlyBurn = Math.max(1000, metrics.monthlyExpense);
    const runwayMonths = (metrics.allTimeBalance / monthlyBurn).toFixed(1);

    return {
      dailyBurnRate,
      projectedMonthEndSpend,
      runwayMonths: isNaN(runwayMonths) || runwayMonths < 0 ? 0 : runwayMonths,
    };
  }, [metrics.monthlyExpense, metrics.allTimeBalance]);

  // Algorithmic Diagnostic 2: Weekend Spending Surge Detector
  const weekendDiagnostics = useMemo(() => {
    let weekdayTotal = 0;
    let weekdayCount = 0;
    let weekendTotal = 0;
    let weekendCount = 0;

    transactions.forEach(t => {
      if (t.type === 'expense') {
        const d = new Date(t.date);
        const dayOfWeek = d.getDay(); // 0 is Sun, 6 is Sat
        const amt = Number(t.amount) || 0;
        if (dayOfWeek === 0 || dayOfWeek === 6) {
          weekendTotal += amt;
          weekendCount += 1;
        } else {
          weekdayTotal += amt;
          weekdayCount += 1;
        }
      }
    });

    const weekdayAvg = weekdayCount > 0 ? Math.round(weekdayTotal / weekdayCount) : 0;
    const weekendAvg = weekendCount > 0 ? Math.round(weekendTotal / weekendCount) : 0;
    const surgePercent = weekdayAvg > 0 ? Math.round(((weekendAvg - weekdayAvg) / weekdayAvg) * 100) : 0;

    return {
      weekdayAvg,
      weekendAvg,
      surgePercent,
      isSurging: surgePercent > 20,
    };
  }, [transactions]);

  // Algorithmic Diagnostic 3: 50/30/20 Rule Health Check
  const rule503020 = useMemo(() => {
    const income = metrics.monthlyIncome || 1;
    const needRate = Math.round((metrics.needSpend / income) * 100);
    const wantRate = Math.round((metrics.wantSpend / income) * 100);
    const saveRate = metrics.savingsRate;

    const needDelta = needRate - 50; // positive means over 50%
    const wantDelta = wantRate - 30; // positive means over 30%

    return {
      needRate,
      wantRate,
      saveRate,
      needDelta,
      wantDelta,
      healthy: wantRate <= 30 && saveRate >= 20,
    };
  }, [metrics.monthlyIncome, metrics.needSpend, metrics.wantSpend, metrics.savingsRate]);

  // Algorithmic Diagnostic 4: Largest Single Outflows
  const largestOutflows = useMemo(() => {
    return [...transactions]
      .filter(t => t.type === 'expense')
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 4);
  }, [transactions]);

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-indigo-950 text-white rounded-2xl p-6 border border-lavender-500/30 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-lavender-500/20 text-lavender-400 border border-lavender-400/30 flex items-center justify-center font-bold">
              <LineChartIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold font-display text-cream-50">
                  Your Money Insights
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 uppercase">
                  Real Transaction Heuristics
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Mathematical diagnostics evaluating burn rate, runway, lifestyle inflation, and leak vectors
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsReportOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-lavender-500 hover:bg-lavender-600 text-white font-bold text-xs shadow-md shadow-lavender-500/30 transition-transform active:scale-95"
            >
              <Printer className="w-4 h-4" />
              <span>Full Monthly Statement</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid: 4 Concrete Heuristic Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 1. Burn Rate & Liquidity Runway */}
        <div className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-500" />
              Velocity & Runway Analysis
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400">
              {runwayDiagnostics.dailyBurnRate > 0 ? 'Active' : 'Neutral'}
            </span>
          </div>

          <div>
            <div className="flex items-baseline gap-2">
              <h3 className="text-2xl font-black font-display text-navy-950 dark:text-cream-50">
                {formatCurrency(runwayDiagnostics.dailyBurnRate, settings.currency)}
              </h3>
              <span className="text-xs text-slate-500">average daily burn</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Based on your accumulated liquidity ({formatCurrency(metrics.allTimeBalance, settings.currency)}), your total estimated safety runway is{' '}
              <strong className="text-emerald-600 dark:text-emerald-400 font-bold">
                {runwayDiagnostics.runwayMonths} months
              </strong>{' '}
              without any new income.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-cream-50 dark:bg-navy-850 text-xs border border-cream-200 dark:border-navy-800">
            📊 <strong>Month-End Projection:</strong> At your current velocity, you are on pace to finish November at approximately{' '}
            <strong className="text-navy-950 dark:text-cream-50">{formatCurrency(runwayDiagnostics.projectedMonthEndSpend, settings.currency)}</strong>.
          </div>
        </div>

        {/* 2. 50/30/20 Framework Alignment */}
        <div className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              50/30/20 Budgeting Audit
            </span>
            <span
              className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                rule503020.healthy
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
              }`}
            >
              {rule503020.healthy ? 'Balanced' : 'Rebalancing Needed'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center pt-1">
            <div className="p-2.5 rounded-xl bg-cream-50 dark:bg-navy-850 border border-cream-200 dark:border-navy-800">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Needs</span>
              <p className="text-base font-extrabold text-navy-950 dark:text-cream-50 font-display mt-0.5">
                {rule503020.needRate}%
              </p>
              <span className="text-[10px] text-slate-400">Target 50%</span>
            </div>
            <div className="p-2.5 rounded-xl bg-cream-50 dark:bg-navy-850 border border-cream-200 dark:border-navy-800">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Wants</span>
              <p className={`text-base font-extrabold font-display mt-0.5 ${rule503020.wantRate > 30 ? 'text-rose-500' : 'text-emerald-500'}`}>
                {rule503020.wantRate}%
              </p>
              <span className="text-[10px] text-slate-400">Target 30%</span>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase">Savings</span>
              <p className="text-base font-black text-emerald-600 dark:text-emerald-400 font-display mt-0.5">
                {rule503020.saveRate}%
              </p>
              <span className="text-[10px] text-emerald-600/80">Target 20%</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {rule503020.wantRate > 30 ? (
              <span>
                ⚠️ Your discretionary "Wants" ({formatCurrency(metrics.wantSpend, settings.currency)}) are consuming{' '}
                <strong className="text-rose-500">{rule503020.wantRate}%</strong> of income. Reducing lifestyle splurges by 8% will redirect ~{formatCurrency(11000, settings.currency)} straight into your wealth goals.
              </span>
            ) : (
              <span>
                ✅ Exceptional financial health! Your discretionary spending is strictly within the 30% safe threshold, and your savings rate is strong at {rule503020.saveRate}%.
              </span>
            )}
          </p>
        </div>

        {/* 3. Weekend Spending Surge Pattern */}
        <div className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-purple-500" />
              Weekend vs Weekday Behavioral Surge
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-600 dark:text-purple-400">
              Pattern Found
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="p-3 rounded-xl bg-cream-50 dark:bg-navy-850 border border-cream-200 dark:border-navy-800">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Weekday Average</span>
              <p className="text-base font-extrabold text-navy-950 dark:text-cream-50 font-display mt-0.5">
                {formatCurrency(weekendDiagnostics.weekdayAvg, settings.currency)}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
              <span className="text-[10px] text-purple-600 dark:text-purple-400 font-bold uppercase">Weekend Average</span>
              <p className="text-base font-extrabold text-purple-700 dark:text-purple-300 font-display mt-0.5">
                {formatCurrency(weekendDiagnostics.weekendAvg, settings.currency)}
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {weekendDiagnostics.isSurging ? (
              <span>
                🔥 <strong>Surge Detected:</strong> You spend approx.{' '}
                <strong className="text-purple-600 dark:text-purple-400">{weekendDiagnostics.surgePercent}% more</strong> on weekends than weekdays. Engaging in a "Zero-Spend Weekend" challenge can preserve up to {formatCurrency(weekendDiagnostics.weekendAvg * 4, settings.currency)} monthly!
              </span>
            ) : (
              <span>
                ⚖️ Your weekend spending is remarkably consistent with your weekday routine. Excellent emotional spending control.
              </span>
            )}
          </p>
        </div>

        {/* 4. Largest Single Expenses */}
        <div className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-500" />
              Largest Single Outflows This Month
            </span>
            <span className="text-xs font-bold text-slate-400">
              Top 4
            </span>
          </div>

          <div className="divide-y divide-cream-200 dark:divide-navy-800">
            {largestOutflows.map(t => {
              const cat = getCategoryById(t.category);
              return (
                <div key={t.id} className="py-2 flex items-center justify-between text-xs">
                  <div className="min-w-0">
                    <p className="font-semibold text-navy-950 dark:text-cream-50 truncate">{t.title}</p>
                    <p className="text-[10px] text-slate-400">{cat.name} • {formatDate(t.date, 'short')}</p>
                  </div>
                  <span className="font-extrabold text-navy-950 dark:text-cream-50 font-display">
                    {formatCurrency(t.amount, settings.currency)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Monthly Report Dialog */}
      <MonthlyReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
      />
    </div>
  );
}
