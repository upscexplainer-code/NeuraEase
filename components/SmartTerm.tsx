
import React, { useState } from 'react';
import { GLOSSARY } from '../types';
import { Sparkles } from 'lucide-react';

interface Props {
  term: string;
  className?: string;
}

const SmartTerm: React.FC<Props> = ({ term, className = '' }) => {
  const [showDefinition, setShowDefinition] = useState(false);
  
  // Find matching glossary key (partial match)
  const definitionKey = Object.keys(GLOSSARY).find(key => term.includes(key));
  const definition = definitionKey ? GLOSSARY[definitionKey] : null;

  if (!definition) {
      return <span className={className}>{term}</span>;
  }

  return (
    <>
      <button 
        onClick={() => setShowDefinition(true)}
        className={`relative inline-block border-b border-dotted border-white/30 hover:border-primary/50 cursor-help transition-colors ${className}`}
      >
        {term}
        {/* Subtle Indicator */}
        <span className="absolute -top-0.5 -right-1 w-1 h-1 bg-primary/40 rounded-full opacity-0 hover:opacity-100 transition-opacity" />
      </button>

      {/* Definition Overlay */}
      {showDefinition && (
         <div className="fixed inset-0 z-[100] flex flex-col justify-end pointer-events-auto">
             {/* Backdrop */}
             <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in-up" 
                onClick={() => setShowDefinition(false)}
             />
             
             {/* Card */}
             <div className="relative bg-surface border-t border-white/10 p-6 pb-10 shadow-2xl animate-fade-in-up rounded-t-3xl">
                <div className="flex items-start gap-4 max-w-lg mx-auto">
                    <div className="p-3 bg-primary/10 rounded-full text-primary">
                        <Sparkles size={20} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white mb-2">{definitionKey}</h3>
                        <p className="text-sm text-slate-300 leading-relaxed font-mono">
                            {definition}
                        </p>
                    </div>
                </div>
                {/* Close handle */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-white/10 rounded-full" />
             </div>
         </div>
      )}
    </>
  );
};

export default SmartTerm;
