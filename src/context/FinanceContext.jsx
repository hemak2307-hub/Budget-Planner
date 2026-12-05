import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { getInitialSampleData } from '../constants/sampleData';
import { sounds } from '../utils/audio';
import { getDaysRemainingInMonth } from '../utils/formatters';

const FinanceContext = createContext(null);

const STORAGE_KEYS = {
  TRANSACTIONS: 'pennywise_transactions_v1',
  BUDGETS: 'pennywise_budgets_v1',
  GOALS: 'pennywise_goals_v1',
  IMPULSE: 'pennywise_impulse_v1',
  REVERSE_BUDGET: 'pennywise_reverse_budget_v1',
  CHALLENGES: 'pennywise_challenges_v1',
  SETTINGS: 'pennywise_settings_v1',
};

export function FinanceProvider({ children }) {
  // Load or Initialize Data
  const sample = useMemo(() => getInitialSampleData(), []);

  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      return saved ? JSON.parse(saved) : sample.transactions;
    } catch {
      return sample.transactions;
    }
  });

  const [budgets, setBudgets] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BUDGETS);
      return saved ? JSON.parse(saved) : sample.budgets;
    } catch {
      return sample.budgets;
    }
  });

  const [goals, setGoals] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.GOALS);
      return saved ? JSON.parse(saved) : sample.goals;
    } catch {
      return sample.goals;
    }
  });

  const [impulseItems, setImpulseItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.IMPULSE);
      return saved ? JSON.parse(saved) : sample.impulseItems;
    } catch {
      return sample.impulseItems;
    }
  });

  const [reverseBudget, setReverseBudget] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.REVERSE_BUDGET);
      return saved ? JSON.parse(saved) : sample.reverseBudget;
    } catch {
      return sample.reverseBudget;
    }
  });

  const [challenges, setChallenges] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CHALLENGES);
      return saved ? JSON.parse(saved) : sample.challenges;
    } catch {
      return sample.challenges;
    }
  });

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return saved ? JSON.parse(saved) : sample.settings;
    } catch {
      return sample.settings;
    }
  });

  // Toasts
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback(({ title, message, type = 'info', duration = 3500 }) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 6);
    setToasts(prev => [...prev, { id, title, message, type }]);

    if (type === 'success') sounds.playSuccess();
    else if (type === 'warning') sounds.playWarning();
    else sounds.playClick();

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Sync settings theme to HTML element
  useEffect(() => {
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    sounds.toggle(settings.soundEnabled);
  }, [settings.theme, settings.soundEnabled]);

  // Persist all stores to LocalStorage on updates
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BUDGETS, JSON.stringify(budgets));
  }, [budgets]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.IMPULSE, JSON.stringify(impulseItems));
  }, [impulseItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REVERSE_BUDGET, JSON.stringify(reverseBudget));
  }, [reverseBudget]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CHALLENGES, JSON.stringify(challenges));
  }, [challenges]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }, [settings]);

  // Calculated Real-Time Metrics (Current Month)
  const currentMonthTransactions = useMemo(() => {
    const now = new Date();
    const currYear = now.getFullYear();
    const currMonth = now.getMonth();

    return transactions.filter(t => {
      const d = new Date(t.date);
      return d.getFullYear() === currYear && d.getMonth() === currMonth;
    });
  }, [transactions]);

  const metrics = useMemo(() => {
    let income = 0;
    let expense = 0;
    let needSpend = 0;
    let wantSpend = 0;
    const categoryTotals = {};

    currentMonthTransactions.forEach(t => {
      const amt = Number(t.amount) || 0;
      if (t.type === 'income') {
        income += amt;
      } else {
        expense += amt;
        if (t.needWant === 'want') {
          wantSpend += amt;
        } else {
          needSpend += amt;
        }
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + amt;
      }
    });

    const netSavings = income - expense;
    const savingsRate = income > 0 ? Math.round((netSavings / income) * 100) : 0;

    // All time balance calculation
    let allTimeBalance = 0;
    transactions.forEach(t => {
      const amt = Number(t.amount) || 0;
      if (t.type === 'income') allTimeBalance += amt;
      else allTimeBalance -= amt;
    });

    // Total monthly budgeted
    const totalBudgeted = Object.values(budgets).reduce((sum, b) => sum + (Number(b) || 0), 0);
    const overallBudgetRemaining = Math.max(0, totalBudgeted - expense);
    const budgetUsagePercent = totalBudgeted > 0 ? Math.round((expense / totalBudgeted) * 100) : 0;

    // Resisted Impulse Savings
    const impulseSavedTotal = impulseItems
      .filter(item => item.status === 'resisted')
      .reduce((sum, item) => sum + (Number(item.price) || 0), 0);

    return {
      monthlyIncome: income,
      monthlyExpense: expense,
      netSavings,
      savingsRate,
      allTimeBalance,
      needSpend,
      wantSpend,
      needPercent: expense > 0 ? Math.round((needSpend / expense) * 100) : 50,
      wantPercent: expense > 0 ? Math.round((wantSpend / expense) * 100) : 50,
      categoryTotals,
      totalBudgeted,
      overallBudgetRemaining,
      budgetUsagePercent,
      impulseSavedTotal,
    };
  }, [currentMonthTransactions, transactions, budgets, impulseItems]);

  // Unique Feature: Smart Daily Allowance
  const smartDailyAllowance = useMemo(() => {
    const daysLeft = getDaysRemainingInMonth();
    const effectiveCeiling = reverseBudget?.enabled
      ? reverseBudget.spendingCeiling
      : metrics.totalBudgeted;

    const remainingToSpend = Math.max(0, effectiveCeiling - metrics.monthlyExpense);
    const dailyAllowance = Math.round(remainingToSpend / daysLeft);

    // Today's spending
    const todayStr = new Date().toISOString().split('T')[0];
    const todaySpent = transactions
      .filter(t => t.type === 'expense' && t.date.startsWith(todayStr))
      .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

    const isOverToday = todaySpent > dailyAllowance;
    const todayRemaining = dailyAllowance - todaySpent;

    return {
      dailyAllowance,
      daysLeft,
      remainingToSpend,
      todaySpent,
      todayRemaining,
      isOverToday,
      effectiveCeiling,
    };
  }, [metrics.totalBudgeted, metrics.monthlyExpense, reverseBudget, transactions]);

  // Unique Feature: Silent Money Leak Detector
  const silentMoneyLeaks = useMemo(() => {
    // 1. Detect recurring subscriptions
    const subscriptions = transactions.filter(t => t.isRecurring && t.type === 'expense');
    const uniqueSubsMap = new Map();
    subscriptions.forEach(s => {
      const key = s.title.toLowerCase().trim();
      if (!uniqueSubsMap.has(key)) {
        uniqueSubsMap.set(key, s);
      }
    });
    const detectedSubs = Array.from(uniqueSubsMap.values());
    const monthlySubsCost = detectedSubs.reduce((sum, s) => sum + Number(s.amount), 0);
    const annualSubsCost = monthlySubsCost * 12;

    // 2. Detect repeated micro-transactions (< ₹250 or equivalent)
    const microThreshold = settings.currency === 'INR' ? 250 : 5;
    const microTxs = currentMonthTransactions.filter(t => t.type === 'expense' && Number(t.amount) <= microThreshold);
    const microTotal = microTxs.reduce((sum, t) => sum + Number(t.amount), 0);
    const microCount = microTxs.length;

    // 3. High frequency merchants / repeated patterns
    const merchantCount = {};
    currentMonthTransactions.forEach(t => {
      if (t.type === 'expense') {
        const key = t.title.split(' ')[0].toLowerCase();
        merchantCount[key] = (merchantCount[key] || 0) + 1;
      }
    });

    return {
      subscriptions: detectedSubs,
      monthlySubsCost,
      annualSubsCost,
      microTxs,
      microTotal,
      microCount,
      annualMicroEstimate: microTotal * 12,
      totalPotentialAnnualSavings: annualSubsCost + (microTotal * 6), // 50% cut in micro spends + subs review
    };
  }, [transactions, currentMonthTransactions, settings.currency]);

  // ACTIONS

  // 1. Transactions CRUD
  const addTransaction = useCallback((tx) => {
    const newTx = {
      ...tx,
      id: tx.id || `tx-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      amount: Number(tx.amount) || 0,
      date: tx.date || new Date().toISOString(),
      tags: tx.tags || [],
    };

    setTransactions(prev => [newTx, ...prev]);
    showToast({
      title: 'Transaction Added',
      message: `${newTx.title} (${newTx.type === 'income' ? '+' : '-'}₹${newTx.amount}) recorded successfully`,
      type: 'success',
    });

    // Check if budget exceeded for category
    if (newTx.type === 'expense') {
      const catBudget = budgets[newTx.category] || 0;
      if (catBudget > 0) {
        const newCatTotal = (metrics.categoryTotals[newTx.category] || 0) + newTx.amount;
        if (newCatTotal > catBudget) {
          showToast({
            title: 'Budget Alert!',
            message: `You have exceeded the monthly budget for ${newTx.category}!`,
            type: 'warning',
            duration: 5000,
          });
        }
      }
    }
  }, [budgets, metrics.categoryTotals, showToast]);

  const updateTransaction = useCallback((updatedTx) => {
    setTransactions(prev => prev.map(t => (t.id === updatedTx.id ? { ...updatedTx, amount: Number(updatedTx.amount) } : t)));
    showToast({
      title: 'Transaction Updated',
      message: 'Changes saved successfully',
      type: 'success',
    });
  }, [showToast]);

  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    showToast({
      title: 'Transaction Deleted',
      message: 'Transaction removed from records',
      type: 'info',
    });
  }, [showToast]);

  // 2. Budget Updates
  const updateBudget = useCallback((category, amount) => {
    const numAmt = Math.max(0, Number(amount) || 0);
    setBudgets(prev => ({
      ...prev,
      [category]: numAmt,
    }));
    showToast({
      title: 'Budget Updated',
      message: `Limit for ${category} updated to ₹${numAmt.toLocaleString('en-IN')}`,
      type: 'success',
    });
  }, [showToast]);

  const resetAllBudgets = useCallback((newBudgets) => {
    setBudgets(newBudgets);
    showToast({
      title: 'Budgets Adjusted',
      message: 'Category allocations saved',
      type: 'success',
    });
  }, [showToast]);

  // 3. Savings Goals CRUD & Deposits
  const addGoal = useCallback((goal) => {
    const newGoal = {
      ...goal,
      id: goal.id || `goal-${Date.now()}`,
      targetAmount: Number(goal.targetAmount) || 0,
      currentAmount: Number(goal.currentAmount) || 0,
    };
    setGoals(prev => [...prev, newGoal]);
    showToast({
      title: 'Savings Goal Created',
      message: `Target ₹${newGoal.targetAmount.toLocaleString('en-IN')} for ${newGoal.title}`,
      type: 'success',
    });
  }, [showToast]);

  const updateGoal = useCallback((updatedGoal) => {
    setGoals(prev => prev.map(g => (g.id === updatedGoal.id ? {
      ...updatedGoal,
      targetAmount: Number(updatedGoal.targetAmount) || 0,
      currentAmount: Number(updatedGoal.currentAmount) || 0,
    } : g)));
    showToast({
      title: 'Goal Updated',
      message: 'Savings goal parameters updated',
      type: 'success',
    });
  }, [showToast]);

  const deleteGoal = useCallback((id) => {
    setGoals(prev => prev.filter(g => g.id !== id));
    showToast({
      title: 'Goal Removed',
      message: 'Savings goal has been removed',
      type: 'info',
    });
  }, [showToast]);

  const depositToGoal = useCallback((goalId, amount) => {
    const numAmt = Number(amount) || 0;
    if (numAmt <= 0) return;

    setGoals(prev => prev.map(g => {
      if (g.id === goalId) {
        const nextAmount = g.currentAmount + numAmt;
        const reachedTarget = nextAmount >= g.targetAmount && g.currentAmount < g.targetAmount;
        if (reachedTarget) {
          confetti({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.6 },
          });
          sounds.playSuccess();
        } else {
          sounds.playCoin();
        }
        return { ...g, currentAmount: nextAmount };
      }
      return g;
    }));

    showToast({
      title: 'Saved to Goal!',
      message: `Deposited ₹${numAmt.toLocaleString('en-IN')} to your savings target`,
      type: 'success',
    });
  }, [showToast]);

  const withdrawFromGoal = useCallback((goalId, amount) => {
    const numAmt = Number(amount) || 0;
    if (numAmt <= 0) return;

    setGoals(prev => prev.map(g => {
      if (g.id === goalId) {
        const nextAmount = Math.max(0, g.currentAmount - numAmt);
        return { ...g, currentAmount: nextAmount };
      }
      return g;
    }));

    showToast({
      title: 'Goal Withdrawal',
      message: `Withdrew ₹${numAmt.toLocaleString('en-IN')} from target`,
      type: 'info',
    });
  }, [showToast]);

  // 4. Unique Feature: Impulse Purchase Actions
  const addImpulseItem = useCallback((item) => {
    const newItem = {
      ...item,
      id: `impulse-${Date.now()}`,
      price: Number(item.price) || 0,
      createdAt: new Date().toISOString(),
      status: 'waiting',
      cooldownHours: 24,
    };
    setImpulseItems(prev => [newItem, ...prev]);
    showToast({
      title: '24-Hour Timer Started ⏳',
      message: `Cooling off on "${newItem.title}". Check back in 24 hours!`,
      type: 'info',
    });
  }, [showToast]);

  const decideImpulseItem = useCallback((id, decision) => {
    const item = impulseItems.find(i => i.id === id);
    if (!item) return;

    if (decision === 'resist') {
      setImpulseItems(prev => prev.map(i => i.id === id ? {
        ...i,
        status: 'resisted',
        savedAt: new Date().toISOString()
      } : i));

      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
      });
      sounds.playSuccess();

      showToast({
        title: 'Impulse Resisted! 🎉',
        message: `You just saved ₹${Number(item.price).toLocaleString('en-IN')}! Added to your savings trophy!`,
        type: 'success',
      });
    } else if (decision === 'buy') {
      setImpulseItems(prev => prev.map(i => i.id === id ? {
        ...i,
        status: 'purchased',
        purchasedAt: new Date().toISOString()
      } : i));

      // Add to real transactions
      addTransaction({
        title: item.title,
        amount: item.price,
        type: 'expense',
        category: item.category || 'shopping',
        needWant: 'want',
        date: new Date().toISOString(),
        note: `Considered purchase after 24hr cooldown. (Reason: ${item.reason || 'None'})`,
        tags: ['considered-impulse'],
      });
    } else if (decision === 'delete') {
      setImpulseItems(prev => prev.filter(i => i.id !== id));
      showToast({
        title: 'Item Removed',
        message: 'Impulse entry discarded',
        type: 'info',
      });
    }
  }, [impulseItems, addTransaction, showToast]);

  // 5. Unique Feature: Reverse Budget Challenge
  const updateReverseBudgetConfig = useCallback((config) => {
    const income = Number(config.monthlyIncome) || 0;
    const rate = Number(config.targetSavingsRate) || 0;
    const targetSavingsAmount = Math.round((income * rate) / 100);
    const spendingCeiling = Math.max(0, income - targetSavingsAmount);

    const updated = {
      ...config,
      monthlyIncome: income,
      targetSavingsRate: rate,
      targetSavingsAmount,
      spendingCeiling,
    };
    setReverseBudget(updated);
    showToast({
      title: 'Reverse Budget Updated',
      message: `Savings Target: ${rate}% (₹${targetSavingsAmount.toLocaleString('en-IN')}) | Spending Cap: ₹${spendingCeiling.toLocaleString('en-IN')}`,
      type: 'success',
    });
  }, [showToast]);

  // 6. Unique Feature: No-Spend Challenge Actions
  const toggleChallengeDay = useCallback((challengeId, dayNumber, passed, note = '') => {
    setChallenges(prev => prev.map(ch => {
      if (ch.id === challengeId) {
        const existingIdx = ch.checkIns.findIndex(c => c.day === dayNumber);
        let updatedCheckIns = [...ch.checkIns];

        if (existingIdx >= 0) {
          updatedCheckIns[existingIdx] = { ...updatedCheckIns[existingIdx], passed, note };
        } else {
          updatedCheckIns.push({
            day: dayNumber,
            date: new Date().toISOString().split('T')[0],
            passed,
            note
          });
        }

        // Calculate consecutive streak
        let streak = 0;
        updatedCheckIns.sort((a, b) => a.day - b.day);
        for (const ci of updatedCheckIns) {
          if (ci.passed) streak += 1;
          else streak = 0;
        }

        const isCompleted = streak >= ch.durationDays;
        if (isCompleted && ch.status !== 'completed') {
          confetti({
            particleCount: 150,
            spread: 90,
            origin: { y: 0.5 },
          });
          sounds.playSuccess();
          showToast({
            title: `Challenge Mastered! 🏆`,
            message: `You conquered "${ch.title}"! Badge Unlocked: ${ch.rewardBadge}`,
            type: 'success',
            duration: 6000,
          });
        }

        return {
          ...ch,
          checkIns: updatedCheckIns,
          streak,
          status: isCompleted ? 'completed' : 'active',
          currentDay: Math.min(ch.durationDays, Math.max(ch.currentDay, dayNumber + 1)),
        };
      }
      return ch;
    }));
  }, [showToast]);

  const addChallenge = useCallback((challenge) => {
    const newCh = {
      ...challenge,
      id: `chal-${Date.now()}`,
      status: 'active',
      currentDay: 1,
      streak: 0,
      checkIns: [],
      startDate: new Date().toISOString(),
    };
    setChallenges(prev => [newCh, ...prev]);
    showToast({
      title: 'Challenge Started!',
      message: `You've engaged: ${newCh.title}. Stay disciplined!`,
      type: 'success',
    });
  }, [showToast]);

  // 7. Data Reset and Fresh Start
  const resetToSampleData = useCallback(() => {
    const freshSample = getInitialSampleData();
    setTransactions(freshSample.transactions);
    setBudgets(freshSample.budgets);
    setGoals(freshSample.goals);
    setImpulseItems(freshSample.impulseItems);
    setReverseBudget(freshSample.reverseBudget);
    setChallenges(freshSample.challenges);
    setSettings(freshSample.settings);
    showToast({
      title: 'Sample Data Restored',
      message: 'Pennywise reloaded with complete realistic demonstration data.',
      type: 'success',
    });
  }, [showToast]);

  const startFresh = useCallback(() => {
    const cleanBudgets = {
      food: 10000,
      shopping: 5000,
      travel: 4000,
      education: 3000,
      bills: 20000,
      entertainment: 3000,
      health: 3000,
      investments: 20000,
      other: 2000,
    };
    setTransactions([]);
    setBudgets(cleanBudgets);
    setGoals([]);
    setImpulseItems([]);
    setReverseBudget({
      enabled: true,
      monthlyIncome: 100000,
      targetSavingsRate: 30,
      targetSavingsAmount: 30000,
      spendingCeiling: 70000,
    });
    setChallenges([]);
    showToast({
      title: 'Fresh Slate Started',
      message: 'All mock data cleared. Ready for your actual financial journey!',
      type: 'info',
    });
  }, [showToast]);

  // 8. Backup & CSV Export / Import
  const exportBackupJSON = useCallback(() => {
    const state = {
      transactions,
      budgets,
      goals,
      impulseItems,
      reverseBudget,
      challenges,
      settings,
      exportedAt: new Date().toISOString(),
      version: '1.0.0',
    };
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(state, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `pennywise_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast({
      title: 'Backup Exported',
      message: 'Full financial records downloaded as JSON',
      type: 'success',
    });
  }, [transactions, budgets, goals, impulseItems, reverseBudget, challenges, settings, showToast]);

  const exportTransactionsCSV = useCallback(() => {
    const headers = ['ID', 'Date', 'Title', 'Type', 'Category', 'Need or Want', 'Amount', 'Recurring', 'Tags', 'Note'];
    const rows = transactions.map(t => [
      `"${t.id}"`,
      `"${t.date}"`,
      `"${(t.title || '').replace(/"/g, '""')}"`,
      `"${t.type}"`,
      `"${t.category}"`,
      `"${t.needWant || 'need'}"`,
      t.amount,
      t.isRecurring ? 'Yes' : 'No',
      `"${(t.tags || []).join(', ')}"`,
      `"${(t.note || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `pennywise_transactions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast({
      title: 'CSV Report Downloaded',
      message: 'Transactions exported successfully',
      type: 'success',
    });
  }, [transactions, showToast]);

  return (
    <FinanceContext.Provider
      value={{
        // State
        transactions,
        budgets,
        goals,
        impulseItems,
        reverseBudget,
        challenges,
        settings,
        toasts,
        // Metrics
        metrics,
        smartDailyAllowance,
        silentMoneyLeaks,
        // Actions
        addTransaction,
        updateTransaction,
        deleteTransaction,
        updateBudget,
        resetAllBudgets,
        addGoal,
        updateGoal,
        deleteGoal,
        depositToGoal,
        withdrawFromGoal,
        addImpulseItem,
        decideImpulseItem,
        updateReverseBudgetConfig,
        toggleChallengeDay,
        addChallenge,
        setSettings,
        resetToSampleData,
        startFresh,
        exportBackupJSON,
        exportTransactionsCSV,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
}
