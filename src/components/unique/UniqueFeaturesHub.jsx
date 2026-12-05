import React, { useState } from 'react';
import { Sparkles, Clock, Calculator, ShieldAlert, Flame, PiggyBank, Calendar } from 'lucide-react';
import { ImpulseDetector } from './ImpulseDetector';
import { WhatIfDidntSpend } from './WhatIfDidntSpend';
import { SilentMoneyLeakDetector } from './SilentMoneyLeakDetector';
import { NoSpendChallenge } from './NoSpendChallenge';
import { FutureMeCalculator } from '../savings/FutureMeCalculator';
import { ReverseBudgetCard } from '../budget/ReverseBudgetCard';
import { SmartDailyAllowanceCard } from '../dashboard/SmartDailyAllowanceCard';

export function UniqueFeaturesHub({ onOpenAddImpulse, isImpulseModalOpen, onCloseImpulseModal }) {
  const [activeTab, setActiveTab] = useState('impulse');

  const tools = [
    { id: 'impulse', label: '1. Impulse Detector (24h)', icon: Clock, color: 'text-amber-500' },
    { id: 'whatif', label: '2. What If I Didn\'t Spend?', icon: Calculator, color: 'text-emerald-500' },
    { id: 'leaks', label: '3. Silent Leak Detector', icon: ShieldAlert, color: 'text-rose-500' },
    { id: 'reverse', label: '4. Reverse Budget Challenge', icon: PiggyBank, color: 'text-indigo-400' },
    { id: 'futureme', label: '5. Future Me Calculator', icon: Sparkles, color: 'text-lavender-400' },
    { id: 'nospend', label: '6. No-Spend Challenges', icon: Flame, color: 'text-amber-500' },
    { id: 'dailyallowance', label: '7. Smart Daily Allowance', icon: Calendar, color: 'text-blue-400' },
  ];

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Hub Header */}
      <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-indigo-950 text-white rounded-2xl p-6 border border-lavender-500/30 shadow-xl">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-lavender-500/20 text-lavender-400 border border-lavender-400/30 flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold font-display text-cream-50">
              Pennywise Proprietary Fintech Lab
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              7 psychological algorithms engineered to break bad spending cycles and accelerate wealth creation
            </p>
          </div>
        </div>

        {/* Tool Selector Tab Strip */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1 pt-2 border-t border-navy-800">
          {tools.map(tool => {
            const Icon = tool.icon;
            const isActive = activeTab === tool.id;

            return (
              <button
                key={tool.id}
                onClick={() => setActiveTab(tool.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-lavender-500 text-white shadow-md shadow-lavender-500/30'
                    : 'bg-navy-850/80 text-slate-300 hover:bg-navy-800 hover:text-white'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : tool.color}`} />
                <span>{tool.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Feature Render */}
      <div className="transition-opacity duration-200">
        {activeTab === 'impulse' && (
          <ImpulseDetector
            isModalOpen={isImpulseModalOpen}
            onOpenModal={onOpenAddImpulse}
            onCloseModal={onCloseImpulseModal}
          />
        )}
        {activeTab === 'whatif' && <WhatIfDidntSpend />}
        {activeTab === 'leaks' && <SilentMoneyLeakDetector />}
        {activeTab === 'reverse' && <ReverseBudgetCard />}
        {activeTab === 'futureme' && <FutureMeCalculator />}
        {activeTab === 'nospend' && <NoSpendChallenge />}
        {activeTab === 'dailyallowance' && <SmartDailyAllowanceCard />}
      </div>
    </div>
  );
}
