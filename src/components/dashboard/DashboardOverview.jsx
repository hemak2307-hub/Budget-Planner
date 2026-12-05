import React from 'react';
import {
  Wallet,
  ArrowDownRight,
  ArrowUpRight,
  PiggyBank,
  PieChart,
  ShieldAlert,
  Sparkles,
  ArrowRight,
  Clock,
  Flame,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { MetricCard } from '../common/MetricCard';
import { SmartDailyAllowanceCard } from './SmartDailyAllowanceCard';
import { SpendingTrendsChart } from './SpendingTrendsChart';
import { CategoryBreakdownChart } from './CategoryBreakdownChart';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { getCategoryById } from '../../constants/categories';

export function DashboardOverview({ onNavigateTab, onOpenAddTx, onOpenAddImpulse }) {
  const {
    metrics,
    settings,
    transactions,
    impulseItems,
    silentMoneyLeaks,
    challenges,
    reverseBudget
  } = useFinance();

  const recentTxs = transactions.slice(0, 6);
  const activeImpulse = impulseItems.filter(i => i.status === 'waiting' || i.status === 'ready');
  const activeChallenges = challenges.filter(c => c.status === 'active');

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* 1. Primary Financial Health Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Balance */}
        <MetricCard
          title="All-Time Balance"
          value={formatCurrency(metrics.allTimeBalance, settings.currency)}
          subtitle="Net accumulated liquidity"
          icon={Wallet}
          accentColor="navy"
          trend="Lifetime"
        />

        {/* Monthly Inflow */}
        <MetricCard
          title="Monthly Income"
          value={formatCurrency(metrics.monthlyIncome, settings.currency)}
          subtitle="Salary & Freelance credits"
          icon={ArrowUpRight}
          accentColor="emerald"
          badgeType="positive"
          badge="+ Inflow"
        />

        {/* Monthly Outflow */}
        <MetricCard
          title="Monthly Expenses"
          value={formatCurrency(metrics.monthlyExpense, settings.currency)}
          subtitle={`${metrics.needPercent}% Needs • ${metrics.wantPercent}% Wants`}
          icon={ArrowDownRight}
          accentColor="rose"
          badgeType={metrics.budgetUsagePercent > 100 ? 'negative' : 'neutral'}
          badge={`${metrics.budgetUsagePercent}% Budget`}
        />

        {/* Net Savings & Savings Rate */}
        <MetricCard
          title="Net Savings"
          value={formatCurrency(metrics.netSavings, settings.currency)}
          subtitle={`${metrics.savingsRate}% of income saved`}
          icon={PiggyBank}
          accentColor="lavender"
          badgeType={metrics.savingsRate >= 20 ? 'positive' : 'warning'}
          badge={`${metrics.savingsRate}% Rate`}
        />
      </div>

      {/* 2. Smart Daily Allowance (Feature #7) */}
      <SmartDailyAllowanceCard onNavigateToReverseBudget={() => onNavigateTab('budgets')} />

      {/* 3. Interactive Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <SpendingTrendsChart />
        </div>
        <div className="lg:col-span-5">
          <CategoryBreakdownChart />
        </div>
      </div>

      {/* 4. Unique Fintech Lab Highlights Banner */}
      <div className="bg-cream-100/70 dark:bg-navy-900 border border-cream-300/80 dark:border-navy-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-lavender-500/15 text-lavender-600 dark:text-lavender-400 font-bold">
              <Sparkles className="w-4 h-4" />
            </span>
            <h3 className="font-display font-bold text-navy-950 dark:text-cream-50 text-sm sm:text-base">
              Fintech Behavioral Control Hub
            </h3>
          </div>
          <button
            onClick={() => onNavigateTab('unique')}
            className="text-xs font-semibold text-lavender-600 dark:text-lavender-400 hover:text-lavender-700 flex items-center gap-1 group"
          >
            Launch All 7 Unique Tools <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Impulse Detector Card */}
          <div
            onClick={() => onNavigateTab('unique')}
            className="p-3.5 rounded-xl bg-white dark:bg-navy-850 border border-cream-200 dark:border-navy-800 hover:border-lavender-400 dark:hover:border-lavender-500 cursor-pointer transition-all shadow-sm group"
          >
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                <Clock className="w-3.5 h-3.5 text-amber-500" /> Impulse Waiting
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400">
                {activeImpulse.length} Live
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-1 font-medium mt-1">
              {activeImpulse[0] ? activeImpulse[0].title : 'No active cooldowns'}
            </p>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold mt-1.5">
              Saved: {formatCurrency(metrics.impulseSavedTotal, settings.currency)} 🏆
            </p>
          </div>

          {/* Silent Leak Card */}
          <div
            onClick={() => onNavigateTab('insights')}
            className="p-3.5 rounded-xl bg-white dark:bg-navy-850 border border-cream-200 dark:border-navy-800 hover:border-rose-400 dark:hover:border-rose-500 cursor-pointer transition-all shadow-sm group"
          >
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-500" /> Silent Leaks
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-600 dark:text-rose-400">
                {silentMoneyLeaks.subscriptions.length} Found
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 font-medium mt-1">
              {formatCurrency(silentMoneyLeaks.monthlySubsCost, settings.currency)}/mo in subscriptions
            </p>
            <p className="text-[11px] text-rose-600 dark:text-rose-400 font-bold mt-1.5">
              {formatCurrency(silentMoneyLeaks.annualSubsCost, settings.currency)} / year drain
            </p>
          </div>

          {/* Reverse Budget Status */}
          <div
            onClick={() => onNavigateTab('budgets')}
            className="p-3.5 rounded-xl bg-white dark:bg-navy-850 border border-cream-200 dark:border-navy-800 hover:border-emerald-400 dark:hover:border-emerald-500 cursor-pointer transition-all shadow-sm group"
          >
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                <PiggyBank className="w-3.5 h-3.5 text-emerald-500" /> Reverse Budget
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                {reverseBudget.targetSavingsRate}% Target
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 font-medium mt-1">
              Pay Yourself First Rule
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
              Ceiling: {formatCurrency(reverseBudget.spendingCeiling, settings.currency)}
            </p>
          </div>

          {/* No Spend Challenge Streak */}
          <div
            onClick={() => onNavigateTab('unique')}
            className="p-3.5 rounded-xl bg-white dark:bg-navy-850 border border-cream-200 dark:border-navy-800 hover:border-amber-400 dark:hover:border-amber-500 cursor-pointer transition-all shadow-sm group"
          >
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                <Flame className="w-3.5 h-3.5 text-amber-500" /> Active Challenge
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400">
                {activeChallenges[0] ? `${activeChallenges[0].streak}d Streak` : 'Idle'}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 font-medium mt-1 line-clamp-1">
              {activeChallenges[0] ? activeChallenges[0].title : 'Start a 7-day challenge'}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
              Discipline & streak builder
            </p>
          </div>
        </div>
      </div>

      {/* 5. Recent Transactions & Quick Ledger Snapshot */}
      <div className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-navy-950 dark:text-cream-50 font-display">
              Recent Transactions
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Latest financial activity and need/want classification
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('transactions')}
            className="text-xs font-semibold text-lavender-600 dark:text-lavender-400 hover:underline flex items-center gap-1"
          >
            View All Ledger ({transactions.length}) <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="divide-y divide-cream-200 dark:divide-navy-800">
          {recentTxs.map((t) => {
            const cat = getCategoryById(t.category);
            const isInc = t.type === 'income';

            return (
              <div
                key={t.id}
                className="py-3 flex items-center justify-between gap-3 group hover:bg-cream-50/50 dark:hover:bg-navy-850/50 px-2 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs shrink-0"
                    style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                  >
                    {isInc ? '+' : '−'}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-navy-950 dark:text-cream-50 truncate">
                      {t.title}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      <span>{formatDate(t.date, 'short')}</span>
                      <span>•</span>
                      <span className="capitalize">{cat.name}</span>
                      {!isInc && (
                        <>
                          <span>•</span>
                          <span
                            className={`px-1.5 py-0.2 rounded text-[10px] font-semibold uppercase ${
                              t.needWant === 'need'
                                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                : 'bg-pink-500/10 text-pink-600 dark:text-pink-400'
                            }`}
                          >
                            {t.needWant}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p
                    className={`text-sm font-bold font-display ${
                      isInc ? 'text-emerald-600 dark:text-emerald-400' : 'text-navy-950 dark:text-cream-50'
                    }`}
                  >
                    {isInc ? '+' : '-'}{formatCurrency(t.amount, settings.currency)}
                  </p>
                  {t.isRecurring && (
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">
                      Auto-Debit
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
