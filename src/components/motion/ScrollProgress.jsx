'use client';

import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Hairline gold progress bar across the very top of the page.
 * Decorative only — the page never relies on it to convey position.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 z-[9999] h-[3px] w-full bg-gradient-to-r from-[#889028] via-[#A09048] to-[#F4F2E6]"
    />
  );
}
