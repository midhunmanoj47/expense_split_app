import { Expense, Friend, Balance } from '../types';

export function calculateBalances(expenses: Expense[], friends: Friend[], currentUserId: string): Balance[] {
  const balanceMap = new Map<string, number>();
  
  // Initialize balances
  friends.forEach(friend => {
    balanceMap.set(friend.id, 0);
  });

  // Calculate balances from expenses
  expenses
    .filter(expense => !expense.settled)
    .forEach(expense => {
      const { paidBy, splitAmounts } = expense;
      
      Object.entries(splitAmounts).forEach(([personId, amount]) => {
        if (personId === currentUserId) return;
        
        const currentBalance = balanceMap.get(personId) || 0;
        
        if (paidBy === currentUserId) {
          // Current user paid, others owe them
          balanceMap.set(personId, currentBalance + amount);
        } else if (paidBy === personId) {
          // Friend paid, current user owes them
          balanceMap.set(personId, currentBalance - amount);
        }
      });
    });

  return friends
    .map(friend => ({
      friendId: friend.id,
      friendName: friend.name,
      amount: balanceMap.get(friend.id) || 0,
    }))
    .filter(balance => Math.abs(balance.amount) > 0.01);
}

export function getTotalBalance(balances: Balance[]): { totalOwed: number; totalOwing: number } {
  return balances.reduce(
    (acc, balance) => {
      if (balance.amount > 0) {
        acc.totalOwed += balance.amount;
      } else {
        acc.totalOwing += Math.abs(balance.amount);
      }
      return acc;
    },
    { totalOwed: 0, totalOwing: 0 }
  );
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function splitExpenseEqually(amount: number, people: string[]): Record<string, number> {
  const splitAmount = amount / people.length;
  const result: Record<string, number> = {};
  
  people.forEach(personId => {
    result[personId] = parseFloat(splitAmount.toFixed(2));
  });
  
  return result;
}