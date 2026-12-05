import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { useFinance } from '../../context/FinanceContext';
import { getCategoryById } from '../../constants/categories';
import { CURRENCY_SYMBOLS } from '../../utils/formatters';

export function BudgetModal({ isOpen, onClose, targetCategory = null }) {
  const { budgets, updateBudget, settings } = useFinance();
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (targetCategory && budgets[targetCategory]) {
      setAmount(String(budgets[targetCategory]));
    } else {
      setAmount('');
    }
    setError('');
  }, [targetCategory, budgets, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (isNaN(num) || num < 0) {
      setError('Please enter a valid non-negative amount');
      return;
    }

    if (targetCategory) {
      updateBudget(targetCategory, num);
    }
    onClose();
  };

  const cat = targetCategory ? getCategoryById(targetCategory) : null;
  const symbol = CURRENCY_SYMBOLS[settings.currency] || '₹';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={cat ? `Set Monthly Budget: ${cat.name}` : 'Set Category Budget'}
      subtitle="Establish maximum safe spending threshold for this month"
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Monthly Limit ({symbol})
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-2.5 text-slate-400 font-bold text-sm">
              {symbol}
            </span>
            <input
              type="number"
              step="any"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 15000"
              className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-sm font-bold text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500"
            />
          </div>
          {error && <p className="text-xs text-rose-500 mt-1">{error}</p>}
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
            className="px-4 py-2 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white text-xs font-bold shadow-md shadow-lavender-500/25"
          >
            Save Limit
          </button>
        </div>
      </form>
    </Modal>
  );
}
