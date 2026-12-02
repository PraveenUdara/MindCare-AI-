export const ENVIRONMENTS = {
  forest: {
    id: 'forest',
    title: 'Forest',
    description: 'Soft leaves, gentle air, and steady grounding.',
    icon: 'leaf',
    color: '#5BB9A6',
  },
  beach: {
    id: 'beach',
    title: 'Beach',
    description: 'Slow waves and open space for an easy breath.',
    icon: 'waves',
    color: '#A7E3D4',
  },
  rain: {
    id: 'rain',
    title: 'Rain',
    description: 'Quiet rainfall for a soft, steady rhythm.',
    icon: 'cloud-rain',
    color: '#5BB9A6',
  },
  'night-sky': {
    id: 'night-sky',
    title: 'Night Sky',
    description: 'A still evening sky for quiet reflection.',
    icon: 'moon',
    color: '#A7E3D4',
  },
} as const;

export const DEFAULT_SESSION_DURATION = 10;

export const BREATHING_CONFIG = {
  inhale: 4000,
  hold: 2500,
  exhale: 5000,
  hold2: 1800,
} as const;

export const AGE_GROUPS = [
  { id: 'below-25' as const, label: 'Below 25' },
  { id: '25-50' as const, label: '25-50' },
  { id: 'above-50' as const, label: 'Above 50' },
];

export const SESSION_GOALS = [
  { id: 'relaxation' as const, label: 'Relaxation', description: 'Release tension gently.' },
  { id: 'better-sleep' as const, label: 'Better Sleep', description: 'Prepare for deeper rest.' },
  { id: 'calm-mind' as const, label: 'Calm Mind', description: 'Build a quieter mental rhythm.' },
  { id: 'stress-relief' as const, label: 'Stress Relief', description: 'Lower stress with steady breathing.' },
  { id: 'focus-improvement' as const, label: 'Focus Improvement', description: 'Support clearer attention.' },
  { id: 'emotional-comfort' as const, label: 'Emotional Comfort', description: 'Create a gentle, reassuring pause.' },
];

export const SOUND_TYPES = [
  { id: 'nature' as const, label: 'Nature' },
  { id: 'music' as const, label: 'Music' },
  { id: 'silence' as const, label: 'Silence' },
];

export const INTERACTION_STYLES = [
  { id: 'tap' as const, label: 'Tap', description: 'Tap when you want a gentle reset.' },
  { id: 'hold' as const, label: 'Hold', description: 'Press and hold to settle into the rhythm.' },
  { id: 'swipe' as const, label: 'Swipe', description: 'Swipe slowly to move between cues.' },
  { id: 'guided-breathing' as const, label: 'Guided Breathing', description: 'Follow calm breathing prompts.' },
];

export const MOTIVATIONAL_MESSAGES = [
  'You created a quiet moment for yourself today.',
  'Each steady breath is meaningful progress.',
  'Carry this softness into the next part of your day.',
  'You are allowed to move gently and begin again.',
];
