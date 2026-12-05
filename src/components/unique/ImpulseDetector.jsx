import React, { useState, useEffect } from 'react';
import { Clock, Plus, ShieldCheck, CheckCircle2, ShoppingBag, Trash2, Sparkles, AlertCircle } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Modal } from '../common/Modal';

export function ImpulseDetector({ isModalOpen, onOpenModal, onCloseModal }) {
  const { impulseItems, addImpulseItem, decideImpulseItem, settings } = useFinance();

  // New Impulse item form state
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [reason, setReason] = useState('');
  const [category, setCategory] = useState('shopping');

  // Real-time ticking clock for live 24h countdowns
  const [currentTimeMs, setCurrentTimeMs] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setCurrentTimeMs(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCreateImpulse = (e) => {
    e.preventDefault();
    const numPrice = parseFloat(price);
    if (!title.trim() || isNaN(numPrice) || numPrice <= 0) return;

    addImpulseItem({
      title: title.trim(),
      price: numPrice,
      reason: reason.trim(),
      category,
    });

    setTitle('');
    setPrice('');
    setReason('');
    onCloseModal();
  };

  // Resisted, Waiting, and Ready lists
  const waitingOrReady = impulseItems.filter(i => i.status === 'waiting' || i.status === 'ready');
  const resistedList = impulseItems.filter(i => i.status === 'resisted');
  const totalResistedSaved = resistedList.reduce((sum, i) => sum + Number(i.price), 0);

  return (
    <div className="space-y-6">
      {/* Trophy Spotlight */}
      <div className="relative overflow-hidden bg-gradient-to-br from-amber-500/10 via-emerald-500/10 to-teal-500/10 border border-emerald-500/30 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold text-xl shrink-0">
              🛡️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-extrabold text-lg text-navy-950 dark:text-cream-50">
                  Impulse Purchase Detector (24-Hour Rule)
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-600 dark:text-amber-400">
                  Dopamine Delay System
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
                90% of impulse buying regrets vanish after 24 hours of cognitive cooling off. Log anything you feel tempted to purchase and let the timer protect your wealth.
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right shrink-0">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Total Resisted Savings Trophy
            </span>
            <p className="text-2xl sm:text-3xl font-black font-display text-emerald-600 dark:text-emerald-400">
              {formatCurrency(totalResistedSaved, settings.currency)}
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5">
              Across {resistedList.length} averted impulse buys!
            </p>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-emerald-500/20 flex justify-end">
          <button
            onClick={onOpenModal}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-lavender-600 hover:bg-lavender-700 text-white font-bold text-xs shadow-md shadow-lavender-500/25 transition-transform active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Log Temptation to 24h Waiting List</span>
          </button>
        </div>
      </div>

      {/* Active 24-Hour Waiting List */}
      <div className="space-y-3">
        <h4 className="text-sm font-bold text-navy-950 dark:text-cream-50 font-display flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-500" />
          Active Cooldowns ({waitingOrReady.length})
        </h4>

        {waitingOrReady.length === 0 ? (
          <div className="p-8 text-center bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl text-xs text-slate-400">
            <ShoppingBag className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
            <p className="font-semibold text-slate-600 dark:text-slate-300">No active cooldowns right now</p>
            <p className="mt-1">Feeling tempted by an online sale or gadget? Click "Log Temptation" before checking out!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {waitingOrReady.map((item) => {
              const createdMs = new Date(item.createdAt).getTime();
              const cooldownDurationMs = (item.cooldownHours || 24) * 60 * 60 * 1000;
              const elapsedMs = currentTimeMs - createdMs;
              const remainingMs = Math.max(0, cooldownDurationMs - elapsedMs);

              const isCooldownComplete = remainingMs <= 0 || item.status === 'ready';

              // Format hours, minutes, seconds
              const totalSec = Math.floor(remainingMs / 1000);
              const hrs = Math.floor(totalSec / 3600);
              const mins = Math.floor((totalSec % 3600) / 60);
              const secs = totalSec % 60;
              const timeString = `${hrs}h ${mins}m ${secs}s`;

              const progressPercent = Math.min(100, Math.round((elapsedMs / cooldownDurationMs) * 100));

              return (
                <div
                  key={item.id}
                  className={`p-5 rounded-2xl border transition-all shadow-sm ${
                    isCooldownComplete
                      ? 'bg-amber-500/10 border-amber-500/40 dark:bg-amber-950/20'
                      : 'bg-white dark:bg-navy-900 border-cream-200 dark:border-navy-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-base font-extrabold text-navy-950 dark:text-cream-50 font-display">
                        {item.title}
                      </h4>
                      <p className="text-sm font-black text-navy-900 dark:text-cream-100 font-display mt-0.5">
                        {formatCurrency(item.price, settings.currency)}
                      </p>
                    </div>

                    <button
                      onClick={() => decideImpulseItem(item.id, 'delete')}
                      className="p-1 rounded text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {item.reason && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 italic">
                      "{item.reason}"
                    </p>
                  )}

                  {/* Countdown Timer or Decision Prompt */}
                  <div className="mt-4 pt-3 border-t border-cream-200 dark:border-navy-800">
                    {!isCooldownComplete ? (
                      <div>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 animate-spin-slow" /> Cooling Down...
                          </span>
                          <span className="font-mono font-bold text-navy-950 dark:text-cream-50">
                            {timeString} left
                          </span>
                        </div>
                        <div className="w-full bg-cream-200 dark:bg-navy-800 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-amber-500 h-full rounded-full transition-all duration-1000"
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1.5">
                          24h rule locked. Decisions unlock when the timer concludes.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3 animate-fade-in">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          24 Hours Complete! Still want this item?
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => decideImpulseItem(item.id, 'resist')}
                            className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-500/25 transition-transform active:scale-95"
                          >
                            🛡️ Resist & Save!
                          </button>
                          <button
                            onClick={() => decideImpulseItem(item.id, 'buy')}
                            className="px-3 py-2 rounded-xl border border-cream-300 dark:border-navy-700 text-slate-700 dark:text-slate-200 hover:bg-cream-100 dark:hover:bg-navy-800 font-bold text-xs"
                          >
                            Buy & Log Expense
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Resisted Trophy Hall */}
      {resistedList.length > 0 && (
        <div className="bg-white dark:bg-navy-900 border border-cream-200 dark:border-navy-800 rounded-2xl p-5 shadow-sm space-y-3">
          <h4 className="text-sm font-bold text-navy-950 dark:text-cream-50 font-display flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            Resisted Impulse Trophy Wall ({resistedList.length})
          </h4>
          <div className="divide-y divide-cream-200 dark:divide-navy-800">
            {resistedList.map((item) => (
              <div key={item.id} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold text-navy-950 dark:text-cream-50">{item.title}</p>
                  <p className="text-[10px] text-slate-400">
                    Averted on {formatDate(item.savedAt || item.createdAt, 'short')} • {item.reason || 'Dopamine temptation resisted'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold font-display text-emerald-600 dark:text-emerald-400">
                    +{formatCurrency(item.price, settings.currency)} Saved
                  </span>
                  <button
                    onClick={() => decideImpulseItem(item.id, 'delete')}
                    className="text-slate-400 hover:text-rose-500 p-1"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Impulse Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={onCloseModal}
        title="24-Hour Impulse Cooldown Tracker"
        subtitle="Lock this item into a 24h waiting period to prevent spontaneous buyer's remorse"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleCreateImpulse} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Item or Gadget You Want to Buy *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Smart Watch, Mechanical Keyboard, Designer Shoes..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-sm font-medium text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Price ({settings.currency}) *
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. 14999"
              className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-sm font-bold text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Why do you want it right now?
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Saw a flash sale discount, friend recommended..."
              className="w-full px-3.5 py-2 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs text-navy-950 dark:text-cream-50 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-cream-200 dark:border-navy-800">
            <button
              type="button"
              onClick={onCloseModal}
              className="px-4 py-2 rounded-xl border border-cream-300 dark:border-navy-700 text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-navy-950 font-bold text-xs shadow-md transition-transform active:scale-95"
            >
              Start 24h Cooldown
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
