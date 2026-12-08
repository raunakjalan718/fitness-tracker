import React, { useState } from 'react';
import { Dumbbell } from 'lucide-react';

/**
 * Displays an Unsplash image with lazy loading and a graceful dark athletic fallback
 * if offline or if an external image fails to load.
 */
export default function ImageWithFallback({
  src,
  alt,
  className = '',
  eager = false,
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        aria-label={alt}
        className={`bg-gradient-to-br from-[#2a1209] via-bg-surface to-bg-base flex items-center justify-center ${className}`}
      >
        <Dumbbell className="w-10 h-10 text-accent/40" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
