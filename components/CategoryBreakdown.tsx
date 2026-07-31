'use client';

import React from 'react';
import { Category, Expense } from '@/types/expense';
import { CATEGORY_META, CATEGORIES } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils';
import { PieChart, Filter } from 'lucide-react';

interface CategoryBreakdownProps {
  expenses: Expense[];
  selectedCategory: Category | 'ALL';
  onSelectCategory: (category: Category | 'ALL') => void;
}

export const CategoryBreakdown: React.FC<CategoryBreakdownProps> = ({
  expenses,
  selectedCategory,
  onSelectCategory,
}) => {
  const monthlyTotal = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  // Group amounts by category
  const categoryTotals = CATEGORIES.map((cat) => {
    const catExpenses = expenses.filter((e) => e.category === cat);
    const total = catExpenses.reduce((sum, e) => sum + e.amount, 0);
    const count = catExpenses.length;
    const percentage = monthlyTotal > 0 ? (total / monthlyTotal) * 100 : 0;
    return {
      category: cat,
      meta: CATEGORY_META[cat],
      total,
      count,
      percentage,
    };
  }).sort((a, b) => b.total - a.total); // Sort highest spending category first

  return (
    <div className="rounded-3xl p-6 glass-card border border-white/5 flex flex-col h-full">
      <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <PieChart className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-tight">
              Category Breakdown
            </h3>
            <p className="text-xs text-slate-400">Monthly spending distribution</p>
          </div>
        </div>

        {selectedCategory !== 'ALL' && (
          <button
            onClick={() => onSelectCategory('ALL')}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 text-xs text-slate-300 hover:text-white transition-colors"
          >
            <Filter className="w-3 h-3 text-emerald-400" />
            <span>Clear filter</span>
          </button>
        )}
      </div>

      {monthlyTotal === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-8 text-center text-slate-500">
          <PieChart className="w-10 h-10 stroke-1 mb-2 opacity-40" />
          <p className="text-xs">No expense data for breakdown</p>
        </div>
      ) : (
        <div className="space-y-3 flex-1 overflow-y-auto pr-1">
          {categoryTotals.map(({ category, meta, total, count, percentage }) => {
            const Icon = meta.icon;
            const isSelected = selectedCategory === category;

            return (
              <div
                key={category}
                onClick={() =>
                  onSelectCategory(isSelected ? 'ALL' : category)
                }
                className={`group p-3 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-800/90 border-emerald-500/50 shadow-md shadow-emerald-950/30'
                    : 'bg-slate-900/40 hover:bg-slate-800/50 border-white/5'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`p-1.5 rounded-lg ${meta.bgColor} border ${meta.borderColor}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors">
                      {category}
                    </span>
                    <span className="text-[10px] text-slate-500">
                      ({count} {count === 1 ? 'item' : 'items'})
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-slate-100">
                      {formatCurrency(total)}
                    </span>
                    <span className="text-[10px] text-slate-400 ml-2">
                      {percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${meta.barColor} transition-all duration-500`}
                    style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
