'use client';

import React from 'react';
import { Wallet, Plus, Download, RefreshCw, Trash2 } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface HeaderProps {
  onOpenAddModal: () => void;
  onExportCSV: () => void;
  onResetSeed: () => void;
  onClearAll: () => void;
  monthlyTotal: number;
  filteredCount: number;
  currentMonthName: string;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenAddModal,
  onExportCSV,
  onResetSeed,
  onClearAll,
  monthlyTotal,
  filteredCount,
  currentMonthName,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-white/10 glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand logo & title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 ring-1 ring-white/20">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-white">
                expense<span className="text-emerald-400 font-extrabold">lite</span>
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
                v1.0
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Minimalist client-side expense tracker
            </p>
          </div>
        </div>

        {/* Quick Month Stat (Mobile & Desktop) */}
        <div className="hidden lg:flex items-center gap-6 px-4 py-1.5 rounded-xl bg-slate-900/60 border border-white/5">
          <div className="text-right">
            <div className="text-xs text-slate-400">{currentMonthName} Total</div>
            <div className="text-base font-bold text-emerald-400">
              {formatCurrency(monthlyTotal)}
            </div>
          </div>
          <div className="h-8 w-px bg-slate-800" />
          <div className="text-left">
            <div className="text-xs text-slate-400">Transactions</div>
            <div className="text-sm font-semibold text-slate-200">{filteredCount} items</div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onExportCSV}
            title="Download CSV for current month"
            className="flex items-center gap-2 px-3 py-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 rounded-xl transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>

          <button
            onClick={onOpenAddModal}
            className="flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 rounded-xl shadow-lg shadow-emerald-600/20 border border-emerald-400/30 transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add Expense</span>
          </button>

          {/* Settings / Reset Dropdown Button */}
          <div className="relative group">
            <button
              className="p-2 text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 rounded-xl border border-slate-700/40 transition-colors"
              title="Data settings"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <div className="absolute right-0 top-full mt-2 w-48 py-2 bg-slate-900 border border-slate-800 rounded-xl shadow-xl hidden group-hover:block z-50 animate-fade-in">
              <button
                onClick={onResetSeed}
                className="w-full px-4 py-2 text-left text-xs text-slate-300 hover:bg-slate-800/80 hover:text-white flex items-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5 text-blue-400" />
                Reset Sample Data
              </button>
              <button
                onClick={onClearAll}
                className="w-full px-4 py-2 text-left text-xs text-rose-400 hover:bg-rose-950/40 flex items-center gap-2"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear All Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
