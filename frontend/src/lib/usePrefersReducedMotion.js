import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

export function usePrefersReducedMotion() {
  const motionReduced = useReducedMotion();
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const onChange = (event) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return Boolean(motionReduced || prefersReducedMotion);
}
