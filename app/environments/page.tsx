'use client';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { NavigationBar } from '@/components/NavigationBar';
import { fetchRecommendation, RecommendationResult } from '@/lib/api';
import { DEFAULT_SESSION_DURATION, ENVIRONMENTS, INTERACTION_STYLES, SOUND_TYPES } from '@/lib/config';
import { Complexity, Environment, getPreferences, Preferences, savePreferences, SoundType } from '@/lib/storage';
import * as Icons from 'lucide-react';
import { Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const FALLBACK_RECOMMENDATION: RecommendationResult = {
  Recommended_Environment: 'Forest',
  Recommended_Sound_Type: 'Nature',
  Recommended_Session_Duration: `${DEFAULT_SESSION_DURATION} min`,
  Recommended_Complexity: 'Simple',
  confidence: 0,
};

const ENVIRONMENT_ID_BY_LABEL: Record<string, Environment> = {
  Beach: 'beach',
  Forest: 'forest',
  'Night Sky': 'night-sky',
  Rain: 'rain',
};

const SOUND_ID_BY_LABEL: Record<string, SoundType> = {
  Music: 'music',
  Nature: 'nature',
  Silence: 'silence',
};

export default function EnvironmentsPage() {
  const router = useRouter();
  const [recommendation, setRecommendation] = useState<RecommendationResult | null>(null);
  const [isLoadingRecommendation, setIsLoadingRecommendation] = useState(false);
  const [recommendationError, setRecommendationError] = useState<string | null>(null);
  // localStorage is only available in the browser. Start from a stable value
  // so the server and client render the same initial HTML.
  const [preferences, setPreferences] = useState<Preferences>({ hasSeenWelcome: false });
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);

  const hasRequiredInputs = preferences.ageGroup && preferences.sessionGoal && preferences.interactionStyle;

  const activeRecommendation = recommendation ?? FALLBACK_RECOMMENDATION;
  const selectedEnvironment = ENVIRONMENT_ID_BY_LABEL[activeRecommendation.Recommended_Environment] ?? 'forest';
  const selectedSoundType = SOUND_ID_BY_LABEL[activeRecommendation.Recommended_Sound_Type] ?? 'nature';
  const selectedEnvironmentConfig = ENVIRONMENTS[selectedEnvironment];
  const confidenceText = activeRecommendation.confidence > 0
    ? `${Math.round(activeRecommendation.confidence * 100)}%`
    : 'Demo';

  useEffect(() => {
    setPreferences(getPreferences());
    setPreferencesLoaded(true);
  }, []);

  useEffect(() => {
    if (!preferencesLoaded) return;

    if (!hasRequiredInputs) {
      router.replace('/preferences');
      return;
    }

    setIsLoadingRecommendation(true);
    setRecommendationError(null);

    fetchRecommendation({
      age_group: preferences.ageGroup!,
      meditation_purpose: preferences.sessionGoal!,
      interaction_style: preferences.interactionStyle!,
    })
      .then((result) => {
        setRecommendation(result);
      })
      .catch(() => {
        setRecommendation(FALLBACK_RECOMMENDATION);
        setRecommendationError('Backend offline, showing demo recommendation');
      })
      .finally(() => {
        setIsLoadingRecommendation(false);
      });
  }, [preferences.ageGroup, preferences.interactionStyle, preferences.sessionGoal, hasRequiredInputs, preferencesLoaded, router]);

  const getSoundLabel = (soundType: string) =>
    SOUND_TYPES.find((sound) => sound.id === soundType)?.label ?? soundType;

  const getInteractionLabel = (interactionStyle: string) =>
    INTERACTION_STYLES.find((style) => style.id === interactionStyle)?.label ?? interactionStyle;

  const durationMinutes = activeRecommendation.Recommended_Session_Duration.match(/\d+/)?.[0] ?? `${DEFAULT_SESSION_DURATION}`;

  const handleStartMeditation = () => {
    savePreferences({
      preferredEnvironment: selectedEnvironment,
      soundType: selectedSoundType,
      sessionDuration: activeRecommendation.Recommended_Session_Duration,
      recommendedComplexity: activeRecommendation.Recommended_Complexity as Complexity,
      interactionStyle: preferences.interactionStyle,
    });

    router.push(`/meditation?environment=${selectedEnvironment}&duration=${durationMinutes}`);
  };

  const IconComponent = Icons[selectedEnvironmentConfig.icon.split('-').map((word: string) => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join('') as keyof typeof Icons] as any || Icons.Leaf;

  if (!hasRequiredInputs) return null;

  return (
    <div className="min-h-screen bg-primary-bg">
      <NavigationBar showBack />
      
      <div className="px-6 pb-24 max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-text mb-2">
            Recommended Care Journey
          </h1>
          <p className="text-sm text-text-muted leading-5">
            Your ML model selected the best session from your inputs.
          </p>
        </div>

        {/* Recommendation Card */}
        <Card className="mb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-full bg-primary-bg flex items-center justify-center">
              <Sparkles size={22} className="text-primary-brand" />
            </div>
            <div className="flex-1">
              <h2 className="text-text font-extrabold text-base">
                {isLoadingRecommendation ? 'Loading ML Recommendation' : 'ML Recommendation'}
              </h2>
              <p className="text-text-muted text-xs mt-0.5">
                {recommendationError ?? 'Generated by the FastAPI backend'}
              </p>
            </div>
            <span className="text-primary-brand text-sm font-extrabold">
              {confidenceText}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4">
            <RecommendationPill
              label="Environment"
              value={activeRecommendation.Recommended_Environment}
            />
            <RecommendationPill
              label="Sound Type"
              value={activeRecommendation.Recommended_Sound_Type}
            />
            <RecommendationPill
              label="Session Duration"
              value={activeRecommendation.Recommended_Session_Duration}
            />
            <RecommendationPill
              label="Complexity"
              value={activeRecommendation.Recommended_Complexity}
            />
          </div>

          <p className="text-text-muted text-xs leading-5">
            Input: {preferences.ageGroup}, {preferences.sessionGoal},{' '}
            {getInteractionLabel(preferences.interactionStyle ?? 'guided-breathing')}
          </p>
        </Card>

        {/* Environment Card */}
        <Card selected className="text-center relative">
          <div className="absolute top-3 right-3 w-6 h-6 bg-primary-brand rounded-full flex items-center justify-center">
            <Icons.Check size={15} className="text-white" />
          </div>

          <div className="w-14 h-14 rounded-full bg-primary-accent flex items-center justify-center mx-auto mb-3">
            <IconComponent size={34} className="text-primary-brand" />
          </div>

          <h3 className="text-xl font-extrabold text-primary-brand mb-1.5">
            {selectedEnvironmentConfig.title}
          </h3>

          <p className="text-sm text-text-muted leading-5 mb-3">
            {selectedEnvironmentConfig.description}
          </p>

          <div className="space-y-1">
            <p className="text-xs font-bold text-text">
              Sound: {getSoundLabel(selectedSoundType)}
            </p>
            <p className="text-xs font-bold text-text">
              Duration: {activeRecommendation.Recommended_Session_Duration}
            </p>
            <p className="text-xs font-bold text-text">
              Complexity: {activeRecommendation.Recommended_Complexity}
            </p>
          </div>
        </Card>
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-primary-bg border-t border-border px-6 py-6">
        <div className="max-w-3xl mx-auto">
          <Button onClick={handleStartMeditation} disabled={isLoadingRecommendation}>
            Begin Meditation Session
          </Button>
          <p className="text-xs text-text-muted text-center mt-3">
            Ready for {selectedEnvironmentConfig.title}
          </p>
        </div>
      </div>
    </div>
  );
}

function RecommendationPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-primary-bg rounded-2xl px-3.5 py-3">
      <p className="text-text-muted text-xs mb-1">{label}</p>
      <p className="text-text text-sm font-extrabold">{value}</p>
    </div>
  );
}
