import React from 'react';
import { Modal } from '../common/Modal';
import { Download, Printer, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { getCategoryById } from '../../constants/categories';

export function MonthlyReportModal({ isOpen, onClose }) {
  const { transactions, metrics, settings, exportTransactionsCSV } = useFinance();

  const handlePrint = () => {
    window.print();
  };

  const topExpenses = [...transactions]
    .filter(t => t.type === 'expense')
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 6);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Monthly Financial Statement — November 2026"
      subtitle="Audited Cashflow, Category Allocations & Psychological Classification"
      maxWidth="max-w-2xl"
    >
      <div className="space-y-6 printable-area text-navy-950 dark:text-cream-50 text-xs">
        {/* Statement Header Card */}
        <div className="p-4 rounded-xl bg-cream-50 dark:bg-navy-850 border border-cream-200 dark:border-navy-800 flex items-center justify-between flex-wrap gap-3">
          <div>
            <p className="font-display font-extrabold text-base">Pennywise Financial Ledger</p>
            <p className="text-slate-500 dark:text-slate-400 text-[11px]">
              Statement Period: 1 Nov 2026 – 30 Nov 2026 • Account: {settings.userName}
            </p>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Net Monthly Surplus</span>
            <p className={`text-base font-extrabold font-display ${metrics.netSavings >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
              {formatCurrency(metrics.netSavings, settings.currency, true)}
            </p>
          </div>
        </div>

        {/* Executive Numbers Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl border border-cream-200 dark:border-navy-800 text-center">
            <span className="text-slate-400 font-bold uppercase text-[10px]">Total Inflow</span>
            <p className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 font-display mt-0.5">
              {formatCurrency(metrics.monthlyIncome, settings.currency)}
            </p>
          </div>
          <div className="p-3 rounded-xl border border-cream-200 dark:border-navy-800 text-center">
            <span className="text-slate-400 font-bold uppercase text-[10px]">Total Outflow</span>
            <p className="text-sm font-extrabold text-rose-600 dark:text-rose-400 font-display mt-0.5">
              {formatCurrency(metrics.monthlyExpense, settings.currency)}
            </p>
          </div>
          <div className="p-3 rounded-xl border border-cream-200 dark:border-navy-800 text-center">
            <span className="text-slate-400 font-bold uppercase text-[10px]">Needs Ratio</span>
            <p className="text-sm font-extrabold text-navy-950 dark:text-cream-50 font-display mt-0.5">
              {metrics.needPercent}%
            </p>
          </div>
          <div className="p-3 rounded-xl border border-cream-200 dark:border-navy-800 text-center">
            <span className="text-slate-400 font-bold uppercase text-[10px]">Savings Rate</span>
            <p className="text-sm font-extrabold text-lavender-600 dark:text-lavender-400 font-display mt-0.5">
              {metrics.savingsRate}%
            </p>
          </div>
        </div>

        {/* Category Breakdown Table */}
        <div>
          <h4 className="font-bold text-sm mb-2 font-display">Category Allocations</h4>
          <div className="border border-cream-200 dark:border-navy-800 rounded-xl overflow-hidden divide-y divide-cream-200 dark:divide-navy-800">
            {Object.entries(metrics.categoryTotals).map(([catId, amount]) => {
              const cat = getCategoryById(catId);
              const percent = metrics.monthlyExpense > 0 ? Math.round((amount / metrics.monthlyExpense) * 100) : 0;
              return (
                <div key={catId} className="px-3.5 py-2 flex items-center justify-between text-xs">
                  <span className="font-medium">{cat.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400">{percent}%</span>
                    <span className="font-bold font-display">{formatCurrency(amount, settings.currency)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top 6 Major Expenses */}
        <div>
          <h4 className="font-bold text-sm mb-2 font-display">Major Single Expenses</h4>
          <div className="border border-cream-200 dark:border-navy-800 rounded-xl overflow-hidden divide-y divide-cream-200 dark:divide-navy-800">
            {topExpenses.map(tx => (
              <div key={tx.id} className="px-3.5 py-2 flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold">{tx.title}</p>
                  <p className="text-[10px] text-slate-400">{formatDate(tx.date, 'short')} • {tx.needWant.toUpperCase()}</p>
                </div>
                <span className="font-bold font-display">{formatCurrency(tx.amount, settings.currency)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-4 border-t border-cream-200 dark:border-navy-800">
          <button
            type="button"
            onClick={exportTransactionsCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-cream-300 dark:border-navy-700 font-semibold text-xs text-slate-700 dark:text-slate-300 hover:bg-cream-100 dark:hover:bg-navy-800"
          >
            <Download className="w-3.5 h-3.5 text-emerald-500" />
            <span>Download CSV Statement</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-cream-300 dark:border-navy-700 font-semibold text-xs text-slate-700 dark:text-slate-300 hover:bg-cream-100 dark:hover:bg-navy-800"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Statement</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white font-bold text-xs"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
