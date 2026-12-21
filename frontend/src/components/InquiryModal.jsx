'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { EASE_CINE } from '@/components/motion/Cinematic';
import { ArrowRight, CheckCircle2, PawPrint, X } from 'lucide-react';
import { useSiteContent } from '@/components/SiteContentProvider';
import { useFocusTrap } from '@/lib/useFocusTrap';
import { useScrollLock } from '@/lib/useScrollLock';

export function InquiryModal({ isOpen, initialVehicle, initialDraft, onClose }) {
  const siteContent = useSiteContent();
  const { containerRef } = useFocusTrap(isOpen);
  const reduced = useReducedMotion();
  useScrollLock(isOpen);
  const [vehicle, setVehicle] = useState(
    initialVehicle || siteContent.fleet.vehicles[0]?.name || '',
  );
  const [dogs, setDogs] = useState('1 Hund');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [website, setWebsite] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (initialVehicle) setVehicle(initialVehicle);
  }, [initialVehicle]);

  // Carries the hero's availability fields into the form, so a visitor who
  // already picked dates there does not type them a second time.
  useEffect(() => {
    if (!initialDraft) return;
    if (initialDraft.dateFrom) setDateFrom(initialDraft.dateFrom);
    if (initialDraft.dateTo) setDateTo(initialDraft.dateTo);
    if (initialDraft.dogs) setDogs(initialDraft.dogs);
  }, [initialDraft]);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setSubmitting(false);
    setSubmitError('');
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vehicle,
          dateFrom,
          dateTo,
          dogs,
          name,
          email,
          phone,
          notes,
          website,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Anfrage konnte nicht gesendet werden.');
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err?.message || 'Anfrage konnte nicht gesendet werden.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE_CINE }}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-[#172002]/75 backdrop-blur-sm overflow-y-auto overscroll-contain"
          onClick={onClose}
        >
          <motion.div
            ref={containerRef}
            initial={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 42, filter: 'blur(14px)' }
            }
            animate={
              reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }
            }
            exit={
              reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 22, filter: 'blur(10px)' }
            }
            transition={{ duration: 0.55, ease: EASE_CINE }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-modal-title"
            className="relative w-full max-w-xl max-h-[92svh] sm:max-h-none overflow-y-auto overscroll-contain bg-white rounded-[22px] sm:rounded-[28px] border border-[#A09048]/40 shadow-2xl p-5 sm:p-8 my-4 sm:my-8"
          >
            <span
              aria-hidden="true"
              className="absolute top-4 left-1/2 -translate-x-1/2 w-14 h-1.5 rounded-full bg-[#A09048]/50"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Anfragefenster schließen"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 grid place-items-center w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-[#F4F2E6] text-[#384808] hover:bg-[#A09048]/25 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="tech-tag mb-4 mt-2">
              <PawPrint className="w-3.5 h-3.5 text-[#889028]" />
              <span>Unverbindliche Mietanfrage</span>
            </div>

            <h2
              id="inquiry-modal-title"
              className="font-spartan font-extrabold text-2xl sm:text-3xl text-[#384808] mb-2"
            >
              Ihr Wunsch-Camper wartet
            </h2>
            <p className="font-body text-sm text-[#585828] mb-6">
              Hunde reisen bei uns kostenlos mit. Senden Sie uns Ihre Eckdaten — wir melden uns
              persönlich aus Niederkrüchten.
            </p>

            {submitted ? (
              <motion.div
                initial={reduced ? undefined : { opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={reduced ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.6, ease: EASE_CINE }}
                className="tech-card-cream p-6 text-center space-y-3"
              >
                <motion.span
                  initial={reduced ? undefined : { scale: 0.3, opacity: 0 }}
                  animate={reduced ? undefined : { scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                  className="block"
                >
                  <CheckCircle2 className="w-11 h-11 text-[#384808] mx-auto" />
                </motion.span>
                <h3 className="font-spartan font-extrabold text-xl text-[#384808]">
                  Anfrage gesendet
                </h3>
                <p className="text-sm text-[#585828]">
                  Vielen Dank! Ihre unverbindliche Mietanfrage wurde direkt an unser Team
                  übermittelt. Wir melden uns schnellstmöglich bei Ihnen. Bei Rückfragen erreichen
                  Sie uns auch telefonisch unter <strong>{siteContent.company.phoneDisplay}</strong>.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="tech-cta-primary mt-2"
                >
                  <span>Zurück zur Seite</span>
                  <span className="tech-ci">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="inquiry-website">Website</label>
                  <input
                    id="inquiry-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-spartan font-bold uppercase tracking-wider text-[#384808] mb-1.5">
                      Fahrzeugmodell
                    </label>
                    <select
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-[#F4F2E6] border border-[#A09048]/35 text-sm text-[#384808] font-medium"
                    >
                      {siteContent.fleet.vehicles.map((v) => (
                        <option key={v.id} value={v.name}>
                          {v.name} ({v.pricePerNight})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-spartan font-bold uppercase tracking-wider text-[#384808] mb-1.5">
                      Anzahl Hunde
                    </label>
                    <select
                      value={dogs}
                      onChange={(e) => setDogs(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-[#F4F2E6] border border-[#A09048]/35 text-sm text-[#384808] font-medium"
                    >
                      <option value="1 Hund">1 Hund (0 € Aufpreis)</option>
                      <option value="2 Hunde">2 Hunde (0 € Aufpreis)</option>
                      <option value="3+ Hunde">3+ Hunde (auf Anfrage)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-spartan font-bold uppercase tracking-wider text-[#384808] mb-1.5">
                      Anreise (ca.)
                    </label>
                    <input
                      type="date"
                      value={dateFrom}
                      onChange={(e) => setDateFrom(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-[#F4F2E6] border border-[#A09048]/35 text-sm text-[#384808]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-spartan font-bold uppercase tracking-wider text-[#384808] mb-1.5">
                      Rückgabe (ca.)
                    </label>
                    <input
                      type="date"
                      value={dateTo}
                      onChange={(e) => setDateTo(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-[#F4F2E6] border border-[#A09048]/35 text-sm text-[#384808]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-spartan font-bold uppercase tracking-wider text-[#384808] mb-1.5">
                      Ihr Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Max Mustermann"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-[#F4F2E6] border border-[#A09048]/35 text-sm text-[#384808]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-spartan font-bold uppercase tracking-wider text-[#384808] mb-1.5">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      placeholder="+49 ..."
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-[#F4F2E6] border border-[#A09048]/35 text-sm text-[#384808]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-spartan font-bold uppercase tracking-wider text-[#384808] mb-1.5">
                    E-Mail-Adresse *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@beispiel.de"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F4F2E6] border border-[#A09048]/35 text-sm text-[#384808]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-spartan font-bold uppercase tracking-wider text-[#384808] mb-1.5">
                    Nachricht / Hunderasse & Fragen
                  </label>
                  <textarea
                    rows={2}
                    placeholder="z. B. Wir reisen mit einem Golden Retriever Richtung Nordsee..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full p-3.5 min-h-[88px] sm:min-h-0 rounded-xl bg-[#F4F2E6] border border-[#A09048]/35 text-sm text-[#384808]"
                  />
                </div>

                {submitError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                    {submitError}
                  </div>
                )}

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="tech-cta-primary w-full sm:w-auto justify-between disabled:opacity-60"
                  >
                    <span>{submitting ? 'Wird gesendet…' : 'Anfrage absenden'}</span>
                    <span className="tech-ci">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
