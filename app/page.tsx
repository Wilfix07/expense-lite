'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Category, Expense, ExpenseFormData } from '@/types/expense';
import {
  loadExpenses,
  saveExpenses,
  resetExpensesToSeed,
  clearAllExpenses,
} from '@/lib/storage';
import {
  getCurrentMonthString,
  exportExpensesToCSV,
  formatMonthDisplay,
} from '@/lib/utils';
import { Header } from '@/components/Header';
import { MonthPicker } from '@/components/MonthPicker';
import { ExpenseSummary } from '@/components/ExpenseSummary';
import { CategoryBreakdown } from '@/components/CategoryBreakdown';
import { ExpenseList } from '@/components/ExpenseList';
import { ExpenseModal } from '@/components/ExpenseModal';
import { ConfirmDialog } from '@/components/ConfirmDialog';

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<string>(getCurrentMonthString());
  const [selectedCategory, setSelectedCategory] = useState<Category | 'ALL'>('ALL');

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  
  // Confirmation Dialog States
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isConfirmClear, setIsConfirmClear] = useState(false);
  const [isConfirmReset, setIsConfirmReset] = useState(false);

  // Load expenses on client mount to prevent SSR hydration mismatch
  useEffect(() => {
    setIsMounted(true);
    const initialData = loadExpenses();
    setExpenses(initialData);
  }, []);

  // Save to localStorage whenever expenses change (only after initial hydration)
  const updateExpenses = (newExpenses: Expense[]) => {
    setExpenses(newExpenses);
    saveExpenses(newExpenses);
  };

  // Filter expenses strictly by selected month (YYYY-MM)
  const monthExpenses = useMemo(() => {
    return expenses.filter((exp) => exp.date.startsWith(selectedMonth));
  }, [expenses, selectedMonth]);

  // Selected Month Total Amount
  const monthlyTotal = useMemo(() => {
    return monthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  }, [monthExpenses]);

  // Handlers for Add / Edit
  const handleOpenAddModal = () => {
    setEditingExpense(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (expense: Expense) => {
    setEditingExpense(expense);
    setIsModalOpen(true);
  };

  const handleSaveExpense = (formData: ExpenseFormData) => {
    if (editingExpense) {
      // Edit existing expense
      const updated = expenses.map((exp) =>
        exp.id === editingExpense.id ? { ...exp, ...formData } : exp
      );
      updateExpenses(updated);
    } else {
      // Add new expense
      const newExpense: Expense = {
        id: 'exp-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
        ...formData,
        createdAt: Date.now(),
      };
      updateExpenses([newExpense, ...expenses]);
    }
  };

  // Handlers for Delete
  const handleDeleteConfirm = () => {
    if (deletingId) {
      const updated = expenses.filter((e) => e.id !== deletingId);
      updateExpenses(updated);
      setDeletingId(null);
    }
  };

  // Handler for CSV Export
  const handleExportCSV = () => {
    if (monthExpenses.length === 0) {
      alert(`No expenses recorded for ${formatMonthDisplay(selectedMonth)} to export.`);
      return;
    }
    exportExpensesToCSV(monthExpenses, selectedMonth);
  };

  // Handlers for Seed / Clear
  const handleResetSeedData = () => {
    const seeded = resetExpensesToSeed();
    setExpenses(seeded);
    setSelectedCategory('ALL');
  };

  const handleClearAllData = () => {
    const cleared = clearAllExpenses();
    setExpenses(cleared);
    setSelectedCategory('ALL');
  };

  // Prevent render before client hydration to avoid mismatch
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-medium">Loading ExpenseLite...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-emerald-500 selection:text-slate-950">
      {/* Top Header */}
      <Header
        onOpenAddModal={handleOpenAddModal}
        onExportCSV={handleExportCSV}
        onResetSeed={() => setIsConfirmReset(true)}
        onClearAll={() => setIsConfirmClear(true)}
        monthlyTotal={monthlyTotal}
        filteredCount={monthExpenses.length}
        currentMonthName={formatMonthDisplay(selectedMonth)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Month Selector Bar */}
        <MonthPicker
          selectedMonth={selectedMonth}
          onMonthChange={setSelectedMonth}
        />

        {/* Dashboard Statistics Summary */}
        <ExpenseSummary
          expenses={monthExpenses}
          selectedMonth={selectedMonth}
        />

        {/* Split View: Category Breakdown & Expense List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Category Breakdown (4 cols on lg screens) */}
          <div className="lg:col-span-4 h-full">
            <CategoryBreakdown
              expenses={monthExpenses}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </div>

          {/* Expense List (8 cols on lg screens) */}
          <div className="lg:col-span-8">
            <ExpenseList
              expenses={monthExpenses}
              selectedMonth={selectedMonth}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onEditExpense={handleOpenEditModal}
              onDeleteExpense={(id) => setDeletingId(id)}
              onOpenAddModal={handleOpenAddModal}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-white/5 py-6 text-center text-xs text-slate-500 glass-panel">
        <p>
          ExpenseLite &bull; Client-side localStorage persistence &bull; Local key:{' '}
          <code className="text-emerald-400 font-mono">expense-lite-v1</code>
        </p>
      </footer>

      {/* Modals & Dialogs */}
      <ExpenseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSaveExpense}
        initialData={editingExpense}
        defaultMonthStr={selectedMonth}
      />

      {/* Delete Expense Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deletingId)}
        title="Delete Expense"
        message="Are you sure you want to delete this expense? This action cannot be undone."
        confirmLabel="Delete Expense"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingId(null)}
      />

      {/* Reset Seed Data Confirmation */}
      <ConfirmDialog
        isOpen={isConfirmReset}
        title="Reset Sample Expenses?"
        message="This will overwrite your local storage with initial sample expenses. Are you sure?"
        confirmLabel="Reset to Sample Data"
        onConfirm={handleResetSeedData}
        onCancel={() => setIsConfirmReset(false)}
      />

      {/* Clear All Data Confirmation */}
      <ConfirmDialog
        isOpen={isConfirmClear}
        title="Clear All Expenses?"
        message="This will erase all stored expenses from your browser. Are you sure?"
        confirmLabel="Clear All Data"
        onConfirm={handleClearAllData}
        onCancel={() => setIsConfirmClear(false)}
      />
    </div>
  );
}
