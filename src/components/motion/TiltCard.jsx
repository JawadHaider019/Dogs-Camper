'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

/**
 * Pointer-reactive card: a restrained 3D tilt plus a warm gold sheen that
 * follows the cursor.
 *
 * Only runs for a fine pointer (mouse / trackpad) and only when motion is
 * not reduced — on touch it renders a plain div, so phones get no jitter
 * and no stuck hover state.
 */
export function TiltCard({ children, className, intensity = 5, sheen = true }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const [active, setActive] = useState(false);

  const rotateX = useSpring(0, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 22 });
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  const sheenBackground = useMotionTemplate`radial-gradient(420px circle at ${sheenX}% ${sheenY}%, rgba(160,144,72,0.16), transparent 62%)`;

  // Resolved after mount so the server-rendered markup and the first client
  // render match: the static export always ships the plain, untilted card.
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setFinePointer(mq.matches);
    const onChange = (event) => setFinePointer(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (prefersReduced || !finePointer) {
    return <div className={className}>{children}</div>;
  }

  const handleMove = (event) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateY.set((px - 0.5) * intensity * 2);
    rotateX.set((0.5 - py) * intensity * 2);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    setActive(false);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onPointerMove={handleMove}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1200,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    >
      {children}
      {sheen && (
        <motion.span
          aria-hidden="true"
          style={{
            background: sheenBackground,
            opacity: active ? 1 : 0,
            borderRadius: 'inherit',
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        />
      )}
    </motion.div>
  );
}
