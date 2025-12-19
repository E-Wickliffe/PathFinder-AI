
import React, { useState } from 'react';
import { ShieldCheck, Zap, Star, ArrowRight, Lock, Wallet, Coins, Bitcoin, Cpu, CheckCircle2, Loader2 } from 'lucide-react';

interface PremiumGatewayProps {
  featureName: string;
  description: string;
  onUpgrade: () => void;
}

type PaymentMethod = 'standard' | 'crypto';

const PremiumGateway: React.FC<PremiumGatewayProps> = ({ featureName, description, onUpgrade }) => {
  const [method, setMethod] = useState<PaymentMethod>('crypto');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [walletConnected, setWalletConnected] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('ETH');

  const handleConnectWallet = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setWalletConnected(true);
    }, 1500);
  };

  const handleCryptoPayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onUpgrade();
    }, 2500);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 animate-fade-in">
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-indigo-100/50 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-8 md:p-12 space-y-6">
            <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Star size={14} className="fill-amber-500" />
              Premium Feature
            </div>
            
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                Unlock {featureName}
              </h2>
              <p className="text-slate-500 leading-relaxed text-sm">
                {description}
              </p>
            </div>

            <div className="flex bg-slate-100 p-1 rounded-2xl">
              <button 
                onClick={() => setMethod('standard')}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${method === 'standard' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Standard
              </button>
              <button 
                onClick={() => setMethod('crypto')}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${method === 'crypto' ? 'bg-indigo-600 shadow-sm text-white' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <Coins size={14} />
                Digital Currency
              </button>
            </div>

            {method === 'standard' ? (
              <div className="space-y-6">
                <ul className="space-y-3">
                  {["Unlimited AI sessions", "Priority Gemini 3 Pro reasoning", "Export as PDF/TXT"].map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                      <div className="bg-emerald-100 text-emerald-600 p-1 rounded-full">
                        <ShieldCheck size={14} />
                      </div>
                      {benefit}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={onUpgrade}
                  className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 transition-all group"
                >
                  Pay with Card
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ) : (
              <div className="space-y-6 bg-slate-900 p-6 rounded-3xl text-white">
                {!walletConnected ? (
                  <div className="space-y-4 text-center py-4">
                    <div className="w-16 h-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto text-indigo-400">
                      <Wallet size={32} />
                    </div>
                    <h3 className="font-bold text-lg">Connect Wallet</h3>
                    <p className="text-slate-400 text-xs px-4">Connect your digital wallet to pay with ETH, SOL, or PathTokens.</p>
                    <button 
                      onClick={handleConnectWallet}
                      disabled={isConnecting}
                      className="w-full py-3 bg-white text-slate-900 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-100 transition-all"
                    >
                      {isConnecting ? <Loader2 className="animate-spin" size={18} /> : <Cpu size={18} />}
                      {isConnecting ? 'Detecting Wallet...' : 'Connect MetaMask / Phantom'}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase">
                      <span>Select Currency</span>
                      <span className="text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 size={12} /> Connected: 0x4f...e5a
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2">
                      {['ETH', 'SOL', 'PTK'].map(curr => (
                        <button 
                          key={curr}
                          onClick={() => setSelectedCurrency(curr)}
                          className={`py-3 rounded-xl border text-sm font-black transition-all ${selectedCurrency === curr ? 'bg-indigo-500 border-indigo-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-500 hover:border-slate-600'}`}
                        >
                          {curr}
                        </button>
                      ))}
                    </div>

                    <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-slate-400 text-xs">PathFinder Pro (Lifetime)</span>
                        <span className="font-bold text-sm">0.005 {selectedCurrency}</span>
                      </div>
                      <div className="text-[10px] text-slate-500">Gas estimate: ~0.0001 {selectedCurrency}</div>
                    </div>

                    <button 
                      onClick={handleCryptoPayment}
                      disabled={isProcessing}
                      className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-900/50"
                    >
                      {isProcessing ? <Loader2 className="animate-spin" size={20} /> : <Bitcoin size={20} />}
                      {isProcessing ? 'Processing Transaction...' : `Confirm Payment in ${selectedCurrency}`}
                    </button>
                  </div>
                )}
              </div>
            )}
            
            <p className="text-center text-slate-400 text-[10px] uppercase tracking-widest font-bold">
              Secure Digital Transaction • No Fiat Required
            </p>
          </div>

          <div className="hidden md:flex bg-slate-50 relative items-center justify-center overflow-hidden border-l border-slate-100">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-emerald-500/5" />
            <div className="relative z-10 flex flex-col items-center gap-6">
              <div className="w-24 h-24 bg-white rounded-[2rem] shadow-2xl flex items-center justify-center text-indigo-600 transform hover:rotate-12 transition-transform cursor-pointer">
                {method === 'standard' ? <Lock size={40} /> : <Coins size={40} className="text-amber-500" />}
              </div>
              <div className="text-center px-8">
                <div className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Access Protocol</div>
                <div className="text-2xl font-black text-slate-900">ENCRYPTED</div>
              </div>
              
              <div className="absolute top-10 right-10 w-20 h-20 bg-indigo-100 rounded-full blur-2xl opacity-60 animate-pulse" />
              <div className="absolute bottom-10 left-10 w-32 h-32 bg-emerald-100 rounded-full blur-3xl opacity-60 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumGateway;
