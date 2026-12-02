'use client';

import { Button } from '@/components/Button';
import { NavigationBar } from '@/components/NavigationBar';
import { History } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function FinishedJourneyPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-primary-bg flex flex-col">
      <NavigationBar showBack />
      
      <div className="flex-1 flex flex-col justify-center px-6 py-8 max-w-2xl mx-auto w-full">
        <div className="w-20 h-20 rounded-full bg-surface flex items-center justify-center mx-auto mb-6 card-shadow-sm">
          <History size={40} className="text-primary-brand" />
        </div>

        <h1 className="text-3xl font-extrabold text-text text-center mb-4">
          Journey History
        </h1>

        <p className="text-text-muted text-center mb-8 leading-6">
          Your completed meditation sessions will appear here. Start your first journey to begin tracking your progress.
        </p>

        <div className="bg-surface rounded-3xl p-8 card-shadow text-center mb-8">
          <p className="text-text-muted text-sm">
            No completed journeys yet
          </p>
        </div>

        <Button onClick={() => router.push('/home')}>
          Return to Home
        </Button>
      </div>
    </div>
  );
}
