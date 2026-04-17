import React, { useState, useEffect } from 'react';
import { Lock, Heart, Bell, Activity, ChevronRight } from 'lucide-react';

interface Props {
  onNext: () => void;
}

const PermissionsScreen: React.FC<Props> = ({ onNext }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [healthGranted, setHealthGranted] = useState<boolean | null>(null);
  const [notificationsGranted, setNotificationsGranted] = useState<boolean | null>(null);
  const [motionGranted, setMotionGranted] = useState<boolean | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleNext = () => {
    setIsVisible(false);
    setTimeout(onNext, 500);
  };

  const handleGrant = (setter: React.Dispatch<React.SetStateAction<boolean | null>>) => {
    // Simulate OS permission dialog
    setTimeout(() => {
      setter(true);
    }, 500);
  };

  const PermissionRow = ({ 
    icon, 
    title, 
    desc, 
    subDesc, 
    granted, 
    onGrant 
  }: { 
    icon: React.ReactNode, 
    title: string, 
    desc: string, 
    subDesc: string, 
    granted: boolean | null, 
    onGrant: () => void 
  }) => (
    <div className="p-4 rounded-xl border bg-white/5 border-white/5 flex items-start gap-4">
      <div className="mt-1 p-2 rounded-lg text-slate-400 bg-black/20">
        {icon}
      </div>
      <div className="flex-1">
        <h4 className="text-sm font-bold uppercase tracking-wide text-white mb-1">{title}</h4>
        <p className="text-xs font-mono text-slate-400 leading-relaxed">{desc}</p>
        <p className="text-[10px] font-mono text-slate-500 mt-1 mb-3">{subDesc}</p>
        
        {granted === true ? (
          <div className="flex items-center gap-2 text-regulated text-xs font-bold uppercase">
            <span>Granted</span>
            <span>✓</span>
          </div>
        ) : granted === false ? (
          <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase">
            <span>Not Now</span>
          </div>
        ) : (
          <button 
            onClick={onGrant}
            className="py-1.5 px-4 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded text-[10px] font-bold uppercase tracking-wider text-primary transition-colors"
          >
            Allow
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[#0b1121]/90 backdrop-blur-xl transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`relative w-full max-w-md bg-surface border border-primary/20 rounded-2xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] transform transition-all duration-700 ${isVisible ? 'translate-y-0 scale-100' : 'translate-y-10 scale-95'}`}>
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-2 text-primary">
          <Lock size={24} />
          <h1 className="text-xl font-bold tracking-[0.2em] uppercase">System Permissions</h1>
        </div>
        <p className="text-xs text-slate-400 font-mono mb-8">Your OS needs access to read your signals.</p>

        {/* Options */}
        <div className="space-y-3 mb-8 max-h-[50vh] overflow-y-auto no-scrollbar">
          <PermissionRow 
            icon={<Heart size={20} />}
            title="Health Data"
            desc="Read heart rate, sleep, and movement data."
            subDesc="This is how the system detects your state."
            granted={healthGranted}
            onGrant={() => handleGrant(setHealthGranted)}
          />
          <PermissionRow 
            icon={<Bell size={20} />}
            title="Notifications"
            desc="Send 1-2 alerts when your system shifts."
            subDesc="Sparse and suppressible. Never during fragile states."
            granted={notificationsGranted}
            onGrant={() => handleGrant(setNotificationsGranted)}
          />
          <PermissionRow 
            icon={<Activity size={20} />}
            title="Motion & Activity"
            desc="Track movement patterns for context."
            subDesc="Helps distinguish active vs sedentary load."
            granted={motionGranted}
            onGrant={() => handleGrant(setMotionGranted)}
          />
        </div>

        <p className="text-[10px] text-slate-500 font-mono text-center mb-6">
          Declined permissions can be enabled later from your phone's settings. The system works with reduced accuracy.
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
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
        </div>

      </div>
    </div>
  );
};

export default PermissionsScreen;
