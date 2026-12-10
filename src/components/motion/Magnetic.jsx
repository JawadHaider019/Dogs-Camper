'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useReducedMotion } from 'motion/react';

/**
 * Magnetic hover: the wrapped element leans a few pixels toward the cursor
 * while it is nearby, then springs back. Subtle on purpose — the pull is
 * capped at `strength` px so a button never drifts off its own hit area.
 *
 * Wraps rather than replaces the child, so the real <button>/<a> inside keeps
 * its own semantics, focus ring and click target.
 */
export function Magnetic({ children, strength = 7, className }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  const x = useSpring(0, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(0, { stiffness: 260, damping: 18, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setFinePointer(mq.matches);
    const onChange = (event) => setFinePointer(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (prefersReduced || !finePointer) {
    return <span className={className}>{children}</span>;
  }

  const handleMove = (event) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    x.set(Math.max(-1, Math.min(1, dx)) * strength);
    y.set(Math.max(-1, Math.min(1, dy)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      className={className}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ x, y, display: 'inline-flex', willChange: 'transform' }}
    >
      {children}
    </motion.span>
  );
}
