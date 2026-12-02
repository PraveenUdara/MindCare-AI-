'use client';

import { Button } from '@/components/Button';
import { NavigationBar } from '@/components/NavigationBar';
import { DEFAULT_SESSION_DURATION, ENVIRONMENTS } from '@/lib/config';
import { getPreferences, Preferences } from '@/lib/storage';
import * as Icons from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';

function MeditationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const environment = searchParams.get('environment') || 'forest';
  const duration = Number(searchParams.get('duration')) || DEFAULT_SESSION_DURATION;

  const [preferences, setPreferences] = useState<Preferences>({ hasSeenWelcome: false });
  const [isRunning, setIsRunning] = useState(true);
  const [secondsRemaining, setSecondsRemaining] = useState(duration * 60);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const selectedEnvironment = ENVIRONMENTS[environment as keyof typeof ENVIRONMENTS] || ENVIRONMENTS.forest;
  const unitySrc = `/unity/medicare-game/index.html?environment=${encodeURIComponent(selectedEnvironment.id)}&duration=${encodeURIComponent(String(duration))}`;

  const IconComponent =
    (Icons[
      selectedEnvironment.icon
        .split('-')
        .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
        .join('') as keyof typeof Icons
    ] as typeof Icons.Leaf) || Icons.Leaf;

  useEffect(() => {
    setPreferences(getPreferences());
  }, []);

  useEffect(() => {
    setSecondsRemaining(duration * 60);
    setIsRunning(true);
  }, [duration, selectedEnvironment.id]);

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          router.replace(`/completion?environment=${selectedEnvironment.id}&duration=${duration}`);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [duration, isRunning, router, selectedEnvironment.id]);

  const formattedTime = `${Math.floor(secondsRemaining / 60)
    .toString()
    .padStart(2, '0')}:${(secondsRemaining % 60).toString().padStart(2, '0')}`;

  const interactionLabel =
    preferences.interactionStyle
      ?.split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ') ?? 'Guided Breathing';

  return (
    <div className="min-h-screen bg-primary-bg flex flex-col">
      <NavigationBar showBack />

      <div className="px-6 pb-8 max-w-6xl mx-auto w-full">
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center mx-auto mb-4 card-shadow-sm">
            <IconComponent size={32} className="text-primary-brand" />
          </div>
          <p className="text-primary-brand font-extrabold text-sm mb-2">Unity Meditation</p>
          <h1 className="text-3xl text-text font-extrabold">{selectedEnvironment.title}</h1>
          <p className="text-sm text-text-muted mt-2 leading-5">{selectedEnvironment.description}</p>
        </div>

        <div className="bg-surface rounded-3xl p-3 md:p-4 card-shadow mb-6">
          <iframe
            key={unitySrc}
            src={unitySrc}
            title={`${selectedEnvironment.title} meditation game`}
            className="w-full rounded-2xl border-0 bg-black"
            style={{ aspectRatio: '16 / 9', minHeight: '420px' }}
            allow="fullscreen; autoplay"
          />
        </div>

        <div className="bg-surface rounded-3xl p-6 card-shadow">
          <div className="grid gap-4 md:grid-cols-3 mb-5">
            <SessionStat label="Environment" value={selectedEnvironment.title} />
            <SessionStat label="Duration" value={`${duration} min`} />
            <SessionStat label="Interaction" value={interactionLabel} />
          </div>

          <div className="text-center mb-5">
            <p className="text-text-muted text-sm mb-2">Session Timer</p>
            <p className="text-5xl font-extrabold text-primary-brand">{formattedTime}</p>
          </div>

          <div className="flex gap-3">
            <Button onClick={() => setIsRunning((current) => !current)} className="flex-1">
              {isRunning ? 'Pause Timer' : 'Resume Timer'}
            </Button>
            <Button
              variant="secondary"
              onClick={() => router.replace(`/completion?environment=${selectedEnvironment.id}&duration=${duration}`)}
              className="flex-1"
            >
              End Session
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SessionStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-primary-bg rounded-2xl px-4 py-3">
      <p className="text-text-muted text-xs mb-1">{label}</p>
      <p className="text-text text-sm font-extrabold">{value}</p>
    </div>
  );
}

export default function MeditationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-primary-bg" />}>
      <MeditationContent />
    </Suspense>
  );
}
