import React from 'react';
import { Search, Edit3 } from 'lucide-react';

const Navbar = ({ currentPage, setPage }) => {
  return (
    <nav className="bg-white shadow-sm border-b border-slate-200 py-4 mb-8">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-primary-600 flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-primary-600 rounded-sm"></div>
          </div>
          ConfigManager
        </h1>
        <div className="flex gap-4">
          <button
            onClick={() => setPage('fetch')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 ${
              currentPage === 'fetch'
                ? 'bg-primary-50 text-primary-700 font-medium'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Search size={18} />
            Fetch Config
          </button>
          <button
            onClick={() => setPage('update')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 ${
              currentPage === 'update'
                ? 'bg-primary-50 text-primary-700 font-medium'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Edit3 size={18} />
            Update Remark
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
