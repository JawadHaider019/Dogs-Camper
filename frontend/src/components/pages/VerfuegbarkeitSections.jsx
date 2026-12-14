'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CalendarDays, PawPrint, ShieldCheck } from 'lucide-react';
import { SubpageHeader } from '@/components/SubpageHeader';
import { EASE_CINE } from '@/components/motion/Cinematic';
import { RENTAL_OVERVIEW_WIDGET_URL } from '@/data/pages';
import { useSiteContent, useVehiclePages } from '@/components/SiteContentProvider';
import { AdminEditPill } from '@/components/pages/AdminEditPill';

export function VerfuegbarkeitSections({ onOpenInquiry, adminPreview = false, onEditSection } = {}) {
  const reduced = useReducedMotion();
  const vehicles = useVehiclePages();
  const siteContent = useSiteContent();
  const cal = siteContent.pages?.calendar || {};
  const overviewUrl = siteContent.availability?.widgetUrl || RENTAL_OVERVIEW_WIDGET_URL;
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleVehicles =
    activeFilter === 'all'
      ? vehicles
      : vehicles.filter((v) => v.id === activeFilter);

  return (
    <>
      <div className="relative">
        {adminPreview && onEditSection && (
          <AdminEditPill
            label="Kopfbereich bearbeiten"
            onClick={() => onEditSection('cal_header')}
          />
        )}
        <SubpageHeader
          adminPreview={adminPreview}
          badge={cal.badge || 'Verfügbarkeit'}
          Icon={CalendarDays}
          currentLabel="Verfügbarkeitskalender"
          bgImage={cal.image || '/images/fleet-einzelbetten-1.webp'}
          title={cal.title || 'Verfügbarkeitskalender aller Fahrzeuge'}
          subtitle={
            cal.subtitle ||
            'Prüft freie Reisezeiträume in der Gesamtübersicht oder direkt im Kalender Eures gewünschten Dog-Campers — Hunde reisen bei uns immer kostenlos mit.'
          }
          quickLinks={[
            { label: 'Gesamtübersicht', href: '#gesamtuebersicht' },
            ...vehicles.map((v) => ({
              label: v.shortTitle,
              href: `#kalender-${v.id}`,
            })),
          ]}
        />
      </div>

      {/* Gesamtübersicht Rental Widget */}
      <section
        id="gesamtuebersicht"
        className="relative py-14 sm:py-20 bg-[#F4F2E6]/55 border-b border-[#A09048]/25"
      >
        {adminPreview && onEditSection && (
          <AdminEditPill
            label="Gesamtübersicht & Iframe bearbeiten"
            onClick={() => onEditSection('cal_overview')}
          />
        )}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-block font-spartan font-bold text-xs uppercase tracking-[0.14em] text-[#889028] mb-1.5">
                {cal.overviewTag || 'Live-Suche'}
              </span>
              <h2 className="font-spartan font-extrabold uppercase text-2xl sm:text-4xl text-[#384808] leading-tight m-0">
                {cal.overviewHeadline || 'Gesamtübersicht Verfügbarkeit Dog-Camper'}
              </h2>
            </div>
            <Link
              href="/fahrzeugvorstellung"
              className="inline-flex items-center gap-2 font-spartan font-extrabold text-xs uppercase tracking-[0.12em] text-[#384808] hover:text-[#889028] transition-colors no-underline shrink-0"
            >
              <span>Zur Fahrzeugvorstellung</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white border border-[#A09048]/40 p-2 sm:p-3 shadow-[0_24px_60px_-28px_rgba(23,32,2,0.2)]">
            {adminPreview ? (
              <div className="p-6 bg-[#F4F2E6]/50 border border-dashed border-[#A09048]/50 text-center space-y-2">
                <div className="font-spartan font-extrabold uppercase text-sm text-[#384808]">
                  Smarlps Gesamtübersicht-Iframe
                </div>
                <div className="font-mono text-xs text-[#585828] break-all">{overviewUrl}</div>
              </div>
            ) : (
              <iframe
                src={overviewUrl}
                title="Gesamtübersicht Verfügbarkeit Dog-Camper"
                scrolling="no"
                className="w-full h-[1850px] sm:h-[1250px] lg:h-[1050px] border-0 bg-white block overflow-hidden"
              />
            )}
          </div>
        </div>
      </section>

      {/* Per-Vehicle Booking Widgets */}
      <section className="relative py-14 sm:py-20 bg-white">
        {adminPreview && onEditSection && (
          <AdminEditPill
            label="Fahrzeug-Kalender bearbeiten"
            onClick={() => onEditSection('fleet')}
          />
        )}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-5 border-b border-[#A09048]/25">
            <div>
              <span className="inline-block font-spartan font-bold text-xs uppercase tracking-[0.14em] text-[#889028] mb-1">
                {cal.singleTag || 'Einzelkalender'}
              </span>
              <h2 className="font-spartan font-extrabold uppercase text-2xl sm:text-3xl text-[#384808] m-0">
                {cal.singleHeadline || 'Fahrzeug direkt auswählen'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className={`px-4 py-2 font-spartan font-extrabold text-xs uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                  activeFilter === 'all'
                    ? 'bg-[#384808] text-white'
                    : 'bg-[#F4F2E6] border border-[#A09048]/35 text-[#384808] hover:bg-[#A09048]/25'
                }`}
              >
                Alle ({vehicles.length})
              </button>
              {vehicles.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setActiveFilter(v.id)}
                  className={`px-4 py-2 font-spartan font-extrabold text-xs uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    activeFilter === v.id
                      ? 'bg-[#384808] text-white'
                      : 'bg-[#F4F2E6] border border-[#A09048]/35 text-[#384808] hover:bg-[#A09048]/25'
                  }`}
                >
                  {v.shortTitle}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            {visibleVehicles.map((vehicle, idx) => (
              <motion.article
                key={vehicle.id}
                id={`kalender-${vehicle.id}`}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, delay: idx * 0.04, ease: EASE_CINE }}
                className="bg-[#F4F2E6]/45 border border-[#A09048]/40 shadow-[0_24px_60px_-28px_rgba(23,32,2,0.16)] overflow-hidden"
              >
                <div className="bg-[#172002] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#A09048]/35">
                  <div className="space-y-2.5 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 bg-[#A09048] text-[#172002] font-spartan font-extrabold text-[11px] uppercase tracking-[0.12em]">
                        {vehicle.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#384808] border border-[#A09048]/40 text-[#F4F2E6] font-spartan font-bold text-[11px] uppercase tracking-wider">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#A09048]" />
                        {vehicle.license}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#384808] border border-[#A09048]/40 text-[#F4F2E6] font-spartan font-bold text-[11px] uppercase tracking-wider">
                        <PawPrint className="w-3.5 h-3.5 text-[#A09048]" />
                        0 € Hund
                      </span>
                    </div>

                    <h3 className="font-spartan font-extrabold uppercase text-2xl sm:text-3xl text-white m-0">
                      {vehicle.title}
                    </h3>
                    <p className="font-body text-sm sm:text-base text-[#F4F2E6]/85 leading-relaxed m-0">
                      {vehicle.calendarSummary}
                    </p>
                  </div>

                  <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4 shrink-0">
                    <div className="text-left lg:text-right">
                      <span className="block font-spartan font-bold text-[10px] uppercase tracking-[0.14em] text-[#A09048]">
                        Ganzjährig • {vehicle.minDays}
                      </span>
                      <span className="font-spartan font-extrabold text-2xl sm:text-3xl text-white">
                        {vehicle.pricePerNight}
                      </span>
                      <span className="text-xs text-[#F4F2E6]/75"> / Tag</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenInquiry?.(vehicle.title)}
                      className="inline-flex items-center gap-2 h-11 px-5 bg-[#A09048] hover:bg-white text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer shrink-0"
                    >
                      <span>Jetzt Anfragen</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-2 sm:p-4 bg-white">
                  {adminPreview ? (
                    <div className="p-4 bg-[#F4F2E6]/45 border border-dashed border-[#A09048]/45 text-xs font-mono text-[#585828] break-all">
                      Widget-URL: {vehicle.bookingWidgetUrl || '—'}
                    </div>
                  ) : (
                    <iframe
                      src={vehicle.bookingWidgetUrl}
                      title={`Verfügbarkeitskalender ${vehicle.title}`}
                      loading="lazy"
                      scrolling="no"
                      className="w-full h-[2600px] sm:h-[2200px] lg:h-[1850px] border-0 bg-white block overflow-hidden"
                    />
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
