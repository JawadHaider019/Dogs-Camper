'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { BookOpen, Calendar, CalendarDays, Car, ChevronRight, Euro, PawPrint } from 'lucide-react';

/* Icons a SERVER component may ask for, by name. A server component cannot
   pass the component itself: functions are not serialisable across that
   boundary. */
const ICONS_BY_NAME = {
  book: BookOpen,
  calendar: Calendar,
  calendarDays: CalendarDays,
  car: Car,
  euro: Euro,
  paw: PawPrint,
};
import { EASE_CINE } from '@/components/motion/Cinematic';
import { resolveMediaUrl } from '@/lib/api';

export function SubpageHeader({
  badge,
  Icon,
  iconName,
  title,
  subtitle,
  currentLabel,
  bgImage = '/images/hero-poster.webp',
  quickLinks = [],
  adminPreview = false,
}) {
  const reduced = useReducedMotion();
  const ResolvedIcon = Icon || (iconName ? ICONS_BY_NAME[iconName] : null);

  return (
    <section
      id="top"
      className={`relative bg-[#172002] text-white ${
        adminPreview ? 'pt-12 sm:pt-14' : 'pt-32 sm:pt-36'
      } pb-14 sm:pb-16 border-b border-[#A09048]/35 overflow-hidden cine-grain cine-grain-light`}
    >
      {bgImage && (
        <>
          <img
            src={resolveMediaUrl(bgImage)}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(23,32,2,0.82) 0%, rgba(23,32,2,0.68) 55%, rgba(23,32,2,0.92) 100%)',
            }}
          />
        </>
      )}
      <div className="relative z-[2] max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-spartan font-bold uppercase tracking-[0.12em] text-[#F4F2E6]/70 mb-5"
        >
          <Link href="/" className="hover:text-[#A09048] transition-colors no-underline text-[#F4F2E6]/70">
            Startseite
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#A09048]" />
          <span className="text-[#A09048]">{currentLabel}</span>
        </nav>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_CINE }}
          className="max-w-4xl"
        >
          {badge && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#384808] border border-[#A09048]/50 font-spartan font-bold text-[11px] uppercase tracking-[0.14em] text-[#A09048] mb-4">
              {ResolvedIcon && <ResolvedIcon className="w-3.5 h-3.5" />}
              <span>{badge}</span>
            </div>
          )}

          <h1 className="font-spartan font-extrabold uppercase text-3xl sm:text-5xl lg:text-6xl text-white leading-[0.98] tracking-tight mb-4">
            {title}
          </h1>

          {subtitle && (
            <p className="font-body text-base sm:text-lg text-[#F4F2E6]/85 leading-relaxed max-w-2xl m-0">
              {subtitle}
            </p>
          )}
        </motion.div>

        {quickLinks.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {quickLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 bg-[#384808]/60 hover:bg-[#A09048] border border-[#A09048]/40 text-[#F4F2E6] hover:text-[#172002] font-spartan font-bold text-xs uppercase tracking-[0.1em] transition-colors no-underline"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
