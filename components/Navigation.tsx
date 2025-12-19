
import React from 'react';
import { Compass, LayoutDashboard, MessageSquare, Mic, FileText, Star } from 'lucide-react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  isPro: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView, isPro }) => {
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
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
