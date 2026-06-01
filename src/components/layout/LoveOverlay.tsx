'use client';

import { useEffect, useState } from 'react';

interface HeartParticle {
  id: number;
  x: number; // percentage from left
  size: number; // in pixels
  duration: number; // in seconds
  delay: number; // in seconds
  driftX: number; // in pixels
  driftXEnd: number; // in pixels
  isBurst?: boolean;
}

export default function LoveOverlay() {
  const [particles, setParticles] = useState<HeartParticle[]>([]);

  useEffect(() => {
    // Generate initial slow background drift particles
    const initialParticles: HeartParticle[] = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 14 + 8,
      duration: Math.random() * 12 + 10,
      delay: Math.random() * -15, // Negative delay so they start at different scroll offsets
      driftX: Math.random() * 40 - 20,
      driftXEnd: Math.random() * 100 - 50,
    }));
    setParticles(initialParticles);

    // Love Burst Handler
    const handleBurst = (e: Event) => {
      const customEvent = e as CustomEvent<{ x?: number }>;
      const startX = customEvent.detail?.x ?? 85; // Default towards bottom right (where widget/settings are)
      
      const burstCount = 35;
      const newBurstParticles: HeartParticle[] = Array.from({ length: burstCount }).map((_, i) => {
        const id = Date.now() + i;
        return {
          id,
          x: Math.min(Math.max(startX + (Math.random() * 20 - 10), 5), 95), // spread out slightly, bound to screen
          size: Math.random() * 20 + 12,
          duration: Math.random() * 2.5 + 2.0, // fast floating
          delay: Math.random() * 0.4, // micro delays for waterfall effect
          driftX: Math.random() * 80 - 40,
          driftXEnd: Math.random() * 200 - 100,
          isBurst: true,
        };
      });

      setParticles((prev) => [...prev, ...newBurstParticles]);

      // Cleanup burst particles after their animation completes (5s max)
      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => !newBurstParticles.some((nb) => nb.id === p.id)));
      }, 5000);
    };

    window.addEventListener('love-burst', handleBurst);
    return () => {
      window.removeEventListener('love-burst', handleBurst);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[99] overflow-hidden select-none">
      {particles.map((p) => (
        <span
          key={p.id}
          className={`absolute bottom-0 font-bold select-none ${
            p.isBurst 
              ? 'text-pink-500 filter drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]' 
              : 'text-pink-500/12'
          } heart-particle`}
          style={{
            left: `${p.x}%`,
            fontSize: `${p.size}px`,
            '--drift-duration': `${p.duration}s`,
            '--drift-delay': `${p.delay}s`,
            '--drift-x': `${p.driftX}px`,
            '--drift-x-end': `${p.driftXEnd}px`,
          } as React.CSSProperties}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}
