
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import CareerChat from './components/CareerChat';
import LiveInterview from './components/LiveInterview';
import ResumeLab from './components/ResumeLab';
import PremiumGateway from './components/PremiumGateway';
import { AppView } from './types';
import { Compass, ArrowRight, Zap, Sparkles } from 'lucide-react';

const MAX_FREE_USAGE = 3;

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);
  const [isPro, setIsPro] = useState(false);
  const [usageCount, setUsageCount] = useState<number>(0);

  useEffect(() => {
    const savedCount = localStorage.getItem('pathfinder_usage_count');
    if (savedCount) {
      setUsageCount(parseInt(savedCount, 10));
    }
  }, []);

  const handleUpgrade = () => {
    // Simulate payment process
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

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD: 
        return <Dashboard />;
      case AppView.CHAT: 
        return isUsageLimitReached ? (
          <PremiumGateway 
            featureName="AI Career Coach" 
            description="You've reached the limit of 3 free career coaching interactions. Upgrade to Pro for unlimited guidance, career roadmap generation, and advanced salary negotiation strategies."
            onUpgrade={handleUpgrade}
          />
        ) : (
          <CareerChat onUsage={incrementUsage} />
        );
      case AppView.INTERVIEW: 
        return isPro ? (
          <LiveInterview />
        ) : (
          <PremiumGateway 
            featureName="Mock Interview AI" 
            description="Our real-time voice interaction technology uses Gemini 2.5 Flash Native Audio to simulate high-pressure hiring scenarios. Practice speaking, tone, and confidence with instant feedback."
            onUpgrade={handleUpgrade}
          />
        );
      case AppView.RESUME: 
        return isUsageLimitReached ? (
          <PremiumGateway 
            featureName="Resume Analysis Lab" 
            description="You've reached the limit of 3 free resume critiques. Upgrade to Pro for unlimited document scanning, pixel-perfect layout feedback, and professional PDF exports."
            onUpgrade={handleUpgrade}
          />
        ) : (
          <ResumeLab isPro={isPro} onUpgrade={handleUpgrade} onUsage={incrementUsage} />
        );
      default: 
        return renderLanding();
    }
  };

  const renderLanding = () => (
    <div className="max-w-6xl mx-auto px-4 py-20 text-center space-y-16 animate-fade-in">
      <div className="space-y-8">
        <div className="inline-flex items-center gap-3 bg-indigo-50 text-indigo-700 px-6 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-indigo-100">
          <Sparkles size={18} className="text-indigo-500" />
          The World's Smartest Vocational Coach
        </div>
        <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tight leading-[1.1] max-w-4xl mx-auto">
          Accelerate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-500">Career Trajectory</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto font-medium leading-relaxed">
          Unlock your vocational potential with Gemini-powered coaching, real-time interview simulations, and intelligent skill roadmapping.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button 
          onClick={() => setCurrentView(AppView.DASHBOARD)}
          className="group inline-flex items-center gap-2 bg-indigo-600 text-white px-12 py-5 rounded-[2rem] text-xl font-bold hover:bg-indigo-700 hover:scale-105 transition-all shadow-2xl shadow-indigo-200"
        >
          Start Exploring <ArrowRight className="group-hover:translate-x-2 transition-transform" />
        </button>
        <button 
          onClick={() => {
            setCurrentView(AppView.CHAT);
          }}
          className="inline-flex items-center gap-2 bg-white text-slate-700 border-2 border-slate-100 px-10 py-5 rounded-[2rem] text-xl font-bold hover:bg-slate-50 transition-all"
        >
          Speak with Coach
        </button>
      </div>

      {!isPro && (
        <div className="text-slate-400 text-sm font-medium">
          {usageCount < MAX_FREE_USAGE 
            ? `${MAX_FREE_USAGE - usageCount} free AI feedbacks remaining`
            : "Free AI usage limit reached. Upgrade to continue."}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto text-left pt-12">
        {[
          { 
            title: "Career Assessment", 
            desc: "Discover your professional 'North Star' using behavioral analysis.", 
            icon: <Compass className="text-indigo-600" />,
            tier: "Free" 
          },
          { 
            title: "Live Mock Interviews", 
            desc: "Ultra-low latency voice coaching for high-stakes meetings.", 
            icon: <Zap className="text-amber-500" />,
            tier: "Pro" 
          },
          { 
            title: "Resume Vision", 
            desc: "AI-driven visual analysis. 3 free critiques, then Pro.", 
            icon: <Sparkles className="text-emerald-500" />,
            tier: "Trial" 
          }
        ].map((feat, i) => (
          <div key={i} className="group relative p-8 bg-white rounded-[2rem] shadow-xl shadow-indigo-50 border border-slate-50 hover:border-indigo-100 transition-all overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-indigo-50 transition-colors">
                {feat.icon}
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded ${
                feat.tier === 'Pro' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'
              }`}>
                {feat.tier}
              </span>
            </div>
            <h3 className="font-bold text-xl mb-3 text-slate-900">{feat.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>

      <div className="pt-16 border-t border-slate-100 flex flex-col items-center gap-8">
        <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">Empowering professionals at</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 opacity-40 grayscale hover:grayscale-0 transition-all">
          <div className="font-black text-2xl text-slate-900">GOOGLE</div>
          <div className="font-black text-2xl text-slate-900">MICROSOFT</div>
          <div className="font-black text-2xl text-slate-900">AIRBNB</div>
          <div className="font-black text-2xl text-slate-900">STRIPE</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fcfdfe] pb-24 md:pb-0 md:pt-20">
      <Navigation currentView={currentView} setView={setCurrentView} isPro={isPro} />
      <main className="max-w-6xl mx-auto p-4 md:p-8">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
