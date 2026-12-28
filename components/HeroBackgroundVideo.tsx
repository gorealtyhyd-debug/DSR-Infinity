'use client';

import { useEffect, useRef, useState } from 'react';

export default function HeroBackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setReducedMotion(true);
      return;
    }

    const v = videoRef.current;
    if (!v) return;
    if (v.readyState >= 2) {
      setReady(true);
    }
    const playPromise = v.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback to static exterior.jpg if autoplay is blocked
      });
    }
  }, []);

  if (reducedMotion) return null;

  return (
    <video
      ref={videoRef}
      aria-hidden="true"
      tabIndex={-1}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster="/assets/images/dsr-infinity-kondapur-3BHK-Apartments-exterior.jpg"
      onCanPlay={() => setReady(true)}
      onPlaying={() => setReady(true)}
      className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_35%] transition-opacity duration-1000 ${
        ready ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <source src="/assets/video/dsr-infinity-kondapur-3BHK-Apartments-hero-preview.mp4?v=5elements" type="video/mp4" />
    </video>
  );
}
