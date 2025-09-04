import React from 'react';
import { CreditCard, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { calculateBalances, getTotalBalance, formatCurrency } from '../utils/calculations';
import { GlowingEffect } from './ui/GlowingEffect';

export function Balances() {
  const { state, settleBalance } = useApp();
  const { friends } = state;

  const balances = calculateBalances(state.expenses, friends, 'current-user');
  const { totalOwed, totalOwing } = getTotalBalance(balances);

  const handleSettle = (friendId: string, amount: number) => {
    const friendName = friends.find(f => f.id === friendId)?.name || 'Unknown';
    const confirmMessage = amount > 0 
      ? `Mark ${formatCurrency(amount)} as settled? ${friendName} will no longer owe you this amount.`
      : `Mark ${formatCurrency(Math.abs(amount))} as settled? You will no longer owe ${friendName} this amount.`;
    
    if (window.confirm(confirmMessage)) {
      if (amount > 0) {
        // Friend owes you
        settleBalance(friendId, 'current-user', amount, `Settlement with ${friendName}`);
      } else {
        // You owe friend
        settleBalance('current-user', friendId, Math.abs(amount), `Settlement with ${friendName}`);
      }
    }
  };

  const positiveBalances = balances.filter(b => b.amount > 0);
  const negativeBalances = balances.filter(b => b.amount < 0);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Balances</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Track who owes what and settle balances
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 hover:scale-[1.02] transition-all duration-200">
          <GlowingEffect proximity={80} spread={25} />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                You are owed
              </p>
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {formatCurrency(totalOwed)}
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-500 shadow-lg">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 hover:scale-[1.02] transition-all duration-200">
          <GlowingEffect proximity={80} spread={25} />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                You owe
              </p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {formatCurrency(totalOwing)}
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 shadow-lg">
              <TrendingDown className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 hover:scale-[1.02] transition-all duration-200">
          <GlowingEffect proximity={80} spread={25} />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                Net balance
              </p>
              <p className={`text-2xl font-bold ${
                totalOwed - totalOwing >= 0 
                  ? 'text-emerald-600 dark:text-emerald-400' 
                  : 'text-orange-600 dark:text-orange-400'
              }`}>
                {formatCurrency(totalOwed - totalOwing)}
              </p>
            </div>
            <div className={`p-3 rounded-2xl shadow-lg ${
              totalOwed - totalOwing >= 0
                ? 'bg-gradient-to-br from-emerald-500 to-green-500'
                : 'bg-gradient-to-br from-orange-500 to-red-500'
            }`}>
              <DollarSign className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Money you're owed */}
        <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-800/50 overflow-hidden">
          <GlowingEffect proximity={100} spread={30} />
          <div className="p-6 border-b border-gray-200/50 dark:border-gray-800/50">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-emerald-600 dark:text-emerald-400" />
              You are owed
            </h2>
          </div>
          <div className="p-6">
            {positiveBalances.length > 0 ? (
              <div className="space-y-4">
                {positiveBalances.map((balance) => (
                  <div
                    key={balance.friendId}
                    className="flex items-center justify-between p-4 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-2xl hover:bg-emerald-100/50 dark:hover:bg-emerald-900/30 transition-all duration-200 group"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform duration-200">
                        {balance.friendName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {balance.friendName}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          owes you
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                        {formatCurrency(balance.amount)}
                      </p>
                      <button
                        onClick={() => handleSettle(balance.friendId, balance.amount)}
                        className="px-3 py-1.5 text-sm bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 hover:scale-105 transition-all duration-200 font-medium"
                      >
                        Settle
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-green-200 dark:from-emerald-900/50 dark:to-green-800/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                </div>
                <p className="text-gray-500 dark:text-gray-400">
                  No one owes you money
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Money you owe */}
        <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-800/50 overflow-hidden">
          <GlowingEffect proximity={100} spread={30} />
          <div className="p-6 border-b border-gray-200/50 dark:border-gray-800/50">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <TrendingDown className="h-5 w-5 mr-2 text-orange-600 dark:text-orange-400" />
              You owe
            </h2>
          </div>
          <div className="p-6">
            {negativeBalances.length > 0 ? (
              <div className="space-y-4">
                {negativeBalances.map((balance) => (
                  <div
                    key={balance.friendId}
                    className="flex items-center justify-between p-4 bg-orange-50/50 dark:bg-orange-950/20 rounded-2xl hover:bg-orange-100/50 dark:hover:bg-orange-900/30 transition-all duration-200 group"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform duration-200">
                        {balance.friendName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {balance.friendName}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          you owe
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <p className="text-lg font-bold text-orange-600 dark:text-orange-400">
                        {formatCurrency(Math.abs(balance.amount))}
                      </p>
                      <button
                        onClick={() => handleSettle(balance.friendId, balance.amount)}
                        className="px-3 py-1.5 text-sm bg-orange-600 text-white rounded-xl hover:bg-orange-700 hover:scale-105 transition-all duration-200 font-medium"
                      >
                        Settle
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-red-200 dark:from-orange-900/50 dark:to-red-800/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <TrendingDown className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                </div>
                <p className="text-gray-500 dark:text-gray-400">
                  You don't owe anyone money
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {balances.length === 0 && (
        <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-12 text-center">
          <GlowingEffect proximity={100} spread={30} />
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-green-200 dark:from-emerald-900/50 dark:to-green-800/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <CreditCard className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            All settled up!
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            You have no outstanding balances with your friends
          </p>
        </div>
      )}
    </div>
  );
}