import React from 'react';
import {
  LayoutDashboard,
  ReceiptText,
  PieChart,
  Target,
  Sparkles,
  LineChart,
  X,
  RotateCcw,
  Settings
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

export function MobileNav({ currentTab, onSelectTab, isOpen, onClose, onOpenSettings, onOpenAddTx }) {
  const { metrics, impulseItems, resetToSampleData } = useFinance();
  const activeImpulseCount = impulseItems.filter(i => i.status === 'waiting' || i.status === 'ready').length;

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ReceiptText },
    { id: 'budgets', label: 'Budget', icon: PieChart },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'unique', label: 'Lab (7x)', icon: Sparkles, badge: activeImpulseCount > 0 ? activeImpulseCount : null },
    { id: 'insights', label: 'Insights', icon: LineChart },
  ];

  return (
    <>
      {/* Slide-over Drawer for Mobile */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={onClose} />
          <div className="fixed inset-y-0 left-0 w-72 bg-white dark:bg-navy-900 border-r border-cream-200 dark:border-navy-800 p-5 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-cream-200 dark:border-navy-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-lavender-600 to-indigo-600 flex items-center justify-center text-white font-bold font-display text-lg">
                    ₹
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-navy-950 dark:text-cream-50">
                      Pennywise
                    </h3>
                    <p className="text-[10px] text-slate-400">Spend Smart. Live Better.</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-cream-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-5 space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = currentTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        onSelectTab(tab.id);
                        onClose();
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl font-medium text-sm transition-colors ${
                        isActive
                          ? 'bg-lavender-500 text-white font-semibold'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-cream-100 dark:hover:bg-navy-800'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4" />
                        <span>{tab.label}</span>
                      </div>
                      {tab.badge && (
                        <span className="text-[10px] bg-rose-500 text-white font-bold px-1.5 py-0.5 rounded-full">
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-3 pt-4 border-t border-cream-200 dark:border-navy-800">
              <button
                onClick={() => {
                  resetToSampleData();
                  onClose();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-cream-100 dark:hover:bg-navy-800"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Demo Sample Data</span>
              </button>

              <button
                onClick={() => {
                  onOpenSettings();
                  onClose();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-cream-100 dark:bg-navy-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Preferences & Backup</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Bottom Bar for Mobile & Tablet */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-navy-950/95 backdrop-blur-md border-t border-cream-200 dark:border-navy-800 px-2 py-1.5 flex items-center justify-around shadow-lg">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition-colors relative ${
                isActive
                  ? 'text-lavender-600 dark:text-lavender-400 font-bold'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">{tab.label.split(' ')[0]}</span>
              {tab.badge && (
                <span className="absolute top-0 right-1 w-2 h-2 rounded-full bg-rose-500" />
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}
