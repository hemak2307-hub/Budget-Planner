# Pennywise — Spend Smart. Live Better.

> **Competition-Ready, Premium Personal Finance Web Application**  
> Built with React, Vite, Tailwind CSS, Lucide Icons, Recharts, and Web Audio API synthesis.

---

## 💎 Design Philosophy & System

Pennywise is built to feel like a high-growth fintech startup product rather than a generic template.

- **Fintech Color Palette**:
  - Deep Navy (`#060B18`, `#0B1329`, `#142247`)
  - Warm Cream (`#FDFBF7`, `#FAF6ED`, `#F4ECE0`)
  - Electric Lavender (`#8B5CF6`, `#A78BFA`)
  - Subtle Emerald / Sage Green (`#10B981`, `#34D399`)
  - Rose / Coral Accents (`#F43F5E`)
- **Typography**: Plus Jakarta Sans & Outfit font families with clean tabular numbers.
- **Audio & Haptic Feedback**: Tactile Web Audio synthesis (zero-latency, native sound effects for coin drops, goal deposits, budget warnings, and success chimes — fully toggleable).
- **Responsive Layouts**: Seamless transition across laptop (collapsible navigation sidebar), tablet, and mobile (bottom navigation bar + slide-out drawer).
- **Light & Dark Modes**: Fully functional, high-contrast, theme-persisted dark and light modes.

---

## 🚀 7 Proprietary Behavioral Fintech Features

Pennywise goes beyond passive expense tracking with 7 behavioral tools:

1. **Impulse Purchase Detector (24-Hour Rule)**
   - Puts impulse purchases into a live 24-hour cognitive cooldown countdown.
   - Real-time ticking timer (Hours : Minutes : Seconds).
   - "Still want it?" prompt at 24 hours:
     - **Resist & Save!** (Triggers confetti celebration, records into the **Resisted Savings Trophy Wall**, and calculates total money conserved).
     - **Buy & Log Expense** (Automatically logs into the transaction ledger).
2. **What If I Didn't Spend? (Compounding Wealth Simulator)**
   - Tests common spending habits (daily artisanal coffee, weekend delivery, unused subscriptions).
   - Real-time SIP compounding calculator at 10%, 12%, or 15% return rates over 1, 3, 5, 10, and 20 years.
3. **Silent Money Leak Detector**
   - Automatically scans transactions for recurring subscriptions and repetitive micro-transactions (&le; ₹250).
   - Calculates annual leakage and outlines specific subscription pruning recommendations.
4. **Reverse Budget Challenge ("Pay Yourself First")**
   - Inverts traditional budgeting (`Income - Expenses = Savings`) to the wealth-builder formula (`Income - Target Savings = Safe Spending Ceiling`).
   - Tracks actual monthly outflows against this hard ceiling in real-time.
5. **Future Me Calculator**
   - Connects any contemplated expense directly to active savings goals.
   - Calculates exact days/weeks of goal delay.
   - Calculates **"Life Energy Hours"** (hours of your life traded to earn that purchase).
6. **No-Spend Challenge Hub**
   - Sprint challenges: "Zero-Spend Weekend", "No Eating Out for 7 Days", "No Online Shopping for 14 Days", and custom sprints.
   - Interactive daily check-in calendar, streak counter (🔥), and unlockable badges.
7. **Smart Daily Allowance**
   - Dynamically calculates: `(Remaining Budget Pool) / (Days Left in Month)`.
   - Compares today's actual spend against the daily envelope with a real-time health gauge.

---

## 📊 Core Features & Smart Money Insights

- **Interactive Dashboard**:
  - All-time balance, monthly income, monthly expenses, net savings rate.
  - Spending Velocity Area Chart (daily spend vs. cumulative trajectory).
  - Spending Distribution Donut Chart with live toggle between **Category View** and **50/30/20 Need vs Want View**.
- **Transactions Ledger**:
  - Full CRUD operations with form validation.
  - Psychological Need vs Want classification on every expense.
  - Multi-criteria filtering (Type, Category, Need/Want, Sort by date or amount).
  - Search by title, merchant, notes, or tags.
  - One-click **Download CSV Statement**.
- **Category Budget Planner**:
  - Visual progress meters with 80% warning alerts and 100% hard limit alerts.
- **Savings Goals Vault**:
  - Target tracking with milestone badges (Bronze 25%, Silver 50%, Gold 75%, Diamond 100%).
  - Deposit and withdraw modals with confetti celebrations.
- **Your Money Insights**:
  - Real mathematical heuristics (not placeholder text):
    - Burn Rate & Liquidity Runway (months of safety without income).
    - 50/30/20 Rule compliance audit.
    - Weekend Spending Surge Multiplier (% higher spend on Saturdays & Sundays).
    - Largest single outflows.
    - Printable executive monthly financial statement.
- **Data Persistence & Judge Demonstration Tools**:
  - Automatic `localStorage` persistence across all tabs and reloads.
  - Default currency: Indian Rupees (₹), switchable to $, €, £.
  - Preloaded with realistic Indian fintech sample transactions (Salary, Rent, SIPs, Swiggy, Netflix, Cult.fit, etc.).
  - **"Reset to Demo Data"** button in the Topbar and Settings for easy competition review.
  - **"Start Fresh"** option to clear all mock data for personal use.
  - Full JSON backup export and import.

---

## 🛠️ Tech Stack & Scripts

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS + Custom Design System
- **Icons**: Lucide React
- **Charts**: Recharts
- **Celebration Effects**: Canvas Confetti
- **Audio Feedback**: Native Web Audio API synthesis (zero external audio files needed)

```bash
# Start development server
npm run dev

# Production build
npm run build
```
