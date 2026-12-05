import React, { useState } from 'react';
import {
  Target,
  Plus,
  TrendingUp,
  Award,
  CheckCircle2,
  Calendar,
  MoreVertical,
  Trash2,
  Edit2,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { GoalModal } from './GoalModal';
import { DepositModal } from './DepositModal';
import { FutureMeCalculator } from './FutureMeCalculator';
import { ConfirmModal } from '../common/ConfirmModal';
import { formatCurrency, formatDate } from '../../utils/formatters';

export function SavingsGoals() {
  const { goals, deleteGoal, settings } = useFinance();

  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [depositTarget, setDepositTarget] = useState(null); // { goal, mode: 'deposit' | 'withdraw' }
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  const totalSaved = goals.reduce((sum, g) => sum + Number(g.currentAmount), 0);
  const totalTarget = goals.reduce((sum, g) => sum + Number(g.targetAmount), 0);
  const overallProgress = totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0;

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Top Banner KPI */}
      <div className="relative overflow-hidden bg-gradient-to-br from-lavender-900 via-navy-900 to-navy-950 text-white rounded-2xl p-6 border border-lavender-500/30 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-lavender-500/20 text-lavender-400 border border-lavender-400/30">
                <Target className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-extrabold font-display text-cream-50">
                Savings Goals & Wealth Vault
              </h2>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Track targets, celebrate milestones, and measure compounding velocity
            </p>
          </div>

          <button
            onClick={() => {
              setEditingGoal(null);
              setIsGoalModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-lavender-500 hover:bg-lavender-600 text-white text-xs font-bold shadow-md shadow-lavender-500/30 transition-transform active:scale-95 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Goal</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-lavender-800/60">
          <div>
            <span className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
              Total Accumulated
            </span>
            <p className="text-2xl font-black font-display text-emerald-400 mt-0.5">
              {formatCurrency(totalSaved, settings.currency)}
            </p>
          </div>
          <div>
            <span className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
              Target Portfolio
            </span>
            <p className="text-2xl font-bold font-display text-white mt-0.5">
              {formatCurrency(totalTarget, settings.currency)}
            </p>
          </div>
          <div>
            <span className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
              Aggregate Progress
            </span>
            <div className="flex items-baseline gap-2 mt-0.5">
              <p className="text-2xl font-bold font-display text-lavender-300">
                {overallProgress}%
              </p>
              <span className="text-xs text-slate-400">across {goals.length} goals</span>
            </div>
          </div>
        </div>
      </div>

      {/* Goals Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map((goal) => {
          const percent = goal.targetAmount > 0
            ? Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100))
            : 0;
          const isCompleted = percent >= 100;
          const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);

          // Milestone badge calculation
          let milestone = 'Bronze (Started)';
          let badgeColor = 'bg-amber-500/10 text-amber-600 dark:text-amber-400';
          if (percent >= 100) {
            milestone = '🏆 Diamond Achieved!';
            badgeColor = 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30';
          } else if (percent >= 75) {
            milestone = '🥇 Gold (75%+)';
            badgeColor = 'bg-amber-500/20 text-amber-600 dark:text-amber-300';
          } else if (percent >= 50) {
            milestone = '🥈 Silver (50%+)';
            badgeColor = 'bg-slate-500/20 text-slate-700 dark:text-slate-300';
          }

          return (
            <div
              key={goal.id}
              className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 py-0.5 rounded bg-cream-100 dark:bg-navy-800">
                      {goal.category}
                    </span>
                    <h3 className="text-base font-extrabold text-navy-950 dark:text-cream-50 font-display mt-2 truncate">
                      {goal.title}
                    </h3>
                    {goal.note && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                        {goal.note}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => {
                        setEditingGoal(goal);
                        setIsGoalModalOpen(true);
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-lavender-600 dark:hover:text-lavender-400"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setDeleteTargetId(goal.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Progress Bar & Percent */}
                <div className="mt-5 space-y-2">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-2xl font-black font-display text-navy-950 dark:text-cream-50">
                        {formatCurrency(goal.currentAmount, settings.currency)}
                      </span>
                      <span className="text-xs text-slate-400 ml-1.5">
                        / {formatCurrency(goal.targetAmount, settings.currency)}
                      </span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${badgeColor}`}>
                      {milestone}
                    </span>
                  </div>

                  <div className="w-full bg-cream-100 dark:bg-navy-800 h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isCompleted
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                          : 'bg-gradient-to-r from-lavender-500 to-indigo-500'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" /> Target: {formatDate(goal.targetDate, 'medium')}
                    </span>
                    <span>
                      {remaining > 0
                        ? `${formatCurrency(remaining, settings.currency)} to go`
                        : 'Goal Fully Met! 🎉'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 pt-3 border-t border-cream-200 dark:border-navy-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => setDepositTarget({ goal, mode: 'withdraw' })}
                  className="px-3 py-1.5 rounded-xl border border-cream-300 dark:border-navy-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-cream-100 dark:hover:bg-navy-800 transition-colors"
                >
                  Withdraw
                </button>

                <button
                  onClick={() => setDepositTarget({ goal, mode: 'deposit' })}
                  className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-transform active:scale-95"
                >
                  + Add Deposit
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* UNIQUE FEATURE #5: Future Me Calculator */}
      <FutureMeCalculator />

      {/* Modals */}
      <GoalModal
        isOpen={isGoalModalOpen}
        onClose={() => {
          setIsGoalModalOpen(false);
          setEditingGoal(null);
        }}
        editingGoal={editingGoal}
      />

      <DepositModal
        isOpen={Boolean(depositTarget)}
        onClose={() => setDepositTarget(null)}
        goal={depositTarget?.goal}
        mode={depositTarget?.mode || 'deposit'}
      />

      <ConfirmModal
        isOpen={Boolean(deleteTargetId)}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) deleteGoal(deleteTargetId);
        }}
        title="Delete Savings Goal"
        message="Are you sure you want to delete this savings goal? Any funds already marked will be unlinked."
        confirmText="Yes, Delete Goal"
      />
    </div>
  );
}
