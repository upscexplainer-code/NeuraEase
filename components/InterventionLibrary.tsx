
import React, { useState, useMemo } from 'react';
import { Intervention, SystemState, UserContext } from '../types';
import { INTERVENTIONS } from '../services/engine';
import { X, Shield, Play, Zap, Brain, Wind, Move, Box, CheckCircle, List, Sparkles } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (intervention: Intervention) => void;
  currentState: SystemState;
  currentContext: UserContext;
}

const InterventionLibrary: React.FC<Props> = ({ isOpen, onClose, onSelect, currentState, currentContext }) => {
  const [viewMode, setViewMode] = useState<'smart' | 'catalog'>('smart'); 
  // Changed default to false so all items are visible by default in Catalog view
  const [safeMode, setSafeMode] = useState(false);

  // --- Filtering & Logic ---
  const safeItems = useMemo(() => {
    return INTERVENTIONS.filter(item => {
      // If we are in fragile state, we ALWAYS enforce safety, regardless of the toggle
      if (currentState === SystemState.Shutdown && !item.allowedStates.includes(currentState)) return false;
      
      // Otherwise, respect the user's toggle
      if (safeMode && !item.allowedStates.includes(currentState)) return false;
      return true;
    });
  }, [safeMode, currentState]);

  const smartRecommendations = useMemo(() => {
    const contextual = INTERVENTIONS.filter(item => {
        // Smart Recs ALWAYS enforce safety filters implicitly
        if (!item.allowedStates.includes(currentState)) return false;
        return item.context.includes('all') || item.context.includes(currentContext);
    });
    
    const sorted = [...contextual].sort((a, b) => {
      let scoreA = 0;
      let scoreB = 0;
      if (a.intensity === 'low') scoreA += 1;
      if (b.intensity === 'low') scoreB += 1;
      return scoreB - scoreA;
    });

    const hero = sorted[0];
    if (!hero) return [];

    const picks = [hero];
    const usedCategories = new Set([hero.category]);

    for (const item of sorted) {
        if (picks.length >= 4) break;
        if (!usedCategories.has(item.category)) {
            picks.push(item);
            usedCategories.add(item.category);
        }
    }

    if (picks.length < 4) {
        for (const item of sorted) {
            if (picks.length >= 4) break;
            if (!picks.includes(item)) picks.push(item);
        }
    }
    return picks;
  }, [currentContext, currentState]);

  const decks = useMemo(() => {
    const groups: Record<string, Intervention[]> = {
      'Soothe': [],
      'Release': [],
      'Clear': [],
      'Shield': []
    };
    safeItems.forEach(item => {
      if (item.category === 'sensory' || item.category === 'hydration') groups['Soothe'].push(item);
      else if (item.category === 'movement') groups['Release'].push(item);
      else if (item.category === 'cognitive') groups['Clear'].push(item);
      else if (item.category === 'environment') groups['Shield'].push(item);
    });
    return groups;
  }, [safeItems]);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Soothe': return <Wind size={14} className="text-blue-400" />;
      case 'Release': return <Move size={14} className="text-orange-400" />;
      case 'Clear': return <Brain size={14} className="text-purple-400" />;
      case 'Shield': return <Box size={14} className="text-emerald-400" />;
      default: return <Zap size={14} />;
    }
  };

  const handleSelection = (item: Intervention) => {
    onSelect(item);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background text-slate-200 flex flex-col animate-fade-in-up">
      
      {/* Header */}
      <div className="shrink-0 p-6 flex items-center justify-between bg-surface/80 backdrop-blur-md border-b border-white/5 z-20">
         <div className="flex items-center gap-3">
             {viewMode === 'catalog' && (
                 <button onClick={() => setViewMode('smart')} className="p-1 rounded-full bg-white/10 hover:bg-white/20">
                     <Sparkles size={14} className="text-primary" />
                 </button>
             )}
             <h2 className="text-lg font-bold tracking-[0.2em] uppercase text-white flex items-center gap-2">
                {viewMode === 'smart' ? 'Suggested Assists' : 'All Assists'}
             </h2>
         </div>
         <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
            <X size={20} />
         </button>
      </div>

      {/* Main Content Area with Overlapping Scroll Containers */}
      <div className="flex-1 relative overflow-hidden">
        
        {/* --- SMART VIEW CONTAINER --- */}
        <div 
          className={`absolute inset-0 overflow-y-auto overflow-x-hidden no-scrollbar pb-20 transition-all duration-300 transform ${
            viewMode === 'smart' 
              ? 'opacity-100 visible translate-x-0 z-10' 
              : 'opacity-0 invisible -translate-x-10 z-0'
          }`}
        >
            <div className="p-6 flex flex-col gap-6 max-w-lg mx-auto">
                {smartRecommendations[0] && (
                    <button 
                        onClick={() => handleSelection(smartRecommendations[0])}
                        className="relative w-full aspect-[4/3] flex flex-col items-center justify-center bg-gradient-to-br from-surface to-background border border-primary/30 hover:border-primary rounded-3xl p-6 text-center shadow-[0_0_30px_rgba(14,165,233,0.1)] group transition-all"
                    >
                        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary/10 text-[9px] font-bold uppercase tracking-widest text-primary">
                            Best Match
                        </div>
                        <p className="text-xs text-slate-300 font-medium mb-3 opacity-80">"{smartRecommendations[0].insight}"</p>
                        <h1 className="text-3xl font-light text-white mb-2 tracking-tight group-hover:scale-105 transition-transform">{smartRecommendations[0].title}</h1>
                        <span className="text-sm font-mono text-slate-500 mb-6">{smartRecommendations[0].durationSec}s • {smartRecommendations[0].category}</span>
                        <div className="px-8 py-3 bg-white text-black rounded-full font-bold uppercase tracking-widest text-xs flex items-center gap-2 group-hover:bg-primary group-hover:text-white transition-colors">
                            <Play size={12} fill="currentColor" /> Start Assist
                        </div>
                    </button>
                )}

                {smartRecommendations.length > 1 && (
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 opacity-50 px-2">
                            <div className="h-px flex-1 bg-white/20"></div>
                            <span className="text-[10px] uppercase tracking-widest text-slate-300">Or Try These</span>
                            <div className="h-px flex-1 bg-white/20"></div>
                        </div>
                        
                        <div className="grid grid-cols-1 gap-3">
                            {smartRecommendations.slice(1, 4).map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => handleSelection(item)}
                                    className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 rounded-xl transition-all group text-left"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 rounded-full bg-black/30 text-slate-400 group-hover:text-white transition-colors">
                                            {getCategoryIcon(item.category === 'movement' ? 'Release' : 'Soothe')}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-200 group-hover:text-primary transition-colors">{item.title}</h3>
                                            <span className="text-[10px] uppercase tracking-wider text-slate-500">{item.durationSec}s</span>
                                        </div>
                                    </div>
                                    <Play size={16} className="text-slate-600 group-hover:text-white transition-colors" />
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <button 
                    onClick={() => setViewMode('catalog')}
                    className="mt-4 w-full py-4 text-xs font-mono text-slate-500 hover:text-white uppercase tracking-widest flex items-center justify-center gap-2 border-t border-white/5"
                >
                    <List size={12} /> View All Options
                </button>
            </div>
        </div>

        {/* --- CATALOG VIEW CONTAINER --- */}
        <div 
          className={`absolute inset-0 overflow-y-auto overflow-x-hidden no-scrollbar pb-20 transition-all duration-300 transform ${
            viewMode === 'catalog' 
              ? 'opacity-100 visible translate-x-0 z-10' 
              : 'opacity-0 invisible translate-x-10 z-0'
          }`}
        >
            <div className="p-6 space-y-8">
                 <div className="flex justify-end mb-4">
                    <button 
                        onClick={() => setSafeMode(!safeMode)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-wider transition-all ${safeMode ? 'bg-regulated/10 border-regulated/30 text-regulated' : 'bg-white/5 border-white/10 text-slate-500'}`}
                    >
                        <Shield size={10} /> {safeMode ? `Shield Active: ${currentState}` : 'Shield Off'}
                    </button>
                 </div>

                {Object.entries(decks).map(([category, items]) => {
                    const deckItems = items as Intervention[];
                    if (deckItems.length === 0) return null;
                    return (
                    <div key={category} className="space-y-3">
                        <div className="flex items-center gap-2 text-slate-400 px-1">
                            {getCategoryIcon(category)}
                            <h3 className="text-xs font-bold uppercase tracking-widest">{category}</h3>
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar -mx-6 px-6">
                            {deckItems.map(item => (
                            <button 
                                key={item.id}
                                onClick={() => handleSelection(item)}
                                className="snap-start shrink-0 w-44 h-40 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 rounded-2xl p-4 flex flex-col justify-between text-left transition-all group"
                            >
                                <div className="flex justify-between items-start">
                                    <div className={`p-2 rounded-lg bg-black/20 ${item.intensity === 'medium' ? 'text-active' : 'text-slate-400'}`}>
                                        {item.intensity === 'medium' ? <Zap size={14} /> : <CheckCircle size={14} />}
                                    </div>
                                    <span className="font-mono text-xs font-bold text-slate-500 group-hover:text-primary transition-colors">{item.durationSec}s</span>
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-slate-200 leading-tight mb-1 group-hover:text-white transition-colors">{item.title}</h4>
                                    <span className="text-[9px] text-slate-500 font-mono line-clamp-2">{item.instruction}</span>
                                </div>
                            </button>
                            ))}
                        </div>
                    </div>
                    );
                })}
            </div>
        </div>

      </div>
    </div>
  );
};

export default InterventionLibrary;
