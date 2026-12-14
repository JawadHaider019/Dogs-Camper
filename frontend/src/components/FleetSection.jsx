'use client';

import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import {
  ArrowRight,
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  PawPrint,
  ShieldCheck,
} from 'lucide-react';
import { useSiteContent } from '@/components/SiteContentProvider';
import { useIsDesktop } from '@/lib/useMediaQuery';
import { resolveMediaUrl } from '@/lib/api';

/**
 * One vehicle, as a single slide.
 *
 * The desktop composition is the reference: photo down the left five
 * columns, specs across the right seven, the whole card a fixed 500px so
 * five slides share one height as they pass. That card is kept intact from
 * `lg` up and restacked below it — photo as a top band, specs beneath —
 * because the slide has to fit inside a pinned viewport on a phone too,
 * not just be narrower.
 *
 * Fitting it is the whole constraint. A 640px-tall phone leaves roughly
 * 540px once the heading and the rail are taken out, so the band is a 16:9
 * crop, the type steps down, the description clamps to two lines and the
 * closing note (which repeats the badge above it) drops. Nothing the
 * visitor cannot get elsewhere on the card is removed: both spec lists
 * stay reachable through the same tab switcher, and both actions stay.
 */
function VehicleSlide({ vehicle, onSelectVehicle }) {
  const [tab, setTab] = useState('equip');
  const activeItems = tab === 'equip' ? vehicle.highlights : vehicle.comfortItems;

  return (
    <article className="fleet-slide max-w-[1360px] w-full h-full mx-auto bg-white text-[#384808] border border-[#A09048]/45 grid grid-cols-1 grid-rows-[auto_1fr] lg:grid-rows-1 lg:grid-cols-12 lg:h-[500px] xl:h-[540px] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.45)]">
      {/* Left on desktop, a band on top below it: the vehicle photo */}
      <div className="fleet-media lg:col-span-5 relative bg-[#172002] h-48 sm:h-56 lg:h-full overflow-hidden group">
        <img
          src={resolveMediaUrl(vehicle.image)}
          alt={vehicle.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(23,32,2,0.82) 0%, rgba(23,32,2,0.12) 50%, transparent 100%)',
          }}
        />
        <span className="absolute top-3 left-3 lg:top-5 lg:left-5 px-2.5 py-1 lg:px-3 bg-[#172002]/80 backdrop-blur-md border border-[#A09048]/50 font-spartan font-bold text-[10px] lg:text-[11px] uppercase tracking-[0.12em] text-[#F4F2E6]">
          {vehicle.badge}
        </span>

        <div className="absolute bottom-3 left-3 right-3 lg:bottom-5 lg:left-5 lg:right-5 flex items-end justify-between gap-3 lg:gap-4">
          <div>
            <span className="block font-spartan font-bold text-[9px] lg:text-[10px] uppercase tracking-[0.14em] text-[#A09048]">
              {vehicle.priceNote || 'Ganzjähriger Festpreis'}
            </span>
            <span className="font-spartan font-extrabold text-2xl lg:text-3xl text-white">
              {vehicle.pricePerNight}
            </span>
            <span className="text-[11px] lg:text-xs text-[#F4F2E6]/80 font-medium">
              {' '}
              {vehicle.priceUnit || '/ Tag'}
            </span>
          </div>
          <span className="px-2.5 py-1 lg:px-3 bg-[#A09048] text-[#172002] font-spartan font-extrabold text-[10px] lg:text-[11px] uppercase tracking-wider shrink-0">
            {vehicle.dogBadge || '0 € Hund'}
          </span>
        </div>
      </div>

      {/* Specs. `min-h-0` so this column can be squeezed by the pinned
          viewport instead of pushing the card past its bottom edge. */}
      <div className="fleet-body lg:col-span-7 min-h-0 p-4 sm:p-6 lg:p-7 xl:p-9 flex flex-col justify-between gap-3 lg:gap-5">
        <div className="min-h-0">
          <span className="block font-spartan font-bold text-[10px] sm:text-xs uppercase tracking-[0.14em] text-[#889028] mb-1 lg:mb-1.5">
            {vehicle.subtitle}
          </span>
          <h3 className="font-spartan font-extrabold uppercase text-lg sm:text-xl lg:text-2xl xl:text-3xl text-[#384808] leading-tight mb-1.5 lg:mb-2.5">
            {vehicle.name}
          </h3>
          <p className="fleet-desc font-body text-xs sm:text-sm text-[#585828] leading-relaxed line-clamp-2 lg:line-clamp-none mb-3 lg:mb-5 max-w-xl">
            {vehicle.description}
          </p>

          {/* 3 Compact Spec Pills */}
          <div className="flex flex-wrap gap-1.5 lg:gap-2 mb-3 lg:mb-5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 lg:px-3 lg:py-1.5 bg-[#F4F2E6] border border-[#A09048]/30 text-[10px] sm:text-xs font-bold text-[#384808]">
              <ShieldCheck className="w-3 h-3 lg:w-3.5 lg:h-3.5 text-[#889028]" />
              {vehicle.license}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 lg:px-3 lg:py-1.5 bg-[#F4F2E6] border border-[#A09048]/30 text-[10px] sm:text-xs font-bold text-[#384808]">
              <BedDouble className="w-3 h-3 lg:w-3.5 lg:h-3.5 text-[#889028]" />
              {vehicle.sleeps}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 lg:px-3 lg:py-1.5 bg-[#F4F2E6] border border-[#A09048]/30 text-[10px] sm:text-xs font-bold text-[#384808]">
              <PawPrint className="w-3 h-3 lg:w-3.5 lg:h-3.5 text-[#889028]" />
              {vehicle.dogs}
            </span>
          </div>

          {/* Interactive 2-Tab Toggle (keeps card airy & uncropped) */}
          <div className="flex items-center gap-2 border-b border-[#F4F2E6] pb-2 lg:pb-3 mb-2.5 lg:mb-3.5">
            <button
              type="button"
              onClick={() => setTab('equip')}
              className={`px-3 py-1.5 lg:px-3.5 font-spartan font-extrabold text-[10px] lg:text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                tab === 'equip'
                  ? 'bg-[#384808] text-white'
                  : 'bg-[#F4F2E6] text-[#384808] hover:bg-[#A09048]/25'
              }`}
            >
              {vehicle.equipHeading}
            </button>
            <button
              type="button"
              onClick={() => setTab('comfort')}
              className={`px-3 py-1.5 lg:px-3.5 font-spartan font-extrabold text-[10px] lg:text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                tab === 'comfort'
                  ? 'bg-[#384808] text-white'
                  : 'bg-[#F4F2E6] text-[#384808] hover:bg-[#A09048]/25'
              }`}
            >
              {vehicle.comfortHeading}
            </button>
          </div>

          <ul className="fleet-list space-y-1 lg:space-y-2 m-0 p-0 list-none lg:min-h-[112px]">
            {activeItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 lg:gap-2.5 text-xs sm:text-sm text-[#384808] leading-snug"
              >
                <Check className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#889028] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer: Closing Note + Actions */}
        <div className="pt-3 lg:pt-4 border-t border-[#F4F2E6] flex flex-wrap items-center justify-between gap-3 lg:gap-4 shrink-0">
          <p className="hidden lg:block font-body text-xs font-semibold text-[#585828] max-w-sm m-0">
            {vehicle.closingLine}
          </p>
          <div className="flex items-center gap-2 lg:gap-2.5 w-full lg:w-auto">
            <a
              href={vehicle.galleryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 lg:h-10 px-4 bg-[#F4F2E6] border border-[#A09048]/40 text-[#384808] hover:bg-[#384808] hover:text-white font-spartan font-bold text-xs uppercase tracking-wider transition-colors no-underline shrink-0"
            >
              <span>{vehicle.galleryLabel || 'Innenraum'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onSelectVehicle?.(vehicle.name)}
              className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 h-11 lg:h-10 px-5 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>{vehicle.ctaLabel || 'Anfragen'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function FleetSection({ onSelectVehicle, adminPreview = false }) {
  const siteContent = useSiteContent();
  const { fleet } = siteContent;
  const vehicles = fleet.vehicles;
  const count = vehicles.length;
  const sectionRef = useRef(null);
  const touchStartX = useRef(null);
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const trackX = useTransform(smooth, [0, 1], ['0%', `-${((count - 1) / count) * 100}%`]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(count - 1, Math.max(0, Math.round(latest * (count - 1))));
    if (idx !== activeIndex) setActiveIndex(idx);
  });

  const goPrev = () => setMobileIndex((i) => (i - 1 + count) % count);
  const goNext = () => setMobileIndex((i) => (i + 1) % count);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const displayIndex = isDesktop ? activeIndex : mobileIndex;

  if (adminPreview) {
    return (
      <section
        id="flotte"
        ref={sectionRef}
        className="relative bg-[#172002] text-white border-y border-[#A09048]/30 py-14 sm:py-16"
      >
        <div className="max-w-[1360px] mx-auto w-full px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="flex items-end justify-between gap-4 border-b border-[#A09048]/30 pb-3">
            <h2 className="font-spartan font-extrabold uppercase text-2xl sm:text-3xl lg:text-4xl text-white leading-tight m-0">
              {fleet.headline}
            </h2>
            <span className="font-spartan font-extrabold text-xs sm:text-sm tracking-widest text-[#A09048] shrink-0">
              {count} Fahrzeuge
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {vehicles.map((vehicle) => (
              <article
                key={vehicle.id}
                className="bg-white text-[#384808] border border-[#A09048]/45 flex flex-col justify-between overflow-hidden shadow-lg"
              >
                <div>
                  <div className="relative h-52 bg-[#172002] overflow-hidden">
                    <img
                      src={resolveMediaUrl(vehicle.image)}
                      alt={vehicle.name}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(23,32,2,0.82) 0%, rgba(23,32,2,0.12) 55%, transparent 100%)',
                      }}
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#172002]/85 border border-[#A09048]/50 font-spartan font-bold text-[10px] uppercase tracking-[0.12em] text-[#F4F2E6]">
                      {vehicle.badge}
                    </span>
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                      <div>
                        <span className="block font-spartan font-bold text-[9px] uppercase tracking-[0.14em] text-[#A09048]">
                          {vehicle.priceNote || 'Ganzjähriger Festpreis'}
                        </span>
                        <span className="font-spartan font-extrabold text-xl text-white">
                          {vehicle.pricePerNight}{' '}
                          <span className="text-xs font-normal">
                            {vehicle.priceUnit || '/ Tag'}
                          </span>
                        </span>
                      </div>
                      <span className="px-2.5 py-1 bg-[#A09048] text-[#172002] font-spartan font-extrabold text-[10px] uppercase">
                        {vehicle.dogBadge || '0 € Hund'}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <span className="block font-spartan font-bold text-[11px] uppercase tracking-[0.12em] text-[#889028]">
                      {vehicle.subtitle}
                    </span>
                    <h3 className="font-spartan font-extrabold uppercase text-lg sm:text-xl text-[#384808] leading-snug m-0">
                      {vehicle.name}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-[#585828] leading-relaxed m-0">
                      {vehicle.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <span className="px-2.5 py-1 bg-[#F4F2E6] border border-[#A09048]/30 text-[11px] font-bold text-[#384808]">
                        {vehicle.license}
                      </span>
                      <span className="px-2.5 py-1 bg-[#F4F2E6] border border-[#A09048]/30 text-[11px] font-bold text-[#384808]">
                        {vehicle.sleeps}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="flotte"
      ref={sectionRef}
      className={`relative bg-[#172002] text-white border-y border-[#A09048]/30 ${
        reduced || !isDesktop ? 'py-14 sm:py-16 lg:py-20' : 'h-[420vh]'
      }`}
    >
      <div
        className={
          reduced || !isDesktop
            ? 'flex flex-col gap-5 sm:gap-6 overflow-hidden'
            : 'sticky top-0 h-[100svh] flex flex-col justify-center gap-3 sm:gap-5 lg:gap-6 py-4 lg:py-8 overflow-hidden'
        }
      >
        {/* ---- Top Controls Bar: Large Heading + Counter + Gold Progress ---- */}
        <div className="max-w-[1360px] mx-auto w-full px-4 sm:px-6 lg:px-10 shrink-0">
          <div className="flex items-end justify-between gap-3 sm:gap-4 mb-2 lg:mb-3">
            <h2 className="font-spartan font-extrabold uppercase text-2xl sm:text-3xl lg:text-5xl text-white leading-[0.98] tracking-tight">
              {fleet.headline}
            </h2>

            <span className="font-spartan font-extrabold text-xs sm:text-sm tracking-widest text-[#A09048] shrink-0 tabular-nums">
              {String(displayIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          </div>

          <div className="relative h-[2px] w-full bg-[#384808] overflow-hidden">
            {isDesktop && !reduced ? (
              <motion.div
                style={{ scaleX: smooth }}
                className="h-full bg-[#A09048] origin-left"
              />
            ) : (
              <motion.div
                animate={{ scaleX: (mobileIndex + 1) / count }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-[#A09048] origin-left"
              />
            )}
          </div>
        </div>

        {/* ---- Desktop: Scroll-Driven Horizontal Track | Mobile: Manual Slider with Arrows ---- */}
        {reduced ? (
          <div className="flex flex-col gap-8 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
            {vehicles.map((vehicle) => (
              <VehicleSlide
                key={vehicle.id}
                vehicle={vehicle}
                onSelectVehicle={onSelectVehicle}
              />
            ))}
          </div>
        ) : isDesktop ? (
          <div className="flex items-center overflow-hidden w-full min-h-0">
            <motion.div
              style={{ x: trackX, width: `${count * 100}%` }}
              className="flex will-change-transform"
            >
              {vehicles.map((vehicle) => (
                <div
                  key={vehicle.id}
                  className="w-screen shrink-0 px-4 sm:px-6 lg:px-10"
                >
                  <VehicleSlide vehicle={vehicle} onSelectVehicle={onSelectVehicle} />
                </div>
              ))}
            </motion.div>
          </div>
        ) : (
          <>
            <div
              className="w-full overflow-hidden"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <motion.div
                animate={{ x: `-${(mobileIndex / count) * 100}%` }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ width: `${count * 100}%` }}
                className="flex will-change-transform"
              >
                {vehicles.map((vehicle) => (
                  <div
                    key={vehicle.id}
                    style={{ width: `${100 / count}%` }}
                    className="shrink-0 px-4 sm:px-6 flex"
                  >
                    <VehicleSlide vehicle={vehicle} onSelectVehicle={onSelectVehicle} />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Mobile Manual Slider Controls: Prev / Dots / Next */}
            <div className="max-w-[1360px] mx-auto w-full px-4 sm:px-6 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Vorheriges Fahrzeug"
                className="w-11 h-11 inline-flex items-center justify-center bg-[#384808]/60 border border-[#A09048]/60 text-white hover:bg-[#A09048] hover:text-[#172002] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                {vehicles.map((vehicle, idx) => (
                  <button
                    key={vehicle.id}
                    type="button"
                    onClick={() => setMobileIndex(idx)}
                    aria-label={`${vehicle.name} anzeigen`}
                    className={`h-2 transition-all cursor-pointer ${
                      idx === mobileIndex
                        ? 'w-7 bg-[#A09048]'
                        : 'w-2 bg-[#384808] hover:bg-[#889028]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Nächstes Fahrzeug"
                className="w-11 h-11 inline-flex items-center justify-center bg-[#384808]/60 border border-[#A09048]/60 text-white hover:bg-[#A09048] hover:text-[#172002] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
