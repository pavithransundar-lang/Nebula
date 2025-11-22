import React from 'react';
import { ViewState } from '../types';
import { DashboardIcon, ListIcon } from './Icons';

interface SidebarProps {
  activeView: ViewState;
  setActiveView: (view: ViewState) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
    { id: 'tasks', label: 'Tasks', icon: ListIcon },
  ];

  return (
    <aside className="w-20 md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 transition-all duration-300">
      <div className="h-20 flex items-center justify-center md:justify-start md:px-8 border-b border-slate-800">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <span className="text-white font-bold text-xl">N</span>
        </div>
        <span className="ml-3 font-bold text-xl text-slate-100 hidden md:block tracking-tight">Nebula</span>
      </div>

      <nav className="flex-1 py-6 px-2 md:px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as ViewState)}
              className={`w-full flex items-center justify-center md:justify-start p-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-100'}`} />
              <span className="ml-3 font-medium hidden md:block">{item.label}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-slate-800 hidden md:block">
        <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-700/50">
            <p className="text-xs text-slate-500 text-center">v1.0.0 • Alpha</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;