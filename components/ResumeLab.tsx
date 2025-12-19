
import React, { useState } from 'react';
import { Upload, FileSearch, CheckCircle2, AlertCircle, Download, Lock, Star, Sparkles } from 'lucide-react';
import { analyzeResume } from '../services/geminiService';
import { MAX_FREE_USAGE } from '../App';

interface ResumeLabProps {
  isPro: boolean;
  onUpgrade: () => void;
  onUsage: () => void;
  usageCount: number;
}

const ResumeLab: React.FC<ResumeLabProps> = ({ isPro, onUpgrade, onUsage, usageCount }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);

  const isLimitReached = !isPro && usageCount >= MAX_FREE_USAGE;

  const processFile = (file: File) => {
    if (isLimitReached) {
      onUpgrade();
      return;
    }
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      alert("Please upload an image file (JPEG/PNG) of your resume.");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) processFile(selected);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!isLimitReached) setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleAnalyze = async () => {
    if (!preview || isLimitReached) return;
    setIsAnalyzing(true);
    setFeedback(null);
    setShowPaywall(false);
    try {
      const base64 = preview.split(',')[1];
      const result = await analyzeResume(base64);
      setFeedback(result);
      onUsage();
    } catch (err) {
      setFeedback("Sorry, I couldn't analyze the resume at this time.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleExport = () => {
    if (!isPro) {
      setShowPaywall(true);
      return;
    }
    if (!feedback) return;
    const blob = new Blob([feedback], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resume_critique_${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-2xl font-bold text-slate-800">Resume Analyzer</h2>
          {!isPro && (
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
              <Sparkles size={14} className="text-indigo-500" />
              <span className="text-xs font-bold text-slate-500">
                {Math.max(0, MAX_FREE_USAGE - usageCount)} Free Credits Left
              </span>
            </div>
          )}
        </div>
        <p className="text-slate-500 mb-6">Drag and drop or upload an image of your resume for instant AI critique.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative border-2 border-dashed rounded-3xl flex flex-col items-center justify-center h-80 transition-all duration-300 ${
                isDragging 
                  ? 'border-indigo-500 bg-indigo-50 scale-[1.02]' 
                  : preview 
                    ? 'border-indigo-200 bg-indigo-50/30' 
                    : 'border-slate-200 hover:border-indigo-400 bg-slate-50'
              } ${isLimitReached && !preview ? 'opacity-50 grayscale' : ''}`}
            >
              {preview ? (
                <div className="relative h-full w-full p-4">
                  <img src={preview} alt="Resume Preview" className="h-full w-full object-contain rounded-xl" />
                  <button 
                    onClick={() => setPreview(null)}
                    className="absolute top-6 right-6 bg-slate-800/80 text-white p-2 rounded-full hover:bg-slate-900 transition-colors"
                  >
                    <AlertCircle size={16} />
                  </button>
                </div>
              ) : (
                <div className="text-center pointer-events-none p-6">
                  <Upload className={`mx-auto mb-4 transition-colors ${isDragging ? 'text-indigo-600' : 'text-slate-400'}`} size={48} />
                  <p className="text-slate-600 font-semibold">{isLimitReached ? 'Limit Reached' : 'Drop your resume here'}</p>
                  <p className="text-slate-400 text-sm mt-1">
                    {isLimitReached ? 'Upgrade to Pro to analyze more resumes' : 'or click to browse files'}
                  </p>
                </div>
              )}
              {!preview && (
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  disabled={isLimitReached}
                  className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed"
                />
              )}
            </div>

            {isLimitReached && !feedback ? (
              <button
                onClick={onUpgrade}
                className="w-full py-4 bg-amber-500 text-white rounded-2xl font-black hover:bg-amber-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-100"
              >
                <Star size={20} className="fill-white" />
                Upgrade to Pro for Unlimited Analysis
              </button>
            ) : (
              <button
                onClick={handleAnalyze}
                disabled={!preview || isAnalyzing || isLimitReached}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-indigo-100"
              >
                {isAnalyzing ? (
                  <>
                    <FileSearch className="animate-spin" /> Analyzing Content...
                  </>
                ) : isLimitReached ? (
                  'Daily Limit Reached'
                ) : (
                  'Critique Resume'
                )}
              </button>
            )}
          </div>

          <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 flex flex-col min-h-[400px]">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <CheckCircle2 className="text-emerald-500" size={18} /> Feedback & Improvements
            </h3>
            <div className="flex-1 overflow-y-auto max-h-[500px] pr-2 custom-scrollbar">
              {feedback ? (
                <div className="prose prose-sm text-slate-600 whitespace-pre-line animate-fade-in pb-4">
                  {feedback}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-40">
                  <FileSearch size={48} className="mb-4 text-slate-300" />
                  <p className="text-sm font-medium">Your detailed analysis will appear here after upload.</p>
                </div>
              )}
            </div>
            
            {feedback && (
              <div className="mt-6 space-y-3 pt-4 border-t border-slate-200">
                {showPaywall && !isPro && (
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl animate-fade-in mb-3">
                    <div className="flex items-center gap-2 text-amber-800 font-bold text-sm mb-1">
                      <Star size={16} className="fill-amber-500" />
                      Exporting requires Pro
                    </div>
                    <p className="text-amber-700 text-xs mb-3">Get a downloadable PDF/TXT version of your critique to keep forever.</p>
                    <button 
                      onClick={onUpgrade}
                      className="w-full py-2 bg-amber-500 text-white rounded-lg text-sm font-bold hover:bg-amber-600 transition-colors"
                    >
                      Unlock Pro Export
                    </button>
                  </div>
                )}
                
                <button
                  onClick={handleExport}
                  className={`flex items-center justify-center gap-2 w-full py-4 px-4 rounded-xl font-bold text-sm transition-all shadow-sm border ${
                    isPro 
                      ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50' 
                      : 'bg-indigo-50 border-indigo-100 text-indigo-700 hover:bg-indigo-100'
                  }`}
                >
                  {isPro ? <Download size={18} /> : <Lock size={18} />}
                  {isPro ? 'Download Feedback (.txt)' : 'Unlock Export to PDF/TXT'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeLab;
