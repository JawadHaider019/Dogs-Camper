'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, Maximize2, Sparkles, X } from 'lucide-react';
import { siteContent } from '@/data/content';
import { SectionIntro } from '@/components/motion/SectionIntro';
import { EASE_CINE } from '@/components/motion/Cinematic';
import { useFocusTrap } from '@/lib/useFocusTrap';

export function AddonsSection({ onSelectAddon }) {
  const { addons } = siteContent;
  const reduced = useReducedMotion();
  const [lightboxItem, setLightboxItem] = useState(null);
  const { containerRef } = useFocusTrap(Boolean(lightboxItem));

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <section
      id="zusatzpakete"
      className="relative py-24 sm:py-28 bg-white border-b border-[#A09048]/25 overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl mb-12">
          <SectionIntro
            tag={addons.tag}
            Icon={Sparkles}
            headline={addons.headline}
            lead={addons.subheadline}
            headlineClass="font-spartan font-extrabold uppercase text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.02] tracking-[-0.02em] text-[#384808]"
          />
        </div>

        {/* 2x2 Architectural Grid matching section width & styling above */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 items-stretch">
          {addons.items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_CINE }}
              className="group bg-white border border-[#A09048]/35 shadow-[0_18px_45px_-24px_rgba(56,72,8,0.16)] flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-[#A09048]"
            >
              <div>
                {/* Full-Bleed Cover Image Stage with Lightbox Trigger */}
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`${item.title} vergrößern`}
                  className="relative w-full h-48 xs:h-56 sm:h-[268px] overflow-hidden bg-white border-b border-[#A09048]/20 block p-0 border-x-0 border-t-0 cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-0.5 bg-[#384808] text-[#A09048] font-spartan font-extrabold text-[10px] tracking-widest">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="reveal-on-hover absolute bottom-3.5 right-3.5 w-8 h-8 bg-[#384808] text-white flex items-center justify-center transition-opacity duration-300">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </button>

                {/* Verbatim Card Body */}
                <div className="p-7 sm:p-8 space-y-3">
                  <h3 className="font-spartan font-extrabold uppercase text-xl sm:text-[1.4rem] text-[#384808] leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm sm:text-base text-[#585828] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>

              {/* Footer: Bold Price Callout + Inquiry Trigger */}
              <div className="px-7 sm:px-8 pb-7 pt-4 border-t border-[#F4F2E6] flex flex-wrap items-center justify-between gap-3">
                {item.price ? (
                  <span className="font-spartan font-extrabold text-xs sm:text-sm text-[#384808]">
                    {item.price}
                  </span>
                ) : (
                  <span className="font-spartan font-bold text-[11px] uppercase tracking-[0.12em] text-[#889028]">
                    Stellplatzflat
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => onSelectAddon?.(item.title)}
                  className="inline-flex items-center gap-2 font-spartan font-extrabold text-[11px] uppercase tracking-[0.12em] text-[#384808] hover:text-[#889028] transition-colors cursor-pointer"
                >
                  <span>Zur Anfrage hinzufügen</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Photo Lightbox Modal (uncropped view, matching PhotoSwipe on dog-camper.de) */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-[#172002]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-8"
          >
            <motion.div
              ref={containerRef}
              initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
              animate={reduced ? undefined : { opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EASE_CINE }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={lightboxItem.title}
              className="relative max-w-4xl w-full bg-[#172002] border border-[#A09048]/45 p-2 sm:p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Bildansicht schließen"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-11 h-11 sm:w-10 sm:h-10 bg-[#172002]/85 border border-[#A09048]/50 text-white hover:bg-[#A09048] hover:text-[#172002] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt}
                className="w-full max-h-[70svh] sm:max-h-[80svh] object-contain mx-auto bg-white"
              />
              <div className="px-4 py-3 text-center">
                <p className="font-spartan font-bold text-xs sm:text-sm uppercase tracking-wider text-[#F4F2E6] m-0">
                  {lightboxItem.title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
