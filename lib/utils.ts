import { Expense } from '@/types/expense';

/**
 * Format a numeric amount to USD currency string ($X,XXX.XX)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Get current month as YYYY-MM string
 */
export function getCurrentMonthString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

/**
 * Get current date as YYYY-MM-DD string
 */
export function getCurrentDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Formats YYYY-MM string to human readable "Month Year" (e.g., "July 2026")
 */
export function formatMonthDisplay(monthStr: string): string {
  if (!monthStr || !monthStr.includes('-')) return '';
  const [yearStr, monthNumStr] = monthStr.split('-');
  const year = parseInt(yearStr, 10);
  const monthIndex = parseInt(monthNumStr, 10) - 1;
  
  if (isNaN(year) || isNaN(monthIndex)) return monthStr;
  
  const date = new Date(year, monthIndex, 1);
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

/**
 * Formats YYYY-MM-DD to a friendly short date string like "Jul 12, 2026"
 */
export function formatDateDisplay(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  
  const date = new Date(year, month, day);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Add or subtract months from YYYY-MM string
 */
export function shiftMonth(monthStr: string, delta: number): string {
  if (!monthStr || !monthStr.includes('-')) return getCurrentMonthString();
  const [yearStr, monthNumStr] = monthStr.split('-');
  let year = parseInt(yearStr, 10);
  let month = parseInt(monthNumStr, 10) - 1 + delta;

  const date = new Date(year, month, 1);
  const resYear = date.getFullYear();
  const resMonth = String(date.getMonth() + 1).padStart(2, '0');
  return `${resYear}-${resMonth}`;
}

/**
 * Generates and initiates CSV download for a list of expenses
 */
export function exportExpensesToCSV(expenses: Expense[], monthStr: string): void {
  const headers = ['ID', 'Date', 'Description', 'Category', 'Amount (USD)'];
  
  const rows = expenses.map((exp) => {
    // Escape double quotes in description
    const safeDesc = `"${exp.description.replace(/"/g, '""')}"`;
    return [
      exp.id,
      exp.date,
      safeDesc,
      exp.category,
      exp.amount.toFixed(2),
    ].join(',');
  });

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `expense-lite-${monthStr}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
