'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { scrollToElement } from '@/lib/scrollTo';
import { EASE_CINE } from '@/components/motion/Cinematic';

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();
  const reduced = useReducedMotion();

  const updateVisibility = () => {
    const heroEl = document.getElementById('top');
    if (heroEl) {
      setVisible(heroEl.getBoundingClientRect().bottom <= 96);
    } else {
      setVisible(window.scrollY > 240);
    }
  };

  useEffect(() => {
    updateVisibility();
  }, []);

  useMotionValueEvent(scrollY, 'change', () => {
    updateVisibility();
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => scrollToElement('top')}
          aria-label="Nach oben scrollen"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.9 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.25, ease: EASE_CINE }}
          className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 w-12 h-12 sm:w-11 sm:h-11 rounded-full bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] border border-[#A09048]/60 shadow-[0_12px_30px_-8px_rgba(23,32,2,0.55)] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-5 h-5 sm:w-4 sm:h-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
