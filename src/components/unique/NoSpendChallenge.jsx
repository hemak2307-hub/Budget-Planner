import React, { useState } from 'react';
import { Flame, CheckCircle2, XCircle, Plus, Trophy, Award, Sparkles } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { Modal } from '../common/Modal';

export function NoSpendChallenge() {
  const { challenges, toggleChallengeDay, addChallenge } = useFinance();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [challengeTitle, setChallengeTitle] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('7');
  const [badgeName, setBadgeName] = useState('🛡️ Financial Monk');

  const handleCreateChallenge = (e) => {
    e.preventDefault();
    if (!challengeTitle.trim()) return;

    addChallenge({
      title: challengeTitle.trim(),
      description: description.trim() || 'Daily spending fast challenge',
      durationDays: parseInt(duration, 10) || 7,
      rewardBadge: badgeName.trim() || '🏆 Discipline Master',
    });

    setChallengeTitle('');
    setDescription('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold">
              <Flame className="w-4 h-4" />
            </span>
            <h3 className="font-display font-extrabold text-lg text-navy-950 dark:text-cream-50">
              Unique Tool #6: No-Spend Challenges & Streaks
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Reset spending dopamine through zero-spend sprints, streak badges, and daily check-ins
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-navy-950 font-bold text-xs shadow-md transition-transform active:scale-95 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Launch Challenge</span>
        </button>
      </div>

      {/* Challenges List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {challenges.map(ch => {
          const isDone = ch.status === 'completed';
          const totalDays = ch.durationDays;
          const passedCount = ch.checkIns.filter(c => c.passed).length;
          const percent = Math.min(100, Math.round((passedCount / totalDays) * 100));

          return (
            <div
              key={ch.id}
              className={`p-5 rounded-2xl border transition-all shadow-sm flex flex-col justify-between ${
                isDone
                  ? 'bg-emerald-500/10 border-emerald-500/40'
                  : 'bg-white dark:bg-navy-900 border-cream-200 dark:border-navy-800'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded bg-amber-500/10">
                      {ch.durationDays} Days Sprint
                    </span>
                    <h4 className="text-base font-extrabold text-navy-950 dark:text-cream-50 font-display mt-2">
                      {ch.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      {ch.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 text-amber-500 font-extrabold text-sm shrink-0">
                    <Flame className="w-4 h-4 fill-amber-500" />
                    <span>{ch.streak}d</span>
                  </div>
                </div>

                {/* Daily Check-In Grid */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-slate-500">Daily Progress</span>
                    <span className="font-bold text-navy-950 dark:text-cream-50 font-display">
                      {passedCount} / {totalDays} Passed ({percent}%)
                    </span>
                  </div>

                  {/* Day Check-In Buttons */}
                  <div className="grid grid-cols-7 gap-1.5">
                    {Array.from({ length: totalDays }, (_, i) => {
                      const dayNum = i + 1;
                      const checkIn = ch.checkIns.find(c => c.day === dayNum);
                      const isPassed = checkIn?.passed;
                      const isRecorded = checkIn !== undefined;

                      return (
                        <button
                          key={dayNum}
                          onClick={() => toggleChallengeDay(ch.id, dayNum, !isPassed)}
                          title={`Day ${dayNum}: Click to toggle pass/fail`}
                          className={`h-8 rounded-lg flex flex-col items-center justify-center text-[10px] font-bold transition-all ${
                            isRecorded
                              ? isPassed
                                ? 'bg-emerald-500 text-white shadow-sm'
                                : 'bg-rose-500 text-white'
                              : 'bg-cream-100 dark:bg-navy-800 text-slate-500 hover:bg-cream-200 dark:hover:bg-navy-700'
                          }`}
                        >
                          <span>D{dayNum}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Reward Badge Footer */}
              <div className="mt-5 pt-3 border-t border-cream-200 dark:border-navy-800 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Unlocked Trophy:</span>
                <span className="font-bold text-amber-700 dark:text-amber-300">
                  {ch.rewardBadge}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Launch Challenge Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Launch New No-Spend Challenge"
        subtitle="Set clear boundaries and build financial resilience"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleCreateChallenge} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Challenge Title *
            </label>
            <input
              type="text"
              value={challengeTitle}
              onChange={(e) => setChallengeTitle(e.target.value)}
              placeholder="e.g. Zero Spend Weekend, No Eating Out 7-Days..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-sm font-medium text-navy-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-lavender-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Rules & Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Only eat cooked food from home, ₹0 on Swiggy..."
              className="w-full px-3.5 py-2 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs text-navy-950 dark:text-cream-50 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Duration (Days)
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs font-bold text-navy-950 dark:text-cream-50"
              >
                <option value="3">3 Days (Weekend Sprint)</option>
                <option value="7">7 Days (1 Week)</option>
                <option value="14">14 Days (2 Weeks)</option>
                <option value="21">21 Days (Habit Builder)</option>
                <option value="30">30 Days (Full Month)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Completion Reward Badge
              </label>
              <input
                type="text"
                value={badgeName}
                onChange={(e) => setBadgeName(e.target.value)}
                placeholder="🏆 Discipline Master"
                className="w-full px-3 py-2 rounded-xl border border-cream-300 dark:border-navy-700 bg-white dark:bg-navy-850 text-xs font-medium text-navy-950 dark:text-cream-50"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-cream-200 dark:border-navy-800">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-cream-300 dark:border-navy-700 text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-navy-950 font-bold text-xs shadow-md transition-transform active:scale-95"
            >
              Engage Challenge
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
