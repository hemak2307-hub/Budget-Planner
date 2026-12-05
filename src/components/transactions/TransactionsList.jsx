import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Download,
  Trash2,
  Edit2,
  ArrowUpDown,
  Tag,
  Plus,
  FileSpreadsheet,
  Calendar,
  Layers
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { CATEGORIES, getCategoryById } from '../../constants/categories';
import { ConfirmModal } from '../common/ConfirmModal';
import { formatCurrency, formatDate } from '../../utils/formatters';

export function TransactionsList({ onOpenAddTx, onEditTx }) {
  const { transactions, deleteTransaction, exportTransactionsCSV, settings } = useFinance();

  // Filters & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all'); // 'all' | 'expense' | 'income'
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [needWantFilter, setNeedWantFilter] = useState('all'); // 'all' | 'need' | 'want'
  const [sortBy, setSortBy] = useState('date-desc'); // 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'

  // Confirm Delete State
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  // Filter & Sort Logic
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      // Search
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = t.title.toLowerCase().includes(query);
        const matchesNote = (t.note || '').toLowerCase().includes(query);
        const matchesTags = (t.tags || []).some(tag => tag.toLowerCase().includes(query));
        if (!matchesTitle && !matchesNote && !matchesTags) return false;
      }

      // Type
      if (typeFilter !== 'all' && t.type !== typeFilter) return false;

      // Category
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;

      // Need vs Want
      if (needWantFilter !== 'all' && t.needWant !== needWantFilter) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'amount-desc') return b.amount - a.amount;
      if (sortBy === 'amount-asc') return a.amount - b.amount;
      return 0;
    });
  }, [transactions, searchQuery, typeFilter, categoryFilter, needWantFilter, sortBy]);

  // Derived Filtered Summary Metrics
  const summary = useMemo(() => {
    let inflow = 0;
    let outflow = 0;
    filteredTransactions.forEach(t => {
      if (t.type === 'income') inflow += Number(t.amount);
      else outflow += Number(t.amount);
    });
    return { inflow, outflow, net: inflow - outflow, count: filteredTransactions.length };
  }, [filteredTransactions]);

  return (
    <div className="space-y-5 pb-12 animate-fade-in">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-navy-950 dark:text-cream-50 font-display">
            Transactions Ledger
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time cashflow journal with full psychological audit trail
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportTransactionsCSV}
            title="Download CSV Statement"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-900 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:border-lavender-500 transition-colors shadow-sm"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" />
            <span>Download CSV</span>
          </button>

          <button
            onClick={onOpenAddTx}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white text-xs font-bold shadow-md shadow-lavender-500/25 transition-transform active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Entry</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white dark:bg-navy-900 p-4 rounded-2xl border border-cream-200 dark:border-navy-800 shadow-sm text-xs">
        <div>
          <span className="text-slate-400 font-medium">Filtered Results</span>
          <p className="text-base font-bold text-navy-950 dark:text-cream-50 font-display mt-0.5">
            {summary.count} entries
          </p>
        </div>
        <div>
          <span className="text-slate-400 font-medium">Total Inflow</span>
          <p className="text-base font-bold text-emerald-600 dark:text-emerald-400 font-display mt-0.5">
            +{formatCurrency(summary.inflow, settings.currency)}
          </p>
        </div>
        <div>
          <span className="text-slate-400 font-medium">Total Outflow</span>
          <p className="text-base font-bold text-rose-600 dark:text-rose-400 font-display mt-0.5">
            -{formatCurrency(summary.outflow, settings.currency)}
          </p>
        </div>
        <div>
          <span className="text-slate-400 font-medium">Net Difference</span>
          <p className={`text-base font-bold font-display mt-0.5 ${summary.net >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
            {formatCurrency(summary.net, settings.currency, true)}
          </p>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-4 shadow-sm space-y-3">
        {/* Search Bar & Sort Dropdown */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by merchant, title, note, or tag (e.g. Swiggy, rent, coffee)..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-cream-300 dark:border-navy-700 bg-cream-50/50 dark:bg-navy-850 text-xs sm:text-sm text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-xl border border-cream-300 dark:border-navy-700 bg-cream-50/50 dark:bg-navy-850 text-xs font-semibold text-navy-950 dark:text-cream-50 focus:outline-none"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="amount-desc">Highest Amount</option>
              <option value="amount-asc">Lowest Amount</option>
            </select>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-cream-200 dark:border-navy-800 text-xs">
          {/* Type Filter */}
          <div className="flex items-center bg-cream-100 dark:bg-navy-800 p-0.5 rounded-lg">
            {['all', 'expense', 'income'].map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`px-2.5 py-1 rounded-md capitalize font-medium transition-all ${
                  typeFilter === t
                    ? 'bg-white dark:bg-navy-900 text-navy-950 dark:text-cream-50 shadow-sm font-bold'
                    : 'text-slate-500 hover:text-navy-950 dark:hover:text-cream-100'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Need vs Want Filter */}
          <div className="flex items-center bg-cream-100 dark:bg-navy-800 p-0.5 rounded-lg">
            {['all', 'need', 'want'].map((nw) => (
              <button
                key={nw}
                onClick={() => setNeedWantFilter(nw)}
                className={`px-2.5 py-1 rounded-md capitalize font-medium transition-all ${
                  needWantFilter === nw
                    ? 'bg-white dark:bg-navy-900 text-navy-950 dark:text-cream-50 shadow-sm font-bold'
                    : 'text-slate-500 hover:text-navy-950 dark:hover:text-cream-100'
                }`}
              >
                {nw === 'all' ? 'All Needs/Wants' : `${nw}s`}
              </button>
            ))}
          </div>

          {/* Category Dropdown */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-2.5 py-1 rounded-lg border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          {/* Clear Filters Reset */}
          {(searchQuery || typeFilter !== 'all' || categoryFilter !== 'all' || needWantFilter !== 'all') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setTypeFilter('all');
                setCategoryFilter('all');
                setNeedWantFilter('all');
              }}
              className="text-xs text-lavender-600 dark:text-lavender-400 hover:underline font-semibold ml-auto"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Transactions Table / List */}
      <div className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl overflow-hidden shadow-sm">
        {filteredTransactions.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-xs">
            <Layers className="w-10 h-10 mx-auto stroke-1 mb-2 text-slate-300 dark:text-slate-600" />
            <p className="font-semibold text-sm text-slate-600 dark:text-slate-300">No matching transactions found</p>
            <p className="mt-1">Try relaxing your search terms or filters</p>
          </div>
        ) : (
          <div className="divide-y divide-cream-200 dark:divide-navy-800">
            {filteredTransactions.map((tx) => {
              const cat = getCategoryById(tx.category);
              const isInc = tx.type === 'income';

              return (
                <div
                  key={tx.id}
                  className="p-4 sm:px-5 flex items-center justify-between gap-3 hover:bg-cream-50/60 dark:hover:bg-navy-850/50 transition-colors group"
                >
                  {/* Left: Icon & Details */}
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0"
                      style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                    >
                      {isInc ? '+' : '−'}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-sm font-bold text-navy-950 dark:text-cream-50 truncate">
                          {tx.title}
                        </h4>
                        {!isInc && (
                          <span
                            className={`px-1.5 py-0.2 rounded text-[10px] font-bold uppercase tracking-wider ${
                              tx.needWant === 'need'
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                                : 'bg-pink-500/15 text-pink-600 dark:text-pink-400 border border-pink-500/20'
                            }`}
                          >
                            {tx.needWant}
                          </span>
                        )}
                        {tx.isRecurring && (
                          <span className="px-1.5 py-0.2 rounded text-[10px] font-semibold uppercase bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                            Auto
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 mt-1 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
                        <span>{formatDate(tx.date, 'medium')}</span>
                        <span>•</span>
                        <span className="capitalize">{cat.name}</span>
                        {tx.note && (
                          <>
                            <span>•</span>
                            <span className="italic text-slate-400 truncate max-w-xs">{tx.note}</span>
                          </>
                        )}
                      </div>

                      {tx.tags && tx.tags.length > 0 && (
                        <div className="flex items-center gap-1 mt-1.5 flex-wrap">
                          {tx.tags.map(t => (
                            <span
                              key={t}
                              className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-md bg-cream-200/60 dark:bg-navy-800 text-slate-600 dark:text-slate-400"
                            >
                              <Tag className="w-2.5 h-2.5 text-slate-400" />
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Amount & Actions */}
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right">
                      <p
                        className={`text-base font-extrabold font-display ${
                          isInc ? 'text-emerald-600 dark:text-emerald-400' : 'text-navy-950 dark:text-cream-50'
                        }`}
                      >
                        {isInc ? '+' : '-'}{formatCurrency(tx.amount, settings.currency)}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => onEditTx(tx)}
                        title="Edit transaction"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-lavender-600 dark:hover:text-lavender-400 hover:bg-cream-100 dark:hover:bg-navy-800 transition-colors"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setDeleteTargetId(tx.id)}
                        title="Delete transaction"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-cream-100 dark:hover:bg-navy-800 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Confirm Delete Dialog */}
      <ConfirmModal
        isOpen={Boolean(deleteTargetId)}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) deleteTransaction(deleteTargetId);
        }}
        title="Delete Transaction"
        message="Are you sure you want to permanently delete this transaction from your records? This will update your balances and budget calculations."
        confirmText="Yes, Delete"
      />
    </div>
  );
}
