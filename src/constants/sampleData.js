// Realistic initial sample data for Pennywise
// Dates generated relative to November 2026

export function getInitialSampleData() {
  const currentYear = 2026;
  const currentMonth = 10; // 0-indexed, so 10 = November

  const formatSampleDate = (day, hour = 14, min = 30) => {
    const d = new Date(currentYear, currentMonth, day, hour, min);
    return d.toISOString();
  };

  const initialTransactions = [
    // Income
    {
      id: 'tx-inc-1',
      title: 'Monthly Tech Salary',
      amount: 120000,
      type: 'income',
      category: 'salary',
      needWant: 'need',
      date: formatSampleDate(1, 9, 0),
      note: 'Direct deposit from employer',
      isRecurring: true,
      tags: ['salary', 'direct-deposit'],
    },
    {
      id: 'tx-inc-2',
      title: 'UI/UX Freelance Consulting',
      amount: 25000,
      type: 'income',
      category: 'salary',
      needWant: 'need',
      date: formatSampleDate(15, 17, 30),
      note: 'Milestone 2 payment - Design sprint',
      isRecurring: false,
      tags: ['freelance', 'consulting'],
    },

    // Major Bills (Need)
    {
      id: 'tx-exp-1',
      title: 'Apartment Rent & Maintenance',
      amount: 28000,
      type: 'expense',
      category: 'bills',
      needWant: 'need',
      date: formatSampleDate(2, 10, 0),
      note: '2BHK Koramangala apartment rent',
      isRecurring: true,
      tags: ['fixed-cost', 'housing'],
    },
    {
      id: 'tx-exp-2',
      title: 'Airtel Xstream Fiber Wi-Fi',
      amount: 1199,
      type: 'expense',
      category: 'bills',
      needWant: 'need',
      date: formatSampleDate(4, 11, 20),
      note: 'High-speed broadband auto-debit',
      isRecurring: true,
      tags: ['utility', 'subscription'],
    },
    {
      id: 'tx-exp-3',
      title: 'BESCOM Electricity Bill',
      amount: 2450,
      type: 'expense',
      category: 'bills',
      needWant: 'need',
      date: formatSampleDate(5, 14, 0),
      note: 'Monthly power consumption',
      isRecurring: true,
      tags: ['utility'],
    },

    // Investments (Need/Savings)
    {
      id: 'tx-exp-4',
      title: 'Zerodha Nifty 50 Index SIP',
      amount: 20000,
      type: 'expense',
      category: 'investments',
      needWant: 'need',
      date: formatSampleDate(5, 8, 30),
      note: 'Automated wealth builder SIP',
      isRecurring: true,
      tags: ['sip', 'long-term'],
    },
    {
      id: 'tx-exp-5',
      title: 'Zerodha Midcap Opportunities SIP',
      amount: 10000,
      type: 'expense',
      category: 'investments',
      needWant: 'need',
      date: formatSampleDate(5, 8, 31),
      note: 'High-growth midcap mutual fund',
      isRecurring: true,
      tags: ['sip', 'wealth'],
    },

    // Food & Dining
    {
      id: 'tx-exp-6',
      title: 'Blinkit Monthly Pantry & Groceries',
      amount: 3250,
      type: 'expense',
      category: 'food',
      needWant: 'need',
      date: formatSampleDate(3, 16, 45),
      note: 'Staples, oats, almond milk, veggies',
      isRecurring: false,
      tags: ['groceries'],
    },
    {
      id: 'tx-exp-7',
      title: 'Nature’s Basket Organic Produce',
      amount: 1840,
      type: 'expense',
      category: 'food',
      needWant: 'need',
      date: formatSampleDate(10, 18, 10),
      note: 'Fresh fruits and organic greens',
      isRecurring: false,
      tags: ['groceries'],
    },
    {
      id: 'tx-exp-8',
      title: 'Swiggy Gourmet Dinner',
      amount: 890,
      type: 'expense',
      category: 'food',
      needWant: 'want',
      date: formatSampleDate(7, 21, 15),
      note: 'Artisanal sourdough pizza',
      isRecurring: false,
      tags: ['takeout', 'swiggy'],
    },
    {
      id: 'tx-exp-9',
      title: 'Blue Tokai Roasters Pour-over',
      amount: 260,
      type: 'expense',
      category: 'food',
      needWant: 'want',
      date: formatSampleDate(8, 10, 15),
      note: 'Cold brew & croissant',
      isRecurring: false,
      tags: ['coffee', 'micro-spend'],
    },
    {
      id: 'tx-exp-10',
      title: 'Chaayos Morning Chai & Bun Maska',
      amount: 140,
      type: 'expense',
      category: 'food',
      needWant: 'want',
      date: formatSampleDate(12, 9, 30),
      note: 'Desi chai on commute',
      isRecurring: false,
      tags: ['tea', 'micro-spend'],
    },
    {
      id: 'tx-exp-11',
      title: 'Weekend Social Dinner at Toit',
      amount: 2980,
      type: 'expense',
      category: 'food',
      needWant: 'want',
      date: formatSampleDate(14, 20, 45),
      note: 'Dinner & craft beverages with colleagues',
      isRecurring: false,
      tags: ['weekend', 'dining-out'],
    },

    // Travel & Commute
    {
      id: 'tx-exp-12',
      title: 'Namma Metro Smart Card Recharge',
      amount: 1000,
      type: 'expense',
      category: 'travel',
      needWant: 'need',
      date: formatSampleDate(6, 8, 45),
      note: 'Monthly metro pass top-up',
      isRecurring: true,
      tags: ['metro', 'commute'],
    },
    {
      id: 'tx-exp-13',
      title: 'Uber Premier to Airport',
      amount: 720,
      type: 'expense',
      category: 'travel',
      needWant: 'need',
      date: formatSampleDate(16, 6, 15),
      note: 'Early morning flight commute',
      isRecurring: false,
      tags: ['cab', 'travel'],
    },

    // Shopping
    {
      id: 'tx-exp-14',
      title: 'Zara Autumn Jacket & Chinos',
      amount: 5490,
      type: 'expense',
      category: 'shopping',
      needWant: 'want',
      date: formatSampleDate(9, 15, 30),
      note: 'Seasonal office wear upgrade',
      isRecurring: false,
      tags: ['clothing', 'shopping'],
    },
    {
      id: 'tx-exp-15',
      title: 'Uniqlo Airism Basics',
      amount: 1990,
      type: 'expense',
      category: 'shopping',
      needWant: 'want',
      date: formatSampleDate(17, 19, 0),
      note: 'Innerwear & t-shirts',
      isRecurring: false,
      tags: ['shopping'],
    },

    // Entertainment & Subscriptions (Silent Leaks candidates)
    {
      id: 'tx-exp-16',
      title: 'Netflix Premium 4K UHD',
      amount: 649,
      type: 'expense',
      category: 'entertainment',
      needWant: 'want',
      date: formatSampleDate(3, 12, 0),
      note: 'Monthly recurring subscription',
      isRecurring: true,
      tags: ['subscription', 'entertainment'],
    },
    {
      id: 'tx-exp-17',
      title: 'Spotify Duo Premium',
      amount: 149,
      type: 'expense',
      category: 'entertainment',
      needWant: 'want',
      date: formatSampleDate(8, 12, 0),
      note: 'Music streaming auto-charge',
      isRecurring: true,
      tags: ['subscription', 'music'],
    },
    {
      id: 'tx-exp-18',
      title: 'YouTube Premium Family',
      amount: 189,
      type: 'expense',
      category: 'entertainment',
      needWant: 'want',
      date: formatSampleDate(11, 12, 0),
      note: 'Ad-free streaming subscription',
      isRecurring: true,
      tags: ['subscription', 'video'],
    },
    {
      id: 'tx-exp-19',
      title: 'PVR IMAX Movie Tickets (Dune 3)',
      amount: 1450,
      type: 'expense',
      category: 'entertainment',
      needWant: 'want',
      date: formatSampleDate(15, 18, 0),
      note: 'Weekend IMAX show + popcorn',
      isRecurring: false,
      tags: ['movies', 'weekend'],
    },

    // Health & Wellness
    {
      id: 'tx-exp-20',
      title: 'Cult.fit Elite Monthly Gym',
      amount: 1499,
      type: 'expense',
      category: 'health',
      needWant: 'need',
      date: formatSampleDate(1, 7, 0),
      note: 'Center workout & yoga pass',
      isRecurring: true,
      tags: ['gym', 'health'],
    },
    {
      id: 'tx-exp-21',
      title: 'Apollo Pharmacy Multivitamins & Protein',
      amount: 1850,
      type: 'expense',
      category: 'health',
      needWant: 'need',
      date: formatSampleDate(13, 14, 20),
      note: 'Monthly wellness supplements',
      isRecurring: false,
      tags: ['pharmacy', 'health'],
    },

    // Education
    {
      id: 'tx-exp-22',
      title: 'O’Reilly Learning & Tech Library',
      amount: 2200,
      type: 'expense',
      category: 'education',
      needWant: 'need',
      date: formatSampleDate(4, 15, 0),
      note: 'Annual tech books subscription',
      isRecurring: true,
      tags: ['learning', 'tech'],
    },
    {
      id: 'tx-exp-23',
      title: 'Kindle Book: "The Psychology of Money"',
      amount: 450,
      type: 'expense',
      category: 'education',
      needWant: 'need',
      date: formatSampleDate(12, 22, 10),
      note: 'Finance & investment literature',
      isRecurring: false,
      tags: ['books'],
    },

    // Recent micro spend
    {
      id: 'tx-exp-24',
      title: 'Third Wave Coffee Latte',
      amount: 280,
      type: 'expense',
      category: 'food',
      needWant: 'want',
      date: formatSampleDate(20, 11, 15),
      note: 'Work-from-cafe latte',
      isRecurring: false,
      tags: ['coffee', 'micro-spend'],
    },
    {
      id: 'tx-exp-25',
      title: 'Amazon Prime Video Subscription',
      amount: 299,
      type: 'expense',
      category: 'entertainment',
      needWant: 'want',
      date: formatSampleDate(18, 12, 0),
      note: 'Monthly Prime subscription auto-debit',
      isRecurring: true,
      tags: ['subscription'],
    }
  ];

  const initialBudgets = {
    food: 14000,
    shopping: 10000,
    travel: 5000,
    education: 5000,
    bills: 35000,
    entertainment: 3500, // Notice actual spent is ~₹2,736, close to 78%
    health: 5000,
    investments: 35000,
    other: 3000,
  };

  const initialGoals = [
    {
      id: 'goal-1',
      title: '6-Month Emergency Safety Net',
      category: 'Safety',
      targetAmount: 300000,
      currentAmount: 210000,
      targetDate: '2027-04-30',
      color: '#10B981',
      icon: 'ShieldCheck',
      note: 'Covers 6 months of mandatory living expenses',
    },
    {
      id: 'goal-2',
      title: 'Japan Autumn Cherry Blossom Trip',
      category: 'Travel',
      targetAmount: 180000,
      currentAmount: 115000,
      targetDate: '2027-10-15',
      color: '#EC4899',
      icon: 'Plane',
      note: 'Flights, ryokan stays & bullet train pass',
    },
    {
      id: 'goal-3',
      title: 'MacBook Pro M-Series Max Upgrade',
      category: 'Gadgets',
      targetAmount: 160000,
      currentAmount: 135000,
      targetDate: '2026-12-31',
      color: '#8B5CF6',
      icon: 'Laptop',
      note: 'High-performance machine for work & side projects',
    },
    {
      id: 'goal-4',
      title: 'Electric Vehicle Down Payment',
      category: 'Vehicle',
      targetAmount: 250000,
      currentAmount: 75000,
      targetDate: '2027-08-31',
      color: '#3B82F6',
      icon: 'Zap',
      note: 'Down payment for Nexon EV Long Range',
    }
  ];

  // Unique Feature 1: Impulse Purchase Detector (24-hour waiting list)
  const nowMs = Date.now();
  const initialImpulseItems = [
    {
      id: 'impulse-1',
      title: 'Sony WH-1000XM5 Noise Cancelling Headphones',
      price: 26990,
      category: 'shopping',
      reason: 'Saw a YouTube review, looked slick for flights',
      createdAt: new Date(nowMs - 19 * 60 * 60 * 1000).toISOString(), // 19 hours ago, 5 hours remaining!
      status: 'waiting', // 'waiting' | 'resisted' | 'purchased'
      cooldownHours: 24,
    },
    {
      id: 'impulse-2',
      title: 'Keychron Q1 Pro Wireless Mechanical Keyboard',
      price: 13500,
      category: 'shopping',
      reason: 'Wanted custom switches for desk aesthetic',
      createdAt: new Date(nowMs - 27 * 60 * 60 * 1000).toISOString(), // 27 hours ago -> 24h passed! Ready to decide
      status: 'ready', // ready for evaluation: Buy or Resist!
      cooldownHours: 24,
    },
    {
      id: 'impulse-3',
      title: 'Nike Air Jordan 1 Retro High OG',
      price: 16995,
      category: 'shopping',
      reason: 'Flash drop notification on SNKRS',
      createdAt: new Date(nowMs - 5 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'resisted', // Resisted! Saved money!
      cooldownHours: 24,
      savedAt: new Date(nowMs - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'impulse-4',
      title: 'Nespresso Vertuo Coffee Pod Machine',
      price: 18999,
      category: 'shopping',
      reason: 'Wanted fancy espresso at home',
      createdAt: new Date(nowMs - 12 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'resisted',
      cooldownHours: 24,
      savedAt: new Date(nowMs - 11 * 24 * 60 * 60 * 1000).toISOString(),
    }
  ];

  // Unique Feature 4: Reverse Budget Challenge ("Pay Yourself First")
  const initialReverseBudget = {
    enabled: true,
    monthlyIncome: 145000,
    targetSavingsRate: 35, // 35% savings target
    targetSavingsAmount: 50750,
    spendingCeiling: 94250, // Remaining spending money
  };

  // Unique Feature 6: No-Spend Challenge
  const initialChallenges = [
    {
      id: 'chal-1',
      title: 'Zero-Spend Weekend',
      description: 'Spend ₹0 on non-essentials from Friday evening to Sunday night',
      durationDays: 3,
      currentDay: 2,
      status: 'active',
      startDate: formatSampleDate(21, 0, 0),
      streak: 2,
      checkIns: [
        { day: 1, date: '2026-11-21', passed: true, note: 'Home cooked meals only!' },
        { day: 2, date: '2026-11-22', passed: true, note: 'Park stroll and board games' },
      ],
      rewardBadge: '🛡️ Fortress of Discipline',
    },
    {
      id: 'chal-2',
      title: 'No Eating Out for 7 Days',
      description: 'Cook all meals at home, pack your lunch, avoid Zomato & Swiggy',
      durationDays: 7,
      currentDay: 5,
      status: 'active',
      startDate: formatSampleDate(18, 0, 0),
      streak: 5,
      checkIns: [
        { day: 1, date: '2026-11-18', passed: true },
        { day: 2, date: '2026-11-19', passed: true },
        { day: 3, date: '2026-11-20', passed: true },
        { day: 4, date: '2026-11-21', passed: true },
        { day: 5, date: '2026-11-22', passed: true },
      ],
      rewardBadge: '👨‍🍳 Master Chef Saver',
    },
    {
      id: 'chal-3',
      title: 'No Online Shopping for 14 Days',
      description: 'Delete e-commerce apps or avoid placing any non-essential orders',
      durationDays: 14,
      currentDay: 14,
      status: 'completed',
      startDate: formatSampleDate(1, 0, 0),
      streak: 14,
      checkIns: Array.from({ length: 14 }, (_, i) => ({
        day: i + 1,
        date: `2026-11-${String(i + 1).padStart(2, '0')}`,
        passed: true,
      })),
      rewardBadge: '🏆 Impulse Master',
    }
  ];

  const initialSettings = {
    currency: 'INR',
    theme: 'dark', // default dark mode with deep navy & lavender
    soundEnabled: true,
    userName: 'Vikram Sharma',
    userEmail: 'vikram.sharma@pennywise.app',
    monthlyIncomeTarget: 145000,
    financialPhilosophy: '50/30/20 & Pay Yourself First',
  };

  return {
    transactions: initialTransactions,
    budgets: initialBudgets,
    goals: initialGoals,
    impulseItems: initialImpulseItems,
    reverseBudget: initialReverseBudget,
    challenges: initialChallenges,
    settings: initialSettings,
  };
}
