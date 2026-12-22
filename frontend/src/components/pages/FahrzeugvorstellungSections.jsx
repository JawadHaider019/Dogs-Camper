'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  BedDouble,
  CalendarDays,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Info,
  Maximize2,
  PawPrint,
  ShieldCheck,
  X,
} from 'lucide-react';
import { SubpageHeader } from '@/components/SubpageHeader';
import { EASE_CINE } from '@/components/motion/Cinematic';
import { useSiteContent, useVehiclePages } from '@/components/SiteContentProvider';
import { resolveMediaUrl } from '@/lib/api';
import { AdminEditPill } from '@/components/pages/AdminEditPill';

function VehicleShowcaseCard({ vehicle, index, onInquire, onOpenLightbox }) {
  const reduced = useReducedMotion();
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState('specs');

  const isEven = index % 2 === 0;
  const images = Array.isArray(vehicle.images) && vehicle.images.length ? vehicle.images : ['/images/philosophy-dogs.webp'];
  const totalImgs = images.length;
  const currentPhoto = resolveMediaUrl(images[activeImg] || images[0]);

  const prevImg = (e) => {
    e.stopPropagation();
    setActiveImg((i) => (i - 1 + totalImgs) % totalImgs);
  };

  const nextImg = (e) => {
    e.stopPropagation();
    setActiveImg((i) => (i + 1) % totalImgs);
  };

  return (
    <motion.article
      id={vehicle.id}
      initial={reduced ? false : { opacity: 0, x: isEven ? -32 : 32 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.7, delay: 0.04, ease: EASE_CINE }}
      className="scroll-mt-28 bg-white border border-[#A09048]/40 shadow-[0_24px_70px_-28px_rgba(23,32,2,0.18)] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden"
    >
      {/* Interactive Photo Gallery */}
      <div
        className={`relative lg:col-span-5 bg-[#172002] flex flex-col justify-between border-b lg:border-b-0 border-[#A09048]/30 overflow-hidden order-1 ${
          isEven ? 'lg:order-1 lg:border-r' : 'lg:order-2 lg:border-l'
        }`}
      >
        <div className="relative w-full aspect-[4/3] lg:flex-1 lg:min-h-[360px] overflow-hidden bg-[#172002] group">
          <motion.div
            initial={reduced ? false : { scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 1.0, delay: 0.05, ease: EASE_CINE }}
            className="absolute inset-0 w-full h-full origin-top will-change-transform"
          >
            <img
              src={currentPhoto}
              alt={vehicle.title}
              onClick={() => onOpenLightbox?.({ src: currentPhoto, title: vehicle.title })}
              className="w-full h-full object-cover object-top origin-top transition-transform duration-700 group-hover:scale-105 cursor-pointer"
            />
          </motion.div>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to top, rgba(23,32,2,0.82) 0%, rgba(23,32,2,0.15) 45%, transparent 100%)',
            }}
          />
          <span className="absolute top-4 left-4 z-10 px-3 py-1 bg-[#172002]/85 backdrop-blur-sm border border-[#A09048]/60 text-[#A09048] font-spartan font-extrabold text-xs tracking-widest pointer-events-none">
            {String(index + 1).padStart(2, '0')} • {vehicle.badge}
          </span>
          <button
            type="button"
            onClick={() => onOpenLightbox?.({ src: currentPhoto, title: vehicle.title })}
            aria-label={`${vehicle.title} Foto vergrößern`}
            className="absolute top-4 right-4 z-10 w-9 h-9 bg-[#172002]/85 border border-[#A09048]/60 text-white hover:bg-[#A09048] hover:text-[#172002] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          {totalImgs > 1 && (
            <>
              <button
                type="button"
                onClick={prevImg}
                aria-label="Vorheriges Foto"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[#172002]/80 hover:bg-[#A09048] border border-[#A09048]/60 text-white hover:text-[#172002] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextImg}
                aria-label="Nächstes Foto"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[#172002]/80 hover:bg-[#A09048] border border-[#A09048]/60 text-white hover:text-[#172002] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between gap-3 text-left pointer-events-none">
            <div>
              <span className="block font-spartan font-bold text-[10px] uppercase tracking-[0.14em] text-[#A09048]">
                Ganzjähriger Festpreis • {vehicle.minDays}
              </span>
              <span className="font-spartan font-extrabold text-2xl sm:text-3xl text-white">
                {vehicle.pricePerNight}
              </span>
              <span className="text-xs text-[#F4F2E6]/80"> / Tag</span>
            </div>
            <span className="px-3 py-1 bg-[#A09048] text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider shrink-0">
              0 € Hund
            </span>
          </div>

          {!reduced && (
            <motion.div
              initial={{ scaleX: 1 }}
              whileInView={{ scaleX: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.85, delay: 0.08, ease: EASE_CINE }}
              className={`absolute inset-0 bg-[#172002] pointer-events-none z-20 ${
                isEven ? 'origin-right' : 'origin-left'
              }`}
            />
          )}
        </div>

        {images.length > 1 && (
          <div className="p-3 bg-[#172002] border-t border-[#A09048]/25 grid grid-flow-col auto-cols-fr gap-2">
            {images.map((img, i) => (
              <button
                key={`${img}-${i}`}
                type="button"
                onClick={() => setActiveImg(i)}
                aria-label={`Bild ${i + 1} von ${vehicle.title}`}
                className={`relative aspect-square w-full min-w-0 overflow-hidden border-2 transition-all cursor-pointer p-0 ${
                  activeImg === i
                    ? 'border-[#A09048] opacity-100'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={resolveMediaUrl(img)}
                  alt={`${vehicle.title} Ansicht ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Detailed Specs, Tabs & Actions */}
      <motion.div
        initial={reduced ? false : { opacity: 0, x: isEven ? 20 : -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.65, delay: 0.14, ease: EASE_CINE }}
        className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 order-2 ${
          isEven ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div>
          <span className="block font-spartan font-bold text-xs uppercase tracking-[0.14em] text-[#889028] mb-1.5">
            {vehicle.subtitle}
          </span>
          <h2 className="font-spartan font-extrabold uppercase text-2xl sm:text-3xl lg:text-4xl text-[#384808] leading-[1.04] mb-3">
            {vehicle.title}
          </h2>

          <div className="flex flex-wrap gap-2 mb-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F2E6] border border-[#A09048]/35 text-xs font-bold text-[#384808]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#889028]" />
              {vehicle.license}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F2E6] border border-[#A09048]/35 text-xs font-bold text-[#384808]">
              <BedDouble className="w-3.5 h-3.5 text-[#889028]" />
              {vehicle.sleeps}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F2E6] border border-[#A09048]/35 text-xs font-bold text-[#384808]">
              <PawPrint className="w-3.5 h-3.5 text-[#889028]" />
              Hund kostenlos
            </span>
          </div>

          <div className="mb-5">
            <h3 className="font-spartan font-extrabold text-base sm:text-lg text-[#384808] mb-1.5">
              {vehicle.introHeading}
            </h3>
            <p className="font-body text-sm sm:text-base text-[#585828] leading-relaxed m-0">
              {vehicle.introText}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 border-b border-[#A09048]/25 pb-3 mb-5">
            <button
              type="button"
              onClick={() => setActiveTab('specs')}
              className={`px-3.5 py-2 font-spartan font-extrabold text-xs uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                activeTab === 'specs'
                  ? 'bg-[#384808] text-white'
                  : 'bg-[#F4F2E6] text-[#384808] hover:bg-[#A09048]/25'
              }`}
            >
              Ausstattung &amp; Komfort
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('dog')}
              className={`px-3.5 py-2 font-spartan font-extrabold text-xs uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                activeTab === 'dog'
                  ? 'bg-[#384808] text-white'
                  : 'bg-[#F4F2E6] text-[#384808] hover:bg-[#A09048]/25'
              }`}
            >
              Hundeausstattung
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('calendar')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 font-spartan font-extrabold text-xs uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                activeTab === 'calendar'
                  ? 'bg-[#384808] text-white'
                  : 'bg-[#F4F2E6] text-[#384808] hover:bg-[#A09048]/25'
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Verfügbarkeit</span>
            </button>
          </div>

          {activeTab === 'specs' && (
            <div className="space-y-5">
              <ul className="space-y-2 m-0 p-0 list-none">
                {(vehicle.coreSpecs || []).map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-[#384808] leading-snug"
                  >
                    <Car className="w-4 h-4 text-[#889028] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#F4F2E6]">
                <h4 className="font-spartan font-extrabold text-xs uppercase tracking-[0.12em] text-[#889028] mb-2.5">
                  {vehicle.comfortHeading}
                </h4>
                <ul className="space-y-2 m-0 p-0 list-none">
                  {(vehicle.comfortItems || []).map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[#585828] leading-snug"
                    >
                      <Check className="w-4 h-4 text-[#889028] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'dog' && (
            <div className="space-y-4">
              <p className="font-body text-sm text-[#585828] m-0">
                Serienmäßig und ohne Aufpreis in diesem Dog-Camper enthalten:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 m-0 p-0 list-none">
                {(vehicle.dogEquipment || []).map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-[#384808] leading-snug"
                  >
                    <PawPrint className="w-4 h-4 text-[#889028] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'calendar' && (
            <div className="border border-[#A09048]/35 bg-[#F4F2E6]/40 p-2">
              <iframe
                src={vehicle.bookingWidgetUrl}
                title={`Kalender ${vehicle.title}`}
                loading="lazy"
                className="w-full h-[2900px] sm:h-[2500px] lg:h-[2250px] border-0 bg-white block"
              />
            </div>
          )}

          {vehicle.importantNote && (
            <div className="mt-5 flex items-start gap-2.5 p-3.5 bg-[#F4F2E6] border-l-2 border-[#A09048] text-xs sm:text-sm text-[#384808]">
              <Info className="w-4 h-4 text-[#889028] shrink-0 mt-0.5" />
              <span>{vehicle.importantNote}</span>
            </div>
          )}
        </div>

        <div className="pt-5 border-t border-[#A09048]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {(vehicle.tags || []).slice(0, 4).map((tag, i) => (
              <span
                key={i}
                className="px-2.5 py-1 bg-[#F4F2E6]/80 text-[11px] font-medium text-[#585828]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href={`/verfuegbarkeitskalender#kalender-${vehicle.id}`}
              className="inline-flex items-center justify-center gap-2 h-11 px-4 bg-[#F4F2E6] border border-[#A09048]/45 text-[#384808] hover:bg-[#384808] hover:text-white font-spartan font-bold text-xs uppercase tracking-wider transition-colors no-underline"
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Kalender</span>
            </Link>
            <button
              type="button"
              onClick={() => onInquire?.(vehicle.title)}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>Fahrzeug anfragen</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function FahrzeugvorstellungSections({ onOpenInquiry, adminPreview = false, onEditSection } = {}) {
  const vehicles = useVehiclePages();
  const siteContent = useSiteContent();
  const page = siteContent.pages?.fleet || {};
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (adminPreview || typeof window === 'undefined') return;
    const scrollToHash = () => {
      const hash = window.location.hash?.replace(/^#/, '');
      if (!hash) return;
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    };
    const raf = requestAnimationFrame(scrollToHash);
    const t1 = setTimeout(scrollToHash, 180);
    const t2 = setTimeout(scrollToHash, 450);
    window.addEventListener('hashchange', scrollToHash);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, [adminPreview, vehicles.length]);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <>
      <div className="relative">
        {adminPreview && onEditSection && (
          <AdminEditPill
            label="Kopfbereich bearbeiten"
            onClick={() => onEditSection('fleetpage_header')}
          />
        )}
        <SubpageHeader
          adminPreview={adminPreview}
          currentLabel="Fahrzeugvorstellung"
          bgImage={page.image || '/images/fleet-crossover.webp'}
          title={page.title || 'Unsere Dog-Camper im Detail'}
          subtitle={
            page.subtitle ||
            'Entdeckt alle fünf Fahrzeuge mit vollständiger Ausstattung, Grundrissen, Innenraumfotos, Hundeausstattung und direkter Verfügbarkeitsprüfung.'
          }
          quickLinks={vehicles.map((v) => ({
            label: v.shortTitle,
            href: `#${v.id}`,
          }))}
        />
      </div>

      <section className="relative py-14 sm:py-20 bg-[#F4F2E6]/35">
        {adminPreview && onEditSection && (
          <AdminEditPill
            label="Alle Fahrzeuge / Neu hinzufügen"
            onClick={() => onEditSection('fleet')}
          />
        )}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-16">
          {vehicles.map((vehicle, idx) => (
            <div key={vehicle.id} className="relative">
              {adminPreview && onEditSection && (
                <AdminEditPill
                  label={`${vehicle.shortTitle || vehicle.title} bearbeiten`}
                  onClick={() => onEditSection(`fleet:${vehicle.id}`)}
                />
              )}
              <VehicleShowcaseCard
                vehicle={vehicle}
                index={idx}
                onInquire={onOpenInquiry}
                onOpenLightbox={setLightbox}
              />
            </div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-[#172002]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-[#172002] border border-[#A09048]/50 p-3 sm:p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Schließen"
                className="absolute top-3 right-3 z-10 w-10 h-10 bg-[#172002]/90 border border-[#A09048]/60 text-white hover:bg-[#A09048] hover:text-[#172002] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="w-full max-h-[82vh] object-contain mx-auto block"
              />
              <p className="font-spartan font-bold text-xs uppercase tracking-[0.12em] text-[#A09048] text-center mt-3 mb-1">
                {lightbox.title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
