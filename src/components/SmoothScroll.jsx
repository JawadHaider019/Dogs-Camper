'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { setLenisInstance } from '@/lib/lenisInstance';

/**
 * Lenis smooth scroll.
 *
 * Lenis drives the real window scroll position, so native anchors,
 * `position: sticky` and Motion's `useScroll` keep working unchanged.
 * Disabled entirely when the visitor asks for reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis = null;
    let frame = 0;

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.6,
      });
      setLenisInstance(lenis);

      const raf = (time) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
      setLenisInstance(null);
    };

    if (!mq.matches) start();

    const onChange = (event) => (event.matches ? stop() : start());
    mq.addEventListener('change', onChange);

    return () => {
      mq.removeEventListener('change', onChange);
      stop();
    };
  }, []);

  return null;
}
