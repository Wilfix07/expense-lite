import { Expense } from '@/types/expense';
import { STORAGE_KEY, getSampleExpenses } from './constants';

export function loadExpenses(): Expense[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      // First load when key does not exist: Seed sample expenses
      const initialExpenses = getSampleExpenses();
      saveExpenses(initialExpenses);
      return initialExpenses;
    }
    return JSON.parse(raw) as Expense[];
  } catch (error) {
    console.error('Failed to load expenses from localStorage:', error);
    return [];
  }
}

export function saveExpenses(expenses: Expense[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (error) {
    console.error('Failed to save expenses to localStorage:', error);
  }
}

export function resetExpensesToSeed(): Expense[] {
  const initial = getSampleExpenses();
  saveExpenses(initial);
  return initial;
}

export function clearAllExpenses(): Expense[] {
  saveExpenses([]);
  return [];
}
