'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { RevealText } from '@/components/motion/RevealText';
import { EASE_CINE } from '@/components/motion/Cinematic';

/**
 * Every section opens the same way, so the page reads as one film:
 *
 *   eyebrow pill  →  a rule that draws itself  →  masked headline  →  lead
 *
 * The pieces are timed off one clock rather than firing independently,
 * which is the difference between a sequence and four coincidences.
 */
export function SectionIntro({
  tag,
  Icon,
  headline,
  lead,
  className = '',
  align = 'left',
  tone = 'light',
  headingLevel: Heading = 'h2',
  headlineClass = '',
}) {
  const reduced = useReducedMotion();
  const dark = tone === 'dark';
  const centered = align === 'center';

  const fade = (delay) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22, filter: 'blur(8px)' },
          whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
          viewport: { once: true, margin: '-12%' },
          transition: { duration: 0.8, delay, ease: EASE_CINE },
        };

  return (
    <div className={`${centered ? 'text-center mx-auto' : ''} ${className}`}>
      {tag && (
        <motion.div
          {...fade(0)}
          className={`tech-tag !rounded-none mb-3 ${
            dark ? '!bg-[#172002]/60 !border-[#A09048]/50 !text-[#F4F2E6]' : ''
          }`}
        >
          {Icon && <Icon className="w-3.5 h-3.5 text-[#889028]" aria-hidden="true" />}
          <span>{tag}</span>
        </motion.div>
      )}

      <motion.div
        aria-hidden="true"
        className="cine-rule mb-3 w-28"
        style={
          dark
            ? { background: 'linear-gradient(90deg,#A09048,#889028 45%,rgba(160,144,72,0))' }
            : undefined
        }
        initial={reduced ? undefined : { scaleX: 0 }}
        whileInView={reduced ? undefined : { scaleX: 1 }}
        viewport={{ once: true, margin: '-12%' }}
        transition={{ duration: 1, delay: 0.1, ease: EASE_CINE }}
      />

      <RevealText
        as={Heading}
        text={headline}
        delay={0.12}
        className={
          headlineClass ||
          `font-spartan font-extrabold uppercase text-3xl sm:text-4xl lg:text-[3.4rem] leading-[1.02] tracking-[-0.02em] ${
            dark ? 'text-white' : 'text-[#384808]'
          }`
        }
      />

      {lead && (
        <motion.p
          {...fade(0.3)}
          className={`font-body text-base sm:text-lg leading-relaxed mt-3 ${
            dark ? 'text-[#F4F2E6]/85' : 'text-[#585828]'
          } ${centered ? 'mx-auto' : ''}`}
        >
          {lead}
        </motion.p>
      )}
    </div>
  );
}
