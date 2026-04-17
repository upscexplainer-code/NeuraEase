
import React, { useEffect, useRef, useState } from 'react';
import { SystemState } from '../types';

interface OrbProps {
  state: SystemState;
  scrollProgress: number; // 0.0 (Top) to 1.0 (Bottom)
  signalQuality: number; // 0.0 to 1.0
  onCalibrationTrigger: () => void;
  lowPowerMode: boolean;
}

interface Point3D {
  baseX: number;
  baseY: number;
  baseZ: number;
  size: number;
}

const Orb: React.FC<OrbProps> = ({ state, scrollProgress, signalQuality, onCalibrationTrigger, lowPowerMode }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Physics targets
  const targetYRef = useRef(0.5); 
  const currentYRef = useRef(0.5);
  const targetScaleRef = useRef(1.0);
  const currentScaleRef = useRef(1.0);
  
  // Interaction
  const mouseRef = useRef({ x: 0, y: 0 });
  const interactRotXRef = useRef(0);
  const interactRotYRef = useRef(0);
  const interactZoomRef = useRef(1);
  const pressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isPressing, setIsPressing] = useState(false);

  // Map scroll progress to Orb Position
  useEffect(() => {
    const t = Math.min(scrollProgress * 2, 1); 
    targetYRef.current = 0.5 - (t * 0.25); 
    targetScaleRef.current = 1.0 - (t * 0.45); 
  }, [scrollProgress]);

  const [hasTapped, setHasTapped] = useState(false);

  const handlePointerDown = () => {
      setIsPressing(true);
  };

  const handlePointerUp = () => {
      setIsPressing(false);
      if (!hasTapped) {
        setHasTapped(true);
      }
      onCalibrationTrigger();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animationId: number, points: Point3D[] = [], time = 0;

    let config = { radius: 140, numPoints: 400, rotationSpeed: 0.002, breathSpeed: 0.002, breathAmp: 0.05, jitter: 0, color: '#00B5AD', opacity: 0.8, pulseSpeed: 0, formPattern: false };

    switch (state) {
      case SystemState.Active: 
        config.color = '#F5A623'; 
        break;
      case SystemState.Overwhelmed: 
        config.color = '#E67E22'; 
        break;
      case SystemState.Shutdown: 
        config.color = '#6C5CE7'; 
        config.rotationSpeed = 0.0002; // very slow
        config.breathSpeed = 0.0002;
        break;
      case SystemState.Learning: 
        config.color = '#A0C4FF'; 
        break;
      case SystemState.Regulated:
      default:
        config.color = '#00B5AD';
        break;
    }

    // Low Power Mode Override
    if (lowPowerMode) {
        config.rotationSpeed = 0.0002;
        config.breathSpeed = 0.001;
        config.jitter = 0;
        config.numPoints = 200;
        config.color = '#94a3b8'; // Muted slate
        config.opacity = 0.3;
        config.pulseSpeed = 0;
    }

    const initPoints = () => {
        points = [];
        const phi = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < config.numPoints; i++) {
            const y = 1 - (i / (config.numPoints - 1)) * 2;
            const r = Math.sqrt(1 - y * y);
            const theta = phi * i;
            const x = Math.cos(theta) * r;
            const z = Math.sin(theta) * r;
            points.push({ baseX: x * config.radius, baseY: y * config.radius, baseZ: z * config.radius, size: 1.5 });
        }
    };

    const resize = () => {
         if (containerRef.current && canvas) {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = containerRef.current.clientWidth * dpr;
            canvas.height = containerRef.current.clientHeight * dpr;
            ctx.scale(dpr, dpr);
        }
    };

    const handleMouseMove = (e: MouseEvent) => { mouseRef.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 }; };
    window.addEventListener('mousemove', handleMouseMove);
    const lerp = (start: number, end: number, t: number) => start * (1 - t) + end * t;

    const render = () => {
        const width = canvas.width / (window.devicePixelRatio || 1);
        const height = canvas.height / (window.devicePixelRatio || 1);
        ctx.clearRect(0, 0, width, height);

        const orbYNorm = (currentYRef.current * 2) - 1; 
        const dist = Math.sqrt(Math.pow(mouseRef.current.x, 2) + Math.pow(mouseRef.current.y - orbYNorm, 2));
        
        interactRotXRef.current = lerp(interactRotXRef.current, -mouseRef.current.y * 0.2, 0.03);
        interactRotYRef.current = lerp(interactRotYRef.current, mouseRef.current.x * 0.2, 0.03);
        
        // Interaction Logic (Pressing constricts the orb)
        const pressFactor = isPressing ? 0.8 : 1.0;
        interactZoomRef.current = lerp(interactZoomRef.current, (dist < 0.4 ? 1.05 : 1.0) * pressFactor, 0.1);
        
        currentYRef.current = lerp(currentYRef.current, targetYRef.current, 0.05);
        currentScaleRef.current = lerp(currentScaleRef.current, targetScaleRef.current, 0.05);

        const centerX = width / 2;
        const centerY = height * currentYRef.current; 
        const viewScale = currentScaleRef.current * interactZoomRef.current;

        time += 1;
        const breath = 1 + Math.sin(time * config.breathSpeed) * config.breathAmp;
        const rotY = time * config.rotationSpeed + interactRotYRef.current;
        const rotX = time * config.rotationSpeed * 0.3 + interactRotXRef.current;

        let intensity = config.opacity;
        if (config.pulseSpeed > 0) {
            intensity *= (0.5 + 0.5 * Math.sin(time * config.pulseSpeed));
        }

        // Signal Quality Simulation (Desaturate and flicker if poor)
        if (signalQuality < 0.8) {
             ctx.fillStyle = Math.random() > 0.8 ? '#475569' : config.color; // Flicker
        } else {
             ctx.fillStyle = config.color;
        }

        points.forEach((p, index) => {
            let x = p.baseX * breath;
            let y = p.baseY * breath;
            let z = p.baseZ * breath;

            if (config.formPattern) {
                const patternT = Math.sin(time * 0.005) * 0.5 + 0.5; // slowly pulse in and out of a ring pattern
                const ringX = Math.cos(index * 0.5) * config.radius;
                const ringZ = Math.sin(index * 0.5) * config.radius;
                const ringY = Math.sin(index * 0.1) * 20;
                x = lerp(x, ringX * breath, patternT * 0.8);
                y = lerp(y, ringY * breath, patternT * 0.8);
                z = lerp(z, ringZ * breath, patternT * 0.8);
            }

            // Signal Noise (Scatter points if signal is bad)
            const signalNoise = signalQuality < 0.8 ? (Math.random() - 0.5) * 20 : 0;
            const pressJitter = isPressing ? (Math.random() - 0.5) * 5 : 0;

            if (config.jitter > 0 || signalNoise !== 0) {
                x += (Math.random() - 0.5) * config.jitter + signalNoise + pressJitter;
                y += (Math.random() - 0.5) * config.jitter + signalNoise + pressJitter;
                z += (Math.random() - 0.5) * config.jitter + signalNoise + pressJitter;
            }

            let x1 = x * Math.cos(rotY) - z * Math.sin(rotY);
            let z1 = z * Math.cos(rotY) + x * Math.sin(rotY);
            let y1 = y;
            let y2 = y1 * Math.cos(rotX) - z1 * Math.sin(rotX);
            let z2 = z1 * Math.cos(rotX) + y1 * Math.sin(rotX);
            let x2 = x1;

            const scale = (300 / (300 + z2)) * viewScale; 
            const x2d = x2 * scale + centerX;
            const y2d = y2 * scale + centerY;
            
            const fadeFactor = Math.max(0.3, 1 - scrollProgress);
            ctx.globalAlpha = Math.min(Math.max(0.1, (scale - 0.4 * viewScale) * 1.5), intensity) * fadeFactor;
            
            ctx.beginPath();
            ctx.arc(x2d, y2d, p.size * scale, 0, Math.PI * 2);
            ctx.fill();
        });
        animationId = requestAnimationFrame(render);
    };

    initPoints();
    resize();
    render();
    
    window.addEventListener('resize', resize);
    return () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animationId);
    };
  }, [state, scrollProgress, signalQuality, isPressing, lowPowerMode]);

  return (
    <div 
        ref={containerRef} 
        className={`fixed inset-0 z-0 transition-opacity duration-300 ${scrollProgress > 0.2 ? 'pointer-events-none' : 'cursor-pointer'}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
    >
        <canvas ref={canvasRef} className="w-full h-full" />
        
        {!hasTapped && scrollProgress < 0.1 && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center justify-center">
            <div className="w-60 h-60 rounded-full border border-white/20 animate-ping opacity-50" />
          </div>
        )}
    </div>
  );
};

export default Orb;
