import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import {
  RotateCcw,
  Sparkles,
  Download,
  Upload,
  Trash2,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { ConfirmModal } from '../common/ConfirmModal';
import { sounds } from '../../utils/audio';

export function SettingsModal({ isOpen, onClose }) {
  const {
    settings,
    setSettings,
    resetToSampleData,
    startFresh,
    exportBackupJSON,
    showToast
  } = useFinance();

  const [confirmAction, setConfirmAction] = useState(null); // 'sample' | 'fresh'

  const [userName, setUserName] = useState(settings.userName || '');
  const [userEmail, setUserEmail] = useState(settings.userEmail || '');
  const [monthlyIncomeTarget, setMonthlyIncomeTarget] = useState(
    String(settings.monthlyIncomeTarget || 145000)
  );

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setSettings(prev => ({
      ...prev,
      userName: userName.trim(),
      userEmail: userEmail.trim(),
      monthlyIncomeTarget: parseFloat(monthlyIncomeTarget) || 100000,
    }));
    showToast({
      title: 'Preferences Saved',
      message: 'User profile and income baseline updated',
      type: 'success',
    });
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (data.transactions && data.budgets) {
          localStorage.setItem('pennywise_transactions_v1', JSON.stringify(data.transactions));
          localStorage.setItem('pennywise_budgets_v1', JSON.stringify(data.budgets));
          if (data.goals) localStorage.setItem('pennywise_goals_v1', JSON.stringify(data.goals));
          if (data.impulseItems) localStorage.setItem('pennywise_impulse_v1', JSON.stringify(data.impulseItems));
          if (data.reverseBudget) localStorage.setItem('pennywise_reverse_budget_v1', JSON.stringify(data.reverseBudget));
          if (data.challenges) localStorage.setItem('pennywise_challenges_v1', JSON.stringify(data.challenges));
          if (data.settings) localStorage.setItem('pennywise_settings_v1', JSON.stringify(data.settings));

          window.location.reload();
        } else {
          showToast({
            title: 'Import Failed',
            message: 'Invalid backup file structure',
            type: 'error',
          });
        }
      } catch (err) {
        showToast({
          title: 'Import Error',
          message: 'Could not parse JSON backup file',
          type: 'error',
        });
      }
    };
    reader.readAsText(file);
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="Settings & System Management"
        subtitle="Customise your fintech environment, currencies, and persistent data storage"
        maxWidth="max-w-xl"
      >
        <div className="space-y-6">
          {/* Display & Sound Preferences */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Theme */}
            <div className="p-3.5 rounded-xl bg-cream-50 dark:bg-navy-850 border border-cream-200 dark:border-navy-800">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Color Theme
              </span>
              <div className="flex items-center gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setSettings(s => ({ ...s, theme: 'dark' }))}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    settings.theme === 'dark'
                      ? 'bg-lavender-500 text-white shadow-sm'
                      : 'text-slate-500 hover:text-navy-950 dark:hover:text-cream-100'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" /> Dark
                </button>
                <button
                  type="button"
                  onClick={() => setSettings(s => ({ ...s, theme: 'light' }))}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    settings.theme === 'light'
                      ? 'bg-lavender-500 text-white shadow-sm'
                      : 'text-slate-500 hover:text-navy-950 dark:hover:text-cream-100'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" /> Light
                </button>
              </div>
            </div>

            {/* Currency */}
            <div className="p-3.5 rounded-xl bg-cream-50 dark:bg-navy-850 border border-cream-200 dark:border-navy-800">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Currency Symbol
              </span>
              <select
                value={settings.currency}
                onChange={(e) => setSettings(s => ({ ...s, currency: e.target.value }))}
                className="w-full mt-2 px-2.5 py-1.5 rounded-lg border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-900 text-xs font-bold text-navy-950 dark:text-cream-50"
              >
                <option value="INR">₹ INR (Indian Rupee)</option>
                <option value="USD">$ USD (US Dollar)</option>
                <option value="EUR">€ EUR (Euro)</option>
                <option value="GBP">£ GBP (British Pound)</option>
              </select>
            </div>

            {/* Sound FX */}
            <div className="p-3.5 rounded-xl bg-cream-50 dark:bg-navy-850 border border-cream-200 dark:border-navy-800">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Tactile Audio FX
              </span>
              <div className="flex items-center justify-between mt-2">
                <button
                  type="button"
                  onClick={() => {
                    const next = !settings.soundEnabled;
                    setSettings(s => ({ ...s, soundEnabled: next }));
                    if (next) sounds.playCoin();
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    settings.soundEnabled
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'bg-cream-200 dark:bg-navy-800 text-slate-500'
                  }`}
                >
                  {settings.soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  <span>{settings.soundEnabled ? 'Enabled' : 'Muted'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* User Profile Form */}
          <form onSubmit={handleSaveProfile} className="space-y-3 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Profile & Income Baseline
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs font-medium text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Monthly Income Target ({settings.currency})
                </label>
                <input
                  type="number"
                  value={monthlyIncomeTarget}
                  onChange={(e) => setMonthlyIncomeTarget(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs font-bold text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white text-xs font-bold shadow-sm"
              >
                Update Profile Info
              </button>
            </div>
          </form>

          {/* Backup, Restore & Reset Operations */}
          <div className="pt-4 border-t border-cream-200 dark:border-navy-800 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Data Management & Persistence
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {/* Backup JSON */}
              <button
                type="button"
                onClick={exportBackupJSON}
                className="flex items-center justify-center gap-2 p-3 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-lavender-500 transition-colors"
              >
                <Download className="w-4 h-4 text-lavender-500" />
                <span>Export JSON Backup</span>
              </button>

              {/* Import JSON */}
              <label className="flex items-center justify-center gap-2 p-3 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-lavender-500 cursor-pointer transition-colors">
                <Upload className="w-4 h-4 text-emerald-500" />
                <span>Import JSON Backup</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportJSON}
                  className="hidden"
                />
              </label>

              {/* Reset to Sample Demo Data (For Judges) */}
              <button
                type="button"
                onClick={() => setConfirmAction('sample')}
                className="flex items-center justify-center gap-2 p-3 rounded-xl border border-amber-500/30 bg-amber-500/10 text-xs font-bold text-amber-700 dark:text-amber-400 hover:bg-amber-500/20 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset to Sample Data</span>
              </button>

              {/* Start Fresh */}
              <button
                type="button"
                onClick={() => setConfirmAction('fresh')}
                className="flex items-center justify-center gap-2 p-3 rounded-xl border border-rose-500/30 bg-rose-500/10 text-xs font-bold text-rose-700 dark:text-rose-400 hover:bg-rose-500/20 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Start Clean Slate</span>
              </button>
            </div>
          </div>
        </div>
      </Modal>

      {/* Confirmation Dialogs */}
      <ConfirmModal
        isOpen={confirmAction === 'sample'}
        onClose={() => setConfirmAction(null)}
        onConfirm={() => {
          resetToSampleData();
          onClose();
        }}
        title="Reset to Competition Demo Data?"
        message="This will reload the application with realistic sample Indian Rupee transactions, active impulse countdowns, budgets, and savings goals."
        confirmText="Yes, Load Demo"
        confirmVariant="primary"
      />

      <ConfirmModal
        isOpen={confirmAction === 'fresh'}
        onClose={() => setConfirmAction(null)}
        onConfirm={() => {
          startFresh();
          onClose();
        }}
        title="Start Fresh With Clean Slate?"
        message="This will clear all transactions, goals, challenges, and impulse items, leaving empty state ready for actual financial tracking."
        confirmText="Yes, Clear All"
        confirmVariant="danger"
      />
    </>
  );
}
