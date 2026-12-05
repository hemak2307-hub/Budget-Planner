import React, { useState } from 'react';
import {
  PieChart,
  AlertTriangle,
  CheckCircle,
  Plus,
  Edit2,
  Sliders,
  TrendingDown,
  Sparkles
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { CATEGORIES, getCategoryById } from '../../constants/categories';
import { ReverseBudgetCard } from './ReverseBudgetCard';
import { BudgetModal } from './BudgetModal';
import { formatCurrency } from '../../utils/formatters';

export function BudgetPlanner() {
  const { budgets, metrics, settings } = useFinance();
  const [editingCategory, setEditingCategory] = useState(null);

  // Filter categories to only expense categories
  const expenseCategories = CATEGORIES.filter(c => c.defaultType === 'expense');

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Reverse Budget Challenge Spotlight (Feature #4) */}
      <ReverseBudgetCard />

      {/* Category Budgets Grid */}
      <div className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-lg font-extrabold text-navy-950 dark:text-cream-50 font-display flex items-center gap-2">
              <PieChart className="w-5 h-5 text-lavender-500" />
              Category Budget Limits & Thresholds
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Automatic alert triggers at 80% warning and 100% hard limit
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-slate-500">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Normal (&lt;80%)
            </span>
            <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> At Risk (80-99%)
            </span>
            <span className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Exceeded (100%+)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {expenseCategories.map((cat) => {
            const limit = Number(budgets[cat.id]) || 0;
            const spent = Number(metrics.categoryTotals[cat.id]) || 0;
            const percent = limit > 0 ? Math.round((spent / limit) * 100) : 0;
            const remaining = limit - spent;

            const isExceeded = percent >= 100;
            const isWarning = percent >= 80 && percent < 100;

            let statusBadge = (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                Safe
              </span>
            );
            if (isExceeded) {
              statusBadge = (
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30">
                  Over Budget!
                </span>
              );
            } else if (isWarning) {
              statusBadge = (
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                  Warning 80%+
                </span>
              );
            }

            return (
              <div
                key={cat.id}
                className={`p-4 rounded-xl border transition-all duration-200 ${
                  isExceeded
                    ? 'border-rose-500/40 bg-rose-50/20 dark:bg-rose-950/20'
                    : isWarning
                    ? 'border-amber-500/40 bg-amber-50/20 dark:bg-amber-950/20'
                    : 'border-cream-200 dark:border-navy-800 bg-cream-50/40 dark:bg-navy-850/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs"
                      style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                    >
                      {cat.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-navy-950 dark:text-cream-50">
                        {cat.name}
                      </h4>
                      <p className="text-[10px] text-slate-400">{cat.description.split(',')[0]}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {statusBadge}
                    <button
                      onClick={() => setEditingCategory(cat.id)}
                      title="Adjust budget limit"
                      className="p-1 rounded-md text-slate-400 hover:text-lavender-600 hover:bg-cream-200 dark:hover:bg-navy-750"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex items-baseline justify-between text-xs">
                  <div>
                    <span className="text-slate-400">Spent: </span>
                    <span className="font-bold text-navy-950 dark:text-cream-50 font-display">
                      {formatCurrency(spent, settings.currency)}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Limit: </span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 font-display">
                      {formatCurrency(limit, settings.currency)}
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-2 w-full bg-cream-200 dark:bg-navy-750 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isExceeded
                        ? 'bg-rose-500'
                        : isWarning
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(100, percent)}%` }}
                  />
                </div>

                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>{percent}% consumed</span>
                  <span className={remaining < 0 ? 'text-rose-500 font-bold' : ''}>
                    {remaining >= 0
                      ? `${formatCurrency(remaining, settings.currency)} left`
                      : `${formatCurrency(Math.abs(remaining), settings.currency)} over`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Budget Adjust Modal */}
      <BudgetModal
        isOpen={Boolean(editingCategory)}
        onClose={() => setEditingCategory(null)}
        targetCategory={editingCategory}
      />
    </div>
  );
}
