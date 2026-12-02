import { AgeGroup, InteractionStyle, SessionGoal } from './api';

export type Environment = 'forest' | 'beach' | 'rain' | 'night-sky';
export type SoundType = 'nature' | 'music' | 'silence';
export type Complexity = 'Simple' | 'Medium';

export interface Preferences {
  hasSeenWelcome: boolean;
  ageGroup?: AgeGroup;
  sessionGoal?: SessionGoal;
  interactionStyle?: InteractionStyle;
  preferredEnvironment?: Environment;
  soundType?: SoundType;
  sessionDuration?: string;
  recommendedComplexity?: Complexity;
}

const STORAGE_KEY = 'oral-cancer-care-preferences';

export function getPreferences(): Preferences {
  if (typeof window === 'undefined') {
    return { hasSeenWelcome: false };
  }

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return { hasSeenWelcome: false };
    }
  }
  return { hasSeenWelcome: false };
}

export function savePreferences(preferences: Partial<Preferences>): void {
  if (typeof window === 'undefined') return;

  const current = getPreferences();
  const updated = { ...current, ...preferences };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}
