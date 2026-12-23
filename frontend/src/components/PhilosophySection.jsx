'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import {
  Award,
  Backpack,
  Car,
  Clock,
  Compass,
  FileEdit,
  HeartHandshake,
  Mail,
  MapPin,
  PackageCheck,
  PawPrint,
  Phone,
  ShieldCheck,
  Snowflake,
  Sparkles,
} from 'lucide-react';
import { EASE_CINE } from '@/components/motion/Cinematic';
import { RevealText } from '@/components/motion/RevealText';
import { useIsDesktop } from '@/lib/useMediaQuery';
import { useSiteContent } from '@/components/SiteContentProvider';
import { resolveMediaUrl } from '@/lib/api';

const regionCities = [
  'Düsseldorf',
  'Mönchengladbach',
  'Viersen',
  'Krefeld',
  'Nettetal',
  'Neuss',
  'Köln',
  'Leverkusen',
  'Aachen',
];

const sixPoints = [
  {
    Icon: MapPin,
    title: 'In Ihrer Nähe in NRW',
    desc: 'Ihre persönliche Wohnmobilvermietung am Niederrhein',
  },
  {
    Icon: Clock,
    title: 'Flexibilität',
    desc: 'Flexibilität bei den Übergabenzeiten, Ausstattung, Erreichbarkeit',
  },
  {
    Icon: PackageCheck,
    title: 'Komplett ausgestattet',
    desc: 'Die Fahrzeuge sind komplett ausgestattet.',
  },
  {
    Icon: Car,
    title: 'Viele Fahrzeugtypen',
    desc: 'Wir bieten nicht nur Kastenwägen an. Bei uns findest Du auch Wohnwagen und kleine Vans.',
  },
  {
    Icon: Award,
    title: 'Erfahrung',
    desc: 'Profitiere von unserer langjährigen Erfahrung in der Vermietung ( seit 2015 )',
  },
  {
    Icon: Compass,
    title: 'Einzigartiger Ort',
    desc: 'Der besondere Ort wo wir sitzen und Euch den Wagen übergeben.',
  },
];

export function PhilosophySection({ adminPreview = false, onEditPart } = {}) {
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const { welcome, resale, company } = useSiteContent();

  const regionCitiesList = String(welcome.regionCitiesText || '')
    .split(/[\n,]+/)
    .map((c) => c.trim())
    .filter(Boolean);
  const citiesToRender = regionCitiesList.length > 0 ? regionCitiesList : regionCities;

  const nrwPoints = [
    { Icon: MapPin, title: welcome.nrwPoint1Title || sixPoints[0].title, desc: welcome.nrwPoint1Desc || sixPoints[0].desc },
    { Icon: Clock, title: welcome.nrwPoint2Title || sixPoints[1].title, desc: welcome.nrwPoint2Desc || sixPoints[1].desc },
    { Icon: PackageCheck, title: welcome.nrwPoint3Title || sixPoints[2].title, desc: welcome.nrwPoint3Desc || sixPoints[2].desc },
    { Icon: Car, title: welcome.nrwPoint4Title || sixPoints[3].title, desc: welcome.nrwPoint4Desc || sixPoints[3].desc },
    { Icon: Award, title: welcome.nrwPoint5Title || sixPoints[4].title, desc: welcome.nrwPoint5Desc || sixPoints[4].desc },
    { Icon: Compass, title: welcome.nrwPoint6Title || sixPoints[5].title, desc: welcome.nrwPoint6Desc || sixPoints[5].desc },
  ];

  const renderPartEditButton = (partId, label) => {
    if (!adminPreview || !onEditPart) return null;
    return (
      <div className="pointer-events-auto absolute top-4 right-4 z-30">
        <button
          type="button"
          onClick={() => onEditPart(partId)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#242E05]/95 hover:bg-[#384808] text-white border border-[#A09048] shadow-2xl backdrop-blur-md font-spartan font-extrabold text-xs uppercase tracking-wider transition-all hover:scale-105 cursor-pointer"
        >
          <span className="w-5 h-5 rounded-full bg-[#889028] text-white flex items-center justify-center shrink-0">
            <FileEdit className="w-3 h-3" />
          </span>
          <span>{label}</span>
        </button>
      </div>
    );
  };

  // Sequence 1 refs & scroll-scrubbed parallax
  const seq1Ref = useRef(null);
  const { scrollYProgress: s1 } = useScroll({
    target: seq1Ref,
    offset: ['start end', 'end start'],
  });
  const s1Smooth = useSpring(s1, { stiffness: 75, damping: 24, restDelta: 0.001 });
  const frame1Y = useTransform(s1Smooth, [0, 1], [18, -14]);
  const frame2Y = useTransform(s1Smooth, [0, 1], [-8, 10]);
  const frameScale = useTransform(s1Smooth, [0.08, 0.55], [1.18, 1]);
  const frameClip = useTransform(
    s1Smooth,
    [0.05, 0.34],
    ['inset(14% 0% 14% 0%)', 'inset(0% 0% 0% 0%)'],
  );

  // Sequence 3 refs & station curtain reveal
  const seq3Ref = useRef(null);
  const { scrollYProgress: s3 } = useScroll({
    target: seq3Ref,
    offset: ['start end', 'end start'],
  });
  const s3Smooth = useSpring(s3, { stiffness: 80, damping: 24, restDelta: 0.001 });
  const stationClip = useTransform(
    s3Smooth,
    [0.08, 0.42],
    ['inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)'],
  );
  const stationScale = useTransform(s3Smooth, [0.08, 0.55], [1.2, 1]);

  const scrub = (val) => (reduced ? undefined : val);

  // Counter-drifting frames need two columns to drift against. Stacked on
  // a phone they just shift the images out of their captions, so the
  // parallax is a desktop layer; the clip reveal below carries the motion.
  const parallax = (val) => (reduced || !isDesktop ? undefined : val);

  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-60px' },
          transition: { duration: 0.6, delay, ease: EASE_CINE },
        };

  return (
    <section id="philosophie" className="relative bg-white overflow-x-clip">
      {/* =====================================================================
          SEQUENCE 1: Sticky Dual-Track Parallax (Welcome + Fahrzeugverkauf / Fellnasenposing)
         ===================================================================== */}
      <div
        ref={seq1Ref}
        className="relative max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20"
      >
        {renderPartEditButton('philosophy_part1', 'Teil 1: Willkommen bearbeiten')}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Welcome & Core Value */}
          <div className="lg:col-span-7 space-y-10">
            <motion.div {...reveal(0)}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#F4F2E6] border border-[#A09048]/45 font-spartan font-bold text-[11px] uppercase tracking-[0.14em] text-[#384808] mb-3">
                <PawPrint className="w-3.5 h-3.5 text-[#889028]" />
                <span>{welcome.tag}</span>
              </div>

              <p className="font-spartan font-bold text-xs sm:text-sm uppercase tracking-[0.1em] text-[#889028] mb-3">
                {welcome.subheadline}
              </p>

              <RevealText
                as="h2"
                text={welcome.headline}
                className="font-spartan font-extrabold uppercase text-3xl sm:text-5xl text-[#384808] leading-[0.98] tracking-tight mb-6"
              />

              <motion.div
                initial={reduced ? undefined : { scaleX: 0 }}
                whileInView={reduced ? undefined : { scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EASE_CINE }}
                className="h-[2px] w-28 bg-gradient-to-r from-[#A09048] to-transparent origin-left mb-6"
              />

              <div className="space-y-4 font-body text-base sm:text-lg text-[#585828] leading-relaxed max-w-2xl">
                <p>{welcome.p1}</p>
                <p>{welcome.p2}</p>
              </div>
            </motion.div>

            {/* 3 Pillars with gold hover wipe */}
            <motion.div
              {...reveal(0.08)}
              className="bg-[#F4F2E6] border border-[#A09048]/35 p-6 sm:p-8 space-y-5"
            >
              <h3 className="font-spartan font-extrabold uppercase text-lg sm:text-xl text-[#384808] tracking-tight">
                {welcome.pillarsHeading}
              </h3>

              <div className="grid grid-cols-1 gap-3">
                {[
                  {
                    Icon: PawPrint,
                    text: welcome.pillar1,
                  },
                  {
                    Icon: Snowflake,
                    text: welcome.pillar2,
                  },
                  {
                    Icon: Backpack,
                    text: welcome.pillar3,
                  },
                ].map(({ Icon, text }, idx) => (
                  <div
                    key={idx}
                    className="group relative overflow-hidden flex items-center gap-4 bg-white border border-[#A09048]/25 px-4 py-3.5 transition-colors hover:border-[#A09048]"
                  >
                    <span className="relative z-10 w-9 h-9 bg-[#384808] group-hover:bg-[#A09048] text-[#A09048] group-hover:text-[#172002] flex items-center justify-center shrink-0 transition-colors duration-300">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="relative z-10 font-body text-sm sm:text-base font-medium text-[#384808]">
                      {text}
                    </span>
                  </div>
                ))}
              </div>

              <p className="font-body text-sm sm:text-base font-semibold text-[#384808] pt-3 border-t border-[#A09048]/25">
                {welcome.pillarsClosing}
              </p>
            </motion.div>
          </div>

          {/* Right: Sticky Counter-Drifting Bento Frames (Fahrzeugverkauf + Fellnasenposing) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            <motion.figure style={{ y: parallax(frame1Y) }} className="m-0 group">
              <div className="flex items-center gap-3 mb-2">
                <span className="h-px flex-1 bg-[#A09048]/45" />
                <figcaption className="font-spartan font-extrabold uppercase text-xs tracking-[0.14em] text-[#384808]">
                  {welcome.verkaufLabel || 'Fahrzeugverkauf'}
                </figcaption>
                <span className="h-px flex-1 bg-[#A09048]/45" />
              </div>
              <motion.div
                style={{ clipPath: scrub(frameClip) }}
                className="overflow-hidden border border-[#A09048]/40 bg-[#172002] shadow-[0_28px_70px_-24px_rgba(23,32,2,0.35)]"
              >
                <motion.img
                  style={{ scale: scrub(frameScale) }}
                  src={resolveMediaUrl(welcome.verkaufImage || '/images/live/fahrzeugverkauf.webp')}
                  alt="Dog-Camper Fahrzeugverkauf"
                  className="w-full aspect-[16/10] object-cover will-change-transform transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            </motion.figure>

            <motion.figure style={{ y: parallax(frame2Y) }} className="m-0 group">
              <div className="flex items-center gap-3 mb-2">
                <span className="h-px flex-1 bg-[#A09048]/45" />
                <figcaption className="font-spartan font-extrabold uppercase text-xs tracking-[0.14em] text-[#384808]">
                  {welcome.fellnasenLabel || 'Fellnasenposing'}
                </figcaption>
                <span className="h-px flex-1 bg-[#A09048]/45" />
              </div>
              <motion.div
                style={{ clipPath: scrub(frameClip) }}
                className="overflow-hidden border border-[#A09048]/40 bg-[#172002] shadow-[0_28px_70px_-24px_rgba(23,32,2,0.35)]"
              >
                <motion.img
                  style={{ scale: scrub(frameScale) }}
                  src={resolveMediaUrl(welcome.fellnasenImage || '/images/live/fellnasenposing.webp')}
                  alt="Fellnasenposing im Dog-Camper"
                  className="w-full aspect-[16/10] object-cover object-top will-change-transform transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            </motion.figure>
          </div>
        </div>
      </div>

      {/* =====================================================================
          SEQUENCE 2: #172002 Bento Stage (Neu ab 2027 & Crossover Reisen)
         ===================================================================== */}
      <div className="relative py-20 sm:py-24 bg-[#172002] text-white border-y border-[#A09048]/30 overflow-hidden">
        {renderPartEditButton('philosophy_part2', 'Teil 2: 2027-Modelle bearbeiten')}
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Left Bento Card: Neu ab 2027 + Action Cross Image with Overlay Copy */}
            <motion.a
              href="/fahrzeugvorstellung#action-cross"
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.65, delay: 0, ease: EASE_CINE }}
              whileHover={reduced ? undefined : { y: -6 }}
              className="lg:col-span-6 relative min-h-[360px] sm:min-h-[440px] lg:min-h-[520px] bg-[#172002] border border-[#A09048]/40 flex flex-col justify-end overflow-hidden group shadow-[0_30px_80px_rgba(0,0,0,0.5)] transition-colors duration-300 hover:border-[#A09048] no-underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A09048] focus-visible:ring-offset-2 focus-visible:ring-offset-[#172002]"
            >
              <motion.div
                initial={reduced ? false : { scale: 1.15 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 1.0, delay: 0.05, ease: EASE_CINE }}
                className="absolute inset-0 w-full h-full will-change-transform"
              >
                <img
                  src={resolveMediaUrl(welcome.actionCrossImage || '/images/live/action-cross.webp')}
                  alt="Dog-Camper Action Cross am See"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(23,32,2,0.78) 0%, rgba(23,32,2,0.36) 38%, rgba(23,32,2,0) 68%)',
                }}
              />
              <motion.span
                initial={reduced ? false : { opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, delay: 0.2, ease: EASE_CINE }}
                className="absolute top-5 left-5 z-10 px-3.5 py-1 bg-[#A09048] text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-[0.14em]"
              >
                {welcome.neu2027Badge || 'Neu ab 2027'}
              </motion.span>
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.6, delay: 0.22, ease: EASE_CINE }}
                className="relative z-10 p-7 sm:p-9"
              >
                <span className="inline-block font-spartan font-extrabold text-xs uppercase tracking-[0.14em] text-white mb-2">
                  {welcome.neu2027Label || 'Neu ab 2027 :'}
                </span>
                <p className="font-body text-sm sm:text-base text-[#F4F2E6]/95 leading-relaxed">
                  {welcome.neu2027Text}
                </p>
              </motion.div>
              {!reduced && (
                <motion.div
                  initial={{ scaleY: 1 }}
                  whileInView={{ scaleY: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.8, delay: 0.05, ease: EASE_CINE }}
                  className="absolute inset-0 bg-[#172002] origin-top pointer-events-none z-20"
                />
              )}
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#A09048] transition-all duration-500 group-hover:w-full z-30" />
            </motion.a>

            {/* Right Bento Card: Auch in 2027 + Crossover Reisen Image with Overlay Copy */}
            <motion.a
              href="/fahrzeugvorstellung#crossover"
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.65, delay: 0.12, ease: EASE_CINE }}
              whileHover={reduced ? undefined : { y: -6 }}
              className="lg:col-span-6 relative min-h-[360px] sm:min-h-[440px] lg:min-h-[520px] bg-[#172002] border border-[#A09048]/40 flex flex-col justify-end overflow-hidden group shadow-[0_30px_80px_rgba(0,0,0,0.5)] transition-colors duration-300 hover:border-[#A09048] no-underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A09048] focus-visible:ring-offset-2 focus-visible:ring-offset-[#172002]"
            >
              <motion.div
                initial={reduced ? false : { scale: 1.15 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 1.0, delay: 0.17, ease: EASE_CINE }}
                className="absolute inset-0 w-full h-full will-change-transform"
              >
                <img
                  src={resolveMediaUrl(welcome.crossoverImage || '/images/live/crossover.webp')}
                  alt="Crossover Reisen"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(23,32,2,0.78) 0%, rgba(23,32,2,0.36) 38%, rgba(23,32,2,0) 68%)',
                }}
              />
              <motion.span
                initial={reduced ? false : { opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, delay: 0.32, ease: EASE_CINE }}
                className="absolute top-5 left-5 z-10 px-3.5 py-1 bg-[#384808] border border-[#A09048]/60 text-[#F4F2E6] font-spartan font-extrabold text-xs uppercase tracking-[0.14em]"
              >
                {welcome.crossover2027Badge || 'Crossover Reisen'}
              </motion.span>
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.6, delay: 0.34, ease: EASE_CINE }}
                className="relative z-10 p-7 sm:p-9"
              >
                <span className="inline-block font-spartan font-extrabold text-xs uppercase tracking-[0.14em] text-white mb-2">
                  {welcome.crossover2027Label || 'Auch in 2027 :'}
                </span>
                <p className="font-body text-sm sm:text-base text-[#F4F2E6]/95 leading-relaxed">
                  {welcome.crossover2027Text}
                </p>
              </motion.div>
              {!reduced && (
                <motion.div
                  initial={{ scaleY: 1 }}
                  whileInView={{ scaleY: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.8, delay: 0.17, ease: EASE_CINE }}
                  className="absolute inset-0 bg-[#172002] origin-top pointer-events-none z-20"
                />
              )}
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#A09048] transition-all duration-500 group-hover:w-full z-30" />
            </motion.a>
          </div>
        </div>
      </div>

      {/* =====================================================================
          SEQUENCE 3: Niederrhein, Das zeichnet aus, Station Curtain, Abverkauf & 6-Point Grid
         ===================================================================== */}
      <div
        id="warum"
        ref={seq3Ref}
        className="relative max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20"
      >
        {renderPartEditButton('philosophy_part3', 'Teil 3: Region & Abverkauf bearbeiten')}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-8">
          {/* Left: Region + Das zeichnet aus + Booking Strip */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div
              {...reveal(0)}
              className="bg-[#F4F2E6] border border-[#A09048]/35 p-7 sm:p-8 space-y-4"
            >
              <div className="inline-flex items-center gap-2 text-xs font-spartan font-bold uppercase tracking-[0.14em] text-[#889028]">
                <MapPin className="w-4 h-4" />
                <span>{welcome.regionTag}</span>
              </div>
              <h3 className="font-spartan font-extrabold uppercase text-2xl sm:text-3xl text-[#384808] leading-tight">
                {welcome.regionHeadline}
              </h3>
              <div className="flex flex-wrap gap-2">
                {citiesToRender.map((city) => (
                  <span
                    key={city}
                    className="px-3 py-1 bg-white border border-[#A09048]/30 text-xs font-spartan font-bold text-[#384808] transition-colors hover:bg-[#384808] hover:text-white"
                  >
                    {city}
                  </span>
                ))}
              </div>
              <p className="font-body text-sm sm:text-base text-[#585828]">
                {welcome.regionDesc}
              </p>
            </motion.div>

            <motion.div
              {...reveal(0.06)}
              className="bg-white border border-[#A09048]/30 p-7 sm:p-8 flex flex-col gap-6"
            >
              <div className="space-y-4">
                <h3 className="font-spartan font-extrabold uppercase text-xl sm:text-2xl text-[#384808]">
                  {welcome.highlightsHeadline}
                </h3>
                <ul className="space-y-3 m-0 p-0 list-none font-body text-sm sm:text-base text-[#384808]">
                  <li className="flex items-center gap-3">
                    <PawPrint className="w-4 h-4 text-[#889028] shrink-0" />
                    <span>{welcome.highlight1}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Sparkles className="w-4 h-4 text-[#889028] shrink-0" />
                    <span>{welcome.highlight2}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <HeartHandshake className="w-4 h-4 text-[#889028] shrink-0" />
                    <span>{welcome.highlight3}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Car className="w-4 h-4 text-[#A09048] shrink-0" />
                    <span>{welcome.highlight4}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <ShieldCheck className="w-4 h-4 text-[#A09048] shrink-0" />
                    <span>{welcome.highlight5}</span>
                  </li>
                </ul>
              </div>

              <div className="pt-5 border-t border-[#F4F2E6] space-y-3">
                <h4 className="font-spartan font-extrabold text-base sm:text-lg text-[#384808]">
                  {welcome.ctaHeadline}
                </h4>
                <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
                  <a
                    href={`mailto:${company.email}`}
                    className="group inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F4F2E6] border border-[#A09048]/35 text-[#384808] hover:bg-[#384808] hover:text-white transition-colors no-underline"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#A09048] group-hover:text-white transition-colors" />
                    <span>E-Mail: {company.email}</span>
                  </a>
                  <a
                    href={company.phoneHref}
                    className="group inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F4F2E6] border border-[#A09048]/35 text-[#384808] hover:bg-[#384808] hover:text-white transition-colors no-underline"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#A09048] group-hover:text-white transition-colors" />
                    <span>Telefon: {company.phoneDisplay}</span>
                  </a>
                </div>
                <p className="font-spartan font-bold text-xs uppercase tracking-[0.14em] text-[#889028]">
                  {welcome.ctaClosing}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right: Single Full-Height Dog-Camper-Station Image with Abverkauf Overlay */}
          <div className="lg:col-span-5 flex flex-col">
            <motion.figure
              style={{ clipPath: scrub(stationClip) }}
              id="abverkauf"
              className="m-0 group relative aspect-[3/5] max-h-[78svh] sm:aspect-auto sm:max-h-none sm:flex-1 sm:min-h-[420px] overflow-hidden border border-[#A09048]/45 bg-[#172002] flex flex-col justify-end shadow-[0_28px_70px_-24px_rgba(23,32,2,0.4)]"
            >
              <motion.img
                style={{ scale: scrub(stationScale) }}
                src={resolveMediaUrl(resale?.image || '/images/live/station.webp')}
                alt="Dog-Camper-Station in Niederkrüchten"
                className="absolute inset-0 w-full h-full object-cover will-change-transform transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(23,32,2,0.80) 0%, rgba(23,32,2,0.38) 38%, rgba(23,32,2,0) 68%)',
                }}
              />
              <div className="cine-sweep" aria-hidden="true" />

              <figcaption className="absolute top-5 left-5 z-10 px-3.5 py-1 bg-[#172002]/80 backdrop-blur-md border border-[#A09048]/50 font-spartan font-extrabold uppercase text-xs tracking-[0.14em] text-[#F4F2E6]">
                {resale.badge || 'Dog-Camper-Station'}
              </figcaption>

              <div className="relative z-10 p-7 sm:p-8 space-y-3">
                <h3 className="font-spartan font-extrabold uppercase text-xl sm:text-2xl text-white leading-tight">
                  {resale.headline}
                </h3>
                <p className="font-body text-sm sm:text-base text-[#F4F2E6]/95 leading-relaxed">
                  {resale.desc}
                </p>
                <p className="font-body text-sm sm:text-base text-[#F4F2E6]/90 leading-relaxed">
                  {resale.desc2}
                </p>
              </div>
            </motion.figure>
          </div>
        </div>

        {/* ---- 6-Point Staggered Grid (3x2) with Content-Matched Icons ---- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {nrwPoints.map(({ Icon, title, desc }, idx) => (
            <motion.div
              key={idx}
              initial={reduced ? undefined : { opacity: 0, y: 28, scale: 0.97 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_CINE }}
              className="group bg-[#F4F2E6] border border-[#A09048]/35 p-6 sm:p-7 flex items-start gap-4 transition-all duration-300 hover:bg-[#384808] hover:border-[#A09048] hover:-translate-y-1"
            >
              <span className="w-10 h-10 bg-[#384808] group-hover:bg-[#A09048] text-[#A09048] group-hover:text-[#172002] flex items-center justify-center shrink-0 transition-colors">
                <Icon className="w-5 h-5" />
              </span>
              <div>
                <h4 className="font-spartan font-extrabold text-lg text-[#384808] group-hover:text-white transition-colors mb-1">
                  {title}
                </h4>
                <p className="font-body text-sm text-[#585828] group-hover:text-[#F4F2E6]/85 transition-colors leading-relaxed">
                  {desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
