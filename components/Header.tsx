import React from 'react';
import type { View } from '../types';

interface HeaderProps {
  activeView: View;
}

const viewTitles: Record<View, string> = {
  dashboard: 'Dashboard Overview',
  projects: 'Projects Board',
  team: 'Team & Resource Management',
  calendar: 'Project Calendar',
  documents: 'Document Hub',
};

const Header: React.FC<HeaderProps> = ({ activeView }) => {
  return (
    <header className="flex items-center justify-between h-20 px-6 bg-white border-b border-gray-200 shadow-sm">
      <h1 className="text-2xl font-semibold text-gray-800">{viewTitles[activeView]}</h1>
      <div className="flex items-center space-x-4">
        <div className="relative">
          <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
          <input
            type="text"
            placeholder="Search tasks, projects..."
            className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <button className="p-2 rounded-full hover:bg-gray-100 text-gray-500">
          <span className="material-icons">notifications</span>
        </button>
        <button className="p-2 rounded-full hover:bg-gray-100 text-gray-500">
          <span className="material-icons">settings</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
