'use client';

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { useSiteContent } from '@/components/SiteContentProvider';
import { scrollToElement } from '@/lib/scrollTo';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';
import { useMediaQuery } from '@/lib/useMediaQuery';
import { resolveMediaUrl } from '@/lib/api';

const bentoTiles = {
  leftTop: { src: '/images/fleet-einzelbetten-1.webp', alt: 'Dog-Camper Wohnmobil an der Küste' },
  leftBottom: { src: '/images/philosophy-dogs.webp', alt: 'Hund im sonnigen Camper-Innenraum' },
  centerTop: { src: '/images/live/einzelbetten-2.webp', alt: 'Dog-Camper Einzelbetten am Strand' },
  centerBottom: { src: '/images/fleet-crossover.webp', alt: 'Dog-Camper Crossover 4x4' },
  rightTop: { src: '/images/fleet-action-cross.webp', alt: 'Dog-Camper Action Cross' },
  rightBottom: { src: '/images/live/crossover.webp', alt: 'Dog-Camper Crossover Reisen am See' },
};

/**
 * The hero's two actions.
 *
 * The section is three screens of pinned animation before any content, and
 * it had nothing to click: the first thing a visitor who already wants to
 * book could act on was a card roughly 5,500 px down. These are the two
 * shortcuts past it — the date search and the fleet — and they route
 * through Lenis like every other in-page jump on the site.
 *
 * The row sits in its own layer rather than inside the headline block,
 * because the headline is deliberately gone within about 135 px of scroll
 * and an action that disappears that fast is not an action.
 */
function HeroActions() {
  const { hero } = useSiteContent();

  const handleAction = (href, fallbackId) => {
    const target = href || `#${fallbackId}`;
    if (target.startsWith('#')) {
      scrollToElement(target.slice(1));
    } else if (target.startsWith('http')) {
      window.open(target, '_blank', 'noopener,noreferrer');
    } else {
      window.location.assign(target);
    }
  };

  return (
    <div className="pointer-events-auto grid grid-cols-2 sm:flex sm:flex-row items-center justify-center gap-2 sm:gap-3 w-full max-w-[390px] sm:max-w-none mx-auto px-2">
      <button
        type="button"
        onClick={() => handleAction(hero.primaryCtaHref, 'verfuegbarkeit')}
        className="tech-cta-primary tech-cta-square w-full sm:w-auto justify-center !h-10 sm:!h-[50px] !pl-2.5 sm:!pl-6 !pr-1.5 !gap-1.5 sm:!gap-3 !text-[10.5px] sm:!text-[14.5px] whitespace-nowrap"
      >
        <span>{hero.primaryCtaLabel || 'Verfügbarkeit prüfen'}</span>
        <span className="tech-ci !w-7 !h-7 sm:!w-9 sm:!h-9 shrink-0">
          <CalendarDays className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </span>
      </button>

      <button
        type="button"
        onClick={() => handleAction(hero.secondaryCtaHref, 'flotte')}
        className="tech-cta-hero-ghost tech-cta-square w-full sm:w-auto justify-center !h-10 sm:!h-[50px] !px-2.5 sm:!px-6 !gap-1.5 sm:!gap-2.5 !text-[10.5px] sm:!text-sm whitespace-nowrap"
      >
        <span>{hero.secondaryCtaLabel || 'Fahrzeuge ansehen'}</span>
        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
      </button>
    </div>
  );
}

export function HeroSection({ adminPreview = false }) {
  const siteContent = useSiteContent();
  const { hero } = siteContent;
  const sectionRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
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

  // 2. Hero video container morphs from full-bleed 100vw x 100svh -> the exact
  //    centre bento cell. Below `md` that cell spans the full column, inset
  //    only by the grid's 1rem padding, so the video docks to the same edges
  //    the tiles above and below it use.
  const dockWidth = isGridWide ? '50vw' : 'calc(100vw - 2rem)';
  const videoWidth = useTransform(scrollYProgress, [0.07, 0.85], ['100vw', dockWidth]);
  const videoHeight = useTransform(scrollYProgress, [0.07, 0.85], ['100svh', '50svh']);

  // 3. Surrounding 3-column bento grid scales inward from outside the frame (always opacity 1)
  const gridScale = useTransform(scrollYProgress, [0.05, 0.82], [1.28, 1]);



  const tiles = {
    leftTop: {
      src: resolveMediaUrl(hero.bentoTiles?.leftTop || bentoTiles.leftTop.src),
      alt: bentoTiles.leftTop.alt,
    },
    leftBottom: {
      src: resolveMediaUrl(hero.bentoTiles?.leftBottom || bentoTiles.leftBottom.src),
      alt: bentoTiles.leftBottom.alt,
    },
    centerTop: {
      src: resolveMediaUrl(hero.bentoTiles?.centerTop || bentoTiles.centerTop.src),
      alt: bentoTiles.centerTop.alt,
    },
    centerBottom: {
      src: resolveMediaUrl(hero.bentoTiles?.centerBottom || bentoTiles.centerBottom.src),
      alt: bentoTiles.centerBottom.alt,
    },
    rightTop: {
      src: resolveMediaUrl(hero.bentoTiles?.rightTop || bentoTiles.rightTop.src),
      alt: bentoTiles.rightTop.alt,
    },
    rightBottom: {
      src: resolveMediaUrl(hero.bentoTiles?.rightBottom || bentoTiles.rightBottom.src),
      alt: bentoTiles.rightBottom.alt,
    },
  };

  if (adminPreview) {
    return (
      <section
        id="top"
        ref={sectionRef}
        className="relative h-[88svh] min-h-[600px] w-full overflow-hidden flex items-center justify-center bg-[#172002]"
      >
        {/* Final 3-column bento grid state (static, no scroll animation) */}
        <div className="absolute inset-0 z-0 flex items-center justify-center p-4 pointer-events-none">
          <div className="w-full h-full grid grid-cols-1 md:grid-cols-[1fr_50vw_1fr] gap-4">
            <div className="hidden md:grid grid-rows-[minmax(0,0.85fr)_minmax(0,1.35fr)] gap-4 h-full min-h-0">
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img src={tiles.leftTop.src} alt={tiles.leftTop.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#172002]/45" />
              </div>
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img src={tiles.leftBottom.src} alt={tiles.leftBottom.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#172002]/45" />
              </div>
            </div>

            <div className="grid grid-rows-[minmax(0,1fr)_50svh_minmax(0,1fr)] gap-4 h-full min-h-0">
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img src={tiles.centerTop.src} alt={tiles.centerTop.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#172002]/45" />
              </div>
              <div className="relative w-full h-full min-h-0 overflow-hidden bg-[#172002]">
                <img
                  src={resolveMediaUrl(hero.posterSrc)}
                  alt="Dog-Camper Wohnmobil in der Natur"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#172002]/45" />
              </div>
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img src={tiles.centerBottom.src} alt={tiles.centerBottom.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#172002]/45" />
              </div>
            </div>

            <div className="hidden md:grid grid-rows-[minmax(0,1.35fr)_minmax(0,0.85fr)] gap-4 h-full min-h-0">
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img src={tiles.rightTop.src} alt={tiles.rightTop.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#172002]/45" />
              </div>
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img src={tiles.rightBottom.src} alt={tiles.rightBottom.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#172002]/45" />
              </div>
            </div>
          </div>
        </div>

        {/* Centered headline & actions */}
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="font-spartan font-extrabold uppercase text-white text-[2.4rem] xs:text-5xl sm:text-7xl leading-[0.94] drop-shadow-[0_6px_30px_rgba(0,0,0,0.6)]">
            {hero.headlineLine1}
            <br />
            {hero.headlineLine2}
          </h1>
          <p className="mt-5 font-spartan font-bold uppercase tracking-[0.12em] text-xs sm:text-sm text-[#F4F2E6]/90 max-w-2xl mx-auto">
            {hero.subheadline}
          </p>
          <div className="mt-7">
            <HeroActions />
          </div>
        </div>
      </section>
    );
  }

  if (prefersReducedMotion) {
    return (
      <section
        id="top"
        ref={sectionRef}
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

          <div className="mt-8">
            <HeroActions />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[160vh] md:h-[180vh] lg:h-[200vh] w-full bg-[#172002]"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center bg-[#172002]">
        {/* Bento grid layer. Three columns from `md` up, where the dock slot
            is 50vw x 50svh; one column below it, where the slot spans the
            width inside the grid's 16px gutters. The video's morph target
            is read from the same breakpoint, so it lands on those edges on
            every device. */}
        <motion.div
          style={{ scale: gridScale }}
          className="absolute inset-0 z-0 flex items-center justify-center p-4 pointer-events-none"
          aria-hidden="true"
        >
          <div className="w-full h-full grid grid-cols-1 md:grid-cols-[1fr_50vw_1fr] gap-4">
            {/* Left Column */}
            <div className="hidden md:grid grid-rows-[minmax(0,0.85fr)_minmax(0,1.35fr)] gap-4 h-full min-h-0">
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img
                  src={tiles.leftTop.src}
                  alt={tiles.leftTop.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 pointer-events-none bg-[#172002]/45" />
              </div>
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img
                  src={tiles.leftBottom.src}
                  alt={tiles.leftBottom.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 pointer-events-none bg-[#172002]/45" />
              </div>
            </div>

            {/* Center Column: Top tile + 50svh Dock + Bottom tile */}
            <div className="grid grid-rows-[minmax(0,1fr)_50svh_minmax(0,1fr)] gap-4 h-full min-h-0">
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img
                  src={tiles.centerTop.src}
                  alt={tiles.centerTop.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 pointer-events-none bg-[#172002]/45" />
              </div>
              {/* Center Dock Slot — occupied by the morphed hero video */}
              <div className="w-full h-full min-h-0" />
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img
                  src={tiles.centerBottom.src}
                  alt={tiles.centerBottom.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 pointer-events-none bg-[#172002]/45" />
              </div>
            </div>

            {/* Right Column */}
            <div className="hidden md:grid grid-rows-[minmax(0,1.35fr)_minmax(0,0.85fr)] gap-4 h-full min-h-0">
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img
                  src={tiles.rightTop.src}
                  alt={tiles.rightTop.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 pointer-events-none bg-[#172002]/45" />
              </div>
              <div className="relative min-h-0 overflow-hidden bg-[#243005]">
                <img
                  src={tiles.rightBottom.src}
                  alt={tiles.rightBottom.alt}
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
          {/* The video is the one asset the hero cannot do without, so a
              file the browser refuses to decode falls back to the poster
              rather than leaving a black rectangle and an unhandled media
              `error` event. `src` sits on the element instead of a
              `<source>` child because a failing `<source>` reports to the
              child, which does not bubble — on the element itself the
              failure is catchable. */}
          {videoFailed ? (
            <img
              src={hero.posterSrc}
              alt="Dog-Camper Wohnmobil in der Natur"
              className="w-full h-full object-cover object-[70%_60%] sm:object-center"
            />
          ) : (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={hero.posterSrc}
              src={hero.videoSrc}
              onError={() => setVideoFailed(true)}
              className="w-full h-full object-cover object-[70%_60%] sm:object-center"
              aria-label="Cinematic Hintergrundvideo: Campingurlaub mit Hund"
            />
          )}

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

        {/* Minimal XSHACK-Style Hero Typography (remains visible throughout scroll) */}
        <div className="hero-type absolute inset-0 z-20 flex flex-col items-center justify-between pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-8 px-4 sm:px-6 text-center pointer-events-none">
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

          <div className="w-full flex flex-col items-center gap-5 sm:gap-6">
            {/* The full sentence is a wall of caps on a phone, so the narrow
                viewport gets the half that carries the offer. */}
            <p className="font-spartan font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] text-base sm:text-lg text-[#F4F2E6]/95 max-w-[22rem] sm:max-w-xl leading-snug">
              {isPhone
                ? 'WOHNMOBILE FÜR DEN URLAUB MIT HUND — VOLLAUSSTATTUNG OHNE AUFPREIS.'
                : 'DOG-CAMPER IST IHRE WOHNMOBILVERMIETUNG FÜR DEN URLAUB MIT HUND — VOLLAUSSTATTUNG OHNE AUFPREIS.'}
            </p>

            <div className="w-full">
              <HeroActions />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
