'use client';

import { getPreferences } from '@/lib/storage';
import { Heart } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function SplashPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const preferences = getPreferences();
    setIsLoading(false);

    const timer = setTimeout(() => {
      if (preferences.hasSeenWelcome) {
        router.replace('/home');
      } else {
        router.replace('/welcome');
      }
    }, 2100);

    return () => clearTimeout(timer);
  }, [router]);

  if (isLoading) return null;

  return (
    <div className="min-h-screen bg-primary-bg flex items-center justify-center px-6">
      <div className="text-center">
        {/* Pulsing Ring */}
        <div className="relative mx-auto mb-6 w-52 h-52 flex items-center justify-center">
          <div className="absolute w-52 h-52 rounded-full border-2 border-primary-accent bg-primary-accent/10 animate-pulse" />
          
          {/* Logo Container */}
          <div className="relative w-28 h-28 rounded-full bg-surface flex items-center justify-center card-shadow-sm animate-scale-in">
            <Heart size={58} className="text-primary-brand" strokeWidth={1.5} />
          </div>
        </div>

        {/* App Title */}
        <h1 className="text-3xl font-extrabold text-primary-brand mb-2 animate-fade-in">
          Oral Cancer Care AI
        </h1>
        <p className="text-text-muted opacity-70 animate-fade-in">
          Gentle support for mindful care
        </p>
      </div>

      <style jsx>{`
        @keyframes scale-in {
          from {
            transform: scale(0.88);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-scale-in {
          animation: scale-in 1.2s cubic-bezier(0.33, 1, 0.68, 1);
        }

        .animate-fade-in {
          animation: fade-in 0.9s ease-out;
        }
      `}</style>
    </div>
  );
}
