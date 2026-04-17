import React from 'react';
import { X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  activeModifiers: string[];
  toggleModifier: (mod: string) => void;
}

const MODIFIER_CATEGORIES = [
  { name: 'SUBSTANCES', items: ['Caffeine', 'Alcohol', 'Meds taken', 'Meds wearing off', 'Nicotine', 'Cannabis', 'Sugar spike'] },
  { name: 'PHYSIOLOGICAL', items: ['Period/PMS', 'Illness', 'Pain', 'Hunger', 'Dehydration', 'Sleep-deprived', 'Post-exercise'] },
  { name: 'SOCIAL', items: ['Masking', 'Post-social', 'Anticipating social', 'In conflict', 'Alone (chosen)', 'Alone (not chosen)'] },
  { name: 'ENVIRONMENTAL', items: ['Traveling', 'New place', 'Weather change'] },
  { name: 'INTERNAL', items: ['Ruminating', 'Hyperfocusing', 'Executive function crash'] }
];

export const ModifierSheet: React.FC<Props> = ({ isOpen, onClose, activeModifiers, toggleModifier }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col justify-end pointer-events-auto">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" 
        onClick={onClose}
      />
      
      {/* Sheet */}
      <div className="relative w-full max-h-[85vh] bg-[#0b1121] border-t border-white/10 rounded-t-3xl shadow-2xl flex flex-col animate-fade-in-up">
        {/* Handle */}
        <div className="w-full flex justify-center pt-3 pb-2" onClick={onClose}>
          <div className="w-12 h-1.5 bg-white/20 rounded-full cursor-pointer" />
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-24 pt-2 no-scrollbar">
          
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Active Modifiers</h3>
            <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${activeModifiers.length > 0 ? 'bg-primary/20 text-primary' : 'bg-white/5 text-slate-500'}`}>
              {activeModifiers.length} ACTIVE
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {activeModifiers.length > 0 ? activeModifiers.map(m => (
              <button key={m} onClick={() => toggleModifier(m)} className="px-4 py-2 rounded-full bg-primary/20 border border-primary/50 text-primary text-xs font-bold transition-colors">
                {m}
              </button>
            )) : (
              <span className="text-xs text-slate-500 italic">No active modifiers</span>
            )}
          </div>

          <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-6">Available Modifiers</h3>
          
          <div className="space-y-8">
            {MODIFIER_CATEGORIES.map(cat => (
              <div key={cat.name}>
                <h4 className="text-[10px] font-mono text-slate-500 mb-3">{cat.name}</h4>
                <div className="flex flex-wrap gap-2">
                  {cat.items.filter(m => !activeModifiers.includes(m)).map(m => (
                    <button key={m} onClick={() => toggleModifier(m)} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-medium hover:bg-white/10 transition-colors">
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default ModifierSheet;
