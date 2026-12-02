'use client';

import { Button } from '@/components/Button';
import { NavigationBar } from '@/components/NavigationBar';
import { Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-primary-bg flex flex-col">
      <NavigationBar />
      
      <div className="flex-1 flex flex-col justify-center px-6 py-8 max-w-2xl mx-auto w-full">
        {/* Hero Icon */}
        <div className="w-20 h-20 rounded-full bg-surface flex items-center justify-center mx-auto mb-7 card-shadow-sm">
          <Sparkles size={42} className="text-primary-brand" />
        </div>

        {/* Title */}
        <h1 className="text-4xl font-extrabold text-text text-center mb-4">
          Oral Cancer Care AI
        </h1>

        {/* Message */}
        <p className="text-lg text-text text-center mb-8 leading-7">
          Take one soft breath. This space is here to help you slow down, feel grounded, and begin
          at your own pace.
        </p>

        {/* Prompt Band */}
        <div className="bg-surface rounded-3xl p-6 card-shadow mb-8">
          <h2 className="text-primary-brand text-lg font-extrabold mb-2 text-center">
            Today can be simple.
          </h2>
          <p className="text-text-muted text-sm leading-5 text-center">
            Choose what feels calming, then follow a quiet breathing session designed to feel light
            and steady.
          </p>
        </div>
      </div>

      {/* Button Container */}
      <div className="px-6 pb-8 max-w-2xl mx-auto w-full">
        <Button onClick={() => router.push('/home')}>
          Continue
        </Button>
      </div>
    </div>
  );
}
