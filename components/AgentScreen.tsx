import React, { useState, useRef, useEffect } from 'react';
import { SystemState } from '../types';
import { getStateColor } from '../services/engine';
import { Send, ArrowRight } from 'lucide-react';

interface Props {
  state: SystemState;
}

type MessageMetadata = {
  type: 'drivers' | 'trend' | 'recovery' | 'confidence' | 'action';
  title?: string;
  items?: { label: string; value: string }[];
  actionLabel?: string;
};

type Message = {
  id: string;
  role: 'user' | 'agent';
  content: string;
  metadata?: MessageMetadata[];
};

const starterChips = [
  "What is happening in my system right now?",
  "What are my biggest triggers?",
  "What changed today?",
  "What helps me recover faster?",
  "What do you know about my patterns so far?"
];

export const AgentScreen: React.FC<Props> = ({ state }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const generateMockResponse = (question: string): { text: string, metadata?: MessageMetadata[] } => {
    const q = question.toLowerCase();
    
    if (q.includes("happening") || q.includes("right now")) {
      return {
        text: `Your system looks ${state} right now. Noise and incomplete recovery seem to be the biggest contributors to this state.`,
        metadata: [
          { type: 'drivers', title: 'Top Contributors', items: [{ label: 'Primary', value: 'Sensory (Noise)' }, { label: 'Secondary', value: 'Sleep Debt' }] },
          { type: 'action', actionLabel: 'Open System Data' }
        ]
      };
    }
    if (q.includes("triggers")) {
      return {
        text: "So far, your strongest triggers appear to be sleep debt, masking, and long video calls.",
        metadata: [
          { type: 'confidence', title: 'Confidence', items: [{ label: 'Data weight', value: 'High (82%)' }] },
          { type: 'action', actionLabel: 'Open Patterns' }
        ]
      };
    }
    if (q.includes("changed today")) {
      return {
        text: "You entered Active state 2 hours earlier than your normal baseline, likely due to a poor sleep score combined with a schedule change.",
        metadata: [
          { type: 'trend', title: 'Deviation', items: [{ label: 'Timeline Shift', value: '-2.0 hrs' }] }
        ]
      };
    }
    if (q.includes("recover faster") || q.includes("recover")) {
      return {
        text: "You usually recover slower after masking than after noise. A 20-minute quiet walk before noon improves your afternoon recovery window by 40%.",
        metadata: [
          { type: 'recovery', title: 'Recovery Times', items: [{ label: 'After Noise', value: '45 mins' }, { label: 'After Masking', value: '1.8 hrs' }] }
        ]
      };
    }
    if (q.includes("know about my patterns")) {
      return {
        text: "I possess early patterns indicating that Thursdays are your highest-load days, and afternoons between 2 PM and 4 PM are your highest-risk windows for overwhelm.",
        metadata: [
          { type: 'action', actionLabel: 'Open Timeline' }
        ]
      };
    }

    // Fallback response
    return {
      text: "I've noted that. Based on your recent history, there's a strong correlation between consecutive active states and eventual overwhelm. I recommend scheduling some downtime.",
      metadata: [
        { type: 'action', actionLabel: 'Open Timeline' }
      ]
    };
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate network delay
    setTimeout(() => {
      const response = generateMockResponse(text);
      const agentMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'agent',
        content: response.text,
        metadata: response.metadata
      };
      setMessages(prev => [...prev, agentMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const renderMetadata = (meta: MessageMetadata, idx: number) => {
    if (meta.type === 'action') {
      return (
        <button key={idx} className="flex items-center gap-2 mt-3 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-[10px] uppercase font-bold tracking-widest text-[#00B5AD]">
          {meta.actionLabel} <ArrowRight size={10} />
        </button>
      );
    }

    return (
      <div key={idx} className="mt-3 flex flex-col gap-1.5 border-t border-white/5 pt-3">
        {meta.title && <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{meta.title}</span>}
        <div className="flex flex-col gap-1">
          {meta.items?.map((item, i) => (
            <div key={i} className="flex justify-between items-center bg-black/20 px-2.5 py-1.5 rounded-md">
              <span className="text-[10px] text-slate-400 font-mono uppercase">{item.label}</span>
              <span className="text-[10px] text-slate-200 font-medium">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="h-full w-full flex flex-col bg-[#0b1121] relative overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0 pointer-events-none z-0">
         <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05)_0%,transparent_80%)]" />
      </div>

      {/* TOP HEADER */}
      <div className="relative z-10 pt-20 px-6 pb-4 border-b border-white/5 bg-[#0b1121]/90 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.2)] animate-pulse" style={{ backgroundColor: getStateColor(state) }} />
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-white">System Agent</h2>
        </div>
        <p className="text-[10px] uppercase font-mono text-slate-500 tracking-widest ml-5.5">
          Understands physiology and patterns.<br />Does not diagnose.
        </p>
      </div>

      {/* MIDDLE - CONVERSATION AREA */}
      <div ref={scrollRef} className="relative z-10 flex-1 overflow-y-auto no-scrollbar px-6 flex flex-col pt-6 pb-8">
        
        {messages.length === 0 ? (
          <div className="flex flex-col justify-end flex-1 pb-4 animate-fade-in-up">
             <div className="flex flex-col gap-2">
                {starterChips.map((chip, i) => (
                  <button 
                    key={i} 
                    onClick={() => handleSend(chip)}
                    className="self-start text-left px-5 py-3 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300 hover:bg-white/10 transition-colors leading-snug"
                  >
                    {chip}
                  </button>
                ))}
             </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6 justify-end min-h-full pb-4">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div key={msg.id} className={`flex flex-col max-w-[85%] animate-fade-in-up ${isUser ? 'self-end items-end' : 'self-start items-start'}`}>
                  {!isUser && <span className="text-[9px] uppercase font-mono text-slate-500 tracking-widest ml-4 mb-1.5">Agent</span>}
                  
                  <div className={`p-4 text-sm leading-relaxed ${isUser ? 'bg-white/10 text-white rounded-2xl rounded-br-sm' : 'bg-white/5 border border-white/10 text-slate-200 rounded-2xl rounded-bl-sm shadow-sm'}`}>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                    {msg.metadata && msg.metadata.length > 0 && (
                      <div className="mt-2 text-left w-full">
                        {msg.metadata.map((meta, idx) => renderMetadata(meta, idx))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            
            {isTyping && (
              <div className="flex flex-col max-w-[85%] self-start items-start animate-fade-in-up">
                 <span className="text-[9px] uppercase font-mono text-slate-500 tracking-widest ml-4 mb-1.5">Agent</span>
                 <div className="p-4 bg-white/5 border border-white/10 rounded-2xl rounded-bl-sm flex gap-1.5 items-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                 </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* BOTTOM - INPUT */}
      <div className="relative z-10 px-6 pb-24 pt-2 bg-gradient-to-t from-[#0b1121] via-[#0b1121] to-transparent shrink-0">
        <div className="relative flex items-center">
          <input 
            type="text" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(inputText)}
            placeholder="Ask about patterns, triggers, or recovery..." 
            className="w-full bg-slate-900 border border-slate-700 rounded-full py-3.5 pl-5 pr-12 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-500 shadow-xl transition-colors" 
          />
          <button 
            onClick={() => handleSend(inputText)}
            disabled={!inputText.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AgentScreen;
