
import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Activity, Settings, Shield, Hexagon, PenTool, Zap, TrendingUp, Layers, CheckCircle, Grid, Home, Briefcase, Coffee, Loader2, Maximize2, MessageSquare, List, X, Check, Lightbulb, ArrowDown, Target, Bookmark, HelpCircle } from 'lucide-react';
import { getEngineState, getStateColor, submitUserLog, confirmIntervention, setEngineContext } from './services/engine';
import Orb from './components/Orb';
import ActionCard from './components/ActionCard';
import FocusMode from './components/FocusMode';
import ForecastOverlay from './components/ForecastOverlay';
import InterventionLibrary from './components/InterventionLibrary';
import LogMenu from './components/LogMenu'; 
import SignalsScreen from './components/SignalsScreen';
import AgentScreen from './components/AgentScreen';
import OnboardingFlow from './components/onboarding/OnboardingFlow';
import SettingsMenu from './components/SettingsMenu';
import ModifierSheet from './components/ModifierSheet';
import SmartTerm from './components/SmartTerm';
import { EngineOutput, Intervention, UserContext, SystemState, LogTag } from './types';

function App() {
  const [data, setData] = useState<EngineOutput | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [isForecastOpen, setIsForecastOpen] = useState(false);
  const [isCheckInOpen, setIsCheckInOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isModifierSheetOpen, setIsModifierSheetOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(() => {
    return !localStorage.getItem('neuraease_intro_seen');
  });
  const [activeTab, setActiveTab] = useState<'home' | 'agent' | 'signals'>('home');
  const [debugStateIndex, setDebugStateIndex] = useState<number>(-1);
  const [debugView, setDebugView] = useState<'timeline' | 'patterns' | 'discoveries'>('timeline');
  
  const DEBUG_STATES = [SystemState.Regulated, SystemState.Active, SystemState.Overwhelmed, SystemState.Shutdown, SystemState.Learning];
  
  const [activeIntervention, setActiveIntervention] = useState<Intervention | null>(null);
  const [manualContext, setManualContext] = useState<UserContext>('home');
  const [isRecalibrating, setIsRecalibrating] = useState(false);
  const [lowPowerMode, setLowPowerMode] = useState(false);
  const [showPromptInsight, setShowPromptInsight] = useState(false);

  // New Global States
  const [activeModifiers, setActiveModifiers] = useState<string[]>(['Caffeine', 'Masking']);
  const [activePromptId, setActivePromptId] = useState<string | null>(null);
  const [smartPromptIndex, setSmartPromptIndex] = useState(-1);
  const [isModeA, setIsModeA] = useState(true);
  const [timelineEntries, setTimelineEntries] = useState<any[]>([]);

  useEffect(() => {
    // Initialize Timeline
    const today = new Date();
    const yesterday = new Date(today); yesterday.setDate(yesterday.getDate() - 1);
    const twoDaysAgo = new Date(today); twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
    const threeDaysAgo = new Date(today); threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
    const fourDaysAgo = new Date(today); fourDaysAgo.setDate(fourDaysAgo.getDate() - 4);
    const fiveDaysAgo = new Date(today); fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);
    const lastWeek = new Date(today); lastWeek.setDate(lastWeek.getDate() - 6);
    const twoWeeksAgo = new Date(today); twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 12);
    
    setTimelineEntries([
      { id: '1', type: 'Agent notes', color: 'bg-purple-500', icon: MessageSquare, title: 'Agent logged: caffeine at 4pm', why: 'WHY: Extracted from conversation', date: today, time: '4:00 PM' },
      { id: 't1', type: 'Discoveries', color: 'bg-yellow-500', icon: Lightbulb, title: 'Your system runs 22% higher in the afternoon.', why: 'WHY: 14-day pattern, confidence 78%', date: today, time: '2:30 PM' },
      { id: 't2', type: 'State changes', color: 'bg-blue-500', icon: ArrowDown, title: 'Regulated → Active at 2:14 PM (3h 20m in Regulated)', why: 'WHY: Post-meeting recovery + afternoon circadian dip', date: today, time: '2:14 PM' },
      { id: 't3', type: 'Check-ins', color: 'bg-green-500', icon: CheckCircle, title: 'Checked in: Active — Noisy, Masking, Caffeine', why: 'WHY: User-reported context tags', date: today, time: '2:10 PM' },
      { id: 't4', type: 'Agent notes', color: 'bg-purple-500', icon: MessageSquare, title: 'Agent logged: social masking — video call, unfamiliar participant, 90min', why: 'WHY: Extracted from Agent conversation', date: today, time: '2:05 PM' },
      { id: 't5', type: 'Smart prompts', color: 'bg-amber-500', icon: HelpCircle, title: 'Is the noise bothering you? — Yes', why: 'WHY: Ambient noise 72dB, above your 68dB threshold', date: today, time: '1:45 PM' },
      { id: 't6', type: 'State changes', color: 'bg-blue-500', icon: ArrowDown, title: 'Returned to Regulated after 2h 15m in Active.', why: 'WHY: Natural recovery, no intervention', date: today, time: '11:30 AM' },
      { id: '2', type: 'Smart prompts', color: 'bg-amber-500', icon: HelpCircle, title: 'How did you sleep? — Badly', why: 'WHY: Morning window check-in', date: today, time: '9:15 AM' },
      { id: 't7', type: 'Anomaly attributions', color: 'bg-coral-500', icon: Target, title: 'System detected mismatch: you said Regulated but sensors read Active for 40 min.', why: 'WHY: HR elevated 8bpm above baseline for 30min', date: today, time: '9:15 AM' },
      { id: 't8', type: 'State changes', color: 'bg-blue-500', icon: ArrowDown, title: 'Active → Regulated at 9:00 AM', why: 'WHY: Morning routine completed', date: today, time: '9:00 AM' },
      { id: 't9', type: 'Agent notes', color: 'bg-purple-500', icon: MessageSquare, title: 'Agent logged: sleep debt — 5.5 hours, poor quality', why: 'WHY: Extracted from Agent conversation', date: today, time: '8:30 AM' },
      { id: 't10', type: 'Bookmarks', color: 'bg-slate-300', icon: Bookmark, title: 'Moment bookmarked', why: 'WHY: User-initiated timestamp', date: yesterday, time: '4:15 PM' },
      { id: 't11', type: 'Check-ins', color: 'bg-green-500', icon: CheckCircle, title: 'Checked in: Regulated — Alone, Quiet', why: 'WHY: User-reported context tags', date: yesterday, time: '2:00 PM' },
      { id: 't12', type: 'Smart prompts', color: 'bg-amber-500', icon: HelpCircle, title: 'Are you masking right now? — Yes', why: 'WHY: HR ↑ + Movement ↓ + Calendar event', date: twoDaysAgo, time: '11:00 AM' },
      { id: '3', type: 'Check-ins', color: 'bg-green-500', icon: CheckCircle, title: 'Check-in: Active — Noisy, Caffeine', why: 'WHY: User-reported context tags', date: threeDaysAgo, time: '2:00 PM' },
      { id: '5', type: 'State changes', color: 'bg-blue-500', icon: ArrowDown, title: 'Active → Regulated', why: 'WHY: Evening wind-down + movement ↓', date: fourDaysAgo, time: '6:30 PM' },
      { id: '4', type: 'Discoveries', color: 'bg-yellow-500', icon: Lightbulb, title: 'Video calls >60min are your highest-cost social type', why: 'WHY: 30-day pattern, confidence 72%', date: fiveDaysAgo, time: '12:00 PM' },
      { id: 't13', type: 'Check-ins', color: 'bg-green-500', icon: CheckCircle, title: 'Checked in: Overwhelmed — Sensory overload', why: 'WHY: User-reported context tags', date: lastWeek, time: '5:30 PM' },
      { id: 't14', type: 'Discoveries', color: 'bg-yellow-500', icon: Lightbulb, title: 'Social events take 1.8 hours to recover from.', why: 'WHY: Consistent pattern over 3 weeks', date: lastWeek, time: '10:00 AM' },
      { id: 't15', type: 'Check-ins', color: 'bg-green-500', icon: CheckCircle, title: 'Checked in: Active — Traveling', why: 'WHY: User-reported context tags', date: twoWeeksAgo, time: '8:00 AM' }
    ]);
  }, []);

  const SMART_PROMPTS = [
    { id: 'p0', text: 'How did you sleep?', options: ['Well', 'Okay', 'Badly', "Don't remember"], trigger: "Morning checking routine", color: "#3498db" },
    { id: 'p1', text: 'Caffeine or medication recently?', options: ['Caffeine', 'Meds', 'Both', 'Neither'], trigger: "HR target anomaly", color: "#f39c12" },
    { id: 'p2', text: 'Is the noise bothering you right now?', options: ['Yes', 'A little', 'No', 'Not sure'], trigger: "Ambient noise > 68dB + HRV ↓", color: "#3498db" },
    { id: 'p3', text: 'Is the light affecting you?', options: ['Yes', 'A little', 'No', 'Not sure'], trigger: "Bright environments", color: "#27ae60" },
    { id: 'p4', text: 'Are you masking right now?', options: ['Yes', 'Somewhat', 'No'], trigger: "HR ↑ + Movement ↓ + Calendar event", color: "#8e44ad" },
    { id: 'p5', text: 'Is today different from your usual routine?', options: ['Yes significantly', 'A little', "No it's normal"], trigger: "Out of context activity", color: "#f1c40f" },
    { id: 'p6', text: 'Your system reads Active but you said Regulated. Has something changed?', options: ["Yes I've shifted", 'No I still feel the same', 'Not sure'], trigger: "Self-report mismatch", color: "#e74c3c" },
    { id: 'p7', text: 'Earlier your system was overwhelmed. Any idea what triggered it?', options: ['Sound', 'Light', 'People', 'Routine', 'Body', "Don't know"], trigger: "Post-overwhelm recovery block", color: "#3498db" },
    { id: 'p8', text: "Is something coming up that's on your mind?", options: ['Yes', 'A little', 'No'], trigger: "HR ↑ + EDA spike + no movement", color: "#e67e22" }
  ];

  const activePromptData = SMART_PROMPTS.find(p => p.id === activePromptId);

  const cycleSmartPrompt = () => {
    setSmartPromptIndex(prev => {
      const next = (prev + 1) % (SMART_PROMPTS.length + 1);
      if (next === SMART_PROMPTS.length) {
        setActivePromptId(null);
        return -1;
      }
      setActivePromptId(SMART_PROMPTS[next].id);
      return next;
    });
  };

  const handlePromptSubmit = (response: string) => {
    if (!activePromptData) return;
    
    // Save to timeline
    const now = new Date();
    const newEntry = {
      id: Math.random().toString(),
      type: 'Smart prompts',
      color: 'bg-amber-500',
      icon: HelpCircle,
      title: `${activePromptData.text} — ${response}`,
      why: `WHY: ${activePromptData.trigger}`,
      date: now,
      time: now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    };
    
    setTimelineEntries(prev => [newEntry, ...prev]);
    
    setShowPromptInsight(true);
    setTimeout(() => {
      setActivePromptId(null);
      setShowPromptInsight(false);
    }, 3000);
  };

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Instant boot (no delay needed, the "Uncertain" state handles initialization feeling)
    setData(getEngineState());

    const interval = setInterval(() => setData(getEngineState()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setEngineContext(manualContext);
  }, [manualContext]);

  useEffect(() => {
      if (data?.state === SystemState.Shutdown) {
          setLowPowerMode(true);
      } else {
          setLowPowerMode(false);
      }
  }, [data?.state]);

  const handleWelcomeComplete = () => {
    localStorage.setItem('neuraease_intro_seen', 'true');
    setShowWelcome(false);
  };

  const handleScroll = () => {
    if (!containerRef.current) return;
    const scrollTop = containerRef.current.scrollTop;
    const height = window.innerHeight;
    const rawProgress = scrollTop / height; 
    setScrollProgress(Math.min(rawProgress, 3)); 
  };

  const handleInterventionStart = (action: Intervention) => {
    setActiveIntervention(action);
  };

  const handleInterventionComplete = () => {
    if (activeIntervention) {
      confirmIntervention(activeIntervention.id);
      setData(getEngineState());
    }
    setActiveIntervention(null);
  };

  const toggleContext = () => {
    if (isRecalibrating) return;
    setIsRecalibrating(true);
    setTimeout(() => {
        setManualContext(prev => {
        if (prev === 'home') return 'work';
        if (prev === 'work') return 'public';
        return 'home';
        });
        setIsRecalibrating(false);
        setData(getEngineState());
    }, 800);
  };

  const getContextIcon = (ctx: UserContext) => {
    switch(ctx) {
      case 'home': return <Home size={14} />;
      case 'work': return <Briefcase size={14} />;
      case 'public': return <Coffee size={14} />;
    }
  };

  // HUMAN READABLE COPY (No Medical Jargon)
  const getSystemMessage = (state: SystemState) => {
    switch (state) {
      case SystemState.Regulated: return 'Energy flow is balanced.';
      case SystemState.Active: return 'System running hot. Activation rising.';
      case SystemState.Overwhelmed: return 'Capacity depleted.';
      case SystemState.Shutdown: return 'System offline. Recovery mode.';
      case SystemState.Learning: return 'Collecting baseline data. Your system is calibrating.';
      default: return '';
    }
  };

  const handleDebugToggle = () => {
    setDebugStateIndex(prev => (prev + 1) % DEBUG_STATES.length);
  };

  const handleReset = () => {
      localStorage.removeItem('neuraease_intro_seen');
      localStorage.removeItem('neuraease_quiet_info_seen');
      window.location.reload();
  };

  const displayData = debugStateIndex >= 0 && data ? { ...data, state: DEBUG_STATES[debugStateIndex] } : data;

  if (!displayData) return null;

  return (
    <div className={`bg-[#0b1121] text-slate-200 font-sans selection:bg-primary/30 h-[100dvh] w-[100dvw] overflow-hidden relative transition-colors duration-1000 ${lowPowerMode ? 'brightness-75 saturate-50' : ''}`}>
      {showWelcome && <OnboardingFlow onComplete={handleWelcomeComplete} />}
      
      {activeIntervention && (
        <FocusMode 
            intervention={activeIntervention} 
            onComplete={handleInterventionComplete} 
            onCancel={() => setActiveIntervention(null)} 
        />
      )}

      <ForecastOverlay 
        isOpen={isForecastOpen} 
        onClose={() => setIsForecastOpen(false)} 
        data={data}
      />

      <InterventionLibrary 
        isOpen={isLibraryOpen} 
        onClose={() => setIsLibraryOpen(false)} 
        onSelect={handleInterventionStart} 
        currentState={displayData.state}
        currentContext={manualContext}
      />
      
      <ModifierSheet 
        isOpen={isModifierSheetOpen} 
        onClose={() => setIsModifierSheetOpen(false)} 
        activeModifiers={activeModifiers} 
        toggleModifier={(mod) => setActiveModifiers(prev => prev.includes(mod) ? prev.filter(m => m !== mod) : [...prev, mod])} 
      />
      <LogMenu 
        isOpen={isCheckInOpen} 
        onClose={() => setIsCheckInOpen(false)} 
        initialState={isModeA ? displayData.state : null}
        onLog={(state, tags, isFull, fullData) => { 
            submitUserLog(state, tags, isFull, fullData); 
            setData(getEngineState()); 
        }} 
      />
      <SettingsMenu 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        onReset={handleReset} 
      />

      {/* BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute inset-0 opacity-15 animate-pulse-slow transition-colors duration-[3000ms] ease-in-out"
             style={{ background: `radial-gradient(circle at center, ${getStateColor(displayData.state)} 0%, transparent 70%)` }} />
      </div>

      {/* ORB (THE TRIGGER) */}
      <Orb 
        state={displayData.state} 
        scrollProgress={scrollProgress} 
        signalQuality={displayData.confidence} 
        onCalibrationTrigger={() => setIsCheckInOpen(true)}
        lowPowerMode={lowPowerMode}
      />

      {/* HEADER */}
      <div className="fixed top-6 left-6 z-50 pointer-events-none mix-blend-screen">
        <div className="flex items-center gap-2 opacity-50">
            <Hexagon size={14} className="text-primary animate-spin-slow" />
            <span className="text-[10px] font-mono tracking-widest text-primary">NeuraEase V1</span>
        </div>
      </div>

      <div className="fixed top-6 right-6 z-50 pointer-events-auto flex items-start gap-3">
         <button onClick={() => setIsSettingsOpen(true)} className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 transition-all group backdrop-blur-sm">
            <Settings size={14} className="text-slate-300 group-hover:text-primary transition-colors" />
         </button>

         <div className="flex flex-col items-end pointer-events-none mix-blend-screen hidden md:flex">
            <span className="text-[10px] font-mono tracking-widest text-slate-400">Signal Confidence</span>
            <div className="flex items-center gap-1">
                <div className={`h-1.5 w-1.5 rounded-full ${displayData.confidence > 0.8 ? 'bg-primary' : 'bg-red-500'} animate-pulse`} />
                <span className="text-xs font-bold text-slate-200">{Math.round(displayData.confidence * 100)}%</span>
            </div>
         </div>
      </div>

      {/* HERO / HOME SCREEN (No scroll) */}
      {activeTab === 'home' && (
        <section className="fixed inset-0 h-[100dvh] w-full flex flex-col items-center justify-center p-6 relative z-10">
             
             <div className="text-center max-w-lg w-full mt-[-8vh] flex flex-col items-center">
                
                {/* Integrated Micro-Forecast - Placed above the State Title inside the flex flow */}
                {displayData.state !== SystemState.Learning && displayData.state !== SystemState.Shutdown && (
                  <div 
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsForecastOpen(true);
                    }}
                    className="flex items-center justify-center gap-3 cursor-pointer group py-2 px-6 mb-8 relative -translate-y-12 rounded-full bg-transparent hover:bg-white/5 transition-colors z-20 animate-fade-in-up"
                  >
                    {/* Past - 3h, 2h, 1h */}
                    {[3, 2, 1].map((offset) => {
                      const hist = displayData.recoveryHistory;
                      let color = 'bg-[#00B5AD]';
                      if (hist && hist.length > 0) {
                        const p = hist[Math.max(0, hist.length - 1 - offset * 4)];
                        if (p) {
                          if (p.capacity < 0.4 && p.load < 0.3) color = 'bg-[#6C5CE7]';
                          else if (p.load > p.capacity || p.capacity < 0.2) color = 'bg-[#E67E22]';
                          else if (p.load > 0.5) color = 'bg-[#F5A623]';
                        }
                      }
                      return (
                        <div key={`past-${offset}`} className="flex flex-col items-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                          <div className={`w-4 h-1.5 rounded-full ${color}`} />
                          <span className="text-[9px] font-bold font-mono text-slate-400">-{offset}h</span>
                        </div>
                      );
                    })}

                    {/* NOW */}
                    <div className="flex flex-col items-center gap-2 mx-3 opacity-100 transition-opacity">
                      <div 
                        className="w-6 h-1.5 rounded-full ring-[1px] ring-white/30 ring-offset-1 ring-offset-[#0b1121] shadow-[0_0_8px_rgba(255,255,255,0.2)]"
                        style={{ backgroundColor: getStateColor(displayData.state) }}
                      />
                      <span className="text-[9px] font-bold font-mono text-[#00B5AD] drop-shadow-[0_0_4px_rgba(0,181,173,0.3)]">NOW</span>
                    </div>

                    {/* Future +1h, +2h, +3h */}
                    {displayData.fragilityForecast.slice(0, 3).map((hour, i) => {
                      let color = 'bg-[#00B5AD]';
                      if (hour.status === 'Caution') color = 'bg-[#F5A623]';
                      if (hour.status === 'Fragile') color = 'bg-[#E67E22]';
                      
                      return (
                        <div key={`fut-${i}`} className="flex flex-col items-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                          <div className={`w-4 h-1.5 rounded-full ${color}`} />
                          <span className="text-[9px] font-bold font-mono text-slate-400">+{i+1}h</span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Main Interactive Status Display - Triggers Forecast Modal */}
                <div 
                  onClick={(e) => {
                      e.stopPropagation();
                      setIsForecastOpen(true);
                  }}
                  className="group relative flex flex-col items-center transition-all cursor-pointer outline-none z-50 hover:scale-105 active:scale-95 duration-200"
                  role="button"
                  tabIndex={0}
                >
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 rounded-3xl blur-2xl transition-all duration-500 pointer-events-none" />
                    
                    <h1 
                      className="relative text-5xl md:text-7xl font-bold mb-2 tracking-tighter drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] text-center transition-colors duration-500 leading-none"
                      style={{ color: getStateColor(displayData.state) }}
                    >
                        {displayData.state}
                    </h1>
                    
                    <div className="flex items-center gap-2 pointer-events-none">
                         <p className={`text-sm md:text-base font-medium tracking-wide opacity-90 transition-colors text-slate-200`}>
                            {getSystemMessage(displayData.state)}
                        </p>
                    </div>
                </div>

                {/* Check-in and Modifiers Actions */}
                <div className="mt-8 mb-6 flex flex-col items-center gap-3 animate-fade-in-up relative z-20">
                  <button 
                    onClick={() => setIsCheckInOpen(true)}
                    className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 hover:border-primary/50 transition-all group shadow-lg"
                  >
                      <div className={`w-2 h-2 rounded-full ${displayData.confidence > 0.8 ? 'bg-green-500' : 'bg-slate-500'} group-hover:animate-pulse`} />
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors">
                          CHECK IN
                      </span>
                  </button>
                  <button 
                    onClick={() => setIsModifierSheetOpen(true)}
                    className="px-4 py-1.5 rounded-full bg-transparent hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400 hover:text-slate-200 mb-2"
                  >
                    MODIFIERS · {activeModifiers.length}
                  </button>
                </div>

                {/* SMART PROMPTS */}
                {activePromptData && (
                  <div className="w-full max-w-md animate-fade-in-up mt-12 relative z-20">
                    {showPromptInsight ? (
                      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-2xl">
                        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4 animate-bounce">
                          <Check size={24} className="text-primary" />
                        </div>
                        <h3 className="text-sm font-bold text-white mb-1">Logged. Your system is learning.</h3>
                        <p className="text-xs text-slate-300">12 readings collected so far.</p>
                      </div>
                    ) : (
                      <div className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden relative flex shadow-2xl">
                        {/* Accent Bar */}
                        <div className="w-1 shrink-0" style={{ backgroundColor: activePromptData.color }} />
                        
                        <div className="p-4 flex-1">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <Activity size={16} className="text-slate-300" />
                              <h4 className="text-sm font-bold text-white leading-tight">
                                {activePromptData.text}
                              </h4>
                            </div>
                            <button onClick={() => setActivePromptId(null)} className="text-slate-400 hover:text-white p-1">
                              <X size={14} />
                            </button>
                          </div>
                          
                          <div className="flex flex-wrap gap-2">
                            {activePromptData.options.map(option => (
                              <button 
                                key={option}
                                onClick={() => handlePromptSubmit(option)}
                                className="px-3 py-1.5 rounded-full text-xs font-medium bg-black/40 border border-white/10 text-[#E0E0E0] hover:bg-white/10 hover:text-white transition-colors"
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
            </div>
        </section>
      )}

      {activeTab === 'agent' && <AgentScreen state={displayData.state} />}
      {activeTab === 'signals' && <SignalsScreen timelineEntries={timelineEntries} />}

      {/* DEBUG BUTTONS PANEL */}
      <div className="fixed bottom-16 left-0 right-0 p-2 bg-black/60 backdrop-blur-md border-t border-white/10 z-40 flex flex-wrap items-center justify-center gap-2">
         <span 
            onClick={() => setIsModeA(prev => !prev)} 
            className="text-[9px] font-bold uppercase tracking-widest text-slate-500 mr-2 cursor-pointer hover:text-white"
            title="Toggle Mode A (Preselected State) / Mode B (Manual State)"
         >
            DEBUG ({isModeA ? 'A' : 'B'})
         </span>
         <button onClick={handleDebugToggle} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase font-bold text-slate-300 hover:bg-white/10 transition-colors">
            ⊙ STATES: {debugStateIndex >= 0 ? DEBUG_STATES[debugStateIndex] : 'AUTO'}
         </button>
         <button onClick={cycleSmartPrompt} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase font-bold text-slate-300 hover:bg-white/10 transition-colors">
            PROMPT: {smartPromptIndex >= 0 ? `P${smartPromptIndex}` : 'OFF'}
         </button>
      </div>

      {/* BOTTOM NAVIGATION */}
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-[#0b1121] border-t border-white/5 z-50 flex items-center justify-around px-4">
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-[#00B5AD]' : 'text-[#636E72]'}`}>
          <Home size={20} />
          <span className="text-[9px] font-bold tracking-widest uppercase">Home</span>
        </button>
        <button onClick={() => setActiveTab('agent')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'agent' ? 'text-[#00B5AD]' : 'text-[#636E72]'}`}>
          <MessageSquare size={20} />
          <span className="text-[9px] font-bold tracking-widest uppercase">Agent</span>
        </button>
        <button onClick={() => setActiveTab('signals')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'signals' ? 'text-[#00B5AD]' : 'text-[#636E72]'}`}>
          <List size={20} />
          <span className="text-[9px] font-bold tracking-widest uppercase">Signals</span>
        </button>
      </div>

    </div>
  );
}

export default App;
