
import React, { useEffect, useState } from 'react';
import { Activity, Zap, Shield, ChevronRight, Hexagon } from 'lucide-react';

interface Props {
  onComplete: () => void;
}

const WelcomeOverlay: React.FC<Props> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Small delay for smooth entrance animation
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(onComplete, 500); // Wait for exit animation
  };

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center p-6 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#0b1121]/90 backdrop-blur-xl" />

      {/* Card */}
      <div className={`relative w-full max-w-md bg-surface border border-primary/20 rounded-2xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] transform transition-all duration-700 ${isVisible ? 'translate-y-0 scale-100' : 'translate-y-10 scale-95'}`}>
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-8 text-primary">
          <Hexagon size={24} className="animate-spin-slow" />
          <h1 className="text-xl font-bold tracking-[0.2em] uppercase">NeuraEase OS <span className="text-xs opacity-50 ml-2">V1.0</span></h1>
        </div>

        {/* Value Props */}
        <div className="space-y-6 mb-10">
          <div className="flex gap-4">
            <div className="mt-1 p-2 rounded bg-white/5 border border-white/5 h-min text-regulated"><Activity size={18} /></div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-1">1. Current State</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-mono">
                The Orb reflects your real-time nervous system load. From Regulated to Overwhelmed.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="mt-1 p-2 rounded bg-white/5 border border-white/5 h-min text-primary"><Zap size={18} /></div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-1">2. Energy Forecast</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-mono">
                Tap the status to see your 6-hour projection. We predict sensitivity before it happens.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="mt-1 p-2 rounded bg-white/5 border border-white/5 h-min text-strained"><Shield size={18} /></div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-1">3. System Insights</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-mono">
                We surface patterns in your nervous system you can't feel yet.
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mb-8 p-3 rounded bg-white/5 border-l-2 border-slate-600">
           <p className="text-[9px] text-slate-500 font-mono leading-relaxed">
             NOTE: This is a decision-support tool, not a medical device. It tracks physiological trends, not clinical diagnoses.
           </p>
        </div>

        {/* Action */}
        <button 
          onClick={handleDismiss}
          className="group w-full flex items-center justify-between px-6 py-4 bg-primary/10 border border-primary/50 hover:bg-primary/20 hover:border-primary text-primary hover:text-white rounded transition-all"
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Next</span>
          <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Progress Dots */}
        <div className="mt-6 flex justify-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
        </div>

      </div>
    </div>
  );
};

export default WelcomeOverlay;
