
import React, { useEffect, useState } from 'react';
import { X, Activity, Zap, Layers, TrendingUp, CheckCircle, ArrowRight, Brain, Info, Sparkles } from 'lucide-react';
import { EngineOutput, GLOSSARY } from '../types';

const RecoveryCurve = ({ history }: { history: any }) => <div className="text-xs text-slate-500">Recovery data unavailable</div>;
const FragilityTimeline = ({ forecast }: { forecast: any }) => <div className="text-xs text-slate-500">Forecast data unavailable</div>;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  data: EngineOutput;
}

const ForecastOverlay: React.FC<Props> = ({ isOpen, onClose, data }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<'now' | 'data'>('now');

  useEffect(() => {
    if (isOpen) {
        setIsVisible(true);
        // Reset tab on open? Maybe kept persist is better for UX.
    } else {
        setTimeout(() => setIsVisible(false), 300);
    }
  }, [isOpen]);

  if (!isOpen && !isVisible) return null;

  const getDriverConfig = (factor: string) => {
    if (factor.includes('Sympathetic')) return { icon: <Zap size={14} />, color: 'text-yellow-400', border: 'border-yellow-400/30' };
    if (factor.includes('Allostatic')) return { icon: <Layers size={14} />, color: 'text-orange-400', border: 'border-orange-400/30' };
    if (factor.includes('Vagal')) return { icon: <TrendingUp size={14} />, color: 'text-emerald-400', border: 'border-emerald-400/30' };
    if (factor.includes('Coherence')) return { icon: <Activity size={14} />, color: 'text-red-400', border: 'border-red-400/30' };
    return { icon: <CheckCircle size={14} />, color: 'text-slate-400', border: 'border-slate-400/30' };
  };

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300 ${isOpen ? 'opacity-100 backdrop-blur-sm' : 'opacity-0 backdrop-blur-none pointer-events-none'}`}>
      
      {/* Backdrop Area (Click to close) */}
      <div className="absolute inset-0 bg-[#0b1121]/90" onClick={onClose} />

      {/* Main HUD Panel */}
      <div 
        className={`relative w-full max-w-lg bg-[#0b1121] border border-white/10 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 transform flex flex-col max-h-[85vh] ${isOpen ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-4 opacity-0'}`}
      >
         
         {/* Top Header & Tabs */}
         <div className="p-6 pb-0 bg-[#162032] border-b border-white/5">
             <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2">
                        <Activity size={16} className="text-primary" />
                        System Analysis
                    </h2>
                    <p className="text-[10px] font-mono text-slate-400 mt-1">Real-time physiological breakdown</p>
                </div>
                <button 
                    onClick={onClose}
                    className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-500 hover:text-white transition-colors"
                >
                    <X size={20} />
                </button>
             </div>

             {/* Tab Switcher */}
             <div className="flex items-center gap-1 p-1 bg-black/20 rounded-xl mb-4">
                 <button 
                    onClick={() => setActiveTab('now')}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'now' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                 >
                    Now
                 </button>
                 <button 
                    onClick={() => setActiveTab('data')}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'data' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                 >
                    Data
                 </button>
             </div>
         </div>

         {/* Content Area */}
         <div className="flex-1 overflow-y-auto p-6 no-scrollbar bg-gradient-to-b from-[#162032] to-[#0b1121]">
            
            {/* --- TAB: NOW --- */}
            {activeTab === 'now' && (
                <div className="space-y-6 animate-fade-in-up">
                    
                    {/* Primary Statement */}
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10">
                        <h1 className="text-xl font-light text-white mb-2 leading-tight">
                            System is <span className="font-bold text-primary">{data.state}</span> due to {data.topFactors[0]?.toLowerCase() || 'unknown factors'}.
                        </h1>
                        <p className="text-sm text-slate-400 leading-relaxed font-mono mt-4 border-l-2 border-white/10 pl-4">
                            "{data.explanation}"
                        </p>
                    </div>

                    {/* Short Trajectory Chart */}
                    <div className="bg-black/20 border border-white/5 p-6 rounded-2xl shadow-inner relative overflow-hidden">
                        <div className="relative w-full h-32 flex items-end mb-4">
                            {/* Grid & Axis */}
                            <div className="absolute inset-0 border-b border-t border-white/5 flex flex-col">
                                <div className="h-[25%] border-b border-white/5 w-full"></div>
                                <div className="flex-1"></div>
                                <div className="h-[35%] border-t border-white/5 w-full"></div>
                            </div>
                            {/* Divider */}
                            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-primary/40 z-20 shadow-[0_0_10px_rgba(14,165,233,0.5)]"></div>
                            
                            {/* Graphs */}
                            <div className="w-1/2 h-full pr-1 relative z-10"><RecoveryCurve history={data.recoveryHistory} /></div>
                            <div className="w-1/2 h-full pl-1 relative z-10"><FragilityTimeline forecast={data.fragilityForecast} /></div>
                        </div>
                        
                        {/* Legend */}
                        <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 uppercase">
                            <span>Past (4h)</span>
                            <span>Future (6h)</span>
                        </div>
                    </div>

                    {/* Factors List (Top 1-3) */}
                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
                            <Layers size={12} /> Key Drivers
                        </h3>
                        <div className="space-y-3">
                            {data.topFactors.slice(0, 3).map((factor, idx) => {
                                const config = getDriverConfig(factor);
                                const definitionKey = Object.keys(GLOSSARY).find(k => factor.includes(k));
                                const definition = definitionKey ? GLOSSARY[definitionKey] : "A key physiological metric affecting your stability.";
                                
                                return (
                                    <div key={idx} className={`p-4 rounded-xl bg-black/20 border ${config.border} flex gap-4 group`}>
                                        <div className={`mt-1 p-2 h-min rounded-lg bg-white/5 ${config.color}`}>
                                            {config.icon}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h4 className={`text-sm font-bold ${config.color}`}>{factor}</h4>
                                                {idx === 0 && <span className="px-1.5 py-0.5 rounded bg-white/10 text-[9px] text-white font-bold uppercase">Primary</span>}
                                            </div>
                                            <p className="text-xs text-slate-400 leading-relaxed">
                                                {definition}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                </div>
            )}

            {/* --- TAB: DATA --- */}
            {activeTab === 'data' && (
                <div className="space-y-6 animate-fade-in-up">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Live Readings</h3>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                        {/* Heart Rate */}
                        <div className="flex items-center justify-between py-3 border-b border-white/5">
                            <div className="text-[10px] font-mono text-slate-500 uppercase">HEART RATE</div>
                            <div className="text-right">
                                <div className="text-sm font-mono text-white">78 bpm</div>
                                <div className="text-[10px] font-mono text-slate-400">above baseline</div>
                            </div>
                        </div>

                        {/* HRV */}
                        <div className="flex items-center justify-between py-3 border-b border-white/5">
                            <div className="text-[10px] font-mono text-slate-500 uppercase">HRV (RMSSD)</div>
                            <div className="text-right">
                                <div className="text-sm font-mono text-white">42 ms</div>
                                <div className="text-[10px] font-mono text-amber-400">below your baseline</div>
                            </div>
                        </div>

                        {/* Sleep */}
                        <div className="flex items-center justify-between py-3 border-b border-white/5">
                            <div className="text-[10px] font-mono text-slate-500 uppercase">SLEEP SUMMARY</div>
                            <div className="text-right">
                                <div className="text-sm font-mono text-white">6.2 hours</div>
                                <div className="text-[10px] font-mono text-slate-400">3 wake events</div>
                            </div>
                        </div>

                        {/* Movement */}
                        <div className="flex items-center justify-between py-3 border-b border-white/5">
                            <div className="text-[10px] font-mono text-slate-500 uppercase">MOVEMENT</div>
                            <div className="text-right">
                                <div className="text-sm font-mono text-white">low / sedentary</div>
                                <div className="text-[10px] font-mono text-slate-400">4.2h sedentary, 45m active</div>
                            </div>
                        </div>

                        {/* Ambient Noise */}
                        <div className="flex items-center justify-between py-3 border-b border-white/5">
                            <div className="text-[10px] font-mono text-slate-500 uppercase">AMBIENT NOISE</div>
                            <div className="text-right">
                                <div className="text-sm font-mono text-white">58 dB</div>
                                <div className="text-[10px] font-mono text-green-400">within your threshold (68 dB)</div>
                            </div>
                        </div>

                        {/* Ambient Light */}
                        <div className="flex items-center justify-between py-3 border-b border-white/5">
                            <div className="text-[10px] font-mono text-slate-500 uppercase">AMBIENT LIGHT</div>
                            <div className="text-right">
                                <div className="text-sm font-mono text-white">320 lux</div>
                                <div className="text-[10px] font-mono text-green-400">within your threshold (400 lux)</div>
                            </div>
                        </div>

                        {/* Screen Time / Context */}
                        <div className="flex items-center justify-between py-3 border-b border-white/5">
                            <div className="text-[10px] font-mono text-slate-500 uppercase">SCREEN TIME</div>
                            <div className="text-right">
                                <div className="text-sm font-mono text-white">3.2h today</div>
                                <div className="text-[10px] font-mono text-slate-400">42m past hour</div>
                            </div>
                        </div>

                        {/* System Confidence */}
                        <div className="flex items-center justify-between py-3 border-b border-white/5">
                            <div className="text-[10px] font-mono text-slate-500 uppercase">SIGNAL QUALITY</div>
                            <div className="text-right">
                                <div className="text-sm font-mono text-white">good</div>
                                <div className="text-[10px] font-mono text-slate-400">74% confidence</div>
                            </div>
                        </div>

                        {/* Data Quality */}
                        <div className="flex flex-col gap-2 py-3">
                            <div className="text-[10px] font-mono text-slate-500 uppercase">DATA SOURCES</div>
                            <div className="flex flex-wrap gap-x-4 gap-y-2">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                    <span className="text-[10px] font-mono text-slate-400">Wearable</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                    <span className="text-[10px] font-mono text-slate-400">Phone Context</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                                    <span className="text-[10px] font-mono text-slate-400">Sahha Limited</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

         </div>

      </div>
    </div>
  );
};

export default ForecastOverlay;
