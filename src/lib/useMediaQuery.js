'use client';

import { useEffect, useLayoutEffect, useState } from 'react';

// Layout effect on the client, plain effect during the static export — the
// same guard CountUp uses, so the server render never calls useLayoutEffect.
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Reports whether a media query currently matches.
 *
 * The static export has no viewport, so the first render always answers
 * `false` and the real answer is written in a layout effect — before the
 * browser paints, so a desktop visitor never sees the mobile branch flash.
 * Because the server and the first client render agree, hydration stays
 * clean.
 *
 * Used to pick a device's motion treatment in JS, for the cases CSS cannot
 * reach: scroll-linked transforms, `useScroll` ranges and morph targets.
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useIsomorphicLayoutEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mq = window.matchMedia(query);
    setMatches(mq.matches);

    const onChange = (event) => setMatches(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

/**
 * The `lg` breakpoint, which is where the site's pinned, scroll-scrubbed
 * stages (hero morph, fleet track, footer curtain) are laid out. Below it
 * those stages are ordinary stacked sections, so their scroll-linked
 * transforms have to come off with them.
 */
export function useIsDesktop() {
  return useMediaQuery('(min-width: 1024px)');
}

/** A phone-width viewport: shorter entrance travel, smaller morph targets. */
export function useIsPhone() {
  return useMediaQuery('(max-width: 639px)');
}

/** Touch-first device: no hover to reveal anything behind. */
export function useCoarsePointer() {
  return useMediaQuery('(pointer: coarse)');
}
