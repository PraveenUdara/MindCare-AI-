'use client';

import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { NavigationBar } from '@/components/NavigationBar';
import { AgeGroup, InteractionStyle, SessionGoal } from '@/lib/api';
import { AGE_GROUPS, INTERACTION_STYLES, SESSION_GOALS } from '@/lib/config';
import { getPreferences, savePreferences } from '@/lib/storage';
import { Check } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function PreferencesPage() {
  const router = useRouter();
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<AgeGroup | undefined>();
  const [selectedPurpose, setSelectedPurpose] = useState<SessionGoal | undefined>();
  const [selectedInteractionStyle, setSelectedInteractionStyle] = useState<InteractionStyle | undefined>();

  useEffect(() => {
    const prefs = getPreferences();
    setSelectedAgeGroup(prefs.ageGroup);
    setSelectedPurpose(prefs.sessionGoal);
    setSelectedInteractionStyle(prefs.interactionStyle);
  }, []);

  const isComplete = selectedAgeGroup && selectedPurpose && selectedInteractionStyle;

  const handleContinue = () => {
    if (isComplete) {
      savePreferences({
        ageGroup: selectedAgeGroup,
        sessionGoal: selectedPurpose,
        interactionStyle: selectedInteractionStyle,
        hasSeenWelcome: true,
      });
      router.push('/environments');
    }
  };

  return (
    <div className="min-h-screen bg-primary-bg">
      <NavigationBar showBack />
      
      <div className="px-6 pb-24 max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">
            Required Inputs
          </h1>
          <p className="text-sm text-text-muted leading-5">
            Choose these details before your meditation session begins.
          </p>
        </div>

        {/* Age Group */}
        <div className="mb-8">
          <h2 className="text-base font-semibold text-primary-brand mb-3">
            Age Group
          </h2>
          <div className="space-y-3">
            {AGE_GROUPS.map((group) => (
              <SelectableCard
                key={group.id}
                title={group.label}
                isSelected={selectedAgeGroup === group.id}
                onPress={() => setSelectedAgeGroup(group.id)}
              />
            ))}
          </div>
        </div>

        {/* Purpose */}
        <div className="mb-8">
          <h2 className="text-base font-semibold text-primary-brand mb-3">
            Purpose
          </h2>
          <div className="space-y-3">
            {SESSION_GOALS.map((purpose) => (
              <SelectableCard
                key={purpose.id}
                title={purpose.label}
                description={purpose.description}
                isSelected={selectedPurpose === purpose.id}
                onPress={() => setSelectedPurpose(purpose.id)}
              />
            ))}
          </div>
        </div>

        {/* Interaction Style */}
        <div className="mb-8">
          <h2 className="text-base font-semibold text-primary-brand mb-3">
            Interaction Style
          </h2>
          <div className="space-y-3">
            {INTERACTION_STYLES.map((style) => (
              <SelectableCard
                key={style.id}
                title={style.label}
                description={style.description}
                isSelected={selectedInteractionStyle === style.id}
                onPress={() => setSelectedInteractionStyle(style.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-primary-bg border-t border-border px-6 py-6">
        <div className="max-w-3xl mx-auto">
          <Button onClick={handleContinue} disabled={!isComplete}>
            Continue
          </Button>
          <p className="text-xs text-text-muted text-center mt-3">
            {isComplete ? 'Ready to continue' : 'Please complete all selections'}
          </p>
        </div>
      </div>
    </div>
  );
}

interface SelectableCardProps {
  title: string;
  description?: string;
  isSelected: boolean;
  onPress: () => void;
}

function SelectableCard({ title, description, isSelected, onPress }: SelectableCardProps) {
  return (
    <Card selected={isSelected} onClick={onPress} className="relative">
      <div className="flex items-start gap-3">
        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
          isSelected ? 'bg-primary-brand border-primary-brand' : 'border-border'
        }`}>
          {isSelected && <Check size={16} className="text-white" />}
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-text mb-1">{title}</h3>
          {description && (
            <p className="text-sm text-text-muted leading-5">{description}</p>
          )}
        </div>
      </div>
    </Card>
  );
}
