import { MessageSquare, Target, Bookmark, HelpCircle, ArrowDown, CheckCircle, Lightbulb } from 'lucide-react';

export const getInitialTimelineEntries = () => {
  const today = new Date();
  const yesterday = new Date(today); yesterday.setDate(yesterday.getDate() - 1);
  const twoDaysAgo = new Date(today); twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
  const threeDaysAgo = new Date(today); threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
  const fourDaysAgo = new Date(today); fourDaysAgo.setDate(fourDaysAgo.getDate() - 4);
  const fiveDaysAgo = new Date(today); fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);
  const lastWeek = new Date(today); lastWeek.setDate(lastWeek.getDate() - 6);
  const twoWeeksAgo = new Date(today); twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 12);
  
  return [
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
  ];
};

export const SMART_PROMPTS = [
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
