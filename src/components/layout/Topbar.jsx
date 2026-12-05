import React from 'react';
import {
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Plus,
  Sparkles,
  RotateCcw,
  Menu,
  IndianRupee,
  DollarSign,
  Euro,
  FileSpreadsheet
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

const TAB_TITLES = {
  dashboard: { title: 'Dashboard', subtitle: 'Live financial health, daily limits & cash flow' },
  transactions: { title: 'Transactions Ledger', subtitle: 'Search, filter, categorize, and export your cashflow' },
  budgets: { title: 'Budget Planner & Reverse Budget', subtitle: 'Set spending guardrails and pay yourself first' },
  goals: { title: 'Savings Goals & Future Me', subtitle: 'Target milestones, progress tracking & compounding simulator' },
  unique: { title: 'Fintech Innovation Lab', subtitle: '7 proprietary behavior-shaping algorithms & money-saving tools' },
  insights: { title: 'Your Money Insights', subtitle: 'Algorithmic diagnostics, spending leaks & monthly statements' },
};

export function Topbar({ currentTab, onOpenMobileMenu, onOpenAddTx, onOpenAddImpulse, onOpenSettings }) {
  const { settings, setSettings, resetToSampleData, exportTransactionsCSV } = useFinance();

  const currentInfo = TAB_TITLES[currentTab] || { title: 'Pennywise', subtitle: 'Spend Smart. Live Better.' };

  const toggleTheme = () => {
    setSettings(prev => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const toggleSound = () => {
    setSettings(prev => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  };

  const setCurrency = (curr) => {
    setSettings(prev => ({
      ...prev,
      currency: curr,
    }));
  };

  return (
    <header className="sticky top-0 z-20 bg-white/80 dark:bg-navy-950/80 backdrop-blur-md border-b border-cream-200 dark:border-navy-800 px-4 sm:px-6 py-3.5 transition-colors duration-200">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Mobile Menu & Tab Heading */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-cream-100 hover:bg-cream-100 dark:hover:bg-navy-800 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-navy-950 dark:text-cream-50 font-display tracking-tight leading-tight">
              {currentInfo.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              {currentInfo.subtitle}
            </p>
          </div>
        </div>

        {/* Right: Quick Actions, Theme, Sound, Currency & Reset */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Quick Demo Reset for Judges */}
          <button
            onClick={resetToSampleData}
            title="Reset to Realistic Demo Data (Perfect for competition review!)"
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-cream-300 dark:border-navy-700 bg-cream-50 dark:bg-navy-900 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-lavender-600 dark:hover:text-lavender-400 hover:border-lavender-400 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Demo Data</span>
          </button>

          {/* Currency Switcher */}
          <div className="hidden sm:flex items-center bg-cream-100 dark:bg-navy-900 p-0.5 rounded-lg border border-cream-200 dark:border-navy-800 text-xs font-bold">
            <button
              onClick={() => setCurrency('INR')}
              className={`px-2 py-1 rounded-md transition-all ${
                settings.currency === 'INR'
                  ? 'bg-lavender-500 text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-navy-900 dark:hover:text-cream-100'
              }`}
            >
              ₹ INR
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-2 py-1 rounded-md transition-all ${
                settings.currency === 'USD'
                  ? 'bg-lavender-500 text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-navy-900 dark:hover:text-cream-100'
              }`}
            >
              $ USD
            </button>
          </div>

          {/* Sound FX Toggle */}
          <button
            onClick={toggleSound}
            title={settings.soundEnabled ? 'Mute Sound FX' : 'Enable Sound FX'}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-cream-100 hover:bg-cream-100 dark:hover:bg-navy-800 transition-colors"
          >
            {settings.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-500" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleTheme}
            title={settings.theme === 'dark' ? 'Switch to Warm Cream Light Mode' : 'Switch to Deep Navy Dark Mode'}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-cream-100 hover:bg-cream-100 dark:hover:bg-navy-800 transition-colors"
          >
            {settings.theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>

          {/* Quick Impulse Logger CTA */}
          <button
            onClick={onOpenAddImpulse}
            title="Log an Impulse Buy for 24h Waiting Cooldown"
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl border border-lavender-400/40 bg-lavender-500/10 hover:bg-lavender-500/20 text-lavender-700 dark:text-lavender-300 font-semibold text-xs transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-lavender-500" />
            <span className="hidden md:inline">24h Cooldown</span>
            <span className="md:hidden">Impulse</span>
          </button>

          {/* Primary Quick Add Transaction CTA */}
          <button
            onClick={onOpenAddTx}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white font-semibold text-xs sm:text-sm shadow-md shadow-lavender-500/25 transition-transform active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </header>
  );
}
