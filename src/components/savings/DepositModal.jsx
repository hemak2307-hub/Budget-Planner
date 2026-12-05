import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { useFinance } from '../../context/FinanceContext';
import { CURRENCY_SYMBOLS, formatCurrency } from '../../utils/formatters';

export function DepositModal({ isOpen, onClose, goal = null, mode = 'deposit' }) {
  const { depositToGoal, withdrawFromGoal, settings } = useFinance();
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  if (!goal) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (isNaN(num) || num <= 0) {
      setError('Please enter a positive amount');
      return;
    }

    if (mode === 'deposit') {
      depositToGoal(goal.id, num);
    } else {
      if (num > goal.currentAmount) {
        setError(`Cannot withdraw more than current balance (${formatCurrency(goal.currentAmount, settings.currency)})`);
        return;
      }
      withdrawFromGoal(goal.id, num);
    }

    setAmount('');
    onClose();
  };

  const symbol = CURRENCY_SYMBOLS[settings.currency] || '₹';
  const isDeposit = mode === 'deposit';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isDeposit ? `Add Savings to: ${goal.title}` : `Withdraw from: ${goal.title}`}
      subtitle={`Current Saved: ${formatCurrency(goal.currentAmount, settings.currency)} / Target: ${formatCurrency(goal.targetAmount, settings.currency)}`}
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            {isDeposit ? 'Deposit Amount' : 'Withdrawal Amount'} ({symbol}) *
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-2.5 text-slate-400 font-bold text-sm">
              {symbol}
            </span>
            <input
              type="number"
              step="any"
              min="1"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setError('');
              }}
              placeholder="e.g. 5000"
              className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-sm font-bold text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500"
              autoFocus
            />
          </div>
          {error && <p className="text-xs text-rose-500 mt-1">{error}</p>}
        </div>

        {/* Quick Amount Pills */}
        <div className="flex items-center gap-2">
          {[1000, 2500, 5000, 10000].map(val => (
            <button
              key={val}
              type="button"
              onClick={() => setAmount(String(val))}
              className="px-2.5 py-1 rounded-lg bg-cream-100 dark:bg-navy-800 text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:bg-cream-200 dark:hover:bg-navy-700 transition-colors"
            >
              +{formatCurrency(val, settings.currency)}
            </button>
          ))}
        </div>

        <div className="flex justify-end gap-3 pt-3 border-t border-cream-200 dark:border-navy-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-cream-300 dark:border-navy-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-cream-100 dark:hover:bg-navy-800"
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`px-5 py-2 rounded-xl text-white text-xs font-bold shadow-md transition-transform active:scale-95 ${
              isDeposit
                ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/25'
                : 'bg-rose-600 hover:bg-rose-700 shadow-rose-500/25'
            }`}
          >
            {isDeposit ? 'Deposit Funds' : 'Withdraw Funds'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
