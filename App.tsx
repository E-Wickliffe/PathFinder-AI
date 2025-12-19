
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import CareerChat from './components/CareerChat';
import LiveInterview from './components/LiveInterview';
import ResumeLab from './components/ResumeLab';
import SocialSync from './components/SocialSync';
import PremiumGateway from './components/PremiumGateway';
import Auth from './components/Auth';
import { AppView, UserProfile } from './types';
import { Compass, ArrowRight, Zap, Sparkles } from 'lucide-react';

export const MAX_FREE_USAGE = 3;

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);
  const [isPro, setIsPro] = useState(false);
  const [usageCount, setUsageCount] = useState<number>(0);

  useEffect(() => {
    const savedCount = localStorage.getItem('pathfinder_usage_count');
    if (savedCount) setUsageCount(parseInt(savedCount, 10));

    const savedUser = localStorage.getItem('pathfinder_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (email: string, name: string) => {
    const newUser: UserProfile = {
      email,
      name,
      linkedInConnected: false,
      skills: ['Communication', 'Leadership'],
    };
    setUser(newUser);
    setIsAuthenticated(true);
    setCurrentView(AppView.DASHBOARD);
    localStorage.setItem('pathfinder_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setCurrentView(AppView.LANDING);
    localStorage.removeItem('pathfinder_user');
  };

  const handleUpgrade = () => {
    setIsPro(true);
    alert("Welcome to PathFinder Pro! All features are now unlocked.");
  };

  const incrementUsage = () => {
    if (isPro) return;
    const newCount = usageCount + 1;
    setUsageCount(newCount);
    localStorage.setItem('pathfinder_usage_count', newCount.toString());
  };

  const isUsageLimitReached = !isPro && usageCount >= MAX_FREE_USAGE;

  const handleSyncComplete = (data: any) => {
    if (user) {
      const updatedUser = { ...user, skills: data.skills, linkedInConnected: true };
      setUser(updatedUser);
      localStorage.setItem('pathfinder_user', JSON.stringify(updatedUser));
    }
  };

  if (!isAuthenticated && currentView !== AppView.LANDING) {
    return <Auth onLogin={handleLogin} />;
  }

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD: return <Dashboard />;
      case AppView.CHAT: 
        return isUsageLimitReached ? (
          <PremiumGateway 
            featureName="AI Career Coach" 
            description="Unlimited coaching sessions for Pro users."
            onUpgrade={handleUpgrade}
          />
        ) : (
          <CareerChat onUsage={incrementUsage} usageCount={usageCount} />
        );
      case AppView.INTERVIEW: 
        return isPro ? <LiveInterview /> : (
          <PremiumGateway 
            featureName="Mock Interview AI" 
            description="Real-time voice practice for job success."
            onUpgrade={handleUpgrade}
          />
        );
      case AppView.RESUME: 
        return isUsageLimitReached ? (
          <PremiumGateway 
            featureName="Resume Analysis" 
            description="Deep analysis for every revision."
            onUpgrade={handleUpgrade}
          />
        ) : (
          <ResumeLab isPro={isPro} onUpgrade={handleUpgrade} onUsage={incrementUsage} usageCount={usageCount} />
        );
      case AppView.SOCIAL_SYNC:
        return <SocialSync onSyncComplete={handleSyncComplete} />;
      default: return renderLanding();
    }
  };

  const renderLanding = () => (
    <div className="max-w-6xl mx-auto px-4 py-20 text-center space-y-16 animate-fade-in">
      <div className="space-y-8">
        <div className="inline-flex items-center gap-3 bg-indigo-50 text-indigo-700 px-6 py-2.5 rounded-full text-sm font-bold shadow-sm">
          <Sparkles size={18} className="text-indigo-500" />
          The World's Smartest Vocational Coach
        </div>
        <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tight leading-[1.1] max-w-4xl mx-auto">
          Accelerate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-500">Career Trajectory</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto font-medium">
          Unlock your potential with Gemini-powered coaching and real-time simulations.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button 
          onClick={() => isAuthenticated ? setCurrentView(AppView.DASHBOARD) : setIsAuthenticated(false)}
          className="group inline-flex items-center gap-2 bg-indigo-600 text-white px-12 py-5 rounded-[2rem] text-xl font-bold hover:bg-indigo-700 hover:scale-105 transition-all shadow-2xl shadow-indigo-200"
        >
          {isAuthenticated ? 'Enter Dashboard' : 'Join PathFinder'} <ArrowRight className="group-hover:translate-x-2 transition-transform" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fcfdfe] pb-24 md:pb-0 md:pt-20">
      <Navigation 
        currentView={currentView} 
        setView={setCurrentView} 
        isPro={isPro || isUsageLimitReached} 
        onLogout={handleLogout}
        isAuthenticated={isAuthenticated}
      />
      <main className="max-w-6xl mx-auto p-4 md:p-8">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
