'use client';

import React from 'react';
import { ChevronLeft, ChevronRight, Calendar, RotateCcw } from 'lucide-react';
import { formatMonthDisplay, shiftMonth, getCurrentMonthString } from '@/lib/utils';

interface MonthPickerProps {
  selectedMonth: string; // YYYY-MM
  onMonthChange: (newMonth: string) => void;
}

export const MonthPicker: React.FC<MonthPickerProps> = ({
  selectedMonth,
  onMonthChange,
}) => {
  const currentMonth = getCurrentMonthString();
  const isCurrentMonth = selectedMonth === currentMonth;

  const handlePrev = () => {
    onMonthChange(shiftMonth(selectedMonth, -1));
  };

  const handleNext = () => {
    onMonthChange(shiftMonth(selectedMonth, 1));
  };

  const handleResetToCurrent = () => {
    onMonthChange(currentMonth);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl glass-card border border-white/5">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
            Filtering Month
          </span>
          <h2 className="text-lg font-bold text-white tracking-tight">
            {formatMonthDisplay(selectedMonth)}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {!isCurrentMonth && (
          <button
            onClick={handleResetToCurrent}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 rounded-xl transition-all"
            title="Reset to current month"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Today</span>
          </button>
        )}

        <div className="flex items-center rounded-xl bg-slate-900/80 p-1 border border-slate-800">
          <button
            onClick={handlePrev}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            title="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Native month picker input overlayed nicely */}
          <div className="relative px-2">
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => e.target.value && onMonthChange(e.target.value)}
              className="bg-transparent text-xs font-semibold text-emerald-400 text-center focus:outline-none cursor-pointer tracking-wide"
            />
          </div>

          <button
            onClick={handleNext}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            title="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
