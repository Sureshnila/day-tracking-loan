import React, { useState, useEffect } from 'react';
import { User, ViewState } from './types';
import { getUserSession, saveUserSession, clearUserSession } from './services/storageService';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import EntityManager from './views/EntityManager';
import Header from './components/Header';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('LOGIN');

  // Check for existing session on mount
  useEffect(() => {
    const session = getUserSession();
    if (session && session.isAuthenticated) {
      setUser(session);
      setCurrentView('DASHBOARD');
    }
  }, []);

  const handleLogin = (username: string) => {
    saveUserSession(username);
    setUser({ username, isAuthenticated: true });
    setCurrentView('DASHBOARD');
  };

  const handleLogout = () => {
    clearUserSession();
    setUser(null);
    setCurrentView('LOGIN');
  };

  const handleNavigate = (view: ViewState) => {
    setCurrentView(view);
  };

  // Render Logic based on ViewState
  const renderView = () => {
    switch (currentView) {
      case 'LOGIN':
        return <Login onLogin={handleLogin} />;
      case 'DASHBOARD':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'CUSTOMERS':
        return <EntityManager type="customer" />;
      case 'SUPPLIERS':
        return <EntityManager type="supplier" />;
      default:
        return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  if (!user || currentView === 'LOGIN') {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header 
        title="Customer & Supplier Tracker" 
        userName={user.username}
        onLogout={handleLogout}
        onHome={() => setCurrentView('DASHBOARD')}
      />
      <main className="flex-grow">
        <div className="animate-in fade-in duration-300">
          {renderView()}
        </div>
      </main>
      <footer className="bg-white border-t border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} Customer List App. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
