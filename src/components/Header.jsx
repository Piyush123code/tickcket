import React from 'react';
import { Search, LogOut, CheckSquare } from 'lucide-react';

const Header = ({ user, searchQuery, onSearchChange, onLogout }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-4 lg:px-6 py-4">
      <div className="flex items-center justify-between flex-wrap gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 rounded-lg p-2">
            <CheckSquare className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-900">Task Planner</h1>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md mx-4 lg:mx-8 order-3 lg:order-2 w-full lg:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>
        </div>

        {/* User Info & Logout */}
        <div className="flex items-center gap-2 lg:gap-4 order-2 lg:order-3">
          <div className="flex items-center gap-2 lg:gap-3">
            <img
              src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=3B82F6&color=fff&size=40`}
              alt={user.name}
              className="w-8 h-8 rounded-full"
            />
            <span className="font-medium text-gray-900 hidden sm:inline">{user.name}</span>
          </div>
          <button
            onClick={onLogout}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all duration-200"
            title="Logout"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;