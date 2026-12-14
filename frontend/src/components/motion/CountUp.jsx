'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

const deFormat = (value, decimals) =>
  new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);

// Layout effect on the client, plain effect during the static export —
// avoids React's useLayoutEffect-on-server warning.
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Counts a value up when it first scrolls into view.
 *
 * Takes the finished display string ("0 €", "100 %", "1.500 €", "4 Klassen")
 * and animates only the number inside it, keeping prefix and suffix intact.
 *
 * The prerendered HTML holds the REAL figure, never a zero: the reset to 0
 * happens in a layout effect after hydration, so a visitor without JS — and
 * any crawler — reads the true number, and nobody sees it flash.
 */
export function CountUp({ value, duration = 1.7, once = true, className, as: Tag = 'span' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: once ? '-12%' : '-40px' });
  const prefersReduced = useReducedMotion();

  const raw = String(value ?? '');
  const match = raw.match(/-?\d[\d.,]*/);
  const numberPart = match ? match[0] : null;
  const target = numberPart
    ? Number(numberPart.replace(/\./g, '').replace(',', '.'))
    : null;
  const decimals = numberPart ? (numberPart.split(',')[1] || '').length : 0;

  // A zero target has nothing to count, so it stays static.
  const animatable =
    target !== null && Number.isFinite(target) && target !== 0 && !prefersReduced;

  const [display, setDisplay] = useState(numberPart);

  useIsomorphicLayoutEffect(() => {
    if (!animatable || !inView) return;

    setDisplay(deFormat(0, decimals));
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(deFormat(latest, decimals)),
      onComplete: () => setDisplay(numberPart),
    });
    return () => controls.stop();
  }, [animatable, inView, target, duration, decimals, numberPart]);

  if (!numberPart) {
    return (
      <Tag ref={ref} className={className}>
        {raw}
      </Tag>
    );
  }

  const prefix = raw.slice(0, match.index);
  const suffix = raw.slice(match.index + numberPart.length);

  return (
    <Tag ref={ref} className={className}>
      {prefix}
      <span
        style={{ fontVariantNumeric: 'tabular-nums' }}
        aria-hidden={animatable ? 'true' : undefined}
      >
        {display}
      </span>
      {animatable && <span className="sr-only">{numberPart}</span>}
      {suffix}
    </Tag>
  );
}
