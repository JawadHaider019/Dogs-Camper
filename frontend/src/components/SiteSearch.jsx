'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useSiteContent } from '@/components/SiteContentProvider';
import { useScrollLock } from '@/lib/useScrollLock';
import { scrollToElement } from '@/lib/scrollTo';
import { EASE_CINE } from '@/components/motion/Cinematic';

const fold = (value) =>
  String(value ?? '')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

function buildIndex(siteContent) {
  const {
    fleet,
    equipment,
    philosophy,
    testimonials,
    contact,
    company,
    whyDogCamper,
    addons,
    resale,
    pricing,
    partners,
    aboutUs,
  } = siteContent;
  const entries = [];

  const push = (target, text) => entries.push({ target, haystack: fold(text) });

  push('philosophie', `${philosophy.tag} ${philosophy.headline} ueber uns geschichte franzi`);
  push('warum', `${whyDogCamper.tag} ${whyDogCamper.headline} ${whyDogCamper.cities.join(' ')}`);
  push('flotte', `${fleet.tag} ${fleet.headline} fahrzeuge wohnmobil camper preise`);
  push('verfuegbarkeit', 'verfuegbarkeit termin buchen kalender anreise rueckgabe');
  push('ueber-uns', `${aboutUs.tag} ${aboutUs.headline} 2015 franzi birgit detlef scheer 830 kunden`);
  push('ausstattung', `${equipment.headline} ausstattung warum hundeausstattung camping`);
  push('zusatzpakete', `${addons.tag} ${addons.headline} ${addons.items.map((a) => a.title).join(' ')}`);
  push('abverkauf', `${resale.tag} ${resale.headline} ${resale.desc} kaufen`);
  push('preise', `${pricing.tag} ${pricing.headline} kaution festpreise saison`);
  push('kundenstimmen', `${testimonials.headline} kundenstimmen bewertungen`);
  push('partner', `${partners.tag} ${partners.items.map((p) => p.name).join(' ')} magstadt`);
  push('kontakt', `${contact.tag} ${company.zipCity} kontakt standort telefon email`);

  for (const v of fleet.vehicles) {
    push(
      'flotte',
      `${v.name} ${v.category} ${v.badge} ${v.license} ${v.description} ${v.highlights.join(' ')}`,
    );
  }
  for (const item of equipment.dogItems) push('ausstattung', item);
  for (const item of equipment.humanItems) push('ausstattung', item);
  for (const p of philosophy.pillars) push('philosophie', `${p.title} ${p.desc}`);

  return entries;
}

export function SiteSearch({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const reduced = useReducedMotion();
  const siteContent = useSiteContent();
  useScrollLock(isOpen);

  const index = useMemo(() => buildIndex(siteContent), [siteContent]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = fold(query).trim();
    if (!q) {
      onClose();
      return;
    }

    const terms = q.split(/\s+/).filter(Boolean);
    const match = index.find((entry) => terms.every((term) => entry.haystack.includes(term)));
    onClose();
    if (match) {
      requestAnimationFrame(() => scrollToElement(match.target));
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_CINE }}
          className="fixed inset-0 z-50 bg-[#172002]/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-3 sm:px-4"
          onClick={onClose}
        >
          <motion.form
            role="search"
            aria-label="Website durchsuchen"
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            initial={reduced ? undefined : { opacity: 0, y: -16, scale: 0.98 }}
            animate={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE_CINE }}
            className="w-full max-w-2xl flex items-center gap-2 sm:gap-3 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white border border-[#A09048]/40 shadow-[0_24px_60px_-15px_rgba(23,32,2,0.45)]"
          >
            <Search className="w-5 h-5 text-[#889028] shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Suchen (z. B. Einzelbetten, Crossover, Preise, Ausstattung)..."
              className="flex-1 bg-transparent border-0 outline-none text-sm sm:text-base text-[#384808] placeholder:text-[#585828]/55 font-body"
            />
            {query.trim().length > 0 && (
              <button
                type="submit"
                aria-label="Suche absenden"
                className="p-2 rounded-full bg-[#384808] text-white hover:bg-[#889028] transition-colors shrink-0 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Suche schließen"
              className="p-2 rounded-full bg-[#F4F2E6] text-[#384808] hover:bg-[#A09048]/25 transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
