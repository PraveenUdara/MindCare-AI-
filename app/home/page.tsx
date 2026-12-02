'use client';

import { Button } from '@/components/Button';
import { NavigationBar } from '@/components/NavigationBar';
import { HeartPulse } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-primary-bg flex flex-col">
      <NavigationBar />
      
      <div className="flex-1 flex flex-col justify-center px-6 py-8 max-w-2xl mx-auto w-full">
        {/* Hero Icon */}
        <div className="w-24 h-24 rounded-full bg-surface flex items-center justify-center mx-auto mb-7 card-shadow">
          <HeartPulse size={46} className="text-primary-brand" />
        </div>

        {/* Title */}
        <h1 className="text-4xl font-extrabold text-text text-center mb-3">
          Oral Cancer Care AI
        </h1>

        {/* Subtitle */}
        <p className="text-text-muted text-base leading-6 text-center mb-8">
          Choose a calming path or review the last care journey you completed.
        </p>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Button onClick={() => router.push('/preferences')}>
            Start Mind Relax Journey
          </Button>
          <Button variant="secondary" onClick={() => router.push('/finished-journey')}>
            Finished Journey
          </Button>
        </div>
      </div>
    </div>
  );
}
