import React, { useState, useEffect } from 'react';
import { Sliders, ChevronRight } from 'lucide-react';

interface Props {
  onNext: () => void;
}

const MicroCalibrationScreen: React.FC<Props> = ({ onNext }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [wakeTime, setWakeTime] = useState<string | null>(null);
  const [predictability, setPredictability] = useState<string | null>(null);
  const [skippedQ1, setSkippedQ1] = useState(false);
  const [skippedQ2, setSkippedQ2] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleNext = () => {
    setIsVisible(false);
    setTimeout(onNext, 500);
  };

  const wakeOptions = ['Before 7 AM', '7–9 AM', '9–11 AM', 'Irregular'];
  const predictabilityOptions = ['Very routine', 'Mostly routine', 'Pretty unpredictable', 'Chaotic'];

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[#0b1121]/90 backdrop-blur-xl transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`relative w-full max-w-md bg-surface border border-primary/20 rounded-2xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] transform transition-all duration-700 ${isVisible ? 'translate-y-0 scale-100' : 'translate-y-10 scale-95'}`}>
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-2 text-primary">
          <Sliders size={24} />
          <h1 className="text-xl font-bold tracking-[0.2em] uppercase">System Calibration</h1>
        </div>
        <p className="text-xs text-slate-400 font-mono mb-8">Two quick readings to initialise your baseline. Both optional.</p>

        {/* Questions */}
        <div className="space-y-8 mb-8">
          
          {/* Question 1 */}
          <div className={`transition-opacity duration-300 ${skippedQ1 ? 'opacity-40 grayscale' : ''}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white">When do you usually wake up?</h3>
              <button 
                onClick={() => { setSkippedQ1(true); setWakeTime(null); }}
                disabled={skippedQ1}
                className="text-[10px] font-mono text-slate-500 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-default"
              >
                {skippedQ1 ? 'Skipped' : 'Skip'}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {wakeOptions.map(opt => (
                <button
                  key={opt}
                  onClick={() => { setWakeTime(opt); setSkippedQ1(false); }}
                  className={`p-3 rounded-lg border text-xs font-mono transition-all ${
                    wakeTime === opt 
                      ? 'bg-primary/20 border-primary text-white' 
                      : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-slate-200'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Question 2 */}
          <div className={`transition-opacity duration-300 ${skippedQ2 ? 'opacity-40 grayscale' : ''}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white">How predictable are your days?</h3>
              <button 
                onClick={() => { setSkippedQ2(true); setPredictability(null); }}
                disabled={skippedQ2}
                className="text-[10px] font-mono text-slate-500 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-default"
              >
                {skippedQ2 ? 'Skipped' : 'Skip'}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {predictabilityOptions.map(opt => (
                <button
                  key={opt}
                  onClick={() => { setPredictability(opt); setSkippedQ2(false); }}
                  className={`p-3 rounded-lg border text-xs font-mono transition-all ${
                    predictability === opt 
                      ? 'bg-primary/20 border-primary text-white' 
                      : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-slate-200'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Action */}
        <button 
          onClick={handleNext}
          className="group w-full flex items-center justify-between px-6 py-4 bg-primary/10 border border-primary/50 hover:bg-primary/20 hover:border-primary text-primary hover:text-white rounded transition-all"
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Boot Up</span>
          <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Progress Dots */}
        <div className="mt-6 flex justify-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
        </div>

      </div>
    </div>
  );
};

export default MicroCalibrationScreen;
