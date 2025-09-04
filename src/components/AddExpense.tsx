import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Calculator, Check, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../types';
import { splitExpenseEqually } from '../utils/calculations';
import { GlowingEffect } from './ui/GlowingEffect';

export function AddExpense() {
  const { state, addExpense } = useApp();
  const navigate = useNavigate();
  const { friends } = state;

  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'food',
    paidBy: 'current-user',
    splitBetween: ['current-user'],
    splitType: 'equal' as 'equal' | 'custom',
    customSplits: {} as Record<string, string>,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    const newErrors: Record<string, string> = {};
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }
    
    if (formData.splitBetween.length === 0) {
      newErrors.splitBetween = 'Select at least one person';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const amount = parseFloat(formData.amount);
    let splitAmounts: Record<string, number>;

    if (formData.splitType === 'equal') {
      splitAmounts = splitExpenseEqually(amount, formData.splitBetween);
    } else {
      splitAmounts = {};
      formData.splitBetween.forEach(personId => {
        const customAmount = parseFloat(formData.customSplits[personId] || '0');
        splitAmounts[personId] = customAmount;
      });
    }

    addExpense({
      description: formData.description.trim(),
      amount,
      category: formData.category,
      paidBy: formData.paidBy,
      splitBetween: formData.splitBetween,
      splitAmounts,
      date: new Date(),
      settled: false,
    });

    navigate('/expenses');
  };

  const togglePerson = (personId: string) => {
    if (personId === 'current-user') return; // Can't remove yourself
    
    setFormData(prev => ({
      ...prev,
      splitBetween: prev.splitBetween.includes(personId)
        ? prev.splitBetween.filter(id => id !== personId)
        : [...prev.splitBetween, personId],
    }));
  };

  const updateCustomSplit = (personId: string, amount: string) => {
    setFormData(prev => ({
      ...prev,
      customSplits: {
        ...prev.customSplits,
        [personId]: amount,
      },
    }));
  };

  const getPersonName = (personId: string) => {
    if (personId === 'current-user') return 'You';
    return friends.find(f => f.id === personId)?.name || 'Unknown';
  };

  const allPeople = [
    { id: 'current-user', name: 'You' },
    ...friends.map(f => ({ id: f.id, name: f.name })),
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back
        </button>
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Add New Expense</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Record and split expenses with friends
            </p>
          </div>
        </div>
      </div>

      <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl border border-gray-200/50 dark:border-gray-800/50 overflow-hidden">
        <GlowingEffect proximity={100} spread={30} />
        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Description *
            </label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="What was this expense for?"
              className="w-full px-4 py-4 border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800/50 dark:text-white placeholder-gray-400 transition-all duration-200"
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
                {errors.description}
              </p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Amount *
            </label>
            <div className="relative">
              <span className="absolute left-4 top-4 text-gray-500 dark:text-gray-400 font-semibold">$</span>
              <input
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                placeholder="0.00"
                className="w-full pl-8 pr-4 py-4 border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800/50 dark:text-white placeholder-gray-400 transition-all duration-200"
              />
            </div>
            {errors.amount && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
                {errors.amount}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
              Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, category: category.id }))}
                  className={`relative p-4 rounded-2xl border-2 transition-all duration-200 hover:scale-105 ${
                    formData.category === category.id
                      ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50 shadow-lg'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-gray-50/50 dark:bg-gray-800/50'
                  }`}
                >
                  {formData.category === category.id && (
                    <GlowingEffect proximity={50} spread={20} />
                  )}
                  <div className="text-center">
                    <div className="text-2xl mb-2">{category.icon}</div>
                    <div className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      {category.name}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Paid by */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Paid by
            </label>
            <select
              value={formData.paidBy}
              onChange={(e) => setFormData(prev => ({ ...prev, paidBy: e.target.value }))}
              className="w-full px-4 py-4 border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800/50 dark:text-white transition-all duration-200"
            >
              {allPeople.map((person) => (
                <option key={person.id} value={person.id}>
                  {person.name}
                </option>
              ))}
            </select>
          </div>

          {/* Split between */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
              <Users className="h-4 w-4 inline mr-2" />
              Split between
            </label>
            <div className="space-y-3">
              {allPeople.map((person) => (
                <label
                  key={person.id}
                  className="relative flex items-center p-4 rounded-2xl border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all duration-200 group"
                >
                  {formData.splitBetween.includes(person.id) && (
                    <GlowingEffect proximity={50} spread={15} />
                  )}
                  <input
                    type="checkbox"
                    checked={formData.splitBetween.includes(person.id)}
                    onChange={() => togglePerson(person.id)}
                    disabled={person.id === 'current-user'}
                    className="h-5 w-5 text-blue-600 rounded-lg focus:ring-blue-500 transition-all duration-200"
                  />
                  <span className="ml-4 text-gray-900 dark:text-white font-medium">{person.name}</span>
                  {formData.splitBetween.includes(person.id) && (
                    <Check className="h-5 w-5 text-emerald-500 ml-auto group-hover:scale-110 transition-transform duration-200" />
                  )}
                </label>
              ))}
            </div>
            {errors.splitBetween && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
                {errors.splitBetween}
              </p>
            )}
          </div>

          {/* Split type */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
              <Calculator className="h-4 w-4 inline mr-2" />
              Split type
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className="relative flex items-center p-4 rounded-2xl border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all duration-200">
                {formData.splitType === 'equal' && (
                  <GlowingEffect proximity={50} spread={15} />
                )}
                <input
                  type="radio"
                  value="equal"
                  checked={formData.splitType === 'equal'}
                  onChange={(e) => setFormData(prev => ({ ...prev, splitType: e.target.value as 'equal' | 'custom' }))}
                  className="h-5 w-5 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-3 text-gray-900 dark:text-white font-medium">Split equally</span>
              </label>
              <label className="relative flex items-center p-4 rounded-2xl border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all duration-200">
                {formData.splitType === 'custom' && (
                  <GlowingEffect proximity={50} spread={15} />
                )}
                <input
                  type="radio"
                  value="custom"
                  checked={formData.splitType === 'custom'}
                  onChange={(e) => setFormData(prev => ({ ...prev, splitType: e.target.value as 'equal' | 'custom' }))}
                  className="h-5 w-5 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-3 text-gray-900 dark:text-white font-medium">Custom amounts</span>
              </label>
            </div>
          </div>

          {/* Custom split amounts */}
          {formData.splitType === 'custom' && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                Custom amounts
              </label>
              <div className="space-y-4">
                {formData.splitBetween.map((personId) => (
                  <div key={personId} className="flex items-center space-x-4 p-4 rounded-2xl bg-gray-50/50 dark:bg-gray-800/50">
                    <span className="text-gray-900 dark:text-white font-medium w-20">
                      {getPersonName(personId)}
                    </span>
                    <div className="relative flex-1">
                      <span className="absolute left-4 top-3 text-gray-500 dark:text-gray-400 font-semibold">$</span>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.customSplits[personId] || ''}
                        onChange={(e) => updateCustomSplit(personId, e.target.value)}
                        placeholder="0.00"
                        className="w-full pl-8 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700/50 dark:text-white placeholder-gray-400 transition-all duration-200"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Submit button */}
          <div className="flex space-x-4 pt-6">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex-1 px-6 py-4 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl hover:scale-105 transition-all duration-200 font-semibold shadow-lg shadow-blue-500/25"
            >
              Add Expense
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}