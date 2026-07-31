'use client';

import React from 'react';
import { Expense } from '@/types/expense';
import { formatCurrency, formatMonthDisplay } from '@/lib/utils';
import { DollarSign, Receipt, TrendingUp, Award } from 'lucide-react';

interface ExpenseSummaryProps {
  expenses: Expense[];
  selectedMonth: string;
}

export const ExpenseSummary: React.FC<ExpenseSummaryProps> = ({
  expenses,
  selectedMonth,
}) => {
  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const count = expenses.length;
  const avgAmount = count > 0 ? totalAmount / count : 0;
  
  const maxExpense = expenses.reduce<Expense | null>((max, exp) => {
    if (!max || exp.amount > max.amount) return exp;
    return max;
  }, null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Hero Monthly Total Card */}
      <div className="md:col-span-2 lg:col-span-2 relative overflow-hidden rounded-3xl p-6 glass-panel border border-emerald-500/20 bg-gradient-to-br from-emerald-950/40 via-slate-900/80 to-slate-950/90 shadow-xl shadow-emerald-950/20">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <DollarSign className="w-36 h-36 text-emerald-400" />
        </div>

        <div className="flex items-center gap-2 mb-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
            {formatMonthDisplay(selectedMonth)} Spending
          </span>
        </div>

        <div className="mt-1 flex items-baseline gap-2">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            {formatCurrency(totalAmount)}
          </h2>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-slate-400 border-t border-white/5 pt-3">
          <span className="flex items-center gap-1 text-slate-300">
            <Receipt className="w-3.5 h-3.5 text-emerald-400" />
            {count} {count === 1 ? 'transaction' : 'total transactions'}
          </span>
          {count > 0 && (
            <span className="text-slate-400">
              Avg: <strong className="text-slate-200">{formatCurrency(avgAmount)}</strong> / item
            </span>
          )}
        </div>
      </div>

      {/* Average Transaction Card */}
      <div className="rounded-3xl p-5 glass-card border border-white/5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Average Expense
          </span>
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>

        <div className="my-2">
          <div className="text-2xl font-bold text-slate-100">
            {formatCurrency(avgAmount)}
          </div>
          <p className="text-xs text-slate-400 mt-1">Per transaction average</p>
        </div>

        <div className="text-[11px] text-slate-500 border-t border-white/5 pt-2">
          Based on {count} logged items
        </div>
      </div>

      {/* Highest Single Expense Card */}
      <div className="rounded-3xl p-5 glass-card border border-white/5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Largest Expense
          </span>
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Award className="w-4 h-4" />
          </div>
        </div>

        <div className="my-2">
          <div className="text-2xl font-bold text-slate-100">
            {maxExpense ? formatCurrency(maxExpense.amount) : '$0.00'}
          </div>
          <p className="text-xs text-slate-400 mt-1 truncate">
            {maxExpense ? maxExpense.description : 'No expenses recorded'}
          </p>
        </div>

        <div className="text-[11px] text-slate-500 border-t border-white/5 pt-2 truncate">
          {maxExpense ? `Category: ${maxExpense.category}` : 'N/A'}
        </div>
      </div>
    </div>
  );
};
