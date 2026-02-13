import React from 'react';
import { LogOut, Home } from 'lucide-react';

interface HeaderProps {
  title: string;
  onLogout: () => void;
  onHome: () => void;
  userName: string;
}

const Header: React.FC<HeaderProps> = ({ title, onLogout, onHome, userName }) => {
  return (
    <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onHome}
            className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
            title="Go to Dashboard"
          >
            <Home size={24} />
          </button>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">{title}</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="hidden sm:block text-sm text-slate-500">
            Signed in as <span className="font-medium text-slate-700">{userName}</span>
          </span>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
