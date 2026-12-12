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
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { InquiryModal } from '@/components/InquiryModal';
import { SubpageHeader } from '@/components/SubpageHeader';
import { EASE_CINE } from '@/components/motion/Cinematic';
import { vehiclePagesData } from '@/data/pages';

function VehicleShowcaseCard({ vehicle, index, onInquire, onOpenLightbox }) {
  const reduced = useReducedMotion();
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState('specs');

  const isEven = index % 2 === 0;
  const totalImgs = vehicle.images.length;
  const currentPhoto = vehicle.images[activeImg] || vehicle.images[0];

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
      className="bg-white border border-[#A09048]/40 shadow-[0_24px_70px_-28px_rgba(23,32,2,0.18)] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden"
    >
      {/* Interactive Photo Gallery: Left on even rows, Right on odd rows */}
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
              onClick={() => onOpenLightbox({ src: currentPhoto, title: vehicle.title })}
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
            onClick={() => onOpenLightbox({ src: currentPhoto, title: vehicle.title })}
            aria-label={`${vehicle.title} Foto vergrößern`}
            className="absolute top-4 right-4 z-10 w-9 h-9 bg-[#172002]/85 border border-[#A09048]/60 text-white hover:bg-[#A09048] hover:text-[#172002] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          {/* Left / Right Gallery Arrows on Main Image */}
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

        {/* Thumbnail Strip (always single row) */}
        {vehicle.images.length > 1 && (
          <div className="p-3 bg-[#172002] border-t border-[#A09048]/25 grid grid-flow-col auto-cols-fr gap-2">
            {vehicle.images.map((img, i) => (
              <button
                key={img}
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
                  src={img}
                  alt={`${vehicle.title} Ansicht ${i + 1}`}
                  className="w-full h-full object-cover object-top"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right on even rows, Left on odd rows: Detailed Specs, Tabs & Live Booking Widget */}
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

          {/* Quick Spec Pills */}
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

          {/* 3-Tab Switcher */}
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

          {/* Tab Content */}
          {activeTab === 'specs' && (
            <div className="space-y-5">
              <ul className="space-y-2 m-0 p-0 list-none">
                {vehicle.coreSpecs.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#384808] leading-snug"
                  >
                    <Check className="w-4 h-4 text-[#889028] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#F4F2E6]">
                <h4 className="font-spartan font-extrabold text-xs uppercase tracking-[0.12em] text-[#889028] mb-3">
                  {vehicle.comfortHeading}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 m-0 p-0 list-none">
                  {vehicle.comfortItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#585828] leading-snug"
                    >
                      <Check className="w-3.5 h-3.5 text-[#A09048] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'dog' && (
            <div className="bg-[#F4F2E6]/65 border border-[#A09048]/30 p-5 space-y-3">
              <h4 className="font-spartan font-extrabold text-xs uppercase tracking-[0.12em] text-[#384808] m-0">
                Hundeausstattung inklusive — ohne Aufpreis
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 m-0 p-0 list-none">
                {vehicle.dogEquipment.map((item) => (
                  <li
                    key={item}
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
                scrolling="no"
                className="w-full h-[2600px] sm:h-[2200px] lg:h-[1850px] border-0 bg-white block overflow-hidden"
              />
            </div>
          )}

          {/* Important Note */}
          {vehicle.importantNote && (
            <div className="mt-5 flex items-start gap-2.5 p-3.5 bg-[#F4F2E6] border-l-2 border-[#A09048] text-xs sm:text-sm text-[#384808]">
              <Info className="w-4 h-4 text-[#889028] shrink-0 mt-0.5" />
              <span>{vehicle.importantNote}</span>
            </div>
          )}
        </div>

        {/* Bottom Tags & Actions */}
        <div className="pt-5 border-t border-[#A09048]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {vehicle.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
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
              onClick={() => onInquire(vehicle.title)}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>Unverbindlich Anfragen</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function FahrzeugvorstellungPage() {
  const reduced = useReducedMotion();
  const [vehicles, setVehicles] = useState(vehiclePagesData);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    fetch('/api/cms')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.vehicles)) {
          setVehicles(d.vehicles.filter((v) => v.visible !== false));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const openInquiry = (vehicleTitle = null) => {
    setSelectedVehicle(vehicleTitle);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[#F4F2E6]/35">
      <Header onOpenInquiry={() => openInquiry()} />

      <main className="flex-1 w-full">
        <SubpageHeader
          currentLabel="Fahrzeugvorstellung"
          bgImage="/images/fleet-crossover.jpg"
          title="Unsere Dog-Camper im Detail"
          subtitle="Entdeckt alle fünf Fahrzeuge mit vollständiger Ausstattung, Grundrissen, Innenraumfotos, Hundeausstattung und direkter Verfügbarkeitsprüfung."
          quickLinks={vehicles.map((v) => ({
            label: v.shortTitle,
            href: `#${v.id}`,
          }))}
        />

        <section className="py-14 sm:py-20">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-16">
            {vehicles.map((vehicle, idx) => (
              <VehicleShowcaseCard
                key={vehicle.id}
                vehicle={vehicle}
                index={idx}
                onInquire={openInquiry}
                onOpenLightbox={setLightbox}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTopButton />

      <InquiryModal
        isOpen={inquiryOpen}
        initialVehicle={selectedVehicle}
        onClose={() => setInquiryOpen(false)}
      />

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-[#172002]/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-8"
          >
            <motion.div
              initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
              animate={reduced ? undefined : { opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EASE_CINE }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={lightbox.title}
              className="relative max-w-4xl w-full bg-[#172002] border border-[#A09048]/45 p-2 sm:p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Bildansicht schließen"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-10 h-10 bg-[#172002]/85 border border-[#A09048]/50 text-white hover:bg-[#A09048] hover:text-[#172002] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="w-full max-h-[75svh] object-contain mx-auto bg-[#172002]"
              />
              <div className="px-4 py-3 text-center">
                <p className="font-spartan font-bold text-xs sm:text-sm uppercase tracking-wider text-[#F4F2E6] m-0">
                  {lightbox.title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
