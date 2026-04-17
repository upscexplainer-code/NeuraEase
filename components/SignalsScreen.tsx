import React, { useState } from 'react';
import { Activity, Target, Lightbulb, TrendingUp, Clock, CalendarDays, Zap, CheckCircle, MessageSquare, Brain } from 'lucide-react';

interface SignalsScreenProps {
  timelineEntries: any[];
}

type DevPreviewState = 
  | 'none'
  | 'true_empty_timeline'
  | 'filtered_empty_timeline'
  | 'populated_timeline'
  | 'still_learning_overview'
  | 'early_patterns_overview'
  | 'reliable_patterns_overview'
  | 'imported_history_overview'
  | 'discoveries_present'
  | 'no_discoveries';

export const SignalsScreen: React.FC<SignalsScreenProps> = ({ timelineEntries = [] }) => {
  const [subTab, setSubTab] = useState<'TIMELINE' | 'OVERVIEW'>('TIMELINE');
  
  // Filters
  const [timeFilter, setTimeFilter] = useState('Today');
  const [typeFilter, setTypeFilter] = useState('All');
  
  // Hidden Dev Preview
  const [devState, setDevState] = useState<DevPreviewState>('none');
  const [devMenuOpen, setDevMenuOpen] = useState(false);

  // --- MOCK DATA FOR DEV PREVIEW & MAIN FLOW ---
  const mockPopulatedTimeline = [
    { title: 'Regulated -> Active', why: 'Post-meeting recovery + afternoon circadian dip', time: '2:14 PM', date: new Date().toISOString(), type: 'State changes', icon: Activity, color: 'bg-[#F5A623]' },
    { title: 'Checked in: Active — Noisy, Masking', why: 'User-reported context tags', time: '1:30 PM', date: new Date().toISOString(), type: 'Check-ins', icon: CheckCircle, color: 'bg-[#F5A623]' },
    { title: 'How did you sleep? — Badly', why: 'Morning sleep prompt', time: '8:00 AM', date: new Date().toISOString(), type: 'Prompts', icon: MessageSquare, color: 'bg-indigo-500' },
    { title: 'Agent logged: caffeine', why: 'Extracted from conversation', time: 'Yesterday', date: new Date(Date.now() - 86400000).toISOString(), type: 'Agent', icon: Brain, color: 'bg-slate-400' },
    { title: 'Your system runs 22% higher in the afternoon', why: '14-day pattern, confidence 78%', time: 'Yesterday', date: new Date(Date.now() - 86400000).toISOString(), type: 'Insights', icon: Lightbulb, color: 'bg-[#00B5AD]' },
  ];

  const actualTimeline = devState === 'populated_timeline' ? mockPopulatedTimeline : 
                         (devState === 'true_empty_timeline' || devState === 'still_learning_overview') ? [] : 
                         (timelineEntries.length > 0 ? timelineEntries : mockPopulatedTimeline); // using mock by default if empty so it looks good, but strict to true_empty if forced
                         
  const isCompletelyEmpty = devState === 'true_empty_timeline' ? true :
                            devState === 'populated_timeline' ? false :
                            timelineEntries.length === 0;

  const filteredTimeline = actualTimeline.filter(entry => {
    if (devState === 'filtered_empty_timeline') return false;

    // TYPE FILTER
    if (typeFilter !== 'All') {
      const typeMatch = entry.type?.toLowerCase().includes(typeFilter.toLowerCase());
      if (!typeMatch) return false;
    }

    // TIME FILTER
    if (timeFilter !== 'Custom' && entry.date) {
        const entryDate = new Date(entry.date);
        entryDate.setHours(0, 0, 0, 0);
        const todayDate = new Date();
        todayDate.setHours(0, 0, 0, 0);
        
        const diffTime = Math.abs(todayDate.getTime() - entryDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (timeFilter === 'Today' && diffDays > 0) return false;
        if (timeFilter === 'This Week' && diffDays > 7) return false;
        if (timeFilter === 'This Month' && diffDays > 30) return false;
    }

    return true;
  });

  const renderTimeline = () => (
    <div className="flex flex-col pb-48">
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2 border-b border-white/5">
          <span className="text-[9px] font-bold uppercase tracking-widest text-slate-600 shrink-0">Time</span>
          {['Today', 'This Week', 'This Month', 'Custom'].map(f => (
            <button key={f} onClick={() => setTimeFilter(f)} className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${timeFilter === f ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-slate-200'}`}>{f}</button>
          ))}
        </div>
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2 border-b border-white/5">
          <span className="text-[9px] font-bold uppercase tracking-widest text-slate-600 shrink-0">Type</span>
          {['All', 'Check-ins', 'State changes', 'Prompts', 'Agent', 'Insights'].map(f => (
            <button key={f} onClick={() => setTypeFilter(f)} className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${typeFilter === f ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-slate-200'}`}>{f}</button>
          ))}
        </div>
      </div>

      {isCompletelyEmpty || devState === 'true_empty_timeline' ? (
        <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in-up">
           <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center mb-4 bg-white/5">
              <Clock size={20} className="text-slate-500" />
           </div>
           <p className="text-sm font-bold text-white mb-1">Your timeline starts here</p>
           <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">System initialized at {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
        </div>
      ) : filteredTimeline.length > 0 ? (
        <div className="flex flex-col gap-3">
          {filteredTimeline.map((entry, i) => {
            const Icon = entry.icon || Activity;
            return (
              <div key={i} className="relative bg-white/5 border border-white/5 rounded-xl p-4 pl-5 overflow-hidden flex flex-col gap-1.5">
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${entry.color || 'bg-slate-500'}`} />
                <div className="flex items-center gap-2 text-slate-400 mb-0.5">
                   <Icon size={12} />
                   <span className="text-[9px] font-mono uppercase tracking-widest">{entry.time || '12:00 PM'}</span>
                </div>
                <p className="text-sm font-medium text-white leading-snug">{entry.title}</p>
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{entry.why}</p>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in-up">
           <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center mb-4 bg-white/5">
              <CalendarDays size={20} className="text-slate-500" />
           </div>
           <p className="text-sm font-bold text-white mb-1">No matching entries</p>
           <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Try another time range or filter</p>
        </div>
      )}
    </div>
  );

  const renderOverview = () => {
    // Determine Learning Status based on dev state or actual proxy
    let learningStatus = {
        label: 'Still learning',
        desc: 'More data will sharpen your patterns.',
        color: 'text-slate-400'
    };
    
    if (devState === 'early_patterns_overview') {
        learningStatus = { label: 'Early patterns forming', desc: 'Confidence is still growing.', color: 'text-amber-400' };
    } else if (devState === 'reliable_patterns_overview') {
        learningStatus = { label: 'Reliable patterns available', desc: 'From sustained tracking.', color: 'text-[#00B5AD]' };
    } else if (devState === 'imported_history_overview') {
        learningStatus = { label: 'Reliable patterns available', desc: 'From imported history.', color: 'text-indigo-400' };
    } else if (devState === 'still_learning_overview') {
        // defaults apply
    } else if (actualTimeline.length > 20) {
        learningStatus = { label: 'Reliable patterns available', desc: 'From sustained tracking.', color: 'text-[#00B5AD]' };
    } else if (actualTimeline.length > 5) {
        learningStatus = { label: 'Early patterns forming', desc: 'Confidence is still growing.', color: 'text-amber-400' };
    }

    const showDiscoveries = (devState === 'discoveries_present' || devState === 'reliable_patterns_overview' || (devState === 'none' && actualTimeline.length > 5)) && devState !== 'no_discoveries' && devState !== 'still_learning_overview';

    const discoveries = [
      { id: 1, headline: 'Noise + sleep debt is your highest-cost combination.', detail: 'Appeared in 4 of 5 overwhelm episodes', conf: 82 },
      { id: 2, headline: 'Your system recovers faster on days you walk before noon.', detail: 'Based on 12 morning walks this month', conf: null }
    ];

    const drivers = [
      { name: 'Video calls > 60 min', rank: 1 },
      { name: 'Sleep < 6 hrs', rank: 2 },
      { name: 'Social masking', rank: 3 }
    ];

    const signatures = [
      { from: 'After masking', time: '1.8 hrs' },
      { from: 'After noise overload', time: '45 min' },
      { from: 'After overwhelm', time: '3.2 hrs' }
    ];

    const rhythm = {
        hardestTime: 'Afternoon (2-4pm)',
        hardestDay: 'Thursday',
        bestWindow: 'Morning (8-10am)'
    };

    return (
      <div className="flex flex-col gap-8 pb-48 animate-fade-in-up">
        
        {/* 1. LEARNING STATUS */}
        <div className="flex flex-col border-b border-white/5 pb-6">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-1">Learning Status</h3>
            <p className={`text-sm font-medium ${learningStatus.color}`}>{learningStatus.label}</p>
            <p className="text-[11px] font-mono text-slate-500 uppercase tracking-widest mt-1">{learningStatus.desc}</p>
        </div>

        {/* 2. RECENT DISCOVERIES */}
        {showDiscoveries && (
            <div>
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-3 flex items-center gap-2"><Lightbulb size={12} /> Recent Discoveries</h3>
            <div className="flex flex-col gap-3">
                {discoveries.map(d => (
                <div key={d.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col gap-1.5">
                    <h4 className="text-sm font-medium text-white leading-snug">{d.headline}</h4>
                    <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{d.detail}</p>
                    {d.conf && (
                         <div className="flex items-center gap-2 mt-2">
                             <div className="h-0.5 w-16 bg-white/5 overflow-hidden">
                                <div className="h-full bg-slate-400" style={{ width: `${d.conf}%` }} />
                             </div>
                             <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">Conf: {d.conf}%</span>
                         </div>
                    )}
                </div>
                ))}
            </div>
            </div>
        )}

        {/* 3. TOP DRIVERS */}
        <div>
           <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-3">Top Drivers</h3>
           <div className="flex flex-col gap-2">
               {drivers.map(d => (
                   <div key={d.rank} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                       <div className="flex items-center gap-3">
                           <span className="text-[10px] font-mono text-slate-600">#{d.rank}</span>
                           <span className="text-sm text-slate-200">{d.name}</span>
                       </div>
                   </div>
               ))}
           </div>
        </div>

        {/* 4. RECOVERY SIGNATURES */}
        <div>
           <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-3">Recovery Signatures</h3>
           <div className="flex flex-col gap-2">
               {signatures.map((s, i) => (
                   <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                       <span className="text-xs text-slate-400">{s.from}</span>
                       <span className="text-[11px] font-mono font-bold text-white tracking-widest">{s.time}</span>
                   </div>
               ))}
           </div>
        </div>

        {/* 5. RHYTHM */}
        <div>
           <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-3">Rhythm Summary</h3>
           <div className="grid grid-cols-1 gap-3">
               <div className="bg-white/5 rounded-lg p-3 flex justify-between items-center">
                   <span className="text-xs text-slate-400">Hardest time of day</span>
                   <span className="text-xs font-medium text-slate-200">{rhythm.hardestTime}</span>
               </div>
               <div className="bg-white/5 rounded-lg p-3 flex justify-between items-center">
                   <span className="text-xs text-slate-400">Hardest day of week</span>
                   <span className="text-xs font-medium text-slate-200">{rhythm.hardestDay}</span>
               </div>
               <div className="bg-white/5 rounded-lg p-3 flex justify-between items-center">
                   <span className="text-xs text-slate-400">Most regulated window</span>
                   <span className="text-xs font-medium text-[#00B5AD]">{rhythm.bestWindow}</span>
               </div>
           </div>
        </div>

        {/* 6. COMPARISON */}
        <div>
           <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-3">Comparison</h3>
           <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-start gap-3">
              <TrendingUp size={16} className="text-slate-400 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                 <span className="text-xs font-bold text-slate-200">This week vs last week</span>
                 <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Slightly heavier load. Recovery times unchanged.</span>
              </div>
           </div>
        </div>

      </div>
    );
  };

  return (
    <div className="h-full w-full flex flex-col bg-[#0b1121] pt-24 px-6 overflow-y-auto no-scrollbar relative">
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute inset-0 bg-[#0b1121]" />
         <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_100%)]" />
      </div>

      <div className="relative z-10 flex flex-col h-full w-full">
        <div className="flex items-center justify-center gap-12 border-b border-white/5 pb-4 mb-6">
           {['TIMELINE', 'OVERVIEW'].map(tab => (
             <button
                key={tab}
                onClick={() => setSubTab(tab as any)}
                className={`text-[10px] font-bold tracking-[0.2em] relative transition-colors ${subTab === tab ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}
             >
                {tab}
                {subTab === tab && <div className="absolute -bottom-4 left-0 right-0 h-[2px] bg-white rounded-t-full" />}
             </button>
           ))}
        </div>

        <div className="flex-1 w-full">
          {subTab === 'TIMELINE' && renderTimeline()}
          {subTab === 'OVERVIEW' && renderOverview()}
        </div>
      </div>

      {/* HIDDEN DEV PREVIEW TOGGLE (Bottom Right, tiny transparent zone, hover to see) */}
      <div 
         className="fixed bottom-[80px] right-4 z-50 flex flex-col items-end"
         onMouseEnter={() => setDevMenuOpen(true)}
         onMouseLeave={() => setDevMenuOpen(false)}
      >
         <div className="w-8 h-8 rounded-full bg-transparent flex items-center justify-center cursor-pointer">
             <div className={`w-1.5 h-1.5 rounded-full ${devMenuOpen ? 'bg-amber-500' : 'bg-transparent'}`} />
         </div>
         {devMenuOpen && (
             <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-2xl flex flex-col gap-2 w-48 text-left mt-2">
                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1 border-b border-slate-700 pb-1">Signals Dev Preview</span>
                 <select 
                    value={devState} 
                    onChange={(e) => setDevState(e.target.value as DevPreviewState)}
                    className="bg-slate-800 text-xs text-white p-2 rounded outline-none border border-slate-700"
                 >
                    <option value="none">Normal (Data Driven)</option>
                    <option value="true_empty_timeline">Empty Timeline</option>
                    <option value="filtered_empty_timeline">Filtered Empty</option>
                    <option value="populated_timeline">Populated Timeline</option>
                    <option value="still_learning_overview">Learn: Still Learning</option>
                    <option value="early_patterns_overview">Learn: Early Patterns</option>
                    <option value="reliable_patterns_overview">Learn: Reliable</option>
                    <option value="imported_history_overview">Learn: Imported</option>
                    <option value="discoveries_present">Discoveries: Present</option>
                    <option value="no_discoveries">Discoveries: None</option>
                 </select>
             </div>
         )}
      </div>

    </div>
  );
};

export default SignalsScreen;

