import React, { useState } from 'react';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { MobileNav } from './components/layout/MobileNav';
import { ToastContainer } from './components/common/ToastContainer';

// View Pages
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { TransactionsList } from './components/transactions/TransactionsList';
import { BudgetPlanner } from './components/budget/BudgetPlanner';
import { SavingsGoals } from './components/savings/SavingsGoals';
import { UniqueFeaturesHub } from './components/unique/UniqueFeaturesHub';
import { MoneyInsightsHub } from './components/insights/MoneyInsightsHub';

// Modals
import { TransactionModal } from './components/transactions/TransactionModal';
import { SettingsModal } from './components/settings/SettingsModal';

function MainApp() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Global modals
  const [isAddTxModalOpen, setIsAddTxModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isImpulseModalOpen, setIsImpulseModalOpen] = useState(false);

  const handleOpenAddTx = () => {
    setEditingTransaction(null);
    setIsAddTxModalOpen(true);
  };

  const handleEditTx = (tx) => {
    setEditingTransaction(tx);
    setIsAddTxModalOpen(true);
  };

  const handleOpenAddImpulse = () => {
    setIsImpulseModalOpen(true);
  };

  return (
    <div className="min-h-screen flex bg-cream-50 dark:bg-navy-950 text-navy-950 dark:text-cream-50 transition-colors duration-200">
      {/* Desktop Sidebar */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        onOpenAddTx={handleOpenAddTx}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <Topbar
          currentTab={currentTab}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onOpenAddTx={handleOpenAddTx}
          onOpenAddImpulse={handleOpenAddImpulse}
          onOpenSettings={() => setIsSettingsModalOpen(true)}
        />

        {/* Tab View Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {currentTab === 'dashboard' && (
            <DashboardOverview
              onNavigateTab={setCurrentTab}
              onOpenAddTx={handleOpenAddTx}
              onOpenAddImpulse={handleOpenAddImpulse}
            />
          )}

          {currentTab === 'transactions' && (
            <TransactionsList
              onOpenAddTx={handleOpenAddTx}
              onEditTx={handleEditTx}
            />
          )}

          {currentTab === 'budgets' && (
            <BudgetPlanner />
          )}

          {currentTab === 'goals' && (
            <SavingsGoals />
          )}

          {currentTab === 'unique' && (
            <UniqueFeaturesHub
              onOpenAddImpulse={handleOpenAddImpulse}
              isImpulseModalOpen={isImpulseModalOpen}
              onCloseImpulseModal={() => setIsImpulseModalOpen(false)}
            />
          )}

          {currentTab === 'insights' && (
            <MoneyInsightsHub />
          )}
        </main>

        {/* Mobile Navigation & Slide-over Drawer */}
        <MobileNav
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          onOpenSettings={() => setIsSettingsModalOpen(true)}
          onOpenAddTx={handleOpenAddTx}
        />
      </div>

      {/* Global Modals */}
      <TransactionModal
        isOpen={isAddTxModalOpen}
        onClose={() => {
          setIsAddTxModalOpen(false);
          setEditingTransaction(null);
        }}
        editingTransaction={editingTransaction}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
      />

      {/* Toast Notification Layer */}
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <FinanceProvider>
      <MainApp />
    </FinanceProvider>
  );
}
