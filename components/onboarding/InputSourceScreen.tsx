import React, { useState, useEffect } from 'react';
import { Smartphone, Watch, ChevronRight, Activity } from 'lucide-react';

interface Props {
  onNext: () => void;
}

const InputSourceScreen: React.FC<Props> = ({ onNext }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [inputMode, setInputMode] = useState<'phone' | 'wearable'>('phone');
  const [isPaired, setIsPaired] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleNext = () => {
    setIsVisible(false);
    setTimeout(onNext, 500);
  };

  const handlePair = () => {
    // Simulate Terra pairing flow
    setTimeout(() => {
      setIsPaired(true);
    }, 1000);
  };

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[#0b1121]/90 backdrop-blur-xl transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`relative w-full max-w-md bg-surface border border-primary/20 rounded-2xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] transform transition-all duration-700 ${isVisible ? 'translate-y-0 scale-100' : 'translate-y-10 scale-95'}`}>
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-2 text-primary">
          <Activity size={24} />
          <h1 className="text-xl font-bold tracking-[0.2em] uppercase">Input Source</h1>
        </div>
        <p className="text-xs text-slate-400 font-mono mb-8">Where should your system read signals from?</p>

        {/* Options */}
        <div className="space-y-4 mb-8">
          <button 
            onClick={() => setInputMode('phone')}
            className={`w-full p-4 rounded-xl border flex items-start gap-4 transition-all text-left group ${inputMode === 'phone' ? 'bg-primary/10 border-primary' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
          >
            <div className={`mt-1 p-2 rounded-lg ${inputMode === 'phone' ? 'text-primary bg-primary/20' : 'text-slate-500 bg-black/20'}`}>
              <Smartphone size={20} />
            </div>
            <div>
              <h4 className={`text-sm font-bold uppercase tracking-wide mb-1 ${inputMode === 'phone' ? 'text-white' : 'text-slate-300'}`}>Phone Only</h4>
              <p className="text-xs font-mono text-slate-400 leading-relaxed">Uses movement, screen time, and sleep patterns from your phone. No extra device needed.</p>
              <p className="text-[10px] font-mono text-slate-500 mt-2">Good for getting started.</p>
            </div>
          </button>

          <button 
            onClick={() => setInputMode('wearable')}
            className={`w-full p-4 rounded-xl border flex flex-col items-start gap-4 transition-all text-left group ${inputMode === 'wearable' ? 'bg-primary/10 border-primary' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
          >
            <div className="flex items-start gap-4">
              <div className={`mt-1 p-2 rounded-lg ${inputMode === 'wearable' ? 'text-primary bg-primary/20' : 'text-slate-500 bg-black/20'}`}>
                <Watch size={20} />
              </div>
              <div>
                <h4 className={`text-sm font-bold uppercase tracking-wide mb-1 ${inputMode === 'wearable' ? 'text-white' : 'text-slate-300'}`}>Wearable</h4>
                <p className="text-xs font-mono text-slate-400 leading-relaxed">Adds heart rate, HRV, skin temperature, and sleep architecture from your wearable.</p>
                <p className="text-[10px] font-mono text-slate-500 mt-2">Good for full physiological picture.</p>
              </div>
            </div>
            
            {inputMode === 'wearable' && (
              <div className="w-full mt-2 pt-4 border-t border-white/10 animate-fade-in-up">
                <p className="text-[10px] text-slate-400 font-mono mb-3">Supported: Apple Watch, Garmin, Fitbit, Oura</p>
                {isPaired ? (
                  <div className="flex items-center justify-between bg-regulated/10 border border-regulated/30 p-3 rounded text-regulated">
                    <span className="text-xs font-bold uppercase">Device Paired</span>
                    <span className="text-xs">✓</span>
                  </div>
                ) : (
                  <button 
                    onClick={(e) => { e.stopPropagation(); handlePair(); }}
                    className="w-full py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded text-xs font-bold uppercase tracking-wider text-white transition-colors"
                  >
                    Pair Device
                  </button>
                )}
              </div>
            )}
          </button>
        </div>

        <p className="text-[10px] text-slate-500 font-mono text-center mb-6">
          You can add or change your input source anytime from Control Panel.
        </p>

        {/* Action */}
        <button 
          onClick={handleNext}
          className="group w-full flex items-center justify-between px-6 py-4 bg-primary/10 border border-primary/50 hover:bg-primary/20 hover:border-primary text-primary hover:text-white rounded transition-all"
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Next</span>
          <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Progress Dots */}
        <div className="mt-6 flex justify-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
        </div>

      </div>
    </div>
  );
};

export default InputSourceScreen;
