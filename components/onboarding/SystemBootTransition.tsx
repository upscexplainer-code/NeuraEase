import React, { useEffect, useState } from 'react';

interface Props {
  onComplete: () => void;
}

const SystemBootTransition: React.FC<Props> = ({ onComplete }) => {
  const [lines, setLines] = useState<string[]>([]);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const timeouts: NodeJS.Timeout[] = [];

    const sequence = [
      { text: 'Initialising nervous system model...', delay: 500 },
      { text: 'Input source: [Phone Only]', delay: 1500 },
      { text: 'Baseline collection: Starting...', delay: 2500 },
      { text: 'System online.', delay: 3500 },
    ];

    sequence.forEach(({ text, delay }) => {
      const t = setTimeout(() => {
        if (isMounted) {
          setLines(prev => {
            if (!prev.includes(text)) {
              return [...prev, text];
            }
            return prev;
          });
        }
      }, delay);
      timeouts.push(t);
    });

    const finishTimeout = setTimeout(() => {
      if (isMounted) onComplete();
    }, 4500);
    timeouts.push(finishTimeout);

    return () => {
      isMounted = false;
      timeouts.forEach(clearTimeout);
    };
  }, []); // Empty dependency array prevents re-running on parent re-renders

  return (
    <div className="fixed inset-0 z-[300] bg-[#0b1121] flex flex-col items-center justify-center">
      
      {/* Fallback Animation: Simple spinning indicator */}
      <div className="relative w-32 h-32 mb-12 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-primary/20 border-t-primary animate-spin-slow"></div>
        <div className="absolute inset-2 rounded-full border-2 border-white/10 border-b-white/50 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '7s' }}></div>
        <div className="w-16 h-16 rounded-full bg-primary/20 blur-xl animate-pulse"></div>
      </div>

      {/* Terminal Text */}
      <div className="w-full max-w-md px-8 space-y-2">
        {lines.map((line, i) => (
          <div key={i} className="text-xs font-mono text-primary/80 animate-fade-in-up">
            <span className="opacity-50 mr-2">&gt;</span>
            {line}
          </div>
        ))}
        {lines.length < 4 && (
          <div className="text-xs font-mono text-primary/80 animate-pulse">
            <span className="opacity-50 mr-2">&gt;</span>
            _
          </div>
        )}
      </div>

    </div>
  );
};

export default SystemBootTransition;
