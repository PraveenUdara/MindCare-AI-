'use client';

import { Button } from '@/components/Button';
import { NavigationBar } from '@/components/NavigationBar';
import { ENVIRONMENTS, MOTIVATIONAL_MESSAGES } from '@/lib/config';
import { getPreferences, Preferences } from '@/lib/storage';
import * as Icons from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';

function CompletionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const environment = searchParams.get('environment') || 'forest';
  const duration = searchParams.get('duration') || '10';

  const [preferences, setPreferences] = useState<Preferences>({ hasSeenWelcome: false });
  const selectedEnvironment = ENVIRONMENTS[environment as keyof typeof ENVIRONMENTS] || ENVIRONMENTS.forest;

  useEffect(() => {
    setPreferences(getPreferences());
  }, []);
  
  const message = MOTIVATIONAL_MESSAGES[selectedEnvironment.title.length % MOTIVATIONAL_MESSAGES.length];
  
  const soundLabel = preferences.soundType
    ? preferences.soundType.charAt(0).toUpperCase() + preferences.soundType.slice(1)
    : 'Nature';

  const IconComponent = Icons[selectedEnvironment.icon.split('-').map((word: string) => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join('') as keyof typeof Icons] as any || Icons.Leaf;

  return (
    <div className="min-h-screen bg-primary-bg flex flex-col">
      <NavigationBar />
      
      <div className="flex-1 flex flex-col justify-center px-6 py-8 max-w-2xl mx-auto w-full">
        {/* Card */}
        <div className="bg-surface rounded-3xl p-7 card-shadow mb-7">
          {/* Success Icon */}
          <div className="w-14 h-14 rounded-full bg-primary-brand flex items-center justify-center mx-auto mb-4">
            <Icons.Check size={34} className="text-white" />
          </div>

          {/* Environment Icon */}
          <div className="flex justify-center mb-3">
            <IconComponent size={44} className="text-primary-brand" />
          </div>

          {/* Title */}
          <h1 className="text-3xl font-extrabold text-text text-center mb-2">
            Session Complete
          </h1>

          {/* Subtitle */}
          <p className="text-sm text-text-muted text-center mb-5 leading-5">
            Well done for taking time to return to your breath.
          </p>

          {/* Summary Box */}
          <div className="bg-primary-bg rounded-2xl p-4">
            <SummaryRow label="Environment" value={selectedEnvironment.title} />
            <SummaryRow label="Duration" value={`${duration} min`} />
            <SummaryRow label="Sound" value={soundLabel} />
            <SummaryRow label="Complexity" value={preferences.recommendedComplexity ?? 'Simple'} />
          </div>

          {/* Motivational Message */}
          <p className="mt-6 text-primary-brand text-base font-extrabold text-center leading-6">
            {message}
          </p>
        </div>

        {/* Button */}
        <Button onClick={() => router.push('/environments')}>
          Return to Environments
        </Button>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center gap-4 mb-3.5 last:mb-0">
      <span className="text-text-muted text-sm">{label}</span>
      <span className="text-text text-sm font-extrabold text-right">{value}</span>
    </div>
  );
}

export default function CompletionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-primary-bg" />}>
      <CompletionContent />
    </Suspense>
  );
}
