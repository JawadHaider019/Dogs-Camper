'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Euro,
  FileCheck2,
  Gauge,
  PawPrint,
  ShieldCheck,
  Sparkles,
  Sun,
  Leaf,
  Snowflake,
  Flower2,
} from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { InquiryModal } from '@/components/InquiryModal';
import { SubpageHeader } from '@/components/SubpageHeader';
import { EASE_CINE } from '@/components/motion/Cinematic';
import { pricingPageData } from '@/data/pages';

const seasonIcons = {
  fruehjahr: Flower2,
  sommer: Sun,
  herbst: Leaf,
  winter: Snowflake,
};

const feeIcons = {
  cleaning: Sparkles,
  service: FileCheck2,
  deposit: ShieldCheck,
  mileage: Gauge,
};

export default function PreisePage() {
  const reduced = useReducedMotion();
  const [pricing, setPricing] = useState(pricingPageData);
  const [activeSeasonId, setActiveSeasonId] = useState(pricingPageData.seasons[0].id);
  const [openConditionId, setOpenConditionId] = useState(pricingPageData.conditions[0].id);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  useEffect(() => {
    fetch('/api/cms')
      .then((r) => r.json())
      .then((d) => {
        if (d?.pricing?.vehicleRates) {
          setPricing((prev) => ({ ...prev, ...d.pricing }));
        }
      })
      .catch(() => {});
  }, []);

  const activeSeason =
    pricing.seasons.find((s) => s.id === activeSeasonId) ?? pricing.seasons[0];
  const SeasonIcon = seasonIcons[activeSeason.id] ?? Sun;

  const openInquiry = (vehicleName = null) => {
    setSelectedVehicle(vehicleName);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-white">
      <Header onOpenInquiry={() => openInquiry()} />

      <main className="flex-1 w-full">
        <SubpageHeader
          currentLabel="Preise"
          bgImage="/images/fleet-einzelbetten-1.jpg"
          title="Preise & Mietbedingungen"
          subtitle="Ein Preis, volle Planungssicherheit: Ganzjährige Festpreise in allen vier Saisonzeiträumen — ohne versteckte Haustiergebühren."
          quickLinks={[
            { label: 'Saisonpreise', href: '#saisonpreise' },
            { label: 'Pauschalen & Kaution', href: '#pauschalen' },
            { label: 'Urlaubsschutzbrief', href: '#schutzbrief' },
            { label: 'Mietbedingungen', href: '#mietbedingungen' },
          ]}
        />

        {/* 1. Interactive 4-Season Pricing Showcase */}
        <section
          id="saisonpreise"
          className="py-16 sm:py-24 bg-[#F4F2E6]/55 border-b border-[#A09048]/25"
        >
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
            {/* Season Switcher */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <span className="inline-block font-spartan font-bold text-xs uppercase tracking-[0.14em] text-[#889028] mb-2">
                  Ganzjährige Festpreise
                </span>
                <h2 className="font-spartan font-extrabold uppercase text-3xl sm:text-4xl lg:text-5xl text-[#384808] leading-[0.98] m-0">
                  Saisonzeiträume &amp; Tagespreise
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                {pricingPageData.seasons.map((season) => {
                  const Icon = seasonIcons[season.id] ?? Sun;
                  const isActive = season.id === activeSeasonId;
                  return (
                    <button
                      key={season.id}
                      type="button"
                      onClick={() => setActiveSeasonId(season.id)}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 font-spartan font-extrabold text-xs uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#384808] border-[#384808] text-white'
                          : 'bg-white border-[#A09048]/40 text-[#384808] hover:bg-[#A09048]/20'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-[#A09048]' : 'text-[#889028]'}`} />
                      <span>{season.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Season Card + Full Price Table */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSeason.id}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE_CINE }}
                className="bg-white border border-[#A09048]/40 shadow-[0_24px_70px_-28px_rgba(23,32,2,0.18)] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden"
              >
                {/* Left: Full-Bleed Season Image with Overlaid Copy */}
                <div className="lg:col-span-5 relative min-h-[380px] sm:min-h-[440px] lg:min-h-full bg-[#172002] text-white flex flex-col justify-end overflow-hidden group">
                  <motion.img
                    initial={reduced ? false : { scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.85, ease: EASE_CINE }}
                    src={activeSeason.image}
                    alt={activeSeason.imageAlt}
                    className="absolute inset-0 w-full h-full object-cover will-change-transform transition-transform duration-700 group-hover:scale-105"
                  />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(23,32,2,0.92) 0%, rgba(23,32,2,0.5) 48%, rgba(23,32,2,0.15) 100%)',
                  }}
                />
                <span className="absolute top-5 left-5 z-10 inline-flex items-center gap-1.5 px-3 py-1 bg-[#A09048] text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-[0.12em]">
                  <SeasonIcon className="w-3.5 h-3.5" />
                  {activeSeason.label} • {activeSeason.period}
                </span>

                <div className="relative z-10 p-7 sm:p-9 space-y-3">
                  <h3 className="font-spartan font-extrabold uppercase text-xl sm:text-2xl text-white leading-tight m-0">
                    {activeSeason.headline}
                  </h3>
                  <p className="font-body text-sm sm:text-base text-[#F4F2E6]/90 leading-relaxed m-0">
                    {activeSeason.desc}
                  </p>
                  {activeSeason.note && (
                    <p className="font-spartan font-bold text-xs uppercase tracking-[0.12em] text-[#A09048] m-0">
                      {activeSeason.note}
                    </p>
                  )}
                </div>
              </div>

              {/* Right: Vehicle Rates Table */}
              <div className="lg:col-span-7 p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#A09048]/25">
                    <div>
                      <span className="block font-spartan font-bold text-[11px] uppercase tracking-[0.14em] text-[#889028]">
                        Zeitraum: {activeSeason.period}
                      </span>
                      <h4 className="font-spartan font-extrabold uppercase text-lg sm:text-xl text-[#384808] m-0">
                        Fahrzeugpreise pro Tag
                      </h4>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F2E6] border border-[#A09048]/40 font-spartan font-extrabold text-xs uppercase tracking-wider text-[#384808]">
                      <PawPrint className="w-3.5 h-3.5 text-[#889028]" />
                      0 € Hunde-Aufpreis
                    </span>
                  </div>

                  <div className="divide-y divide-[#F4F2E6]">
                    {pricing.vehicleRates.map((rate, i) => (
                      <motion.div
                        key={rate.name}
                        initial={reduced ? false : { opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.04, ease: EASE_CINE }}
                        className="py-3.5 flex items-center justify-between gap-4 group"
                      >
                        <div>
                          <span className="block font-spartan font-extrabold text-sm sm:text-base text-[#384808]">
                            {rate.name}
                          </span>
                          <span className="font-body text-xs text-[#585828]">{rate.note}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-spartan font-extrabold text-lg sm:text-xl text-[#384808] tabular-nums">
                            {rate.price}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#A09048]/25 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/verfuegbarkeitskalender"
                    className="inline-flex items-center gap-2 h-11 px-5 bg-[#F4F2E6] border border-[#A09048]/45 text-[#384808] hover:bg-[#384808] hover:text-white font-spartan font-bold text-xs uppercase tracking-wider transition-colors no-underline"
                  >
                    <CalendarDays className="w-4 h-4" />
                    <span>Verfügbarkeit prüfen</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => openInquiry()}
                    className="inline-flex items-center gap-2 h-11 px-6 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>Jetzt buchen / anfragen</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* 2. Pauschalen, Kaution & Freikilometer */}
        <section id="pauschalen" className="py-16 sm:py-24 bg-white border-b border-[#A09048]/25">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="max-w-3xl mb-10">
              <span className="inline-block font-spartan font-bold text-xs uppercase tracking-[0.14em] text-[#889028] mb-2">
                Transparenz ohne Kleingedrucktes
              </span>
              <h2 className="font-spartan font-extrabold uppercase text-3xl sm:text-4xl text-[#384808] leading-tight m-0">
                Pauschalen, Kaution &amp; Freikilometer
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pricingPageData.fees.map((fee, idx) => {
                const Icon = feeIcons[fee.id] ?? Euro;
                return (
                  <motion.div
                    key={fee.id}
                    initial={reduced ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: 0.55, delay: idx * 0.07, ease: EASE_CINE }}
                    whileHover={reduced ? undefined : { y: -5 }}
                    className="group relative bg-[#F4F2E6]/55 border border-[#A09048]/35 hover:border-[#A09048] p-7 sm:p-8 flex flex-col justify-between gap-4 overflow-hidden transition-colors duration-300"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="w-11 h-11 bg-[#384808] text-[#A09048] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </span>
                        <div>
                          <h3 className="font-spartan font-extrabold uppercase text-lg text-[#384808] m-0">
                            {fee.title}
                          </h3>
                          <span className="font-spartan font-bold text-xs text-[#889028]">
                            {fee.subPrice}
                          </span>
                        </div>
                      </div>
                      <span className="font-spartan font-extrabold text-xl sm:text-2xl text-[#384808] shrink-0">
                        {fee.price}
                      </span>
                    </div>

                    <p className="font-body text-sm sm:text-base text-[#585828] leading-relaxed m-0">
                      {fee.desc}
                    </p>
                    <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#A09048] transition-all duration-500 group-hover:w-full" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Urlaubsschutzbrief & ERGO Reiseversicherung */}
        <section id="schutzbrief" className="py-16 sm:py-24 bg-[#172002] text-white border-b border-[#A09048]/35">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <motion.div
                initial={reduced ? false : { opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.6, ease: EASE_CINE }}
                className="lg:col-span-7 space-y-5"
              >
                <span className="inline-block px-3.5 py-1 bg-[#A09048] text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-[0.14em]">
                  {pricingPageData.protection.badge}
                </span>
                <h2 className="font-spartan font-extrabold uppercase text-3xl sm:text-4xl text-white leading-tight m-0">
                  {pricingPageData.protection.title}
                </h2>
                <p className="font-body text-sm sm:text-base text-[#F4F2E6]/85 leading-relaxed m-0">
                  {pricingPageData.protection.intro}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <span className="px-4 py-2 bg-[#384808] border border-[#A09048]/50 font-spartan font-extrabold text-sm text-[#A09048]">
                    Kosten: {pricingPageData.protection.priceNote}
                  </span>
                  <a
                    href={pricingPageData.protection.ergoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-11 px-6 bg-[#A09048] hover:bg-white text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider transition-colors no-underline"
                  >
                    <span>Jetzt vorsorgen &amp; Schutz abschließen</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={reduced ? false : { opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.6, delay: 0.1, ease: EASE_CINE }}
                className="lg:col-span-5 bg-[#384808]/45 border border-[#A09048]/40 p-7 sm:p-8 space-y-4"
              >
                <h3 className="font-spartan font-extrabold uppercase text-sm tracking-[0.12em] text-[#A09048] m-0">
                  Leistungen im Überblick
                </h3>
                <ul className="space-y-3 m-0 p-0 list-none">
                  {pricingPageData.protection.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-[#F4F2E6]/90 leading-snug"
                    >
                      <Check className="w-4 h-4 text-[#A09048] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 4. Mietbedingungen Accordion */}
        <section id="mietbedingungen" className="py-16 sm:py-24 bg-[#F4F2E6]/45">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="mb-10">
              <span className="inline-block font-spartan font-bold text-xs uppercase tracking-[0.14em] text-[#889028] mb-2">
                Rechtliches &amp; Ablauf
              </span>
              <h2 className="font-spartan font-extrabold uppercase text-3xl sm:text-4xl text-[#384808] leading-tight m-0">
                Mietbedingungen im Detail
              </h2>
            </div>

            <div className="space-y-4">
              {pricingPageData.conditions.map((cond) => {
                const isOpen = openConditionId === cond.id;
                return (
                  <div
                    key={cond.id}
                    className="bg-white border border-[#A09048]/35 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenConditionId(isOpen ? null : cond.id)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left bg-transparent border-0 cursor-pointer hover:bg-[#F4F2E6]/45 transition-colors"
                    >
                      <span className="font-spartan font-extrabold uppercase text-base sm:text-lg text-[#384808]">
                        {cond.title}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#889028] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={reduced ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduced ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE_CINE }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-2 border-t border-[#F4F2E6] space-y-3">
                            {cond.paragraphs.map((p) => (
                              <p
                                key={p}
                                className="font-body text-sm sm:text-base text-[#585828] leading-relaxed m-0"
                              >
                                {p}
                              </p>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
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
    </div>
  );
}
