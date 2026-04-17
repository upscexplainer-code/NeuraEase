
import React, { useState } from 'react';
import { X, Smartphone, Watch, ChevronRight, Download, Trash2, Shield, Info, RefreshCw, AlertTriangle, ChevronLeft } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onReset: () => void;
}

type ViewState = 'main' | 'permissions' | 'sources' | 'privacy' | 'terms' | 'help' | 'contact' | 'tracking';

const SettingsMenu: React.FC<Props> = ({ isOpen, onClose, onReset }) => {
  const [activeView, setActiveView] = useState<ViewState>('main');
  const [inputMode, setInputMode] = useState<'phone' | 'wearable'>('phone');
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [quietHoursStart, setQuietHoursStart] = useState('22:00');
  const [quietHoursEnd, setQuietHoursEnd] = useState('07:00');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [haptics, setHaptics] = useState(true);
  const [nukeStep, setNukeStep] = useState(0);

  if (!isOpen) return null;

  const handleClose = () => {
    setActiveView('main');
    setNukeStep(0);
    onClose();
  };

  const handleNukeClick = () => {
    if (nukeStep < 2) {
      setNukeStep(prev => prev + 1);
    } else {
      onReset();
      setNukeStep(0);
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify({ exported: true, timestamp: new Date() }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neuraease-export-${new Date().toISOString()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 mt-6 first:mt-0 px-1">{children}</h3>
  );

  const Row = ({ children, onClick, className = '' }: { children: React.ReactNode, onClick?: () => void, className?: string }) => (
    <div 
      onClick={onClick}
      className={`flex items-center justify-between px-3 py-3 bg-white/5 border border-white/5 mb-2 rounded-lg ${onClick ? 'cursor-pointer hover:bg-white/10 active:bg-white/5' : ''} ${className}`}
    >
      {children}
    </div>
  );

  const Toggle = ({ active, onChange }: { active: boolean, onChange: () => void }) => (
    <button 
      onClick={onChange}
      className={`w-10 h-6 rounded-full relative transition-colors duration-300 shrink-0 ${active ? 'bg-[#00B5AD]' : 'bg-slate-700'}`}
    >
      <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform duration-300 ${active ? 'translate-x-4' : 'translate-x-0'}`} />
    </button>
  );

  // Reusable Sub-View Header
  const SubHeader = ({ title }: { title: string }) => (
    <div className="px-5 py-4 border-b border-white/5 flex justify-between items-center bg-[#0b1121] shrink-0">
      <div className="flex items-center gap-3">
        <button onClick={() => setActiveView('main')} className="p-1 -ml-1 text-slate-400 hover:text-white transition-colors">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white overflow-hidden text-ellipsis whitespace-nowrap max-w-[200px]">{title}</h2>
      </div>
      <button onClick={handleClose} className="p-2 -mr-2 text-slate-400 hover:text-white transition-colors bg-white/5 rounded-full">
        <X size={16} />
      </button>
    </div>
  );

  // View Renderers
  const renderPermissions = () => (
    <div className="flex-1 overflow-y-auto px-5 py-6 no-scrollbar bg-[#0f172a]">
      <p className="text-xs text-slate-400 mb-6 leading-relaxed">Manage the hardware sensors NeuraEase is allowed to access. Disabling sensors may affect confidence scores.</p>
      <SectionTitle>Device Sensors</SectionTitle>
      <Row><span className="text-sm font-medium text-slate-200">Health Data (HR/HRV)</span><Toggle active={true} onChange={() => {}} /></Row>
      <Row><span className="text-sm font-medium text-slate-200">Microphone (Noise Level)</span><Toggle active={true} onChange={() => {}} /></Row>
      <Row><span className="text-sm font-medium text-slate-200">Motion & Fitness</span><Toggle active={true} onChange={() => {}} /></Row>
      <Row><span className="text-sm font-medium text-slate-200">Location (Context)</span><Toggle active={false} onChange={() => {}} /></Row>
    </div>
  );

  const renderSources = () => (
    <div className="flex-1 overflow-y-auto px-5 py-6 no-scrollbar bg-[#0f172a]">
      <p className="text-xs text-slate-400 mb-6 leading-relaxed">External platforms providing data to your NeuraEase baseline.</p>
      <SectionTitle>Active Sources</SectionTitle>
      <Row>
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-medium text-slate-200">Apple Health</span>
          <span className="text-[10px] text-[#00B5AD] uppercase font-mono tracking-wide">Connected</span>
        </div>
        <button className="text-[10px] font-bold text-slate-400 uppercase tracking-wide bg-white/5 px-3 py-1.5 rounded-md hover:bg-white/10">Manage</button>
      </Row>
      <Row>
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-medium text-slate-200">Calendar (Local)</span>
          <span className="text-[10px] text-[#00B5AD] uppercase font-mono tracking-wide">Connected</span>
        </div>
        <button className="text-[10px] font-bold text-slate-400 uppercase tracking-wide bg-white/5 px-3 py-1.5 rounded-md hover:bg-white/10">Manage</button>
      </Row>
    </div>
  );

  const renderPrivacy = () => (
    <div className="flex-1 overflow-y-auto px-5 py-6 no-scrollbar bg-[#0f172a]">
      <div className="prose prose-invert prose-sm max-w-none">
        <h3 className="text-[#00B5AD]">1. Data Principles</h3>
        <p className="text-slate-300 text-xs leading-relaxed mb-4">Your physiological data belongs to you. NeuraEase operates primarily on-device to build your nervous system baseline. We do not sell, rent, or share your raw health data with any third-party advertising or data brokerage firms.</p>
        
        <h3 className="text-[#00B5AD]">2. Local Processing</h3>
        <p className="text-slate-300 text-xs leading-relaxed mb-4">Wherever possible, computations for recovery predictions, state analysis, and pattern discovery run directly on your hardware. Cloud synchronization is only used if you explicitly enable multi-device continuity.</p>

        <h3 className="text-[#00B5AD]">3. Sensor Usage</h3>
        <p className="text-slate-300 text-xs leading-relaxed mb-4">Microphone access is strictly used to measure ambient decibel levels (noise load). No audio is recorded, saved, or transmitted. HealthKit/Google Fit data is read strictly for Heart Rate, HRV, and step count.</p>

        <h3 className="text-[#00B5AD]">4. Your Rights</h3>
        <p className="text-slate-300 text-xs leading-relaxed">You can export all your data in a raw JSON format at any time using the "Export My Data" tool. You can wipe all data, patterns, and history instantly via the "Delete My Data" tool.</p>
      </div>
    </div>
  );

  const renderTerms = () => (
    <div className="flex-1 overflow-y-auto px-5 py-6 no-scrollbar bg-[#0f172a]">
      <div className="prose prose-invert prose-sm max-w-none">
        <h3 className="text-[#00B5AD]">Not Medical Advice</h3>
        <p className="text-slate-300 text-xs leading-relaxed mb-4">NeuraEase is designed as a self-regulation and pattern discovery tool. It is not a medical device. The states, insights, and recovery suggestions provided by this application are not intended to diagnose, treat, cure, or prevent any medical condition or mental health disorder.</p>
        
        <h3 className="text-[#00B5AD]">Accuracy of Data</h3>
        <p className="text-slate-300 text-xs leading-relaxed mb-4">Physiological data collected via consumer wearables and smartphone sensors contains inherent margins of error. NeuraEase interprets patterns based on these relative inputs, but users should not rely solely on the application's readouts for critical health decisions.</p>

        <h3 className="text-[#00B5AD]">Liability</h3>
        <p className="text-slate-300 text-xs leading-relaxed mb-4">The developers of NeuraEase assume no liability for actions taken based on the subjective or objective data interpretations provided by the software.</p>
      </div>
    </div>
  );

  const renderHelp = () => (
    <div className="flex-1 overflow-y-auto px-5 py-6 no-scrollbar bg-[#0f172a] space-y-6">
      <div>
        <h4 className="text-sm font-bold text-white mb-2">How does NeuraEase determine my state?</h4>
        <p className="text-xs text-slate-400 leading-relaxed">The system synthesizes background physiological data (Heart Rate, HRV, Movement) from your wearable, alongside environmental data (Noise, Light) and your manual check-ins, to estimate your nervous system's current load vs. capacity.</p>
      </div>
      <div>
        <h4 className="text-sm font-bold text-white mb-2">Can I use this without a smartwatch?</h4>
        <p className="text-xs text-slate-400 leading-relaxed">Yes. In "Phone Only" mode, the system relies more heavily on your manual check-ins, phone usage patterns, and environmental sensors (like the microphone for noise levels). Predictions will have lower confidence but remain useful.</p>
      </div>
      <div>
        <h4 className="text-sm font-bold text-white mb-2">Why did the agent ask me a question?</h4>
        <p className="text-xs text-slate-400 leading-relaxed">Smart Prompts trigger when the system detects an anomaly (e.g., your heart rate spiked but you haven't moved). Answering these helps the engine calibrate its understanding of your specific triggers.</p>
      </div>
      <div>
        <h4 className="text-sm font-bold text-white mb-2">What does "Fragile" mean in the forecast?</h4>
        <p className="text-xs text-slate-400 leading-relaxed">"Fragile" indicates a predicted window where your load is high and your recovery capacity is depleted, making you highly susceptible to entering an 'Overwhelmed' state.</p>
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="flex-1 overflow-y-auto px-5 py-6 no-scrollbar bg-[#0f172a]">
      <p className="text-xs text-slate-400 mb-6 leading-relaxed">Need help with the app, found a bug, or have a feature request? Reach out to us.</p>
      
      <div className="bg-white/5 rounded-lg p-4 border border-white/10 mb-6">
        <h4 className="text-xs font-bold text-white mb-1">Email Support</h4>
        <p className="text-xs font-mono text-[#00B5AD]">support@neuraease.com</p>
      </div>

      <SectionTitle>Send a Message</SectionTitle>
      <div className="space-y-3 mt-3">
        <input type="text" placeholder="Topic" className="w-full bg-black/20 border border-white/10 rounded-md p-3 text-xs text-white focus:outline-none focus:border-[#00B5AD]/50" />
        <textarea rows={4} placeholder="Describe your issue..." className="w-full bg-black/20 border border-white/10 rounded-md p-3 text-xs text-white focus:outline-none focus:border-[#00B5AD]/50 resize-none"></textarea>
        <button className="w-full bg-[#00B5AD] text-black font-bold text-xs uppercase tracking-widest py-3 rounded-md hover:bg-[#00B5AD]/90 transition-colors">Submit Request</button>
      </div>
    </div>
  );

  const renderTracking = () => (
    <div className="flex-1 overflow-y-auto px-5 py-6 no-scrollbar bg-[#0f172a] space-y-6">
      <p className="text-xs text-slate-400 leading-relaxed">NeuraEase monitors specific physiological and environmental vectors to build a baseline of your nervous system behavior.</p>
      
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-1"><div className="w-2 h-2 rounded-full bg-[#00B5AD]" /> Heart Rate Variability (HRV)</h4>
          <p className="text-xs text-slate-400 leading-relaxed">Used as the primary indicator of vagal tone and systemic recovery capacity.</p>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-1"><div className="w-2 h-2 rounded-full bg-[#00B5AD]" /> Heart Rate (BPM)</h4>
          <p className="text-xs text-slate-400 leading-relaxed">Monitored for sudden spikes disconnected from physical movement, indicating stress or sensory load.</p>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-1"><div className="w-2 h-2 rounded-full bg-[#00B5AD]" /> Ambient Noise (dB)</h4>
          <p className="text-xs text-slate-400 leading-relaxed">Volume levels are analyzed mathematically. No audio is recorded. High sustained dB often correlates with accelerated draining.</p>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-1"><div className="w-2 h-2 rounded-full bg-[#00B5AD]" /> Context & Events</h4>
          <p className="text-xs text-slate-400 leading-relaxed">Local calendar density and device usage metrics (screen time blocks) calculate environmental demands.</p>
        </div>
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-1"><div className="w-2 h-2 rounded-full bg-[#00B5AD]" /> Manual Tags</h4>
          <p className="text-xs text-slate-400 leading-relaxed">Data you provide (e.g., Masking, Caffeine, Alone) is weighted heavily to train the engine's interpretation of sensor data.</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#0b1121]/90 backdrop-blur-md" onClick={handleClose} />

      <div className="relative w-full max-w-md bg-[#0f172a] shadow-2xl overflow-hidden flex flex-col h-full max-h-[90vh] rounded-2xl border border-white/10 animate-fade-in-up">
        
        {activeView === 'main' && (
          <>
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/5 flex justify-between items-center bg-[#0b1121] shrink-0">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Settings</h2>
              <button onClick={handleClose} className="p-2 -mr-2 text-slate-400 hover:text-white transition-colors bg-white/5 rounded-full">
                <X size={16} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto px-5 py-6 no-scrollbar flex-1 relative bg-[#0f172a]">

              {/* 1. INPUT & DEVICES */}
              <SectionTitle>1. Input & Devices</SectionTitle>
              <Row className="!p-0 overflow-hidden divide-x divide-white/5">
                <button 
                  onClick={() => setInputMode('phone')}
                  className={`flex-1 flex items-center justify-center gap-2 p-3 transition-colors ${inputMode === 'phone' ? 'bg-[#00B5AD]/20 text-[#00B5AD]' : 'text-slate-400 hover:bg-white/5'}`}
                >
                  <Smartphone size={14} />
                  <span className="text-xs font-semibold">Phone Only</span>
                </button>
                <button 
                  onClick={() => setInputMode('wearable')}
                  className={`flex-1 flex items-center justify-center gap-2 p-3 transition-colors ${inputMode === 'wearable' ? 'bg-[#00B5AD]/20 text-[#00B5AD]' : 'text-slate-400 hover:bg-white/5'}`}
                >
                  <Watch size={14} />
                  <span className="text-xs font-semibold">Wearable</span>
                </button>
              </Row>
              {inputMode === 'wearable' && (
                <>
                  <Row>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-slate-200">Apple Watch (Series 8)</span>
                      <span className="text-[10px] text-[#00B5AD] uppercase font-mono tracking-wide">Connected</span>
                    </div>
                    <button className="text-[10px] font-bold text-slate-400 uppercase tracking-wide bg-white/5 px-3 py-1.5 rounded-md hover:bg-white/10">Disconnect</button>
                  </Row>
                </>
              )}

              {/* 2. NOTIFICATIONS */}
              <SectionTitle>2. Notifications</SectionTitle>
              <Row>
                <span className="text-sm font-medium text-slate-200">Push Alerts</span>
                <Toggle active={alertsEnabled} onChange={() => setAlertsEnabled(!alertsEnabled)} />
              </Row>
              <Row className="flex-col !items-stretch gap-3">
                 <span className="text-sm font-medium text-slate-200">Quiet Hours</span>
                 <div className="flex items-center gap-3">
                    <div className="flex-1 bg-black/20 rounded-md p-2 flex items-center justify-between border border-white/5">
                       <span className="text-[10px] font-mono text-slate-500 uppercase">Start</span>
                       <input type="time" value={quietHoursStart} onChange={e => setQuietHoursStart(e.target.value)} className="bg-transparent text-white text-xs outline-none" />
                    </div>
                    <div className="flex-1 bg-black/20 rounded-md p-2 flex items-center justify-between border border-white/5">
                       <span className="text-[10px] font-mono text-slate-500 uppercase">End</span>
                       <input type="time" value={quietHoursEnd} onChange={e => setQuietHoursEnd(e.target.value)} className="bg-transparent text-white text-xs outline-none" />
                    </div>
                 </div>
              </Row>

              {/* 3. EXPERIENCE */}
              <SectionTitle>3. Experience</SectionTitle>
              <Row>
                <span className="text-sm font-medium text-slate-200">Reduced Motion</span>
                <Toggle active={reducedMotion} onChange={() => setReducedMotion(!reducedMotion)} />
              </Row>
              <Row>
                <span className="text-sm font-medium text-slate-200">Haptics & Sound</span>
                <Toggle active={haptics} onChange={() => setHaptics(!haptics)} />
              </Row>

              {/* 4. DATA & PRIVACY */}
              <SectionTitle>4. Data & Privacy</SectionTitle>
              <Row onClick={() => setActiveView('permissions')}>
                 <span className="text-sm font-medium text-slate-200">Manage Permissions</span>
                 <ChevronRight size={16} className="text-slate-500" />
              </Row>
              <Row onClick={() => setActiveView('sources')}>
                 <span className="text-sm font-medium text-slate-200">Connected Data Sources</span>
                 <ChevronRight size={16} className="text-slate-500" />
              </Row>
              <Row onClick={handleExport}>
                 <div className="flex items-center gap-2">
                    <Download size={14} className="text-slate-400" />
                    <span className="text-sm font-medium text-slate-200">Export My Data</span>
                 </div>
                 <ChevronRight size={16} className="text-slate-500" />
              </Row>
              <Row 
                onClick={handleNukeClick} 
                className={`!mt-4 transition-colors ${nukeStep > 0 ? 'bg-red-500/10 border-red-500/30' : ''}`}
              >
                 <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                       {nukeStep === 0 ? <Trash2 size={14} className="text-red-400" /> : <AlertTriangle size={14} className="text-red-500 animate-pulse" />}
                       <span className={`text-sm font-medium ${nukeStep > 0 ? 'text-red-400 font-bold' : 'text-red-400'}`}>
                         {nukeStep === 0 ? 'Delete My Data' : nukeStep === 1 ? 'Are you sure? This deletes everything.' : 'Tap again to permanently delete'}
                       </span>
                    </div>
                 </div>
              </Row>
              <div className="flex items-center justify-center gap-4 mt-4 mb-2">
                 <button onClick={() => setActiveView('privacy')} className="text-[10px] text-slate-500 hover:text-slate-300 font-medium tracking-wide border-b border-transparent hover:border-slate-500">Privacy Policy</button>
                 <div className="w-1 h-1 rounded-full bg-slate-700" />
                 <button onClick={() => setActiveView('terms')} className="text-[10px] text-slate-500 hover:text-slate-300 font-medium tracking-wide border-b border-transparent hover:border-slate-500">Terms & Conditions</button>
              </div>

              {/* 5. HELP & ABOUT */}
              <SectionTitle>5. Help & About</SectionTitle>
              <Row onClick={() => setActiveView('help')}>
                 <span className="text-sm font-medium text-slate-200">Help / FAQ</span>
                 <ChevronRight size={16} className="text-slate-500" />
              </Row>
              <Row onClick={() => setActiveView('contact')}>
                 <span className="text-sm font-medium text-slate-200">Contact Support</span>
                 <ChevronRight size={16} className="text-slate-500" />
              </Row>
              <Row onClick={() => setActiveView('tracking')}>
                 <div className="flex items-center gap-2 text-slate-300">
                    <Shield size={14} />
                    <span className="text-sm font-medium">What NeuraEase Tracks</span>
                 </div>
                 <ChevronRight size={16} className="text-slate-500" />
              </Row>
              <div className="text-center mt-3">
                 <span className="text-[10px] uppercase font-mono tracking-widest text-slate-600">App Version 1.1.0</span>
              </div>

              {/* 6. ADVANCED */}
              <SectionTitle>6. Advanced</SectionTitle>
              <Row onClick={() => {}}>
                 <div className="flex items-center gap-2 text-slate-400">
                    <RefreshCw size={14} />
                    <span className="text-sm font-medium">Reset Calibration</span>
                 </div>
                 <ChevronRight size={16} className="text-slate-500" />
              </Row>
              <Row onClick={() => {}}>
                 <div className="flex items-center gap-2 text-slate-400">
                    <Info size={14} />
                    <span className="text-sm font-medium">Restore Onboarding</span>
                 </div>
                 <ChevronRight size={16} className="text-slate-500" />
              </Row>

            </div>
          </>
        )}

        {/* Sub-Views */}
        {activeView === 'permissions' && <><SubHeader title="Permissions" />{renderPermissions()}</>}
        {activeView === 'sources' && <><SubHeader title="Data Sources" />{renderSources()}</>}
        {activeView === 'privacy' && <><SubHeader title="Privacy Policy" />{renderPrivacy()}</>}
        {activeView === 'terms' && <><SubHeader title="Terms & Conditions" />{renderTerms()}</>}
        {activeView === 'help' && <><SubHeader title="Help / FAQ" />{renderHelp()}</>}
        {activeView === 'contact' && <><SubHeader title="Contact Support" />{renderContact()}</>}
        {activeView === 'tracking' && <><SubHeader title="Tracking" />{renderTracking()}</>}

      </div>
    </div>
  );
};

export default SettingsMenu;
