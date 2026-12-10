import { useEffect } from 'react';
import { getLenisInstance } from './lenisInstance';

/**
 * Freezes the page behind an overlay.
 *
 * `overflow: hidden` alone no longer holds once Lenis is running — Lenis
 * drives the scroll position itself and has to be told to stop, so both
 * are applied together.
 */
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    getLenisInstance()?.stop();

    return () => {
      document.body.style.overflow = previous;
      getLenisInstance()?.start();
    };
  }, [active]);
}
