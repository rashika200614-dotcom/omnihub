
import React from 'react';
import { View } from '../types';

interface MobileNavProps {
  activeView: View;
  onViewChange: (view: View) => void;
}

const MobileNav: React.FC<MobileNavProps> = ({ activeView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', icon: 'fa-chart-line', label: 'Dash' },
    { id: 'expenses', icon: 'fa-wallet', label: 'Spend' },
    { id: 'income', icon: 'fa-hand-holding-usd', label: 'Earn' },
    { id: 'notes', icon: 'fa-sticky-note', label: 'Notes' },
    { id: 'tasks', icon: 'fa-check-circle', label: 'Tasks' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-slate-200 flex justify-around items-center px-2 py-3 z-50">
      {menuItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onViewChange(item.id as View)}
          className={`flex flex-col items-center space-y-1 transition-all duration-200 relative ${
            activeView === item.id ? 'text-indigo-600' : 'text-slate-400'
          }`}
        >
          {activeView === item.id && (
            <span className="absolute -top-3 w-1 h-1 bg-indigo-600 rounded-full"></span>
          )}
          <i className={`fas ${item.icon} text-lg`}></i>
          <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export default MobileNav;
