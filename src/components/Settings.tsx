import React from 'react';
import { Moon, Sun, Download, Trash2, Users, Receipt } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GlowingEffect } from './ui/GlowingEffect';

export function Settings() {
  const { state, toggleTheme } = useApp();

  const handleExportData = () => {
    const dataToExport = {
      expenses: state.expenses,
      friends: state.friends,
      settlements: state.settlements,
      exportDate: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], {
      type: 'application/json',
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expense-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      localStorage.removeItem('expense-tracker-data');
      window.location.reload();
    }
  };

  const stats = [
    {
      label: 'Total Expenses',
      value: state.expenses.length,
      icon: Receipt,
    },
    {
      label: 'Friends',
      value: state.friends.length,
      icon: Users,
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Manage your app preferences and data
        </p>
      </div>

      <div className="space-y-6">
        {/* App Statistics */}
        <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-xl border border-gray-200/50 dark:border-gray-800/50">
          <GlowingEffect proximity={100} spread={30} />
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              App Statistics
            </h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg">
                    <stat.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Theme Settings */}
        <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-xl border border-gray-200/50 dark:border-gray-800/50">
          <GlowingEffect proximity={100} spread={30} />
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Appearance
            </h2>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                  Theme
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Switch between light and dark modes
                </p>
              </div>
              <button
                onClick={toggleTheme}
                className="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
              >
                {state.theme === 'light' ? (
                  <>
                    <Moon className="h-5 w-5 mr-2" />
                    Dark Mode
                  </>
                ) : (
                  <>
                    <Sun className="h-5 w-5 mr-2" />
                    Light Mode
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-xl border border-gray-200/50 dark:border-gray-800/50">
          <GlowingEffect proximity={100} spread={30} />
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Data Management
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                  Export Data
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Download a backup of your data as JSON
                </p>
              </div>
              <button
                onClick={handleExportData}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                <Download className="h-5 w-5 mr-2" />
                Export
              </button>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                    Clear All Data
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Remove all expenses, friends, and settings
                  </p>
                </div>
                <button
                  onClick={handleClearData}
                  className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
                >
                  <Trash2 className="h-5 w-5 mr-2" />
                  Clear Data
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-xl border border-gray-200/50 dark:border-gray-800/50">
          <GlowingEffect proximity={100} spread={30} />
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              About
            </h2>
          </div>
          <div className="p-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                ExpenseTracker
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                A modern expense tracking and bill splitting application
              </p>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                <p>Version 1.0.0</p>
                <p>Built with React, TypeScript, and Tailwind CSS</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}