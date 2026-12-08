import React from 'react';
import { Zap } from 'lucide-react';

export function PageLoader({ message = 'Loading your performance data...' }) {
  return (
    <div className="min-h-screen bg-bg-base flex flex-col items-center justify-center gap-4 px-4">
      <div className="relative flex items-center justify-center">
        <div className="w-16 h-16 rounded-full border-2 border-accent/20 border-t-accent animate-spin" />
        <Zap className="w-6 h-6 text-accent fill-accent absolute animate-pulse" />
      </div>
      <p className="text-sm text-text-muted font-medium tracking-wide">
        {message}
      </p>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-10 w-64 bg-bg-surface rounded-xl" />
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-2xl bg-bg-surface border border-white/5"
          />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="h-80 rounded-3xl bg-bg-surface border border-white/5" />
        <div className="lg:col-span-2 h-80 rounded-3xl bg-bg-surface border border-white/5" />
      </div>
    </div>
  );
}
