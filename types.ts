
export enum SystemState {
  Regulated = 'Regulated',
  Active = 'Active',
  Overwhelmed = 'Overwhelmed',
  Shutdown = 'Shutdown',
  Learning = 'Learning'
}

export type UserContext = 'home' | 'work' | 'public';
export type InterventionCategory = 'sensory' | 'cognitive' | 'movement' | 'environment' | 'hydration';
export type FeedbackType = 'better' | 'same' | 'worse';
export type LogTag = string;
export type NervousSystemProfile = 'Balanced' | 'Sensory-Sensitive' | 'Dopamine-Driven';

export interface Intervention {
  id: string;
  title: string;
  insight: string;     // The "Why" - e.g., "Your engine is racing..."
  instruction: string; // Short summary for the card
  steps: string[];     // Ambient steps for Focus Mode
  durationSec: number;
  category: InterventionCategory;
  intensity: 'low' | 'medium';
  allowedStates: SystemState[];
  context: ('home' | 'work' | 'public' | 'all')[];
  reversibility: 'high';
}

export interface FragilityHour {
  hourLabel: string;
  status: 'Stable' | 'Caution' | 'Fragile' | 'Uncertain';
  loadProjected: number;
  capacityProjected: number;
}

export interface SensorData {
  hr: number;
  hrv: number;
  activity: number;
  dataQuality: number;
}

export interface HistoryPoint {
  timeOffset: number;
  load: number;
  recovery: number;
  capacity: number;
}

export interface EngineOutput {
  state: SystemState;
  trend: 'Rising' | 'Stable' | 'Resolving';
  confidence: number;
  explanation: string;
  topFactors: string[];
  suggestedAction: Intervention | null;
  fragilityForecast: FragilityHour[];
  recoveryHistory: HistoryPoint[];
  loadScore: number;
  currentContext: UserContext;
  profile: NervousSystemProfile;
}

export const GLOSSARY: Record<string, string> = {
  'Sympathetic Drive': 'The "Go" system. Increases heart rate and alertness. Necessary for action, expensive to maintain.',
  'Allostatic Load': 'The cumulative wear and tear on the body. The cost of staying active for too long.',
  'Vagal Tone': 'The "Brake" system. Ability to slow down the heart and relax.',
  'Cardiac Coherence': 'The synchronization between heart rate and breathing. A sign of efficiency.',
  'Basal Tone': 'Your resting energy baseline.',
  'Fragile': 'Capacity < Load. The system has no buffer left for new stressors.',
  'Regulated': 'Homeostasis. Energy input equals energy output.',
  'Transition Cost': 'The energy spike required to switch contexts (e.g., Home to Work). Can trigger executive freeze.',
  'Vasodilation': 'Widening of blood vessels (often due to heat). Reduces blood flow to the brain, causing fatigue or dizziness.'
};
