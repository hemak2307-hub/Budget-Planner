import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { CATEGORIES } from '../../constants/categories';
import { useFinance } from '../../context/FinanceContext';
import { CURRENCY_SYMBOLS } from '../../utils/formatters';

export function TransactionModal({ isOpen, onClose, editingTransaction = null }) {
  const { addTransaction, updateTransaction, settings } = useFinance();

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('food');
  const [needWant, setNeedWant] = useState('need');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');
  const [isRecurring, setIsRecurring] = useState(false);
  const [tagsInput, setTagsInput] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTransaction) {
      setTitle(editingTransaction.title || '');
      setAmount(editingTransaction.amount ? String(editingTransaction.amount) : '');
      setType(editingTransaction.type || 'expense');
      setCategory(editingTransaction.category || 'food');
      setNeedWant(editingTransaction.needWant || 'need');
      setDate(
        editingTransaction.date
          ? editingTransaction.date.split('T')[0]
          : new Date().toISOString().split('T')[0]
      );
      setNote(editingTransaction.note || '');
      setIsRecurring(!!editingTransaction.isRecurring);
      setTagsInput(editingTransaction.tags ? editingTransaction.tags.join(', ') : '');
    } else {
      setTitle('');
      setAmount('');
      setType('expense');
      setCategory('food');
      setNeedWant('need');
      setDate(new Date().toISOString().split('T')[0]);
      setNote('');
      setIsRecurring(false);
      setTagsInput('');
    }
    setErrors({});
  }, [editingTransaction, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }
    const numAmt = parseFloat(amount);
    if (isNaN(numAmt) || numAmt <= 0) {
      newErrors.amount = 'Please enter a valid amount greater than 0';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const tags = tagsInput
      .split(',')
      .map(t => t.trim().toLowerCase())
      .filter(Boolean);

    const txData = {
      title: title.trim(),
      amount: numAmt,
      type,
      category,
      needWant: type === 'expense' ? needWant : 'need',
      date: new Date(date).toISOString(),
      note: note.trim(),
      isRecurring,
      tags,
    };

    if (editingTransaction) {
      updateTransaction({ ...txData, id: editingTransaction.id });
    } else {
      addTransaction(txData);
    }

    onClose();
  };

  const currencySymbol = CURRENCY_SYMBOLS[settings.currency] || '₹';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingTransaction ? 'Edit Transaction' : 'Record New Transaction'}
      subtitle="Track your cash flow with exact Need vs Want categorization"
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Type Toggle: Expense / Income */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-cream-100 dark:bg-navy-800 rounded-xl">
          <button
            type="button"
            onClick={() => {
              setType('expense');
              if (category === 'salary') setCategory('food');
            }}
            className={`py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
              type === 'expense'
                ? 'bg-rose-500 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-navy-950 dark:hover:text-cream-50'
            }`}
          >
            Outflow (Expense)
          </button>
          <button
            type="button"
            onClick={() => {
              setType('income');
              setCategory('salary');
            }}
            className={`py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
              type === 'income'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-navy-950 dark:hover:text-cream-50'
            }`}
          >
            Inflow (Income)
          </button>
        </div>

        {/* Title Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Transaction Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Swiggy gourmet dinner, Rent, Salary..."
            className={`w-full px-3.5 py-2.5 rounded-xl border bg-white dark:bg-navy-850 text-sm text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500 ${
              errors.title ? 'border-rose-500 ring-1 ring-rose-500' : 'border-cream-300 dark:border-navy-700'
            }`}
          />
          {errors.title && <p className="text-xs text-rose-500 mt-1">{errors.title}</p>}
        </div>

        {/* Amount & Date Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Amount ({currencySymbol}) *
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-slate-400 font-bold text-sm">
                {currencySymbol}
              </span>
              <input
                type="number"
                step="any"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className={`w-full pl-8 pr-3.5 py-2.5 rounded-xl border bg-white dark:bg-navy-850 text-sm font-bold text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500 ${
                  errors.amount ? 'border-rose-500 ring-1 ring-rose-500' : 'border-cream-300 dark:border-navy-700'
                }`}
              />
            </div>
            {errors.amount && <p className="text-xs text-rose-500 mt-1">{errors.amount}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-sm text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500"
            />
          </div>
        </div>

        {/* Category Selector */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-sm text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name} ({cat.description.split(',')[0]})
              </option>
            ))}
          </select>
        </div>

        {/* Need vs Want (Exclusive to Expenses) */}
        {type === 'expense' && (
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Psychological Classification: Need or Want?
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setNeedWant('need')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  needWant === 'need'
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold ring-1 ring-emerald-500'
                    : 'border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-slate-600 dark:text-slate-400'
                }`}
              >
                <div className="text-xs font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" /> Need (Essential)
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Rent, groceries, health, core utilities
                </p>
              </button>

              <button
                type="button"
                onClick={() => setNeedWant('want')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  needWant === 'want'
                    ? 'border-pink-500 bg-pink-500/10 text-pink-700 dark:text-pink-300 font-bold ring-1 ring-pink-500'
                    : 'border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-slate-600 dark:text-slate-400'
                }`}
              >
                <div className="text-xs font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-pink-500" /> Want (Lifestyle)
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Dining out, luxury goods, entertainment
                </p>
              </button>
            </div>
          </div>
        )}

        {/* Recurring Switch */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-cream-50 dark:bg-navy-850 border border-cream-200 dark:border-navy-800">
          <div>
            <p className="text-xs font-bold text-navy-950 dark:text-cream-50">
              Recurring Subscription / Auto-Debit
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Flags transaction for the Silent Money Leak scanner
            </p>
          </div>
          <input
            type="checkbox"
            checked={isRecurring}
            onChange={(e) => setIsRecurring(e.target.checked)}
            className="w-4 h-4 accent-lavender-600 rounded cursor-pointer"
          />
        </div>

        {/* Note & Tags */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Note (Optional)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Context or memo..."
              className="w-full px-3 py-2 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Tags (Comma separated)
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="e.g. food, weekend, treat"
              className="w-full px-3 py-2 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500"
            />
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex justify-end gap-3 pt-3 border-t border-cream-200 dark:border-navy-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-cream-100 dark:hover:bg-navy-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white text-xs font-bold shadow-md shadow-lavender-500/25 transition-transform active:scale-98"
          >
            {editingTransaction ? 'Save Changes' : 'Record Transaction'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
