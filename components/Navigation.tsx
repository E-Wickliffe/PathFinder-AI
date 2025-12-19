
import React, { useState } from 'react';
import { Compass, LayoutDashboard, MessageSquare, Mic, FileText, Star, LogOut, User, Link as LinkIcon, ChevronDown } from 'lucide-react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  isPro: boolean;
  isAuthenticated: boolean;
  onLogout: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView, isPro, isAuthenticated, onLogout }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);

  const navItems = [
    { id: AppView.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard, pro: false },
    { id: AppView.CHAT, label: 'Coach', icon: MessageSquare, pro: false },
    { id: AppView.INTERVIEW, label: 'Mock Interview', icon: Mic, pro: true },
    { id: AppView.RESUME, label: 'Resume Lab', icon: FileText, pro: true },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-200 px-4 py-2 md:top-0 md:bottom-auto md:border-b md:border-t-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div 
          className="hidden md:flex items-center gap-2 cursor-pointer group"
          onClick={() => setView(AppView.LANDING)}
        >
          <div className="p-1.5 bg-indigo-50 rounded-xl text-indigo-600 group-hover:scale-110 transition-transform">
            <Compass className="w-6 h-6" />
          </div>
          <span className="font-bold text-xl text-slate-800 tracking-tight">PathFinder AI</span>
        </div>
        
        <div className="flex gap-2 md:gap-4 justify-around w-full md:w-auto">
          {isAuthenticated ? (
            <>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`relative flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 py-2 rounded-xl transition-all duration-200 ${
                    currentView === item.id 
                      ? 'text-indigo-600 bg-indigo-50/80 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <item.icon className="w-5 h-5 md:w-4 md:h-4" />
                  <span className="text-[10px] md:text-sm font-semibold">{item.label}</span>
                  {item.pro && !isPro && (
                    <span className="absolute -top-1 -right-1 md:top-0 md:-right-2 flex h-4 w-4 md:h-5 md:w-5 items-center justify-center rounded-full bg-amber-100 text-amber-600 border-2 border-white">
                      <Star size={8} className="fill-amber-600" />
                    </span>
                  )}
                </button>
              ))}
              <div className="relative">
                <button 
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-1 p-2 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"
                >
                  <User size={20} className="text-slate-600" />
                  <ChevronDown size={14} className={`text-slate-400 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                </button>
                {showUserMenu && (
                  <div className="absolute right-0 bottom-full mb-4 md:bottom-auto md:top-full md:mt-4 w-48 bg-white rounded-2xl border border-slate-100 shadow-2xl p-2 animate-fade-in">
                    <button 
                      onClick={() => { setView(AppView.SOCIAL_SYNC); setShowUserMenu(false); }}
                      className="w-full flex items-center gap-2 p-3 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-colors"
                    >
                      <LinkIcon size={16} className="text-indigo-500" /> LinkedIn Sync
                    </button>
                    <div className="h-px bg-slate-100 my-1" />
                    <button 
                      onClick={() => { onLogout(); setShowUserMenu(false); }}
                      className="w-full flex items-center gap-2 p-3 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                    >
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <button 
              onClick={() => setView(AppView.AUTH)}
              className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-colors"
            >
              Log In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
