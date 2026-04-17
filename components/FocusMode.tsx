
import React, { useState, useEffect, useMemo } from 'react';
import { X, CheckCircle, ArrowRight, ChevronLeft, AlertTriangle, ThumbsUp, ThumbsDown, Minus } from 'lucide-react';
import { Intervention, FeedbackType } from '../types';
import { submitFeedback } from '../services/engine';

interface Props {
  intervention: Intervention;
  onComplete: () => void;
  onCancel: () => void;
}

const FocusMode: React.FC<Props> = ({ intervention, onComplete, onCancel }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isProtocolDone, setIsProtocolDone] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [feedbackGiven, setFeedbackGiven] = useState<FeedbackType | null>(null);
  
  // Auto-Advance & Animation State
  const [stepProgress, setStepProgress] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const stepDuration = useMemo(() => {
    return Math.max(5, Math.floor(intervention.durationSec / intervention.steps.length));
  }, [intervention]);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isProtocolDone || isTransitioning || showExitConfirm) return;

    const intervalMs = 100;
    const increment = 100 / ((stepDuration * 1000) / intervalMs);

    const timer = setInterval(() => {
      setStepProgress((prev) => {
        if (prev >= 100) {
          triggerStepCompletion();
          return 100;
        }
        return prev + increment;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [currentStep, isProtocolDone, isTransitioning, stepDuration, showExitConfirm]);

  const triggerStepCompletion = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    setTimeout(() => {
      if (currentStep < intervention.steps.length - 1) {
        setCurrentStep(prev => prev + 1);
        setStepProgress(0);
        setIsTransitioning(false);
      } else {
        setIsProtocolDone(true);
        setIsTransitioning(false);
      }
    }, 300); 
  };

  const handleTap = () => {
    if (isProtocolDone) {
      // Waiting for feedback
    } else {
      triggerStepCompletion();
    }
  };

  const handleFeedback = (type: FeedbackType) => {
      setFeedbackGiven(type);
      submitFeedback(intervention.id, type);
      // Short delay to show the effect before closing
      setTimeout(() => {
          onComplete();
      }, 800);
  };

  const handleCancelClick = () => {
    if (elapsed < 5 && !isProtocolDone) {
        onCancel();
    } else {
        setShowExitConfirm(true);
    }
  };

  const handleBack = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isProtocolDone) setIsProtocolDone(false);
    else if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      setStepProgress(0);
    }
  };

  const ambientFill = Math.min((elapsed / intervention.durationSec) * 100, 100);

  // --- RENDER ---
  return (
    <div className="fixed inset-0 z-[999] bg-black text-white flex flex-col animate-fade-in-up overflow-hidden font-sans select-none">
      
      {/* 0. FEEDBACK EFFECT LAYERS */}
      <div className={`absolute inset-0 bg-emerald-500/20 z-[80] transition-opacity duration-700 pointer-events-none ${feedbackGiven === 'better' ? 'opacity-100' : 'opacity-0'}`} />
      <div className={`absolute inset-0 bg-slate-900 z-[80] transition-opacity duration-700 pointer-events-none ${feedbackGiven === 'worse' || feedbackGiven === 'same' ? 'opacity-90' : 'opacity-0'}`} />

      {/* 1. AMBIENT TIME LAYER */}
      <div 
        className="absolute inset-x-0 bottom-0 bg-primary/10 transition-all duration-1000 ease-linear pointer-events-none"
        style={{ height: `${ambientFill}%` }}
      />

      {/* 2.5 EXIT CONFIRMATION */}
      {showExitConfirm && (
        <div className="absolute inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-8 animate-fade-in-up">
            <div className="w-full max-w-sm bg-surface border border-white/10 rounded-2xl p-6 text-center shadow-2xl">
                <AlertTriangle size={32} className="text-yellow-500 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">Stop Assist?</h3>
                <div className="flex gap-3 mt-6">
                    <button onClick={() => setShowExitConfirm(false)} className="flex-1 py-3 rounded-lg bg-white text-black font-bold uppercase text-xs tracking-wider">Resume</button>
                    <button onClick={onCancel} className="flex-1 py-3 rounded-lg bg-white/10 text-slate-300 hover:text-white font-bold uppercase text-xs tracking-wider">Exit</button>
                </div>
            </div>
        </div>
      )}

      {/* 3. HEADER */}
      <div className={`relative z-50 p-8 flex justify-between items-start transition-opacity duration-500 ${isProtocolDone ? 'opacity-0' : 'opacity-100'}`}>
        <div className="flex gap-2 mt-2 items-center">
           {intervention.steps.map((_, idx) => {
             const isFinished = idx < currentStep || isProtocolDone;
             const isActive = idx === currentStep && !isProtocolDone;
             return (
               <div key={idx} className={`h-1.5 rounded-full transition-all duration-500 ${isActive ? 'w-12 bg-primary' : isFinished ? 'w-8 bg-emerald-500/50' : 'w-8 bg-white/10'}`} />
             );
           })}
        </div>
        <button onClick={handleCancelClick} className="p-3 rounded-full bg-white/5 hover:bg-white/20 text-slate-500 hover:text-white transition-colors"><X size={24} /></button>
      </div>

      {/* 4. CONTENT */}
      <div className="flex-1 relative flex flex-col items-center justify-center px-8 z-40 text-center">
         
         {!isProtocolDone ? (
            <div key={currentStep} className={`w-full max-w-lg space-y-12 transition-all duration-300 ease-out transform ${isTransitioning ? 'opacity-0 translate-y-4 blur-sm scale-95' : 'opacity-100 translate-y-0 blur-0 scale-100'}`}>
                <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden mx-auto">
                    <div className="h-full bg-primary/50 transition-all duration-100 ease-linear" style={{ width: `${stepProgress}%` }} />
                </div>
                <h1 className="text-4xl md:text-5xl font-light leading-snug tracking-wide text-white drop-shadow-lg">{intervention.steps[currentStep]}</h1>
            </div>
         ) : !feedbackGiven ? (
             // FEEDBACK UI
             <div className="text-center space-y-8 animate-fade-in-up relative z-[70] w-full max-w-md">
                 <h1 className="text-2xl font-bold text-white mb-2 uppercase tracking-widest">Feedback Loop</h1>
                 <p className="text-slate-400 font-mono text-xs">Help the engine learn your physiology.</p>
                 
                 <div className="grid grid-cols-3 gap-4 mt-8">
                    <button onClick={() => handleFeedback('worse')} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-red-500/20 border border-white/5 hover:border-red-500/50 transition-all group">
                        <ThumbsDown size={24} className="text-slate-500 group-hover:text-red-400 transition-colors" />
                        <span className="text-[10px] uppercase font-bold text-slate-500 group-hover:text-red-400">Worse</span>
                    </button>
                    <button onClick={() => handleFeedback('same')} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-slate-500/20 border border-white/5 hover:border-slate-500/50 transition-all group">
                        <Minus size={24} className="text-slate-500 group-hover:text-white transition-colors" />
                        <span className="text-[10px] uppercase font-bold text-slate-500 group-hover:text-white">Same</span>
                    </button>
                    <button onClick={() => handleFeedback('better')} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-emerald-500/20 border border-white/5 hover:border-emerald-500/50 transition-all group">
                        <ThumbsUp size={24} className="text-slate-500 group-hover:text-emerald-400 transition-colors" />
                        <span className="text-[10px] uppercase font-bold text-slate-500 group-hover:text-emerald-400">Better</span>
                    </button>
                 </div>
             </div>
         ) : (
            // THANK YOU STATE
            <div className="text-center animate-pulse">
                <CheckCircle size={48} className="mx-auto text-emerald-400 mb-4" />
                <span className="text-sm font-bold uppercase tracking-widest text-white">Signal Received</span>
            </div>
         )}

      </div>

      {/* 5. INTERACTION ZONE (Only active during steps) */}
      {!isProtocolDone && (
          <div className="relative z-50 flex-none h-1/3 flex flex-col justify-end pb-8 px-6 bg-gradient-to-t from-black via-black/80 to-transparent">
            <button onClick={handleTap} className="w-full h-24 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md flex items-center justify-between px-8 group transition-all active:scale-[0.98]">
                <div className="flex flex-col text-left">
                    <span className="text-[10px] uppercase tracking-widest text-slate-400">{isTransitioning ? 'Advancing...' : 'Tap to confirm'}</span>
                    <span className="text-xl font-bold text-white group-hover:text-primary transition-colors">{currentStep === intervention.steps.length - 1 ? 'Finish Assist' : 'Next'}</span>
                </div>
                {isTransitioning ? <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <ArrowRight className="text-slate-500 group-hover:text-white" size={24} />}
            </button>
            <div className="h-12 flex items-center justify-center mt-4">
                {currentStep > 0 && !isTransitioning && <button onClick={handleBack} className="flex items-center gap-2 text-slate-500 hover:text-white text-xs uppercase tracking-widest py-4 px-8"><ChevronLeft size={12} /> Back</button>}
            </div>
          </div>
      )}
    </div>
  );
};

export default FocusMode;
