import React, { useState } from 'react';
import { Plus, User, Trash2, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GlowingEffect } from './ui/GlowingEffect';

export function Friends() {
  const { state, addFriend, deleteFriend } = useApp();
  const { friends } = state;

  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    addFriend({
      name: formData.name.trim(),
      email: formData.email.trim() || undefined,
    });

    setFormData({ name: '', email: '' });
    setShowAddForm(false);
  };

  const handleDelete = (friendId: string) => {
    if (window.confirm('Are you sure you want to remove this friend? This will not affect existing expenses.')) {
      deleteFriend(friendId);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Friends</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage your friends to split expenses with
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl hover:scale-105 transition-all duration-200 font-semibold shadow-lg shadow-blue-500/25"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Friend
          </button>
        </div>
      </div>

      {/* Add friend form */}
      {showAddForm && (
        <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 mb-6">
          <GlowingEffect proximity={100} spread={30} />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Add New Friend
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter friend's name"
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800/50 dark:text-white transition-all duration-200"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email (optional)
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Enter friend's email"
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800/50 dark:text-white transition-all duration-200"
              />
            </div>
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setFormData({ name: '', email: '' });
                }}
                className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:scale-105 transition-all duration-200 font-semibold shadow-lg shadow-blue-500/25"
              >
                Add Friend
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Friends list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {friends.map((friend) => (
          <div
            key={friend.id}
            className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-6 hover:scale-[1.02] transition-all duration-200 group"
          >
            <GlowingEffect proximity={80} spread={25} />
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform duration-200">
                  {friend.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {friend.name}
                  </h3>
                  {friend.email && (
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                      <Mail className="h-4 w-4 mr-1" />
                      {friend.email}
                    </div>
                  )}
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                    Added {new Date(friend.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <button
                onClick={() => handleDelete(friend.id)}
                className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-200 hover:scale-110"
                title="Remove friend"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {friends.length === 0 && !showAddForm && (
        <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-800/50 p-12 text-center">
          <GlowingEffect proximity={100} spread={30} />
          <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <User className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No friends added yet
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Add friends to start splitting expenses with them
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:scale-105 transition-transform duration-200 font-semibold"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Your First Friend
          </button>
        </div>
      )}
    </div>
  );
}