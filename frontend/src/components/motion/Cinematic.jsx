'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

/**
 * The site's cinematic motion vocabulary — the same moves the hero makes,
 * packaged so every section speaks the language instead of inventing one.
 *
 * Three rules hold it together:
 *   1. One easing. EASE_CINE is the hero's scrub curve; nothing else is used.
 *   2. Entrances travel, they do not just fade. Elements rise, settle and
 *      unblur over ~0.9s — long enough to read as film, short enough to
 *      never make a visitor wait for content.
 *   3. Everything collapses under `prefers-reduced-motion`: each export
 *      checks it and renders the finished, static state.
 */

export const EASE_CINE = [0.16, 1, 0.3, 1];
export const EASE_CURTAIN = [0.76, 0, 0.24, 1];

/* ------------------------------------------------------------------ *
 * Rise — the standard cinematic entrance.
 * Travels further than a normal fade-up and lands with a slight
 * de-blur, which is what reads as "camera focusing" rather than "CSS".
 * ------------------------------------------------------------------ */
export function Rise({
  children,
  className,
  delay = 0,
  y = 52,
  blur = 10,
  duration = 0.95,
  once = true,
  as = 'div',
  style,
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as] ?? motion.div;

  if (reduced) {
    return (
      <Tag className={className} style={style}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      className={className}
      style={style}
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, margin: '-12%' }}
      transition={{ duration, delay, ease: EASE_CINE }}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ *
 * Stagger / StaggerItem — one parent orchestrates its children, so a
 * row of cards arrives as a single cascade instead of each card firing
 * its own independent viewport trigger.
 * ------------------------------------------------------------------ */
const staggerParent = {
  hidden: {},
  show: (gap = 0.09) => ({
    transition: { staggerChildren: gap, delayChildren: 0.06 },
  }),
};

const staggerChild = {
  hidden: { opacity: 0, y: 46, filter: 'blur(9px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.85, ease: EASE_CINE },
  },
};

export function Stagger({ children, className, gap = 0.09, as = 'div', style, ...rest }) {
  const reduced = useReducedMotion();
  const Tag = motion[as] ?? motion.div;

  if (reduced) {
    return (
      <Tag className={className} style={style} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      className={className}
      style={style}
      {...rest}
      custom={gap}
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-10%' }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, className, as = 'div', style, ...rest }) {
  const reduced = useReducedMotion();
  const Tag = motion[as] ?? motion.div;

  if (reduced) {
    return (
      <Tag className={className} style={style} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag className={className} style={style} variants={staggerChild} {...rest}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ *
 * Seam — the soft transition between two tonal blocks.
 * A wide, shallow arc rather than a peak: the curve of a camper
 * window, scrubbed so it deepens as the next block arrives.
 * ------------------------------------------------------------------ */
export function Seam({ color = '#384808', height = 80, flip = false, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end center'],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0.45, 1]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative w-full overflow-hidden pointer-events-none ${className}`}
      style={{ height }}
    >
      <motion.div
        className="absolute inset-x-0"
        style={{
          background: color,
          height: height * 2,
          ...(flip
            ? {
                top: -height,
                borderBottomLeftRadius: '50% ' + height + 'px',
                borderBottomRightRadius: '50% ' + height + 'px',
                transformOrigin: 'top',
              }
            : {
                bottom: -height,
                borderTopLeftRadius: '50% ' + height + 'px',
                borderTopRightRadius: '50% ' + height + 'px',
                transformOrigin: 'bottom',
              }),
          ...(reduced ? {} : { scaleY }),
        }}
      />
    </div>
  );
}
