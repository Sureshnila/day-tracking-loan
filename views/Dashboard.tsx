import React from 'react';
import { Users, Building2, TrendingUp, Calendar } from 'lucide-react';

interface DashboardProps {
  onNavigate: (view: 'CUSTOMERS' | 'SUPPLIERS') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Dashboard</h2>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-slate-500 sm:mt-4">
          Select a category to manage records and loans
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Customer Card */}
        <button
          onClick={() => onNavigate('CUSTOMERS')}
          className="group relative bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-300 text-left"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
            <Users size={120} />
          </div>
          <div className="p-10">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Users size={32} className="text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Customers</h3>
            <p className="text-slate-500 mb-6">
              Manage customer details, track loan duration, and monitor due dates.
            </p>
            <span className="inline-flex items-center text-blue-600 font-semibold group-hover:translate-x-1 transition-transform">
              Manage Customers &rarr;
            </span>
          </div>
        </button>

        {/* Supplier Card */}
        <button
          onClick={() => onNavigate('SUPPLIERS')}
          className="group relative bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-300 text-left"
        >
           <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
            <Building2 size={120} />
          </div>
          <div className="p-10">
            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Building2 size={32} className="text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Suppliers</h3>
            <p className="text-slate-500 mb-6">
              Track supplier contracts, loan amounts, and payment schedules.
            </p>
            <span className="inline-flex items-center text-emerald-600 font-semibold group-hover:translate-x-1 transition-transform">
              Manage Suppliers &rarr;
            </span>
          </div>
        </button>
      </div>

      {/* Quick Stats Summary (Static Demo) */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto opacity-75">
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center gap-3 mb-2">
                <TrendingUp size={20} className="text-slate-400" />
                <span className="text-sm font-medium text-slate-500">Active Tracking</span>
            </div>
            <p className="text-2xl font-bold text-slate-700">Real-time</p>
        </div>
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center gap-3 mb-2">
                <Calendar size={20} className="text-slate-400" />
                <span className="text-sm font-medium text-slate-500">Auto-Calculation</span>
            </div>
            <p className="text-2xl font-bold text-slate-700">Dates</p>
        </div>
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
             <div className="flex items-center gap-3 mb-2">
                <Users size={20} className="text-slate-400" />
                <span className="text-sm font-medium text-slate-500">Secure</span>
            </div>
            <p className="text-2xl font-bold text-slate-700">Local Data</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
