export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  paidBy: string;
  splitBetween: string[];
  splitAmounts: Record<string, number>;
  date: Date;
  settled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Friend {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  balance: number; // positive = they owe you, negative = you owe them
  createdAt: Date;
}

export interface Settlement {
  id: string;
  fromId: string;
  toId: string;
  amount: number;
  date: Date;
  description?: string;
}

export interface AppState {
  expenses: Expense[];
  friends: Friend[];
  settlements: Settlement[];
  currentUser: string;
  theme: 'light' | 'dark';
}

export interface Balance {
  friendId: string;
  friendName: string;
  amount: number; // positive = they owe you, negative = you owe them
}

export const CATEGORIES = [
  { id: 'food', name: 'Food & Dining', icon: '🍕', color: 'from-orange-500 to-red-500' },
  { id: 'transport', name: 'Transportation', icon: '🚗', color: 'from-blue-500 to-cyan-500' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: 'from-purple-500 to-pink-500' },
  { id: 'shopping', name: 'Shopping', icon: '🛍️', color: 'from-pink-500 to-rose-500' },
  { id: 'utilities', name: 'Utilities', icon: '⚡', color: 'from-yellow-500 to-orange-500' },
  { id: 'health', name: 'Health & Fitness', icon: '🏥', color: 'from-green-500 to-emerald-500' },
  { id: 'travel', name: 'Travel', icon: '✈️', color: 'from-indigo-500 to-blue-500' },
  { id: 'other', name: 'Other', icon: '📝', color: 'from-gray-500 to-slate-500' },
] as const;

export type CategoryId = typeof CATEGORIES[number]['id'];