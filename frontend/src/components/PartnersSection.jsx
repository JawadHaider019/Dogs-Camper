'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Handshake, Phone } from 'lucide-react';
import { useSiteContent } from '@/components/SiteContentProvider';
import { resolveMediaUrl } from '@/lib/api';
import { SectionIntro } from '@/components/motion/SectionIntro';
import { EASE_CINE } from '@/components/motion/Cinematic';

/**
 * `compact` trims the vertical rhythm for the one caller that pins this
 * section inside a single viewport (the closing footer curtain), so the
 * whole list clears the fold instead of being clipped.
 */
export function PartnersSection({ compact = false }) {
  const siteContent = useSiteContent();
  const { partners, brand } = siteContent;
  const reduced = useReducedMotion();

  return (
    <section
      id="partner"
      className={`bg-white border-t border-[#A09048]/20 w-full ${
        compact ? 'py-10' : 'py-14 sm:py-20 lg:py-24'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className={`max-w-2xl ${compact ? 'mb-6' : 'mb-10'}`}>
          <SectionIntro tag={partners.tag} Icon={Handshake} headline={partners.headline} />
        </div>

        {/* Single-column stacked partner cards */}
        <div className="grid grid-cols-1 gap-6 items-start">
          {partners.items.map((partner, idx) => (
            <motion.article
              key={partner.name}
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_CINE }}
              className={`bg-[#F4F2E6] border border-[#A09048]/35 h-full flex flex-col justify-between ${
                compact ? 'p-5 sm:p-6 gap-4' : 'p-5 sm:p-9 gap-5 sm:gap-6'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-white border border-[#A09048]/40 flex items-center justify-center shrink-0 shadow-sm">
                  <img
                    src={resolveMediaUrl(partner.image ?? brand.logo)}
                    alt={partner.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-1.5">
                  {partner.subtitle && (
                    <div className="font-spartan font-bold text-xs uppercase tracking-[0.12em] text-[#889028]">
                      {partner.subtitle}
                    </div>
                  )}
                  <h3 className="font-spartan font-extrabold uppercase text-xl sm:text-2xl text-[#384808]">
                    {partner.name}
                  </h3>
                  {partner.contactPerson && (
                    <p className="font-body text-sm font-semibold text-[#384808] m-0">
                      {partner.contactPerson}
                    </p>
                  )}
                  <p className="font-body text-sm sm:text-base text-[#585828] leading-relaxed m-0 pt-1">
                    {partner.desc}
                  </p>
                </div>
              </div>

              {(partner.phone || partner.href) && (
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#A09048]/25">
                  {partner.phone && (
                    <a
                      href={partner.phoneHref}
                      className="group inline-flex items-center gap-2 h-10 px-4 bg-white border border-[#A09048]/40 text-[#384808] hover:bg-[#384808] hover:text-white font-spartan font-bold text-xs uppercase tracking-wider transition-colors no-underline"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#A09048] group-hover:text-white transition-colors" />
                      <span>{partner.phone}</span>
                    </a>
                  )}
                  {partner.href && (
                    <a
                      href={partner.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-10 px-4 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider transition-colors no-underline"
                    >
                      <span>{partner.linkLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
