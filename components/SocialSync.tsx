
import React, { useState } from 'react';
import { Linkedin, Link, CheckCircle2, Shield, Info, Loader2, Sparkles, Send } from 'lucide-react';
import { analyzeSocialProfile } from '../services/geminiService';

interface SocialSyncProps {
  onSyncComplete: (data: any) => void;
}

const SocialSync: React.FC<SocialSyncProps> = ({ onSyncComplete }) => {
  const [profileText, setProfileText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const handleManualSync = async () => {
    if (!profileText.trim()) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeSocialProfile(profileText);
      onSyncComplete(result);
      setIsConnected(true);
    } catch (err) {
      alert("Failed to analyze profile content.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="bg-[#0077B5] p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles size={14} />
              Professional Integration
            </div>
            <h2 className="text-4xl font-black">Sync your LinkedIn</h2>
            <p className="text-white/80 max-w-md">
              Connect your professional profile to let PathFinder AI automatically tailor its coaching based on your real experience and skills.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <button 
                onClick={() => setIsConnected(true)}
                className="bg-white text-[#0077B5] px-8 py-3 rounded-2xl font-black hover:scale-105 transition-all shadow-xl flex items-center gap-2"
              >
                <Linkedin size={20} />
                Connect Official API
              </button>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="w-48 h-48 bg-white/10 rounded-[3rem] border-4 border-white/20 flex items-center justify-center relative">
              <Linkedin size={80} className="text-white opacity-40" />
              <div className="absolute -bottom-4 -right-4 bg-emerald-500 p-4 rounded-full border-4 border-[#0077B5] text-white">
                <CheckCircle2 size={32} />
              </div>
            </div>
          </div>
        </div>

        <div className="p-12 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-slate-800 font-black uppercase text-xs tracking-[0.2em]">
                <Info size={14} className="text-indigo-500" />
                Alternative Method
              </div>
              <h3 className="text-xl font-bold">Manual Profile Import</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                If you prefer not to connect your account directly, paste your LinkedIn "About" section or recent job descriptions below. Our AI will extract the relevant skill nodes.
              </p>
              <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Shield size={20} className="text-indigo-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-sm text-slate-800">Privacy First</h4>
                  <p className="text-xs text-slate-500">Data is used only for personalizing your dashboard and is not shared with recruiters.</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <textarea
                value={profileText}
                onChange={(e) => setProfileText(e.target.value)}
                placeholder="Paste professional summary or experience details here..."
                className="w-full h-48 bg-slate-50 border border-slate-200 rounded-2xl p-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all custom-scrollbar"
              />
              <button
                onClick={handleManualSync}
                disabled={isAnalyzing || !profileText.trim()}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all disabled:opacity-50"
              >
                {isAnalyzing ? <Loader2 className="animate-spin" /> : <Send size={18} />}
                {isAnalyzing ? 'Analyzing Professional Data...' : 'Import Data with AI'}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {isConnected && (
        <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-[2rem] flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-4">
            <div className="bg-emerald-500 text-white p-2 rounded-xl">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <h4 className="font-black text-emerald-900">Social Sync Active</h4>
              <p className="text-emerald-700 text-sm">Your professional profile is feeding into your career roadmap.</p>
            </div>
          </div>
          <button className="text-emerald-600 font-bold text-sm hover:underline">Manage Connection</button>
        </div>
      )}
    </div>
  );
};

export default SocialSync;
