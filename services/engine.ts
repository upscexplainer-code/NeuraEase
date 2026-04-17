
import { EngineOutput, SystemState, Intervention, FragilityHour, SensorData, UserContext, HistoryPoint, FeedbackType, LogTag, NervousSystemProfile } from '../types';

// STRICTLY PRESERVED INTERVENTIONS LIST
export const INTERVENTIONS: Intervention[] = [
  // --- MOVEMENT (DISCHARGE) ---
  { 
    id: 'move-1', 
    title: 'Burn the Energy', 
    insight: "Your engine is revving, but the car is parked. Let's use that energy.",
    instruction: 'Short, fast movement to discharge adrenaline.', 
    steps: ['Stand up.', 'Shake your hands fast.', 'Feel the buzz leave your fingertips.'],
    durationSec: 60, 
    category: 'movement', 
    intensity: 'medium', 
    allowedStates: [SystemState.Active, SystemState.Overwhelmed, SystemState.Shutdown], 
    context: ['home', 'work'], 
    reversibility: 'high' 
  },
  { 
    id: 'move-2', 
    title: 'Push the Wall', 
    insight: "You are vibrating at a frequency higher than this room. Let's ground the signal.",
    instruction: 'Heavy work to signal safety to the muscles.', 
    steps: ['Find a wall.', 'Push against it with all your weight.', 'Push harder.', 'Let go.'],
    durationSec: 45, 
    category: 'movement', 
    intensity: 'medium', 
    allowedStates: [SystemState.Active, SystemState.Overwhelmed], 
    context: ['all'], 
    reversibility: 'high' 
  },
  { 
    id: 'move-3', 
    title: 'Drop the Shoulders', 
    insight: "You are holding the weight of the day in your neck.",
    instruction: 'Physical release of held tension.', 
    steps: ['Pull your shoulders up to your ears.', 'Squeeze tight.', 'Drop them all the way down.', 'Exhale.'],
    durationSec: 45, 
    category: 'movement', 
    intensity: 'low', 
    allowedStates: [SystemState.Active, SystemState.Overwhelmed, SystemState.Shutdown, SystemState.Learning], 
    context: ['all'], 
    reversibility: 'high' 
  },

  // --- SENSORY (SOOTHE) ---
  { 
    id: 'sensory-1', 
    title: 'Fade the Noise', 
    insight: "The noise level here is draining your battery faster than you can recharge.",
    instruction: 'Block auditory input immediately.', 
    steps: ['Put on headphones.', '2 minutes of silence.', 'Let the world wait.'],
    durationSec: 120, 
    category: 'sensory', 
    intensity: 'low', 
    allowedStates: [SystemState.Active, SystemState.Overwhelmed, SystemState.Shutdown], 
    context: ['all'], 
    reversibility: 'high' 
  },
  { 
    id: 'sensory-2', 
    title: 'Dim the Screen', 
    insight: "Visual processing is overheated. It needs darkness to cool down.",
    instruction: 'Reduce light input to rest the eyes.', 
    steps: ['Turn down screen brightness.', 'Look away from the light.', 'Close your eyes for a moment.'],
    durationSec: 60, 
    category: 'sensory', 
    intensity: 'low', 
    allowedStates: [SystemState.Active, SystemState.Overwhelmed, SystemState.Shutdown], 
    context: ['all'], 
    reversibility: 'high' 
  },
  { 
    id: 'sensory-3', 
    title: 'Find Your Edges', 
    insight: "The system feels scattered. Let's find the boundaries.",
    instruction: 'Deep pressure to re-establish body limits.', 
    steps: ['Wrap your arms around your chest.', 'Squeeze firmly.', 'Feel where you end and the world begins.'],
    durationSec: 90, 
    category: 'sensory', 
    intensity: 'medium', 
    allowedStates: [SystemState.Overwhelmed, SystemState.Active, SystemState.Learning], 
    context: ['home'], 
    reversibility: 'high' 
  },
  { 
    id: 'sensory-4', 
    title: 'Cool the System', 
    insight: "You are running hot. We need to lower the temperature.",
    instruction: 'Temperature shock to reset attention.', 
    steps: ['Find cold water.', 'Run it over your wrists.', 'Feel the heat leave the body.'],
    durationSec: 60, 
    category: 'sensory', 
    intensity: 'medium', 
    allowedStates: [SystemState.Active], 
    context: ['home', 'work'], 
    reversibility: 'high' 
  },

  // --- COGNITIVE (FOCUS) ---
  { 
    id: 'cog-1', 
    title: 'Park the Thought', 
    insight: "You are looping on the same data. We need to clear the cache.",
    instruction: 'Offload the mental loop.', 
    steps: ['Write down the one thing bothering you.', 'Close the note.', 'Leave it there.'],
    durationSec: 60, 
    category: 'cognitive', 
    intensity: 'low', 
    allowedStates: [SystemState.Active, SystemState.Shutdown, SystemState.Overwhelmed], 
    context: ['work', 'home'], 
    reversibility: 'high' 
  },
  { 
    id: 'cog-2', 
    title: 'Tunnel Vision', 
    insight: "Too many inputs right now. Pick one single thing.",
    instruction: 'Radical single-tasking.', 
    steps: ['Pick one small object near you.', 'Stare at it.', 'Describe it in your head.', 'Ignore everything else.'],
    durationSec: 60, 
    category: 'cognitive', 
    intensity: 'low', 
    allowedStates: [SystemState.Active, SystemState.Overwhelmed], 
    context: ['all'], 
    reversibility: 'high' 
  },

  // --- ENVIRONMENT (SPACE) ---
  { 
    id: 'env-1', 
    title: 'Shield Up', 
    insight: "Capacity is low. Small tasks will feel heavy right now.",
    instruction: 'Create a physical buffer.', 
    steps: ['Put your hood up or find a corner.', 'Turn your back to the room.', 'Signal that you are offline.'],
    durationSec: 120, 
    category: 'environment', 
    intensity: 'low', 
    allowedStates: [SystemState.Overwhelmed, SystemState.Active], 
    context: ['public', 'work'], 
    reversibility: 'high' 
  },
  { 
    id: 'env-2', 
    title: 'Input Detox', 
    insight: "The buffer is overflowing. Stop the stream.",
    instruction: 'Cut the digital connection.', 
    steps: ['Phone face down.', 'Do not turn it over.', 'Two minutes of zero data.'],
    durationSec: 120, 
    category: 'environment', 
    intensity: 'low', 
    allowedStates: [SystemState.Active, SystemState.Overwhelmed, SystemState.Shutdown], 
    context: ['all'], 
    reversibility: 'high' 
  },

  // --- HYDRATION (FUEL) ---
  { 
    id: 'hyd-1', 
    title: 'Fuel Check', 
    insight: "This might not be feelings. It might be fuel.",
    instruction: 'Basic biological maintenance.', 
    steps: ['Drink a glass of water.', 'If you haven\'t eaten, take one bite.', 'Wait for the system to register.'],
    durationSec: 120, 
    category: 'hydration', 
    intensity: 'low', 
    allowedStates: [SystemState.Learning, SystemState.Overwhelmed, SystemState.Shutdown, SystemState.Active], 
    context: ['all'], 
    reversibility: 'high' 
  }
];

// UPDATED ONTOLOGY FOR "INVISIBLE FRICTION" AND "BOOSTS"
export const LOG_TAGS_CATEGORIES = {
    Environment: [
        'Too Bright',       // Lux Accumulation (Migraine/Sensory)
        'Too Hot',          // Thermal Ceiling (POTS/Dysautonomia)
        'Stuffy/Air',       // Air Hunger / Barometric
        'Loud/Chaotic',     // Audio Spike Density
        'Visual Shear'      // Scrolling/Motion Sickness
    ],
    Brain: [
        'Stuck/Paralysis',  // Executive Freeze
        'Switching/Trans',  // Context Cliff / Transition Cost
        'Spinning/Racing',  // Hyper-arousal
        'Waiting Mode',     // Anticipatory Load
        'Empty/Crash'       // Dopamine Depletion
    ],
    Body: [
        'Pain/Migraine',    // Somatic Flare
        'POTS/Dizzy',       // Orthostatic Intolerance
        'Hunger/Thirst',    // Metabolic Fuel
        'Masking',          // Social Cost
        'Poor Sleep'        // Recovery Debt
    ],
    Boosts: [
        'Flow State',       // High engagement, dopamine refill
        'Deep Sleep',       // Capacity reset
        'Co-regulation',    // Oxytocin, lowers load
        'Nature/Sun',       // Serotonin
        'Special Interest', // Dopamine Joy
        'Stimming (Joy)'    // Regulation
    ]
};

// STATE SIMULATION VARIABLES
let simulationTime = 0;
let lastState = SystemState.Regulated;

// Physics Model
let currentLoad = 0.2;     // The Flywheel (0.0 - 1.0)
let targetLoad = 0.2;      // Where the sensors "want" to go
let capacity = 1.0;        // Starts full
let cumulativeStrain = 0.0; // Starts empty

let history: HistoryPoint[] = [];
let currentContext: UserContext = 'home';
let forcedSignalQuality = 1.0;
let currentProfile: NervousSystemProfile = (localStorage.getItem('neuraease_profile') as NervousSystemProfile) || 'Balanced';

const updateHistory = (load: number, recovery: number, cap: number) => {
  if (simulationTime % 5 === 0) { 
    history.push({ timeOffset: 0, load, recovery, capacity: cap }); 
    history.forEach(h => h.timeOffset -= 1); 
    if (history.length > 50) history.shift(); 
  }
};

export const getStateColor = (state: SystemState): string => {
  switch (state) {
    case SystemState.Regulated: return '#00B5AD'; // Green-blue
    case SystemState.Active: return '#F5A623'; // Amber-yellow
    case SystemState.Overwhelmed: return '#E67E22'; // Orange-red
    case SystemState.Shutdown: return '#6C5CE7'; // Grey-purple
    case SystemState.Learning: return '#A0C4FF'; // Soft white-blue
    default: return '#A0C4FF';
  }
};

const getPhysiologicalSimulation = (): SensorData => {
  simulationTime += 1;
  const t = simulationTime;

  // 1. Simulate Signal Dropout (The "Uncertain" trigger)
  // Occurs randomly but sustains for a bit
  // DISABLED for stability: if (Math.random() > 0.995) forcedSignalQuality = 0.5; // Drop
  if (forcedSignalQuality < 0.8) forcedSignalQuality += 0.01; // Recover slowly
  
  // 2. Simulate Load Targets (Random Walk with Momentum)
  // Changes infrequently to simulate "States" not "Noise"
  if (t % 50 === 0) {
      const volatility = currentContext === 'work' ? 0.3 : 0.1;
      const base = currentContext === 'work' ? 0.5 : 0.3;
      targetLoad = Math.min(Math.max(base + (Math.random() - 0.4) * volatility * 2, 0.1), 0.95);
  }

  // 3. Physics (Flywheel Effect)
  // Move currentLoad towards targetLoad slowly (Heavy inertia)
  const momentum = 0.02; 
  currentLoad = currentLoad + (targetLoad - currentLoad) * momentum;

  // 4. Derive metrics
  const hr = 60 + (currentLoad * 40) + (Math.random() * 2);
  const hrv = 100 - (currentLoad * 80) + (Math.random() * 5);
  
  return { hr, hrv, activity: currentLoad, dataQuality: forcedSignalQuality };
};

const computeMetabolicState = (sensors: SensorData) => {
  // Capacity Logic:
  // High load drains capacity. Low load restores it (slowly).
  const drainRate = 0.005;
  const restoreRate = 0.002;
  
  if (currentLoad > 0.6) {
      capacity = Math.max(0.1, capacity - drainRate * (currentLoad - 0.5));
  } else if (currentLoad < 0.4) {
      capacity = Math.min(1.0, capacity + restoreRate);
  }

  // Cumulative Strain is inverse of Capacity for display purposes
  cumulativeStrain = 1.0 - capacity;

  return {
    acuteStress: currentLoad,
    cumulativeStrain,
    capacity,
    recoverySignal: (sensors.hrv > 60 && currentLoad < 0.4) ? 0.8 : 0.2
  };
};

const determineState = (metrics: { acuteStress: number, cumulativeStrain: number, capacity: number }, dataQuality: number): { state: SystemState, reason: string } => {
  // 1. GATE: SAFETY FIRST
  if (dataQuality < 0.8) {
      return { state: SystemState.Learning, reason: 'Collecting baseline data. Your system is calibrating.' };
  }

  // 2. GATE: FRAGILITY (Capacity Failure)
  if (metrics.capacity < 0.25) {
      return { state: SystemState.Overwhelmed, reason: 'Capacity depleted.' };
  }

  // 3. GATE: SHUTDOWN
  if (metrics.capacity < 0.4 && metrics.acuteStress < 0.3) {
      return { state: SystemState.Shutdown, reason: 'System offline. Recovery mode.' };
  }

  // 4. GATE: ACUTE LOAD
  if (metrics.acuteStress > 0.5) return { state: SystemState.Active, reason: 'System running hot. Activation rising.' };
  
  return { state: SystemState.Regulated, reason: 'Energy flow is balanced.' };
};

const generateForecast = (currentLoad: number, currentCapacity: number): FragilityHour[] => {
  return Array.from({ length: 6 }).map((_, i) => {
    // Project load (drifting towards baseline)
    const projectedLoad = currentLoad * (1 - (i * 0.1)) + 0.3 * (i * 0.1); 
    // Project capacity (draining if load high, recovering if low)
    let projCap = currentCapacity - (projectedLoad > 0.6 ? 0.05 * i : -0.02 * i);
    projCap = Math.min(Math.max(projCap, 0), 1);

    let status: 'Stable' | 'Caution' | 'Fragile' | 'Uncertain' = 'Stable';
    if (projectedLoad > projCap) status = 'Fragile';
    else if (projectedLoad > projCap * 0.7) status = 'Caution';

    return { 
        hourLabel: `+${i + 1}h`, 
        status, 
        loadProjected: projectedLoad,
        capacityProjected: projCap 
    };
  });
};

const selectIntervention = (state: SystemState, factors: string[], context: UserContext): Intervention | null => {
  // Algorithm: Safety > Context > Duration
  const candidates = INTERVENTIONS.filter(i => i.allowedStates.includes(state));
  if (!candidates.length) return null;

  return candidates.sort((a, b) => {
      // 1. Context Match (Work vs Home)
      const aCtx = a.context.includes(context) || a.context.includes('all');
      const bCtx = b.context.includes(context) || b.context.includes('all');
      if (aCtx && !bCtx) return -1;
      if (!aCtx && bCtx) return 1;

      // 2. Intensity (Low intensity preferred for Fragile)
      if (state === SystemState.Overwhelmed) {
          if (a.intensity === 'low' && b.intensity !== 'low') return -1;
          if (b.intensity === 'low' && a.intensity !== 'low') return 1;
      }

      // 3. Duration (Shorter is better for high load)
      return a.durationSec - b.durationSec;
  })[0];
};

export const setEngineContext = (ctx: UserContext) => { 
    currentContext = ctx; 
    // Trigger a load shift when context changes
    targetLoad = ctx === 'work' ? 0.7 : 0.3;
};

export const setEngineProfile = (profile: NervousSystemProfile) => {
  currentProfile = profile;
  localStorage.setItem('neuraease_profile', profile);
  // Re-adjust baselines slightly based on profile
  if (profile === 'Sensory-Sensitive') {
    targetLoad = Math.max(targetLoad, 0.4); // Higher baseline alertness
  }
};

export const submitUserLog = (logType: SystemState, tags: LogTag[] = [], isFull: boolean = false, fullData: any = null) => {
  // PROFILE WEIGHTS
  // Sensitive: Sensory triggers are 2x worse.
  // Dopamine: Boredom/Waiting is 2x drain, Interest is 2x refill.
  let sensoryMult = 1.0;
  let drainMult = 1.0;
  let rechargeMult = 1.0;

  if (currentProfile === 'Sensory-Sensitive') {
    sensoryMult = 2.0;
    drainMult = 1.2;
  } else if (currentProfile === 'Dopamine-Driven') {
    drainMult = 1.5; // High cost of living
    rechargeMult = 2.0; // High reward from interests
  }

  // 1. Base Adjustment (User Truth Setting)
  if (logType === SystemState.Overwhelmed || logType === SystemState.Shutdown) { currentLoad = 0.85; capacity = Math.max(capacity - 0.1 * drainMult, 0.1); }
  else if (logType === SystemState.Active) { currentLoad = 0.65; } 
  else { currentLoad = 0.25; capacity = Math.min(capacity + 0.05 * rechargeMult, 1.0); }

  // 2. "Invisible Friction" Logic (The New Triggers)
  tags.forEach(tag => {
      // THERMAL/SOMATIC TAX (Massive Capacity Drain)
      if (['Too Hot', 'Pain/Migraine', 'POTS/Dizzy'].includes(tag)) {
          capacity = Math.max(0.05, capacity - 0.25 * drainMult); 
          currentLoad = Math.max(currentLoad, 0.5); 
      }

      // EXECUTIVE COST
      if (['Switching/Trans', 'Waiting Mode', 'Masking'].includes(tag)) {
          // Dopamine-Driven folks suffer more from Waiting
          const specificMult = (tag === 'Waiting Mode' && currentProfile === 'Dopamine-Driven') ? 2.5 : 1.0;
          currentLoad = Math.min(0.98, currentLoad + 0.15); 
          capacity -= 0.08 * specificMult * drainMult; 
      }

      // SENSORY SHEAR
      if (['Too Bright', 'Loud/Chaotic', 'Visual Shear', 'Stuffy/Air'].includes(tag)) {
          currentLoad = Math.min(0.95, currentLoad + 0.10 * sensoryMult);
      }

      // DOPAMINE/METABOLIC CRASH
      if (['Empty/Crash', 'Hunger/Thirst', 'Poor Sleep'].includes(tag)) {
           capacity = Math.max(0.1, capacity - 0.15 * drainMult);
           if (tag === 'Empty/Crash') currentLoad = Math.max(currentLoad - 0.2, 0.1); 
      }

      // EXECUTIVE FREEZE
      if (['Stuck/Paralysis', 'Spinning/Racing'].includes(tag)) {
          currentLoad = Math.max(currentLoad, 0.6); 
      }
      
      if (tag === 'Spinning/Racing') {
          currentLoad = Math.max(currentLoad, 0.75); 
      }

      // --- POSITIVE BOOSTS ---
      if (['Deep Sleep', 'Co-regulation', 'Nature/Sun'].includes(tag)) {
          capacity = Math.min(1.0, capacity + 0.15 * rechargeMult); 
          currentLoad = Math.max(0.1, currentLoad - 0.15); 
      }
      
      if (['Flow State', 'Special Interest'].includes(tag)) {
           // Dopamine-Driven folks get massive boost here
           const specificMult = (currentProfile === 'Dopamine-Driven') ? 2.0 : 1.0;
           capacity = Math.min(1.0, capacity + 0.1 * specificMult * rechargeMult); 
      }
      
      if (['Stimming (Joy)'].includes(tag)) {
          currentLoad = Math.max(0.1, currentLoad - 0.2); 
          capacity = Math.min(1.0, capacity + 0.05 * rechargeMult);
      }
  });

  // Re-run simulation instantly to reflect changes
  getEngineState();
};

export const submitFeedback = (id: string, feedback: FeedbackType) => {
    if (feedback === 'better') {
        capacity = Math.min(capacity + 0.1, 1.0);
        currentLoad = Math.max(currentLoad - 0.2, 0.1);
    }
};

export const confirmIntervention = (id: string) => { 
    currentLoad = Math.max(currentLoad - 0.15, 0.1); 
};

export const getEngineState = (): EngineOutput => {
  const sensors = getPhysiologicalSimulation();
  const metrics = computeMetabolicState(sensors);
  updateHistory(metrics.acuteStress, metrics.recoverySignal, metrics.capacity);
  
  const determination = determineState(metrics, sensors.dataQuality);
  
  // Dwell Time / Hysteresis Logic
  if (determination.state !== lastState) {
      if (determination.state === SystemState.Learning || determination.state === SystemState.Overwhelmed) {
          lastState = determination.state;
      } 
      else if (lastState === SystemState.Learning) {
          lastState = determination.state;
      }
      else if (Math.random() > 0.8) {
          lastState = determination.state;
      }
  }

  const factors = [];
  if (metrics.acuteStress > 0.6) factors.push('Sympathetic Drive');
  if (metrics.capacity < 0.4) factors.push('Allostatic Load');
  if (metrics.recoverySignal > 0.6) factors.push('Vagal Tone');
  if (sensors.hrv < 40) factors.push('Cardiac Coherence');
  if (factors.length === 0) factors.push('Basal Tone');

  return {
    state: lastState,
    trend: metrics.acuteStress > currentLoad ? 'Rising' : 'Resolving',
    confidence: sensors.dataQuality,
    explanation: determination.reason,
    topFactors: factors.slice(0, 3),
    suggestedAction: selectIntervention(lastState, factors, currentContext),
    fragilityForecast: generateForecast(metrics.acuteStress, metrics.capacity),
    recoveryHistory: [...history],
    loadScore: Math.round(metrics.acuteStress * 100),
    currentContext,
    profile: currentProfile
  };
};

export const triggerManualSave = (): EngineOutput => {
  const state = getEngineState(); 
  try { localStorage.setItem('neuraease_v1_snapshot', JSON.stringify({ timestamp: new Date().toISOString(), engineData: state })); } 
  catch (e) { console.warn('Save failed', e); } 
  return state;
};
