'use client';

import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function NavigationBar({ showBack = false }: { showBack?: boolean }) {
  const router = useRouter();

  return (
    <nav className="h-16 flex items-center px-6">
      {showBack && (
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-primary-brand hover:opacity-70 transition-opacity"
        >
          <ArrowLeft size={24} />
          <span className="font-semibold">Back</span>
        </button>
      )}
    </nav>
  );
}
