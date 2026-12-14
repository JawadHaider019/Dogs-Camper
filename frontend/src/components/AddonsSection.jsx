'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, Maximize2, Sparkles, X } from 'lucide-react';
import { useSiteContent } from '@/components/SiteContentProvider';
import { resolveMediaUrl } from '@/lib/api';
import { SectionIntro } from '@/components/motion/SectionIntro';
import { EASE_CINE } from '@/components/motion/Cinematic';
import { useFocusTrap } from '@/lib/useFocusTrap';

export function AddonsSection({ onSelectAddon }) {
  const siteContent = useSiteContent();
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

        {/* Alternating Premium Editorial Showcase: Left Content / Right Image, then Left Image / Right Content */}
        <div className="space-y-8 lg:space-y-10">
          {addons.items.map((item, idx) => {
            const isEven = idx % 2 === 0;
            const num = String(idx + 1).padStart(2, '0');

            return (
              <motion.article
                key={item.id}
                initial={reduced ? false : { opacity: 0, x: isEven ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.7, delay: 0.05, ease: EASE_CINE }}
                className="group relative bg-[#F4F2E6]/45 border border-[#A09048]/35 hover:border-[#A09048] shadow-[0_24px_60px_-28px_rgba(23,32,2,0.18)] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden transition-colors duration-300"
              >
                {/* Image Column: Right on even rows (01, 03), Left on odd rows (02, 04) */}
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`${item.title} vergrößern`}
                  className={`relative lg:col-span-6 min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] overflow-hidden bg-[#172002] block p-0 border-0 cursor-pointer order-1 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <motion.div
                    initial={reduced ? false : { scale: 1.15 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: 1.0, delay: 0.05, ease: EASE_CINE }}
                    className="absolute inset-0 w-full h-full will-change-transform"
                  >
                    <img
                      src={resolveMediaUrl(item.image)}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </motion.div>
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(23,32,2,0.45) 0%, rgba(23,32,2,0.08) 45%, transparent 100%)',
                    }}
                  />
                  <span className="absolute top-4 left-4 z-10 px-3 py-1 bg-[#172002]/85 backdrop-blur-sm border border-[#A09048]/60 text-[#A09048] font-spartan font-extrabold text-xs tracking-widest">
                    {num}
                  </span>
                  <span className="reveal-on-hover absolute bottom-4 right-4 z-10 w-9 h-9 bg-[#172002]/85 border border-[#A09048]/60 text-white hover:bg-[#A09048] hover:text-[#172002] flex items-center justify-center transition-all duration-300">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                  {!reduced && (
                    <motion.div
                      initial={{ scaleX: 1 }}
                      whileInView={{ scaleX: 0 }}
                      viewport={{ once: true, amount: 0.08 }}
                      transition={{ duration: 0.85, delay: 0.08, ease: EASE_CINE }}
                      className={`absolute inset-0 bg-[#172002] pointer-events-none z-20 ${
                        isEven ? 'origin-right' : 'origin-left'
                      }`}
                    />
                  )}
                </button>

                {/* Content Column: Left on even rows (01, 03), Right on odd rows (02, 04) */}
                <motion.div
                  initial={reduced ? false : { opacity: 0, x: isEven ? -18 : 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.65, delay: 0.16, ease: EASE_CINE }}
                  className={`relative lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 bg-white order-2 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  {/* Subtle decorative editorial number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute top-5 right-7 font-spartan font-extrabold text-5xl sm:text-6xl leading-none text-[#A09048]/15"
                  >
                    {num}
                  </span>

                  <div className="relative z-10 space-y-4">
                    <div className="w-12 h-[2px] bg-[#A09048]" />
                    <h3 className="font-spartan font-extrabold uppercase text-xl sm:text-2xl lg:text-[1.7rem] text-[#384808] leading-[1.12] pr-12">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm sm:text-base text-[#585828] leading-relaxed m-0">
                      {item.desc}
                    </p>
                  </div>

                  {/* Footer: Price Callout + Premium CTA */}
                  <div className="relative z-10 pt-5 border-t border-[#A09048]/25 flex flex-wrap items-center justify-between gap-4">
                    {item.price ? (
                      <span className="inline-flex items-center px-3.5 py-1.5 bg-[#F4F2E6] border border-[#A09048]/40 font-spartan font-extrabold text-xs sm:text-sm text-[#384808]">
                        {item.price}
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-3.5 py-1.5 bg-[#F4F2E6] border border-[#A09048]/40 font-spartan font-bold text-xs uppercase tracking-[0.12em] text-[#889028]">
                        Stellplatzflat
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => onSelectAddon?.(item.title)}
                      className="group/btn inline-flex items-center gap-2.5 h-10 px-5 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer"
                    >
                      <span>{item.ctaLabel || 'Zur Anfrage hinzufügen'}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </motion.div>

                {/* Expanding bottom gold accent bar */}
                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#A09048] transition-all duration-500 group-hover:w-full z-20" />
              </motion.article>
            );
          })}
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
                loading="lazy"
                decoding="async"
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
