import React, { useState } from 'react';
import Navbar from './components/Navbar';
import FetchConfig from './pages/FetchConfig';
import UpdateRemark from './pages/UpdateRemark';
import { Toaster } from 'react-hot-toast';

function App() {
  const [page, setPage] = useState('fetch');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Toast Notifications */}
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#fff',
            color: '#1e293b',
            padding: '16px',
            borderRadius: '12px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          },
        }}
      />

      {/* Navigation */}
      <Navbar currentPage={page} setPage={setPage} />

      {/* Main Content */}
      <main className="flex-grow pb-20">
        <div className="container mx-auto">
          {page === 'fetch' ? <FetchConfig /> : <UpdateRemark />}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-400 text-sm border-t border-slate-200 bg-white mt-auto">
        <p>© {new Date().getFullYear()} ConfigManager. Built for CodeRower Assignment.</p>
      </footer>
    </div>
  );
}

export default App;
