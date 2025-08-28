import React from 'react';
import type { View } from '../types';
import GoogleDriveIcon from './icons/GoogleDriveIcon';
import GoogleDocsIcon from './icons/GoogleDocsIcon';
import GoogleSheetsIcon from './icons/GoogleSheetsIcon';
import GoogleSlidesIcon from './icons/GoogleSlidesIcon';

interface SidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const NavItem: React.FC<{ icon: string; label: string; view: View; activeView: View; onClick: (view: View) => void }> = ({ icon, label, view, activeView, onClick }) => (
  <li
    onClick={() => onClick(view)}
    className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-colors ${activeView === view ? 'bg-primary text-white shadow-md' : 'text-gray-700 hover:bg-blue-100 hover:text-primary'}`}
  >
    <span className="material-icons">{icon}</span>
    <span className="ml-4 font-medium">{label}</span>
  </li>
);

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <aside className="w-64 bg-white flex flex-col shadow-lg border-r border-gray-200">
      <div className="flex items-center justify-center h-20 border-b border-gray-200">
        <span className="material-icons text-primary text-3xl">hub</span>
        <h1 className="text-2xl font-bold text-gray-800 ml-2">TeamSync</h1>
      </div>
      <nav className="flex-1 px-4 py-6">
        <ul>
          <NavItem icon="dashboard" label="Dashboard" view="dashboard" activeView={activeView} onClick={setActiveView} />
          <NavItem icon="view_kanban" label="Projects" view="projects" activeView={activeView} onClick={setActiveView} />
          <NavItem icon="group" label="Team" view="team" activeView={activeView} onClick={setActiveView} />
          <NavItem icon="calendar_today" label="Calendar" view="calendar" activeView={activeView} onClick={setActiveView} />
          <NavItem icon="folder_open" label="Documents" view="documents" activeView={activeView} onClick={setActiveView} />
        </ul>
        <div className="mt-10">
          <h2 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Connected Apps</h2>
          <div className="mt-3 space-y-2">
            <a href="#" className="flex items-center p-3 text-sm text-gray-600 rounded-md hover:bg-gray-100">
              <GoogleDriveIcon className="w-6 h-6 text-gray-500" />
              <span className="ml-3">Google Drive</span>
              <span className="ml-auto text-xs text-green-600 font-semibold bg-green-100 px-2 py-0.5 rounded-full">Connected</span>
            </a>
            <a href="#" className="flex items-center p-3 text-sm text-gray-600 rounded-md hover:bg-gray-100">
              <GoogleDocsIcon className="w-6 h-6 text-blue-600" />
              <span className="ml-3">Google Docs</span>
            </a>
            <a href="#" className="flex items-center p-3 text-sm text-gray-600 rounded-md hover:bg-gray-100">
              <GoogleSheetsIcon className="w-6 h-6 text-green-600" />
              <span className="ml-3">Google Sheets</span>
            </a>
            <a href="#" className="flex items-center p-3 text-sm text-gray-600 rounded-md hover:bg-gray-100">
              <GoogleSlidesIcon className="w-6 h-6 text-yellow-500" />
              <span className="ml-3">Google Slides</span>
            </a>
          </div>
           <button className="w-full mt-4 flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
              <span className="material-icons mr-2">add</span> Connect More
            </button>
        </div>
      </nav>
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center">
            <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="User Avatar" className="h-10 w-10 rounded-full" />
            <div className="ml-3">
                <p className="text-sm font-semibold text-gray-800">Alice Johnson</p>
                <p className="text-xs text-gray-500">alice@example.com</p>
            </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
