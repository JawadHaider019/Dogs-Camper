'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { PartnersSection } from '@/components/PartnersSection';
import { Footer } from '@/components/Footer';

export function FooterCurtainStage() {
  const stageRef = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const footerY = useTransform(smooth, [0.15, 0.92], ['100%', '0%']);

  return (
    <div
      ref={stageRef}
      className={`relative bg-white ${reduced ? '' : 'h-[175vh]'}`}
    >
      <div
        className={`${
          reduced
            ? ''
            : 'sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-center'
        }`}
      >
        <PartnersSection />

        <motion.div
          style={reduced ? undefined : { y: footerY }}
          className={
            reduced
              ? ''
              : 'absolute inset-x-0 bottom-0 z-20 max-h-[92svh] overflow-y-auto lg:max-h-none lg:overflow-visible will-change-transform'
          }
        >
          <Footer />
        </motion.div>
      </div>
    </div>
  );
}
