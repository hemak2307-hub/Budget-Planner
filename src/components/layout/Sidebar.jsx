import React from 'react';
import {
  LayoutDashboard,
  ReceiptText,
  PieChart,
  Target,
  Sparkles,
  LineChart,
  Settings,
  Shield,
  Hourglass,
  Flame,
  ArrowUpRight
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

export function Sidebar({ currentTab, onSelectTab, onOpenSettings, onOpenAddTx }) {
  const { impulseItems, silentMoneyLeaks, metrics, settings } = useFinance();

  const activeImpulseCount = impulseItems.filter(i => i.status === 'waiting' || i.status === 'ready').length;
  const leakCount = silentMoneyLeaks.subscriptions.length;

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'transactions',
      label: 'Transactions',
      icon: ReceiptText,
      badge: null,
    },
    {
      id: 'budgets',
      label: 'Budget & Reverse',
      icon: PieChart,
      badge: metrics.budgetUsagePercent > 80 ? `${metrics.budgetUsagePercent}%` : null,
      badgeColor: metrics.budgetUsagePercent > 100 ? 'bg-rose-500' : 'bg-amber-500',
    },
    {
      id: 'goals',
      label: 'Savings Goals',
      icon: Target,
      badge: null,
    },
    {
      id: 'unique',
      label: 'Fintech Lab (7x)',
      icon: Sparkles,
      badge: activeImpulseCount > 0 ? `${activeImpulseCount} live` : 'HOT',
      badgeColor: 'bg-lavender-500 text-white',
    },
    {
      id: 'insights',
      label: 'Money Insights',
      icon: LineChart,
      badge: leakCount > 0 ? `${leakCount} leaks` : null,
      badgeColor: 'bg-rose-500/80 text-white',
    },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white dark:bg-navy-900 border-r border-cream-200 dark:border-navy-800 h-screen sticky top-0 z-30 select-none">
      {/* Brand Header */}
      <div className="p-6 border-b border-cream-200 dark:border-navy-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-lavender-600 via-lavender-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-lavender-500/25">
            <span className="font-display font-black text-xl">₹</span>
          </div>
          <div>
            <h1 className="font-display font-bold text-lg text-navy-950 dark:text-cream-50 tracking-tight flex items-center gap-1.5">
              Pennywise
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-lavender-100 text-lavender-700 dark:bg-lavender-900/60 dark:text-lavender-300">
                PRO
              </span>
            </h1>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              Spend Smart. Live Better.
            </p>
          </div>
        </div>
      </div>

      {/* Impulse Savings Highlight Pill */}
      {metrics.impulseSavedTotal > 0 && (
        <div className="mx-4 mt-4 p-3 rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 text-xs">
          <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 font-semibold mb-1">
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" /> Impulse Trophy
            </span>
            <span>Saved</span>
          </div>
          <p className="text-emerald-700 dark:text-emerald-300 font-bold text-sm">
            {formatCurrency(metrics.impulseSavedTotal, settings.currency)}
          </p>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
            Preserved through 24h waiting discipline!
          </p>
        </div>
      )}

      {/* Navigation List */}
      <nav className="flex-1 px-4 py-5 space-y-1.5 overflow-y-auto">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-3 mb-2">
          Navigation
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group ${
                isActive
                  ? 'bg-lavender-500 text-white shadow-md shadow-lavender-500/25'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-cream-100 dark:hover:bg-navy-800 hover:text-navy-950 dark:hover:text-cream-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor || 'bg-slate-200 dark:bg-navy-700 text-slate-700 dark:text-slate-200'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Quick Add CTA */}
      <div className="p-4 border-t border-cream-200 dark:border-navy-800">
        <button
          onClick={onOpenAddTx}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-navy-950 text-cream-50 hover:bg-navy-850 dark:bg-cream-50 dark:text-navy-950 dark:hover:bg-cream-100 font-semibold text-sm shadow-sm transition-transform active:scale-[0.98]"
        >
          <span className="text-base leading-none">+</span>
          <span>Add Transaction</span>
        </button>
      </div>

      {/* User Footer / Settings */}
      <div className="p-4 border-t border-cream-200 dark:border-navy-800 bg-cream-50/50 dark:bg-navy-950/40 flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-rose-400 text-white flex items-center justify-center font-bold text-xs shrink-0">
            {settings.userName ? settings.userName.charAt(0) : 'P'}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-navy-950 dark:text-cream-50 truncate">
              {settings.userName || 'Account'}
            </p>
            <p className="text-[10px] text-slate-400 truncate">
              {settings.financialPhilosophy || 'Pennywise User'}
            </p>
          </div>
        </div>
        <button
          onClick={onOpenSettings}
          title="App Settings & Data"
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-cream-100 hover:bg-cream-200 dark:hover:bg-navy-800 transition-colors"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
