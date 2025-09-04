import { AppState } from '../types';

const STORAGE_KEY = 'expense-tracker-data';

export function saveToStorage(state: AppState): void {
  try {
    const serializedState = JSON.stringify(state, (key, value) => {
      if (key === 'date' || key === 'createdAt' || key === 'updatedAt') {
        return value instanceof Date ? value.toISOString() : value;
      }
      return value;
    });
    localStorage.setItem(STORAGE_KEY, serializedState);
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}

export function loadFromStorage(): AppState | null {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (!serializedState) return null;

    const state = JSON.parse(serializedState);
    
    // Convert date strings back to Date objects
    if (state.expenses) {
      state.expenses = state.expenses.map((expense: any) => ({
        ...expense,
        date: new Date(expense.date),
        createdAt: new Date(expense.createdAt),
        updatedAt: new Date(expense.updatedAt),
      }));
    }
    
    if (state.friends) {
      state.friends = state.friends.map((friend: any) => ({
        ...friend,
        createdAt: new Date(friend.createdAt),
      }));
    }
    
    if (state.settlements) {
      state.settlements = state.settlements.map((settlement: any) => ({
        ...settlement,
        date: new Date(settlement.date),
      }));
    }

    return state;
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return null;
  }
}