import { Category, Expense } from '@/types/expense';
import {
  Utensils,
  Car,
  Home,
  Zap,
  Film,
  ShoppingBag,
  HeartPulse,
  MoreHorizontal,
  LucideIcon,
} from 'lucide-react';

export const STORAGE_KEY = 'expense-lite-v1';

export const CATEGORIES: Category[] = [
  'Food',
  'Transport',
  'Housing',
  'Utilities',
  'Entertainment',
  'Shopping',
  'Health',
  'Other',
];

export interface CategoryMeta {
  name: Category;
  icon: LucideIcon;
  color: string; // Tailwind color class for text/icon
  bgColor: string; // Tailwind bg class for badge
  borderColor: string; // Tailwind border class
  barColor: string; // CSS or Tailwind color class for progress bar
}

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  Food: {
    name: 'Food',
    icon: Utensils,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-950/40 text-emerald-300 border-emerald-800/50',
    borderColor: 'border-emerald-500/20',
    barColor: 'from-emerald-500 to-teal-400',
  },
  Transport: {
    name: 'Transport',
    icon: Car,
    color: 'text-sky-400',
    bgColor: 'bg-sky-950/40 text-sky-300 border-sky-800/50',
    borderColor: 'border-sky-500/20',
    barColor: 'from-sky-500 to-blue-400',
  },
  Housing: {
    name: 'Housing',
    icon: Home,
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-950/40 text-indigo-300 border-indigo-800/50',
    borderColor: 'border-indigo-500/20',
    barColor: 'from-indigo-500 to-violet-400',
  },
  Utilities: {
    name: 'Utilities',
    icon: Zap,
    color: 'text-amber-400',
    bgColor: 'bg-amber-950/40 text-amber-300 border-amber-800/50',
    borderColor: 'border-amber-500/20',
    barColor: 'from-amber-500 to-yellow-400',
  },
  Entertainment: {
    name: 'Entertainment',
    icon: Film,
    color: 'text-pink-400',
    bgColor: 'bg-pink-950/40 text-pink-300 border-pink-800/50',
    borderColor: 'border-pink-500/20',
    barColor: 'from-pink-500 to-rose-400',
  },
  Shopping: {
    name: 'Shopping',
    icon: ShoppingBag,
    color: 'text-purple-400',
    bgColor: 'bg-purple-950/40 text-purple-300 border-purple-800/50',
    borderColor: 'border-purple-500/20',
    barColor: 'from-purple-500 to-fuchsia-400',
  },
  Health: {
    name: 'Health',
    icon: HeartPulse,
    color: 'text-rose-400',
    bgColor: 'bg-rose-950/40 text-rose-300 border-rose-800/50',
    borderColor: 'border-rose-500/20',
    barColor: 'from-rose-500 to-red-400',
  },
  Other: {
    name: 'Other',
    icon: MoreHorizontal,
    color: 'text-slate-400',
    bgColor: 'bg-slate-800/50 text-slate-300 border-slate-700/50',
    borderColor: 'border-slate-600/20',
    barColor: 'from-slate-500 to-gray-400',
  },
};

// Function to generate seed data relative to current date so it always displays nicely in current month
export function getSampleExpenses(): Expense[] {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  
  // Previous month calculation
  const prevMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 15);
  const prevYear = prevMonthDate.getFullYear();
  const prevMonth = String(prevMonthDate.getMonth() + 1).padStart(2, '0');

  return [
    {
      id: 'sample-1',
      description: 'Grocery store - Weekly restock',
      amount: 142.85,
      category: 'Food',
      date: `${year}-${month}-04`,
      createdAt: Date.now() - 86400000 * 5,
    },
    {
      id: 'sample-2',
      description: 'Monthly Apartment Rent',
      amount: 1250.00,
      category: 'Housing',
      date: `${year}-${month}-01`,
      createdAt: Date.now() - 86400000 * 8,
    },
    {
      id: 'sample-3',
      description: 'Gas station fuel refill',
      amount: 52.40,
      category: 'Transport',
      date: `${year}-${month}-08`,
      createdAt: Date.now() - 86400000 * 3,
    },
    {
      id: 'sample-4',
      description: 'High-speed Fiber Internet',
      amount: 79.99,
      category: 'Utilities',
      date: `${year}-${month}-02`,
      createdAt: Date.now() - 86400000 * 7,
    },
    {
      id: 'sample-5',
      description: 'Cinema IMAX tickets & snacks',
      amount: 38.50,
      category: 'Entertainment',
      date: `${year}-${month}-11`,
      createdAt: Date.now() - 86400000 * 1,
    },
    {
      id: 'sample-6',
      description: 'Wireless Headphones',
      amount: 129.99,
      category: 'Shopping',
      date: `${year}-${month}-06`,
      createdAt: Date.now() - 86400000 * 4,
    },
    {
      id: 'sample-7',
      description: 'Vitamin supplements & pharmacy',
      amount: 34.20,
      category: 'Health',
      date: `${year}-${month}-09`,
      createdAt: Date.now() - 86400000 * 2,
    },
    {
      id: 'sample-8',
      description: 'Dinner at Italian Bistro',
      amount: 86.70,
      category: 'Food',
      date: `${year}-${month}-12`,
      createdAt: Date.now(),
    },
    {
      id: 'sample-9',
      description: 'Metro pass - monthly unlimited',
      amount: 95.00,
      category: 'Transport',
      date: `${prevYear}-${prevMonth}-15`,
      createdAt: Date.now() - 86400000 * 30,
    },
  ];
}
