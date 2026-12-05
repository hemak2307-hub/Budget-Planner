import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { useFinance } from '../../context/FinanceContext';
import { CURRENCY_SYMBOLS } from '../../utils/formatters';

export function GoalModal({ isOpen, onClose, editingGoal = null }) {
  const { addGoal, updateGoal, settings } = useFinance();

  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [category, setCategory] = useState('Emergency');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingGoal) {
      setTitle(editingGoal.title || '');
      setTargetAmount(String(editingGoal.targetAmount || ''));
      setCurrentAmount(String(editingGoal.currentAmount || '0'));
      setTargetDate(editingGoal.targetDate || '');
      setCategory(editingGoal.category || 'General');
      setNote(editingGoal.note || '');
    } else {
      setTitle('');
      setTargetAmount('');
      setCurrentAmount('0');
      const nextYear = new Date();
      nextYear.setFullYear(nextYear.getFullYear() + 1);
      setTargetDate(nextYear.toISOString().split('T')[0]);
      setCategory('Safety');
      setNote('');
    }
    setErrors({});
  }, [editingGoal, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!title.trim()) newErrors.title = 'Title is required';
    const target = parseFloat(targetAmount);
    if (isNaN(target) || target <= 0) newErrors.targetAmount = 'Enter a valid target amount';

    const current = parseFloat(currentAmount) || 0;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const goalData = {
      title: title.trim(),
      targetAmount: target,
      currentAmount: current,
      targetDate: targetDate || '2027-12-31',
      category,
      note: note.trim(),
      color: category === 'Safety' ? '#10B981' : category === 'Travel' ? '#EC4899' : '#8B5CF6',
    };

    if (editingGoal) {
      updateGoal({ ...goalData, id: editingGoal.id });
    } else {
      addGoal(goalData);
    }
    onClose();
  };

  const symbol = CURRENCY_SYMBOLS[settings.currency] || '₹';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingGoal ? 'Edit Savings Goal' : 'Create New Savings Goal'}
      subtitle="Define your target milestone and timeline"
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Goal Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Japan Autumn Trip, Emergency Reserve..."
            className={`w-full px-3.5 py-2.5 rounded-xl border bg-white dark:bg-navy-850 text-sm text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500 ${
              errors.title ? 'border-rose-500' : 'border-cream-300 dark:border-navy-700'
            }`}
          />
          {errors.title && <p className="text-xs text-rose-500 mt-1">{errors.title}</p>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Target Amount ({symbol}) *
            </label>
            <input
              type="number"
              step="any"
              min="1"
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              placeholder="100000"
              className={`w-full px-3.5 py-2.5 rounded-xl border bg-white dark:bg-navy-850 text-sm font-bold text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500 ${
                errors.targetAmount ? 'border-rose-500' : 'border-cream-300 dark:border-navy-700'
              }`}
            />
            {errors.targetAmount && <p className="text-xs text-rose-500 mt-1">{errors.targetAmount}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Already Saved ({symbol})
            </label>
            <input
              type="number"
              step="any"
              min="0"
              value={currentAmount}
              onChange={(e) => setCurrentAmount(e.target.value)}
              placeholder="0"
              className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-sm font-bold text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs text-navy-950 dark:text-cream-50 focus:outline-none"
            >
              <option value="Safety">Safety & Emergency</option>
              <option value="Travel">Travel & Adventure</option>
              <option value="Gadgets">Gadgets & Tech</option>
              <option value="Vehicle">Vehicle & Mobility</option>
              <option value="Real Estate">Home & Real Estate</option>
              <option value="Education">Education & Masterclass</option>
              <option value="General">General Milestone</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Target Deadline
            </label>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs text-navy-950 dark:text-cream-50 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Motivation / Notes (Optional)
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Why is this goal important to you?"
            className="w-full px-3.5 py-2 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs text-navy-950 dark:text-cream-50 focus:outline-none"
          />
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
            className="px-5 py-2 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white text-xs font-bold shadow-md shadow-lavender-500/25"
          >
            {editingGoal ? 'Update Goal' : 'Launch Goal'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
