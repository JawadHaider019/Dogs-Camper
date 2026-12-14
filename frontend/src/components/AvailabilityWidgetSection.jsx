'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { EASE_CINE } from '@/components/motion/Cinematic';
import { RENTAL_OVERVIEW_WIDGET_URL } from '@/data/pages';
import { useSiteContent } from '@/components/SiteContentProvider';

export function AvailabilityWidgetSection() {
  const reduced = useReducedMotion();
  const { availability } = useSiteContent();
  const widgetUrl = availability?.widgetUrl || RENTAL_OVERVIEW_WIDGET_URL;

  return (
    <section
      id="verfuegbarkeit"
      className="relative py-20 sm:py-28 bg-white border-b border-[#A09048]/25 overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 20 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: EASE_CINE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#F4F2E6] border border-[#A09048]/45 font-spartan font-bold text-[11px] uppercase tracking-[0.14em] text-[#384808] mb-2">
              <CalendarDays className="w-3.5 h-3.5 text-[#889028]" />
              <span>{availability?.tag || 'Verfügbarkeit'}</span>
            </div>
            <h2 className="font-spartan font-extrabold uppercase text-3xl sm:text-4xl lg:text-5xl text-[#384808] leading-[0.98] tracking-tight">
              {availability?.headline || 'Gesamtübersicht Verfügbarkeit Dog-Camper'}
            </h2>
          </div>
        </motion.div>

        {/* Embedded Live Availability Iframe */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_CINE }}
          className="bg-[#F4F2E6] border border-[#A09048]/40 p-2 sm:p-3 shadow-[0_28px_70px_-28px_rgba(23,32,2,0.22)]"
        >
          <iframe
            src={widgetUrl}
            title="Fahrzeug finden — Gesamtübersicht Verfügbarkeit Dog-Camper"
            loading="lazy"
            scrolling="no"
            className="w-full h-[1850px] sm:h-[1250px] lg:h-[1050px] border-0 bg-white block"
          />
        </motion.div>

        {/* Bottom CTA Button routing to internal /verfuegbarkeitskalender */}
        <div className="mt-8 flex justify-center">
          <Link
            href={availability?.ctaHref || '/verfuegbarkeitskalender'}
            title="Verfügbarkeitskalender"
            className="inline-flex items-center gap-3 h-12 px-6 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs sm:text-sm uppercase tracking-[0.1em] border border-[#A09048]/40 transition-colors no-underline"
          >
            <span>{availability?.ctaLabel || 'Verfügbarkeitskalender aller Fahrzeuge'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
