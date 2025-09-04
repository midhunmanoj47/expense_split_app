import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  Receipt, 
  Users,
  ArrowRight,
  Sparkles,
  DollarSign
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculateBalances, getTotalBalance, formatCurrency } from '../utils/calculations';
import { CATEGORIES } from '../types';
import { GlowingEffect } from './ui/GlowingEffect';

export function Dashboard() {
  const { state } = useApp();
  const { expenses, friends } = state;

  const balances = calculateBalances(expenses, friends, 'current-user');
  const { totalOwed, totalOwing } = getTotalBalance(balances);
  
  const recentExpenses = expenses
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const netBalance = totalOwed - totalOwing;

  const stats = [
    {
      name: 'Total Spent',
      value: formatCurrency(totalExpenses),
      icon: Receipt,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50 dark:from-blue-950/50 dark:to-cyan-950/50',
    },
    {
      name: 'You are owed',
      value: formatCurrency(totalOwed),
      icon: TrendingUp,
      gradient: 'from-emerald-500 to-green-500',
      bgGradient: 'from-emerald-50 to-green-50 dark:from-emerald-950/50 dark:to-green-950/50',
    },
    {
      name: 'You owe',
      value: formatCurrency(totalOwing),
      icon: TrendingDown,
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-50 to-red-50 dark:from-orange-950/50 dark:to-red-950/50',
    },
    {
      name: 'Net Balance',
      value: formatCurrency(netBalance),
      icon: DollarSign,
      gradient: netBalance >= 0 ? 'from-emerald-500 to-green-500' : 'from-orange-500 to-red-500',
      bgGradient: netBalance >= 0 
        ? 'from-emerald-50 to-green-50 dark:from-emerald-950/50 dark:to-green-950/50'
        : 'from-orange-50 to-red-50 dark:from-orange-950/50 dark:to-red-950/50',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 rounded-3xl p-8 text-white">
        <GlowingEffect proximity={100} spread={30} />
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center space-x-2 mb-3">
            <Sparkles className="h-6 w-6 text-yellow-300" />
            <span className="text-sm font-medium text-blue-100">Welcome back!</span>
          </div>
          <h2 className="text-3xl font-bold mb-2">Track & Split with Ease</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Manage your expenses and split bills effortlessly with friends.
          </p>
          <Link
            to="/add-expense"
            className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-2xl font-semibold hover:bg-white/30 transition-all duration-200 hover:scale-105 border border-white/20"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add New Expense
          </Link>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className={`relative overflow-hidden bg-gradient-to-br ${stat.bgGradient} rounded-2xl p-6 border border-gray-200/50 dark:border-gray-800/50 hover:scale-[1.02] transition-all duration-200 group`}
          >
            <GlowingEffect proximity={80} spread={25} />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                  {stat.name}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
              <div className={`p-3 rounded-2xl bg-gradient-to-br ${stat.gradient} shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent expenses */}
        <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-800/50 overflow-hidden">
          <GlowingEffect proximity={100} spread={30} />
          <div className="p-6 border-b border-gray-200/50 dark:border-gray-800/50">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Recent Expenses
              </h3>
              <Link
                to="/expenses"
                className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold text-sm transition-colors duration-200 hover:scale-105"
              >
                View all
                <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
          <div className="p-6">
            {recentExpenses.length > 0 ? (
              <div className="space-y-4">
                {recentExpenses.map((expense) => {
                  const category = CATEGORIES.find(cat => cat.id === expense.category);
                  return (
                    <div key={expense.id} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/50 dark:bg-gray-800/50 hover:bg-gray-100/50 dark:hover:bg-gray-700/50 transition-all duration-200 group">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${category?.color || 'from-gray-400 to-gray-500'} flex items-center justify-center text-white text-lg group-hover:scale-110 transition-transform duration-200`}>
                          {category?.icon || '📝'}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {expense.description}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {new Date(expense.date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </p>
                        </div>
                      </div>
                      <p className="font-bold text-gray-900 dark:text-white">
                        {formatCurrency(expense.amount)}
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Receipt className="h-8 w-8 text-gray-400" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No expenses yet</h4>
                <p className="text-gray-500 dark:text-gray-400 mb-4">Start tracking your expenses today</p>
                <Link
                  to="/add-expense"
                  className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium hover:scale-105 transition-transform duration-200"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add your first expense
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Balances summary */}
        <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-800/50 overflow-hidden">
          <GlowingEffect proximity={100} spread={30} />
          <div className="p-6 border-b border-gray-200/50 dark:border-gray-800/50">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Outstanding Balances
              </h3>
              <Link
                to="/balances"
                className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold text-sm transition-colors duration-200 hover:scale-105"
              >
                View all
                <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
          <div className="p-6">
            {balances.length > 0 ? (
              <div className="space-y-4">
                {balances.slice(0, 5).map((balance) => (
                  <div key={balance.friendId} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/50 dark:bg-gray-800/50 hover:bg-gray-100/50 dark:hover:bg-gray-700/50 transition-all duration-200 group">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform duration-200">
                        {balance.friendName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {balance.friendName}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {balance.amount > 0 ? 'owes you' : 'you owe'}
                        </p>
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-xl font-bold ${
                      balance.amount > 0 
                        ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50' 
                        : 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/50'
                    }`}>
                      {formatCurrency(Math.abs(balance.amount))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-green-200 dark:from-emerald-900/50 dark:to-green-800/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">All settled up!</h4>
                <p className="text-gray-500 dark:text-gray-400">No outstanding balances</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}