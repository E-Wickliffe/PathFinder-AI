
import React from 'react';
import { ShieldCheck, Zap, Star, ArrowRight, Lock } from 'lucide-react';

interface PremiumGatewayProps {
  featureName: string;
  description: string;
  onUpgrade: () => void;
}

const PremiumGateway: React.FC<PremiumGatewayProps> = ({ featureName, description, onUpgrade }) => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 animate-fade-in">
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-indigo-100/50 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-8 md:p-12 space-y-8">
            <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Star size={14} className="fill-amber-500" />
              Premium Feature
            </div>
            
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                Unlock {featureName}
              </h2>
              <p className="text-slate-500 leading-relaxed">
                {description}
              </p>
            </div>

            <ul className="space-y-4">
              {[
                "Unlimited AI analysis sessions",
                "Advanced Gemini 3 Pro reasoning",
                "Personalized career roadmap exports",
                "Priority response times"
              ].map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                  <div className="bg-emerald-100 text-emerald-600 p-1 rounded-full">
                    <ShieldCheck size={16} />
                  </div>
                  {benefit}
                </li>
              ))}
            </ul>

            <button 
              onClick={onUpgrade}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 transition-all group"
            >
              Upgrade to PathFinder Pro
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <p className="text-center text-slate-400 text-xs">
              Secure checkout • Cancel anytime • 7-day free trial
            </p>
          </div>

          <div className="hidden md:flex bg-slate-50 relative items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-emerald-500/10" />
            <div className="relative z-10 flex flex-col items-center gap-6">
              <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-indigo-600">
                <Lock size={40} />
              </div>
              <div className="text-center px-8">
                <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Status</div>
                <div className="text-2xl font-black text-slate-800">LOCKED</div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-10 right-10 w-20 h-20 bg-indigo-100 rounded-full blur-2xl opacity-60" />
              <div className="absolute bottom-10 left-10 w-32 h-32 bg-emerald-100 rounded-full blur-3xl opacity-60" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumGateway;
