'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { siteContent } from '@/data/content';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { useMediaQuery } from '@/lib/useMediaQuery';

const bentoTiles = {
  leftTop: { src: '/images/fleet-bulli.jpg', alt: 'Dog-Camper Bulli an der Küste' },
  leftBottom: { src: '/images/philosophy-dogs.jpg', alt: 'Hund im sonnigen Camper-Innenraum' },
  centerTop: { src: '/images/live/pepper-3.png', alt: 'Dog-Camper Pepper am Strand' },
  centerBottom: { src: '/images/fleet-crossover.jpg', alt: 'Dog-Camper Crossover 4x4' },
  rightTop: { src: '/images/fleet-action-cross.jpg', alt: 'Dog-Camper Action Cross' },
  rightBottom: { src: '/images/live/crossover.png', alt: 'Dog-Camper Crossover Reisen am See' },
};

export function HeroSection() {
  const { hero } = siteContent;
  const sectionRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // The bento grid behind the video is three columns from `md` up and a
  // single column below it, so the dock the video has to land in is a
  // different size on a phone. The morph reads its target from the same
  // breakpoint the grid does, instead of assuming the desktop one.
  const isGridWide = useMediaQuery('(min-width: 768px)');
  const isPhone = useMediaQuery('(max-width: 639px)');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // 1. Minimal hero headline & bottom caption fade out immediately on scroll
  const textOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const textScale = useTransform(scrollYProgress, [0, 0.1], [1, 0.96]);

  // 2. Hero video container morphs from full-bleed 100vw x 100svh -> the exact
  //    centre bento cell. Below `md` that cell spans the full column, inset
  //    only by the grid's 1rem padding, so the video docks to the same edges
  //    the tiles above and below it use.
  const dockWidth = isGridWide ? '50vw' : 'calc(100vw - 2rem)';
  const videoWidth = useTransform(scrollYProgress, [0.04, 0.46], ['100vw', dockWidth]);
  const videoHeight = useTransform(scrollYProgress, [0.04, 0.46], ['100svh', '50svh']);

  // 3. Surrounding 3-column bento grid scales inward from outside the frame
  const gridOpacity = useTransform(scrollYProgress, [0.1, 0.42], [0, 1]);
  const gridScale = useTransform(scrollYProgress, [0.06, 0.46], [1.35, 1]);

  // 4. Full-height pitched-roof / chevron wipe curtain rises all the way over the bento grid
  const chevronY = useTransform(scrollYProgress, [0.56, 0.9], ['100%', '0%']);

  if (prefersReducedMotion) {
    return (
      <section
        id="top"
        className="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden bg-[#172002]"
      >
        <img
          src={hero.posterSrc}
          alt="Dog-Camper Wohnmobil in der Natur"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#172002]/60" />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="font-spartan font-extrabold uppercase text-white text-[2.4rem] xs:text-5xl sm:text-7xl leading-[0.94]">
            {hero.headlineLine1}
            <br />
            {hero.headlineLine2}
          </h1>
          <p className="mt-6 font-spartan font-bold uppercase tracking-[0.12em] text-xs text-[#F4F2E6]/85">
            VOLL AUSGESTATTETE WOHNMOBILE FÜR DEN URLAUB MIT HUND — 0 € AUFPREIS.
          </p>
        </div>
      </section>
    );
  }

  return (
    // The four beats are scrubbed against the stage's own length, so a
    // shorter stage plays the identical sequence over less scrolling — a
    // phone reaches the content in roughly two screens instead of three.
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[220vh] md:h-[260vh] lg:h-[300vh] w-full bg-[#172002]"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center bg-[#172002]">
        {/* Bento grid layer. Three columns from `md` up, where the dock slot
            is 50vw x 50svh; one column below it, where the slot spans the
            width inside the grid's 16px gutters. The video's morph target
            is read from the same breakpoint, so it lands on those edges on
            every device. */}
        <motion.div
          style={{ opacity: gridOpacity, scale: gridScale }}
          className="absolute inset-0 z-0 flex items-center justify-center p-4 pointer-events-none"
          aria-hidden="true"
        >
          <div className="w-full h-full grid grid-cols-1 md:grid-cols-[1fr_50vw_1fr] gap-4">
            {/* Left Column */}
            <div className="hidden md:grid grid-rows-[minmax(0,0.85fr)_minmax(0,1.35fr)] gap-4 h-full min-h-0">
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img
                  src={bentoTiles.leftTop.src}
                  alt={bentoTiles.leftTop.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 pointer-events-none bg-[#172002]/45" />
              </div>
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img
                  src={bentoTiles.leftBottom.src}
                  alt={bentoTiles.leftBottom.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 pointer-events-none bg-[#172002]/45" />
              </div>
            </div>

            {/* Center Column: Top tile + 50svh Dock + Bottom tile */}
            <div className="grid grid-rows-[minmax(0,1fr)_50svh_minmax(0,1fr)] gap-4 h-full min-h-0">
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img
                  src={bentoTiles.centerTop.src}
                  alt={bentoTiles.centerTop.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 pointer-events-none bg-[#172002]/45" />
              </div>
              {/* Center Dock Slot — occupied by the morphed hero video */}
              <div className="w-full h-full min-h-0" />
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img
                  src={bentoTiles.centerBottom.src}
                  alt={bentoTiles.centerBottom.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 pointer-events-none bg-[#172002]/45" />
              </div>
            </div>

            {/* Right Column */}
            <div className="hidden md:grid grid-rows-[minmax(0,1.35fr)_minmax(0,0.85fr)] gap-4 h-full min-h-0">
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img
                  src={bentoTiles.rightTop.src}
                  alt={bentoTiles.rightTop.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 pointer-events-none bg-[#172002]/45" />
              </div>
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img
                  src={bentoTiles.rightBottom.src}
                  alt={bentoTiles.rightBottom.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 pointer-events-none bg-[#172002]/45" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Foreground Full-Bleed Hero Video (morphs cleanly into the center 50vw x 56svh cell) */}
        <motion.div
          style={{ width: videoWidth, height: videoHeight }}
          className="relative z-10 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.65)] md:min-w-[300px]"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={hero.posterSrc}
            className="w-full h-full object-cover object-[70%_60%] sm:object-center"
            aria-label="Cinematic Hintergrundvideo: Campingurlaub mit Hund"
          >
            <source src={hero.videoSrc} type="video/mp4" />
          </video>

          {/* Directional Dark-Olive Cinematic Scrim (like initial design) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(105deg, rgba(23,32,2,0.90) 0%, rgba(23,32,2,0.62) 50%, rgba(23,32,2,0.30) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-44 pointer-events-none"
            style={{
              background: 'linear-gradient(to top, rgba(23,32,2,0.88) 0%, transparent 100%)',
            }}
          />
        </motion.div>

        {/* Minimal XSHACK-Style Hero Typography (Headline centered, short caption at bottom) */}
        <motion.div
          style={{ opacity: textOpacity, scale: textScale }}
          className="hero-type absolute inset-0 z-20 flex flex-col items-center justify-between pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-8 px-4 sm:px-6 text-center pointer-events-none"
        >
          <div />

          <h1 className="font-spartan font-extrabold uppercase text-white sm:text-7xl lg:text-[84px] leading-[0.94] tracking-tight max-w-4xl drop-shadow-[0_6px_28px_rgba(23,32,2,0.8)]">
            <span className="sm:hidden block">
              <span className="block text-[clamp(2.85rem,12.8vw,4.5rem)]">Dog-Camper</span>
              <span className="block text-[clamp(2.15rem,9.2vw,4.5rem)]">Wohnmobilurlaub</span>
              <span className="block text-[clamp(2.85rem,12.8vw,4.5rem)]">mit Hund</span>
            </span>
            <span className="hidden sm:inline">
              {hero.headlineLine1}
              <br />
              {hero.headlineLine2}
            </span>
          </h1>

          {/* The full sentence is a wall of caps on a phone, so the narrow
              viewport gets the half that carries the offer. */}
          <p className="font-spartan font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] text-base sm:text-lg text-[#F4F2E6]/95 max-w-[22rem] sm:max-w-xl leading-snug">
            {isPhone
              ? 'WOHNMOBILE FÜR DEN URLAUB MIT HUND — VOLLAUSSTATTUNG OHNE AUFPREIS.'
              : 'DOG-CAMPER IST IHRE WOHNMOBILVERMIETUNG FÜR DEN URLAUB MIT HUND — VOLLAUSSTATTUNG OHNE AUFPREIS.'}
          </p>
        </motion.div>

        {/* Full-Height Curtain Wipe (straight horizontal edge sliding up over bento grid) */}
        <motion.div
          style={{ y: chevronY }}
          className="absolute inset-0 z-30 pointer-events-none"
        >
          <div className="w-full h-full bg-[#384808] flex flex-col items-center justify-center px-5 sm:px-6 text-center">
            <h2 className="font-spartan font-extrabold uppercase text-[1.9rem] xs:text-4xl sm:text-6xl lg:text-7xl text-[#A09048] leading-[0.98] sm:leading-[0.95] max-w-4xl mb-5 sm:mb-6">
              REISEN AUF EURE ART.
              <br />
              HUNDE SIND EHRENGÄSTE.
              <br />
              FREIHEIT AB DER ERSTEN MINUTE.
            </h2>
            <p className="font-body text-[13px] sm:text-base text-[#F4F2E6]/85 max-w-xl leading-relaxed">
              Seit 2015 am Niederrhein: Einsteigen, Leine einpacken und mit kompletter Hunde- &amp;
              Campingausstattung direkt ins nächste Abenteuer starten.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
