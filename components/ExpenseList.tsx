'use client';

import React, { useState } from 'react';
import { Category, Expense } from '@/types/expense';
import { CATEGORY_META, CATEGORIES } from '@/lib/constants';
import { formatCurrency, formatDateDisplay, formatMonthDisplay } from '@/lib/utils';
import { Search, Edit3, Trash2, Plus, Filter, AlertCircle, Calendar } from 'lucide-react';

interface ExpenseListProps {
  expenses: Expense[];
  selectedMonth: string;
  selectedCategory: Category | 'ALL';
  onSelectCategory: (category: Category | 'ALL') => void;
  onEditExpense: (expense: Expense) => void;
  onDeleteExpense: (expenseId: string) => void;
  onOpenAddModal: () => void;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({
  expenses,
  selectedMonth,
  selectedCategory,
  onSelectCategory,
  onEditExpense,
  onDeleteExpense,
  onOpenAddModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter expenses by search query and category filter
  const filteredExpenses = expenses.filter((exp) => {
    const matchesSearch = exp.description
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'ALL' || exp.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Sort expenses by date descending
  const sortedExpenses = [...filteredExpenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="rounded-3xl p-6 glass-card border border-white/5 space-y-5">
      {/* List Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
            <span>Expenses</span>
            <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              {sortedExpenses.length}
            </span>
          </h3>
          <p className="text-xs text-slate-400">
            Transactions logged for {formatMonthDisplay(selectedMonth)}
          </p>
        </div>

        {/* Search & Category Filter bar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search Input */}
          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-900/80 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none transition-all"
            />
          </div>

          {/* Category Selector Dropdown */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) =>
                onSelectCategory(e.target.value as Category | 'ALL')
              }
              className="px-3 py-1.5 text-xs bg-slate-900/80 border border-slate-800 rounded-xl text-slate-300 font-medium focus:border-emerald-500 focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Expenses Table / Cards */}
      {sortedExpenses.length === 0 ? (
        <div className="py-12 px-4 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-slate-400 mb-3">
            {expenses.length === 0 ? (
              <Calendar className="w-6 h-6 text-slate-400" />
            ) : (
              <AlertCircle className="w-6 h-6 text-amber-400" />
            )}
          </div>

          {expenses.length === 0 ? (
            <>
              <h4 className="text-sm font-semibold text-slate-200">
                No expenses in {formatMonthDisplay(selectedMonth)}
              </h4>
              <p className="text-xs text-slate-400 max-w-sm mt-1 mb-4">
                You haven&apos;t added any expenses for this month yet. Start tracking your budget today!
              </p>
              <button
                onClick={onOpenAddModal}
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-all cursor-pointer shadow-lg shadow-emerald-950/40"
              >
                <Plus className="w-4 h-4" />
                <span>Add Expense for {formatMonthDisplay(selectedMonth)}</span>
              </button>
            </>
          ) : (
            <>
              <h4 className="text-sm font-semibold text-slate-200">
                No matching transactions found
              </h4>
              <p className="text-xs text-slate-400 max-w-sm mt-1 mb-4">
                No expenses matched your filter criteria (&quot;{searchQuery || selectedCategory}&quot;).
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  onSelectCategory('ALL');
                }}
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-xl transition-all cursor-pointer"
              >
                <Filter className="w-3.5 h-3.5 text-emerald-400" />
                <span>Reset Filters</span>
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {/* Desktop Table Header */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 border-b border-white/5">
            <div className="col-span-3">Date</div>
            <div className="col-span-4">Description</div>
            <div className="col-span-3">Category</div>
            <div className="col-span-2 text-right">Amount</div>
          </div>

          {/* List items */}
          {sortedExpenses.map((expense) => {
            const meta = CATEGORY_META[expense.category];
            const CategoryIcon = meta.icon;

            return (
              <div
                key={expense.id}
                className="group relative p-3 md:px-4 rounded-2xl bg-slate-900/40 hover:bg-slate-800/60 border border-white/5 hover:border-slate-700/60 transition-all flex flex-col md:grid md:grid-cols-12 gap-3 md:gap-4 md:items-center"
              >
                {/* Date */}
                <div className="md:col-span-3 text-xs text-slate-400 flex items-center justify-between md:justify-start gap-2">
                  <span className="font-medium text-slate-300">
                    {formatDateDisplay(expense.date)}
                  </span>
                  {/* Category Badge for mobile */}
                  <span
                    className={`md:hidden px-2 py-0.5 text-[10px] font-semibold rounded-full border ${meta.bgColor} ${meta.borderColor} flex items-center gap-1`}
                  >
                    <CategoryIcon className="w-3 h-3" />
                    {expense.category}
                  </span>
                </div>

                {/* Description */}
                <div className="md:col-span-4 text-sm font-semibold text-slate-100 group-hover:text-white transition-colors truncate">
                  {expense.description}
                </div>

                {/* Category Badge for Desktop */}
                <div className="hidden md:block md:col-span-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border ${meta.bgColor} ${meta.borderColor}`}
                  >
                    <CategoryIcon className="w-3.5 h-3.5" />
                    {expense.category}
                  </span>
                </div>

                {/* Amount & Actions */}
                <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t md:border-t-0 border-white/5">
                  <span className="text-base md:text-sm font-bold text-emerald-400">
                    {formatCurrency(expense.amount)}
                  </span>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onEditExpense(expense)}
                      className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-700/60 rounded-lg transition-colors cursor-pointer"
                      title="Edit Expense"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteExpense(expense.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer"
                      title="Delete Expense"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
