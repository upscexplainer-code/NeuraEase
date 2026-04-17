import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Activity, AlertCircle, Power, ChevronRight, ChevronDown, Check } from 'lucide-react';
import { SystemState } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onLog: (state: SystemState, tags: string[], isFull: boolean, fullData?: any) => void;
  initialState?: SystemState | null; // For Mode A
}

const QUICK_CONTEXT_ROWS = [
  { label: 'SENSORY', tags: ['Noisy', 'Bright', 'Crowded', 'Comfortable'] },
  { label: 'SOCIAL', tags: ['Alone', 'With people', 'Masking', 'Meeting/call'] },
  { label: 'BODY', tags: ['Tired', 'Wired', 'Pain', 'Hungry', 'Caffeine', 'Meds changed'] },
  { label: 'ROUTINE', tags: ['Normal day', 'Disrupted routine', 'Deadline', 'Waiting', 'Transition'] }
];

const FULL_LOG_SECTIONS = [
  { id: 'sleep', label: 'Last night\'s sleep?', tags: ['Well', 'Okay', 'Badly', 'Broken', 'Didn\'t sleep'] },
  { id: 'substances', label: 'Today so far?', tags: ['Caffeine', 'Alcohol (last night)', 'Meds taken', 'Meds missed', 'Energy drink', 'None'] },
  { id: 'body', label: 'Body right now?', tags: ['Hungry', 'Dehydrated', 'Pain', 'Tired', 'Wired', 'Exercised today', 'Period', 'Fine'] },
  { id: 'sensory', label: 'Sensory load?', tags: ['Noisy', 'Bright', 'Crowded', 'Uncomfortable temp', 'Bad smells', 'Comfortable'] },
  { id: 'social', label: 'Social load?', tags: ['Alone', 'With people', 'Masking', 'Meeting', 'Conflict', 'Small talk', 'Fine'] },
  { id: 'routine', label: 'Day structure?', tags: ['Normal', 'Disrupted', 'Deadline', 'Waiting', 'Travel', 'Transition', 'Unstructured'] }
];

const LogMenu: React.FC<Props> = ({ isOpen, onClose, onLog, initialState = null }) => {
  const [viewMode, setViewMode] = useState<'quick' | 'full'>('quick');
  const [quickStep, setQuickStep] = useState<1 | 2 | 3>(1);
  
  // Quick State
  const [selectedState, setSelectedState] = useState<SystemState | null>(initialState);
  const [quickTags, setQuickTags] = useState<string[]>([]);
  
  // Full State
  const [fullData, setFullData] = useState<Record<string, string[]>>({});
  const [freeText, setFreeText] = useState('');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  // Reset on open
  useEffect(() => {
    if (isOpen) {
      setViewMode('quick');
      setQuickStep(1);
      setSelectedState(initialState);
      setQuickTags([]);
      setFullData({});
      setFreeText('');
      setExpandedSections({});
    }
  }, [isOpen]); // Only run on isOpen change

  if (!isOpen) return null;

  const handleQuickNext = () => {
    if (quickStep === 1) {
      if (selectedState === SystemState.Overwhelmed || selectedState === SystemState.Shutdown) {
        // Skip step 2
        setQuickStep(3);
        submitQuickLog();
      } else {
        setQuickStep(2);
      }
    } else if (quickStep === 2) {
      setQuickStep(3);
      submitQuickLog();
    }
  };

  const submitQuickLog = () => {
    if (selectedState) {
      onLog(selectedState, quickTags, false);
      setTimeout(() => {
        onClose();
      }, 5000); // Auto-close after 5s
    }
  };

  const submitFullLog = () => {
    // Determine a state from full log or just use Regulated as default if not specified
    onLog(SystemState.Regulated, [], true, { ...fullData, freeText });
    setViewMode('quick');
    setQuickStep(3);
    setTimeout(() => {
      onClose();
    }, 5000);
  };

  const toggleQuickTag = (tag: string) => {
    setQuickTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const toggleFullTag = (sectionId: string, tag: string) => {
    setFullData(prev => {
      const sectionTags = prev[sectionId] || [];
      if (sectionTags.includes(tag)) {
        return { ...prev, [sectionId]: sectionTags.filter(t => t !== tag) };
      } else {
        return { ...prev, [sectionId]: [...sectionTags, tag] };
      }
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4">
      <div className="absolute inset-0 bg-[#0b1121]/95 backdrop-blur-xl" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-surface border border-white/10 sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] sm:max-h-[85vh] h-full sm:h-auto animate-fade-in-up">
        
        {/* Header */}
        <div className="flex justify-between items-center p-4 sm:p-6 border-b border-white/5 bg-white/5 shrink-0">
            <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-bold tracking-[0.2em] uppercase text-white">System Check-in</span>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                <X size={20} />
            </button>
        </div>

        {/* Toggle QUICK / FULL */}
        {quickStep !== 3 && (
          <div className="p-4 border-b border-white/5 flex justify-center shrink-0">
            <div className="flex bg-black/40 p-1 rounded-full border border-white/5">
              <button 
                onClick={() => setViewMode('quick')}
                className={`px-6 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all ${viewMode === 'quick' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Quick
              </button>
              <button 
                onClick={() => setViewMode('full')}
                className={`px-6 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all ${viewMode === 'full' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Full
              </button>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto no-scrollbar relative">
          
          {/* QUICK CHECK-IN FLOW */}
          {viewMode === 'quick' && (
            <div className="p-6 h-full flex flex-col">
              
              {/* STEP 1: STATE */}
              {quickStep === 1 && (
                <div className="flex-1 flex flex-col animate-fade-in">
                  {initialState && (
                    <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-xl text-center">
                      <p className="text-sm text-primary font-medium">Our reading: {initialState}. Confirm or adjust.</p>
                    </div>
                  )}
                  <h3 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-6">1. System State</h3>
                  
                  <div className="grid grid-cols-2 gap-3 flex-1">
                    {[
                      { state: SystemState.Regulated, icon: CheckCircle, sub: 'Balanced' },
                      { state: SystemState.Active, icon: Activity, sub: 'High RPM' },
                      { state: SystemState.Overwhelmed, icon: AlertCircle, sub: 'Drained / Crash' },
                      { state: SystemState.Shutdown, icon: Power, sub: 'Offline' }
                    ].map(item => (
                      <button
                        key={item.state}
                        onClick={() => setSelectedState(item.state)}
                        className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${selectedState === item.state ? 'bg-primary/10 border-primary text-primary' : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'}`}
                      >
                        <item.icon size={28} className="mb-3" />
                        <span className="text-sm font-bold uppercase tracking-wider">{item.state}</span>
                        <span className="text-[10px] font-mono opacity-60 mt-1">{item.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: CONTEXT */}
              {quickStep === 2 && (
                <div className="flex-1 flex flex-col animate-fade-in">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">2. Context <span className="opacity-50 normal-case">(optional)</span></h3>
                    <button onClick={() => setQuickStep(1)} className="text-xs font-medium text-slate-400 hover:text-white transition-colors">
                      ← Back
                    </button>
                  </div>
                  
                  <div className="space-y-4 flex-1">
                    {QUICK_CONTEXT_ROWS.map((row, idx) => (
                      <div key={row.label} className={idx > 0 ? "pt-4 border-t border-white/10" : ""}>
                        <div className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-2">{row.label}</div>
                        <div className="flex flex-wrap gap-1.5">
                          {row.tags.map(tag => (
                            <button
                              key={tag}
                              onClick={() => toggleQuickTag(tag)}
                              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${quickTags.includes(tag) ? 'bg-primary/20 border-primary text-primary' : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'}`}
                            >
                              {tag}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: INSIGHT */}
              {quickStep === 3 && (
                <div className="flex-1 flex flex-col items-center justify-center text-center animate-fade-in cursor-pointer" onClick={onClose}>
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6 animate-bounce">
                    <Check size={32} className="text-primary" />
                  </div>
                  {(selectedState === SystemState.Overwhelmed || selectedState === SystemState.Shutdown) ? (
                    <>
                      <h2 className="text-2xl font-bold text-white mb-2">Logged. Your system is adjusting.</h2>
                      <p className="text-slate-300">Take what you need.</p>
                    </>
                  ) : (
                    <>
                      <h2 className="text-xl font-bold text-white mb-4">Logged.</h2>
                      <div className="bg-white/5 border border-white/10 rounded-xl p-4 max-w-sm">
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {quickTags.includes('Caffeine') || (fullData['substances'] && fullData['substances'].includes('Caffeine'))
                            ? "Last 3 times you had caffeine after 3pm, your evening HRV dropped 15%."
                            : quickTags.includes('Masking') || (fullData['social'] && fullData['social'].includes('Masking'))
                            ? "After full-day masking, your system typically needs 1.8 hours to recover."
                            : "Your system typically runs 22% higher in the afternoon. This check-in helps calibrate your baseline."}
                        </p>
                      </div>
                      <p className="text-[10px] font-mono text-slate-500 mt-6 uppercase tracking-widest">Tap to dismiss</p>
                    </>
                  )}
                </div>
              )}

            </div>
          )}

          {/* FULL LOG FLOW */}
          {viewMode === 'full' && (
            <div className="p-6 space-y-8 animate-fade-in">
              {FULL_LOG_SECTIONS.map(section => {
                const isExpanded = expandedSections[section.id];
                const hasSelection = (fullData[section.id] || []).length > 0;
                return (
                  <div key={section.id} className="bg-white/5 border border-white/5 rounded-2xl overflow-hidden">
                    <button 
                      onClick={() => setExpandedSections(prev => ({ ...prev, [section.id]: !isExpanded }))}
                      className="w-full p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <h3 className={`text-sm font-bold ${hasSelection ? 'text-primary' : 'text-white'}`}>{section.label}</h3>
                        {hasSelection && <div className="w-2 h-2 rounded-full bg-primary" />}
                      </div>
                      {isExpanded ? <ChevronDown size={16} className="text-slate-400" /> : <ChevronRight size={16} className="text-slate-400" />}
                    </button>
                    
                    {isExpanded && (
                      <div className="px-5 pb-5 pt-1 border-t border-white/5">
                        <div className="flex flex-wrap gap-2">
                          {section.tags.map(tag => {
                            const isSelected = (fullData[section.id] || []).includes(tag);
                            return (
                              <button
                                key={tag}
                                onClick={() => toggleFullTag(section.id, tag)}
                                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors border ${isSelected ? 'bg-primary/20 border-primary text-primary' : 'bg-black/40 border-white/10 text-slate-300 hover:bg-white/10'}`}
                              >
                                {tag}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
              
              <div className="bg-white/5 border border-white/5 rounded-2xl p-5">
                <textarea 
                  value={freeText}
                  onChange={(e) => setFreeText(e.target.value)}
                  maxLength={100}
                  placeholder="Anything else your system should know?"
                  className="w-full bg-transparent border-none outline-none text-sm text-white placeholder-slate-500 resize-none h-20"
                />
              </div>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        {quickStep !== 3 && (
          <div className="p-4 sm:p-6 border-t border-white/5 bg-black/20 shrink-0">
            {viewMode === 'quick' ? (
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <div className={`w-3 h-3 rounded-full ${quickStep >= 1 ? 'bg-primary' : 'border-2 border-slate-500 bg-transparent'}`} />
                  <div className={`w-3 h-3 rounded-full ${quickStep >= 2 ? 'bg-primary' : 'border-2 border-slate-500 bg-transparent'}`} />
                  <div className={`w-3 h-3 rounded-full ${quickStep >= 3 ? 'bg-primary' : 'border-2 border-slate-500 bg-transparent'}`} />
                </div>
                <div className="flex items-center gap-4">
                  {quickStep === 2 && (
                    <button onClick={handleQuickNext} className="text-xs font-bold text-slate-300 hover:text-white uppercase tracking-wider">Skip</button>
                  )}
                  <button 
                    onClick={handleQuickNext}
                    disabled={quickStep === 1 && !selectedState}
                    className={`px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center gap-2 transition-all ${quickStep === 1 && !selectedState ? 'bg-white/5 text-slate-600' : 'bg-white text-black hover:bg-primary hover:text-white'}`}
                  >
                    Next <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ) : (
              <button 
                onClick={submitFullLog}
                className="w-full py-4 rounded-xl font-bold uppercase tracking-[0.2em] text-xs bg-white text-black hover:bg-primary hover:text-white transition-all shadow-lg"
              >
                Log
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default LogMenu;
