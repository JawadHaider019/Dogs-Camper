'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import {
  CalendarCheck,
  Car,
  Compass,
  HeartHandshake,
  Mail,
  Map,
  PackageCheck,
  PawPrint,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import { useSiteContent } from '@/components/SiteContentProvider';
import { resolveMediaUrl } from '@/lib/api';
import { SectionIntro } from '@/components/motion/SectionIntro';
import { CountUp } from '@/components/motion/CountUp';
import { EASE_CINE } from '@/components/motion/Cinematic';

const bulletIcons = {
  compass: Compass,
  paw: PawPrint,
  car: Car,
  package: PackageCheck,
  sparkles: Sparkles,
};

const statIcons = {
  years: CalendarCheck,
  vehicles: Car,
  customers: Users,
  dreams: Map,
};

export function AboutSection() {
  const siteContent = useSiteContent();
  const { aboutUs } = siteContent;
  const containerRef = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    restDelta: 0.001,
  });

  const photoClip = useTransform(
    smooth,
    [0.02, 0.2],
    ['inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)'],
  );
  const photoScale = useTransform(smooth, [0.05, 0.55], [1.18, 1]);
  const scrub = (val) => (reduced ? undefined : val);

  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-60px' },
          transition: { duration: 0.5, delay, ease: EASE_CINE },
        };

  return (
    <section
      id="ueber-uns"
      ref={containerRef}
      className="relative py-20 sm:py-28 lg:py-32 bg-[#F4F2E6]/65 border-b border-[#A09048]/25 overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <SectionIntro
            tag={aboutUs.tag}
            Icon={HeartHandshake}
            headline={aboutUs.headline}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* ---- LEFT COLUMN (7/12): 5 Story Chapters + Team Sign-off ---- */}
          <div className="lg:col-span-7 space-y-6">
            {aboutUs.chapters.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                {...reveal(idx * 0.04)}
                className={`relative overflow-hidden border border-[#A09048]/35 p-7 sm:p-8 ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-[#F4F2E6]'
                }`}
              >
                {/* Hollow / Outlined Watermark Number in Bottom-Right Behind Content */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-4 right-4 z-0 font-spartan font-extrabold text-[7rem] sm:text-[8.5rem] leading-none tracking-tighter"
                  style={{
                    color: 'transparent',
                    WebkitTextStroke: '1.5px rgba(160, 144, 72, 0.35)',
                  }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div className="relative z-10 space-y-4">
                  <h3 className="font-spartan font-extrabold uppercase text-xl sm:text-2xl text-[#384808] leading-tight">
                    {chapter.title}
                  </h3>

                  {chapter.lead && (
                    <p className="font-body text-sm sm:text-base font-bold text-[#384808]">
                      {chapter.lead}
                    </p>
                  )}

                  {chapter.paragraphs?.map((p) => (
                    <p
                      key={p}
                      className="font-body text-sm sm:text-base text-[#585828] leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}

                  {chapter.bullets && (
                    <ul className="space-y-2.5 m-0 p-0 list-none pt-1">
                      {chapter.bullets.map((b) => {
                        const BIcon = bulletIcons[b.icon] ?? PawPrint;
                        return (
                          <li
                            key={b.text}
                            className="flex items-start gap-3 font-body text-sm sm:text-base text-[#384808]"
                          >
                            <span className="w-7 h-7 bg-[#384808] text-[#A09048] flex items-center justify-center shrink-0 mt-0.5">
                              <BIcon className="w-3.5 h-3.5" />
                            </span>
                            <span className="leading-relaxed">{b.text}</span>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {chapter.closing && (
                    <p className="font-body text-sm sm:text-base font-semibold text-[#384808] pt-3 border-t border-[#A09048]/25">
                      {chapter.closing}
                    </p>
                  )}
                </div>
              </motion.article>
            ))}

            {/* Booking & Team Sign-off Card */}
            <motion.div
              {...reveal(0.2)}
              className="bg-[#384808] text-white border border-[#A09048]/50 p-7 sm:p-9 space-y-5"
            >
              <h3 className="font-spartan font-extrabold uppercase text-xl sm:text-2xl text-white leading-tight">
                {aboutUs.booking.heading}
              </h3>

              <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
                <a
                  href={`mailto:${aboutUs.booking.email}`}
                  className="group inline-flex items-center gap-2 px-3.5 py-2 bg-[#172002]/70 border border-[#A09048]/40 text-[#F4F2E6] hover:bg-[#A09048] hover:text-[#172002] transition-colors no-underline"
                >
                  <Mail className="w-3.5 h-3.5 text-[#A09048] group-hover:text-[#172002] transition-colors" />
                  <span>{aboutUs.booking.email}</span>
                </a>
                <a
                  href={aboutUs.booking.phoneHref}
                  className="group inline-flex items-center gap-2 px-3.5 py-2 bg-[#172002]/70 border border-[#A09048]/40 text-[#F4F2E6] hover:bg-[#A09048] hover:text-[#172002] transition-colors no-underline"
                >
                  <Phone className="w-3.5 h-3.5 text-[#A09048] group-hover:text-[#172002] transition-colors" />
                  <span>{aboutUs.booking.phone}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-[#A09048]/30 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-body text-xs text-[#F4F2E6]/80 m-0">
                    {aboutUs.booking.greeting} • {aboutUs.booking.teamLabel}
                  </p>
                  <p className="font-spartan font-extrabold text-base text-[#A09048] m-0 mt-0.5">
                    {aboutUs.booking.names}
                  </p>
                </div>
                <PawPrint className="w-6 h-6 text-[#A09048]" aria-hidden="true" />
              </div>
            </motion.div>
          </div>

          {/* ---- RIGHT COLUMN (5/12, Sticky): Portrait Photo + 2x2 CountUp KPI Grid ---- */}
          <div className="lg:col-span-5 lg:sticky lg:top-6 space-y-5">
            {/* Portrait Photo with Scrubbed Curtain Reveal */}
            <motion.div
              style={{ clipPath: scrub(photoClip) }}
              className="overflow-hidden border border-[#A09048]/40 bg-[#172002] shadow-[0_28px_70px_-24px_rgba(23,32,2,0.35)]"
            >
              <motion.img
                style={{ scale: scrub(photoScale) }}
                src={resolveMediaUrl(aboutUs.image)}
                alt={aboutUs.imageAlt}
                className="w-full aspect-[4/3] sm:aspect-[4/5] object-cover will-change-transform"
              />
            </motion.div>

            {/* 2x2 Animated Counter Grid */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
              {aboutUs.stats.map((stat) => {
                const SIcon = statIcons[stat.id] ?? PawPrint;
                return (
                  <div
                    key={stat.id}
                    className="bg-[#172002] text-white border border-[#A09048]/40 p-5 flex items-start gap-3.5"
                  >
                    <span className="w-10 h-10 bg-[#384808] border border-[#A09048]/40 text-[#A09048] flex items-center justify-center shrink-0">
                      <SIcon className="w-5 h-5" />
                    </span>
                    <div>
                      <div className="font-spartan font-extrabold text-2xl sm:text-3xl text-[#A09048] leading-none mb-1">
                        <CountUp value={stat.value} once={false} />
                      </div>
                      <div className="font-body text-xs sm:text-sm text-[#F4F2E6]/90 font-medium leading-snug">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
