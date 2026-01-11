
import React from 'react';
import { View } from '../types';

interface SidebarProps {
  activeView: View;
  onViewChange: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', icon: 'fa-chart-line', label: 'Dashboard' },
    { id: 'expenses', icon: 'fa-wallet', label: 'Expenses' },
    { id: 'income', icon: 'fa-hand-holding-usd', label: 'Income' },
    { id: 'notes', icon: 'fa-sticky-note', label: 'Notes' },
    { id: 'tasks', icon: 'fa-check-circle', label: 'Tasks' },
  ];

  return (
    <aside className="w-72 bg-slate-900 text-white flex flex-col shrink-0 h-full border-r border-slate-800">
      <div className="p-8">
        <div className="flex items-center space-x-3 mb-12">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-indigo-600/20">
            <i className="fas fa-cube"></i>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight">OmniHub</span>
            <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Personal Hub</span>
          </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as View)}
              className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                activeView === item.id
                  ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-900/40 translate-x-1'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100 hover:translate-x-1'
              }`}
            >
              <i className={`fas ${item.icon} w-6 text-lg transition-transform group-hover:scale-110`}></i>
              <span className="font-semibold text-sm">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-8">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 shadow-inner">
          <div className="flex items-center space-x-2 mb-3">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
             <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">System Online</p>
          </div>
          <p className="text-xs text-slate-300 mb-4 leading-relaxed">Your data is stored locally for maximum privacy.</p>
          <button className="text-[10px] bg-slate-700 hover:bg-slate-600 text-white font-black py-2.5 px-4 rounded-xl transition-all w-full uppercase tracking-widest border border-slate-600">
            Export JSON
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
