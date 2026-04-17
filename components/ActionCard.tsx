
import React from 'react';
import { Intervention } from '../types';
import { Play } from 'lucide-react';

interface Props {
  action: Intervention;
  onStart: (action: Intervention) => void;
}

const ActionCard: React.FC<Props> = ({ action, onStart }) => {
  return (
    <div className="relative w-full max-w-sm mx-auto group cursor-pointer" onClick={() => onStart(action)}>
      {/* Glow Effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-primary/0 rounded-lg blur opacity-30 group-hover:opacity-70 transition duration-500" />
      
      {/* Card Content */}
      <div className="relative bg-[#0b1121]/80 backdrop-blur-xl border border-primary/20 group-hover:border-primary/50 rounded-xl p-6 overflow-hidden transition-colors duration-500">
        
        {/* Header - The INSIGHT (The Why) */}
        <div className="mb-6 border-b border-white/5 pb-4">
          <div className="flex items-center gap-2 mb-2">
             <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
             <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary">
               System Insight
             </span>
          </div>
          <p className="text-slate-300 text-sm font-medium leading-relaxed">
            "{action.insight}"
          </p>
        </div>

        {/* Content - The ASSIST (The What) */}
        <div className="mb-6">
            <h2 className="text-2xl font-light mb-2 leading-tight font-sans tracking-wide text-white group-hover:text-primary transition-colors">{action.title}</h2>
            <p className="text-slate-500 text-xs font-mono font-bold uppercase tracking-wider">
               {action.instruction}
            </p>
        </div>

        {/* Action Button - Visual Only (Whole card is clickable) */}
        <div className="w-full relative overflow-hidden rounded-lg border border-primary/30 bg-primary/10 group-hover:bg-primary/20 transition-all duration-300">
            <div className="flex items-center justify-between px-6 py-4">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary group-hover:text-white transition-colors">
                   Start Assist
                </span>
                <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono text-slate-400">{action.durationSec}s</span>
                    <div className="p-1 rounded-full bg-primary/20 group-hover:bg-primary text-primary group-hover:text-white transition-all">
                        <Play size={12} fill="currentColor" />
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ActionCard;
