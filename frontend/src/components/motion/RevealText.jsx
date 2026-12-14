'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_CINE } from '@/components/motion/Cinematic';

/**
 * Word-by-word mask reveal for headlines.
 *
 * Each word rises out of its own clipped box, so the line appears to be
 * wiped in rather than faded — the typographic half of the hero's curtain.
 * The text stays a real text node: screen readers and crawlers see the
 * full string, in order, with no duplication.
 */
export function RevealText({
  text,
  className,
  as = 'span',
  delay = 0,
  stagger = 0.055,
  duration = 0.9,
}) {
  const Tag = motion[as] ?? motion.span;
  const reduced = useReducedMotion();
  const words = String(text ?? '').split(' ');

  return (
    <Tag
      className={className}
      initial={reduced ? false : 'hidden'}
      whileInView={reduced ? undefined : 'show'}
      viewport={{ once: true, margin: '-12%' }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            verticalAlign: 'top',
            paddingBottom: '0.1em',
          }}
        >
          <motion.span
            style={{ display: 'inline-block' }}
            variants={
              reduced
                ? undefined
                : {
                    hidden: { y: '115%', opacity: 0 },
                    show: {
                      y: 0,
                      opacity: 1,
                      transition: { duration, ease: EASE_CINE },
                    },
                  }
            }
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
