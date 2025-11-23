import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutGrid, Home, Car, MessageSquareMore, Battery, Wifi, Signal } from 'lucide-react';

export const Layout: React.FC = () => {
  const location = useLocation();

  const getPageTitle = (path: string) => {
    switch (path) {
      case '/': return 'Newlife AIOS';
      case '/home': return 'Smart Home';
      case '/vehicle': return 'My Vehicle';
      case '/assistant': return 'Newlife Assistant';
      default: return 'Newlife';
    }
  };

  return (
    <div className="bg-slate-950 text-slate-50 min-h-screen font-sans selection:bg-indigo-500 selection:text-white pb-24 overflow-hidden relative select-none">
      
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[100px]" />
      </div>

      {/* Status Bar */}
      <div className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5 px-6 py-3 flex justify-between items-center text-xs font-medium tracking-wide text-slate-400">
        <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        <div className="flex items-center gap-4">
          <Signal size={14} />
          <Wifi size={14} />
          <Battery size={14} />
        </div>
      </div>

      {/* Header */}
      <div className="px-6 py-4 relative z-10">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          {getPageTitle(location.pathname)}
        </h1>
      </div>

      {/* Main Content */}
      <main className="px-6 relative z-10 animate-fade-in h-[calc(100vh-140px)]">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-slate-900/90 backdrop-blur-xl border-t border-white/5 py-4 px-6 z-50 pb-6">
        <ul className="flex justify-between items-center max-w-md mx-auto">
          <li>
            <NavLink to="/" className={({ isActive }) => `flex flex-col items-center gap-1 transition-all ${isActive ? 'text-indigo-400 scale-110' : 'text-slate-500 hover:text-slate-300'}`}>
              <LayoutGrid size={24} />
            </NavLink>
          </li>
          <li>
            <NavLink to="/home" className={({ isActive }) => `flex flex-col items-center gap-1 transition-all ${isActive ? 'text-indigo-400 scale-110' : 'text-slate-500 hover:text-slate-300'}`}>
              <Home size={24} />
            </NavLink>
          </li>
          <li>
             {/* Floating AI Button */}
            <NavLink to="/assistant" className={({ isActive }) => `relative -top-8 bg-gradient-to-br from-indigo-500 to-cyan-500 p-4 rounded-full shadow-lg shadow-indigo-500/30 transition-all ${isActive ? 'ring-4 ring-indigo-500/20 scale-110' : 'hover:scale-105 active:scale-95'}`}>
              <MessageSquareMore size={28} className="text-white" />
            </NavLink>
          </li>
          <li>
            <NavLink to="/vehicle" className={({ isActive }) => `flex flex-col items-center gap-1 transition-all ${isActive ? 'text-indigo-400 scale-110' : 'text-slate-500 hover:text-slate-300'}`}>
              <Car size={24} />
            </NavLink>
          </li>
          <li>
             {/* Profile placeholder */}
            <button className="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300">
              <div className="w-6 h-6 rounded-full bg-slate-700 overflow-hidden border border-slate-600">
                 <img src="https://picsum.photos/100/100" alt="Profile" className="w-full h-full object-cover" />
              </div>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};