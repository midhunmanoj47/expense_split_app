import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { AppState, Expense, Friend, Settlement } from '../types';
import { saveToStorage, loadFromStorage } from '../utils/storage';
import { generateId } from '../utils/helpers';

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  addExpense: (expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => void;
  addFriend: (friend: Omit<Friend, 'id' | 'createdAt' | 'balance'>) => void;
  updateExpense: (id: string, updates: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;
  deleteFriend: (id: string) => void;
  settleBalance: (fromId: string, toId: string, amount: number, description?: string) => void;
  toggleTheme: () => void;
  loading: boolean;
  error: string | null;
}

type AppAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_STATE'; payload: Partial<AppState> }
  | { type: 'SET_EXPENSES'; payload: Expense[] }
  | { type: 'ADD_EXPENSE'; payload: Expense }
  | { type: 'UPDATE_EXPENSE'; payload: { id: string; expense: Expense } }
  | { type: 'DELETE_EXPENSE'; payload: string }
  | { type: 'SET_FRIENDS'; payload: Friend[] }
  | { type: 'ADD_FRIEND'; payload: Friend }
  | { type: 'DELETE_FRIEND'; payload: string }
  | { type: 'SET_SETTLEMENTS'; payload: Settlement[] }
  | { type: 'ADD_SETTLEMENT'; payload: Settlement }
  | { type: 'TOGGLE_THEME' };

const initialState: AppState = {
  expenses: [],
  friends: [],
  settlements: [],
  currentUser: 'You',
  theme: (localStorage.getItem('theme') as 'light' | 'dark') || 'light',
};

const AppContext = createContext<AppContextType | null>(null);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_STATE':
      return { ...state, ...action.payload };
    case 'SET_EXPENSES':
      return { ...state, expenses: action.payload };
    case 'ADD_EXPENSE':
      return { ...state, expenses: [action.payload, ...state.expenses] };
    case 'UPDATE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.map(expense =>
          expense.id === action.payload.id ? action.payload.expense : expense
        ),
      };
    case 'DELETE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.filter(expense => expense.id !== action.payload),
      };
    case 'SET_FRIENDS':
      return { ...state, friends: action.payload };
    case 'ADD_FRIEND':
      return { ...state, friends: [action.payload, ...state.friends] };
    case 'DELETE_FRIEND':
      return {
        ...state,
        friends: state.friends.filter(friend => friend.id !== action.payload),
      };
    case 'SET_SETTLEMENTS':
      return { ...state, settlements: action.payload };
    case 'ADD_SETTLEMENT':
      return { ...state, settlements: [action.payload, ...state.settlements] };
    case 'TOGGLE_THEME':
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      return { ...state, theme: newTheme };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedState = loadFromStorage();
    if (savedState) {
      dispatch({ type: 'SET_STATE', payload: savedState });
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  // Apply theme
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  const addExpense = (expenseData: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => {
    const expense: Expense = {
      ...expenseData,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    dispatch({ type: 'ADD_EXPENSE', payload: expense });
  };

  const addFriend = (friendData: Omit<Friend, 'id' | 'createdAt' | 'balance'>) => {
    const friend: Friend = {
      ...friendData,
      id: generateId(),
      balance: 0,
      createdAt: new Date(),
    };
    
    dispatch({ type: 'ADD_FRIEND', payload: friend });
  };

  const updateExpense = (id: string, updates: Partial<Expense>) => {
    const existingExpense = state.expenses.find(e => e.id === id);
    if (!existingExpense) return;

    const updatedExpense: Expense = {
      ...existingExpense,
      ...updates,
      updatedAt: new Date(),
    };
    
    dispatch({ type: 'UPDATE_EXPENSE', payload: { id, expense: updatedExpense } });
  };

  const deleteExpense = (id: string) => {
    dispatch({ type: 'DELETE_EXPENSE', payload: id });
  };

  const deleteFriend = (id: string) => {
    dispatch({ type: 'DELETE_FRIEND', payload: id });
  };

  const settleBalance = (fromId: string, toId: string, amount: number, description?: string) => {
    const settlement: Settlement = {
      id: generateId(),
      fromId,
      toId,
      amount,
      date: new Date(),
      description,
    };
    
    dispatch({ type: 'ADD_SETTLEMENT', payload: settlement });
    
    // Mark related expenses as settled
    const relatedExpenses = state.expenses.filter(expense => 
      !expense.settled && 
      ((expense.paidBy === fromId && expense.splitBetween.includes(toId)) ||
       (expense.paidBy === toId && expense.splitBetween.includes(fromId)))
    );
    
    relatedExpenses.forEach(expense => {
      updateExpense(expense.id, { settled: true });
    });
  };

  const toggleTheme = () => {
    dispatch({ type: 'TOGGLE_THEME' });
  };

  const contextValue: AppContextType = {
    state,
    dispatch,
    addExpense,
    addFriend,
    updateExpense,
    deleteExpense,
    deleteFriend,
    settleBalance,
    toggleTheme,
    loading,
    error,
  };

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}