'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useSiteContent } from '@/components/SiteContentProvider';
import { scrollToElement } from '@/lib/scrollTo';
import { EASE_CINE } from '@/components/motion/Cinematic';

export function Footer() {
  const siteContent = useSiteContent();
  const { brand, company, navigation } = siteContent;
  const navLinks = navigation.links.filter((item) => item.id !== 'top');
  const currentYear = new Date().getFullYear();
  const reduced = useReducedMotion();

  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.05 },
          transition: { duration: 0.6, delay, ease: EASE_CINE },
        };

  return (
    <footer className="relative z-10 bg-[#172002] text-[#F4F2E6]/85 border-t border-[#A09048]/45 shadow-[0_-30px_80px_rgba(23,32,2,0.45)] overflow-hidden cine-grain cine-grain-light">
      <div className="relative z-[2] max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-12 sm:pt-14 pb-10">
        {/* Main 4-Column Detailed Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-[#A09048]/25">
          {/* Col 1: Brand & Story */}
          <motion.div {...reveal(0)} className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-4">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToElement('top');
                }}
                className="grid place-items-center w-14 h-14 rounded-2xl bg-white p-1.5 shadow-[0_8px_22px_-10px_rgba(0,0,0,0.45)] shrink-0 transition-transform duration-300 hover:scale-105"
                aria-label={`${brand.name} — Nach oben`}
              >
                <img
                  src={brand.logo}
                  alt={brand.logoAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-11 h-11 object-contain"
                />
              </a>
              <div>
                <div className="font-spartan font-extrabold text-white text-lg leading-tight">
                  {company.name}
                </div>
                <div className="text-xs text-[#A09048] font-spartan font-bold uppercase tracking-[0.12em]">
                  {company.legalName}
                </div>
              </div>
            </div>

            <p className="font-body text-sm text-[#F4F2E6]/75 leading-relaxed max-w-sm m-0">
              Wohnmobilvermietung wo Hunde zuhause sind — seit {company.founded} am Niederrhein.{' '}
              {company.team}.
            </p>
          </motion.div>

          {/* Col 2: Navigation (Single Column) */}
          <motion.div {...reveal(0.08)} className="lg:col-span-3 space-y-4">
            <h3 className="font-spartan font-extrabold text-xs uppercase tracking-[0.14em] text-[#A09048] m-0">
              Navigation
            </h3>
            <nav aria-label="Footer Navigation" className="flex flex-col gap-2.5">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToElement(item.id);
                  }}
                  className="font-body text-sm whitespace-nowrap text-[#F4F2E6]/85 hover:text-[#A09048] transition-colors no-underline"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Col 3: Kontakt & Standort */}
          <motion.div {...reveal(0.16)} className="lg:col-span-3 space-y-4">
            <h3 className="font-spartan font-extrabold text-xs uppercase tracking-[0.14em] text-[#A09048] m-0">
              Kontakt &amp; Standort
            </h3>
            <div className="space-y-2.5 text-sm text-[#F4F2E6]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A09048] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {company.street}, {company.zipCity}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#A09048] shrink-0" aria-hidden="true" />
                <a
                  href={company.phoneHref}
                  className="text-[#F4F2E6]/85 hover:text-[#A09048] transition-colors no-underline"
                >
                  {company.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#A09048] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${company.email}`}
                  className="text-[#F4F2E6]/85 hover:text-[#A09048] transition-colors no-underline break-all"
                >
                  {company.email}
                </a>
              </div>
              <div className="flex items-center gap-4 pt-1 text-xs font-semibold">
                <a
                  href={company.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F4F2E6]/80 hover:text-[#A09048] transition-colors no-underline"
                >
                  Facebook
                </a>
                <a
                  href={company.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F4F2E6]/80 hover:text-[#A09048] transition-colors no-underline"
                >
                  Instagram
                </a>
              </div>
            </div>
          </motion.div>

          {/* Col 4: Rechtliches */}
          <motion.div {...reveal(0.24)} className="lg:col-span-2 flex flex-col items-start gap-6">
            <div className="space-y-3 text-left">
              <h3 className="font-spartan font-extrabold text-xs uppercase tracking-[0.14em] text-[#A09048] m-0">
                Rechtliches
              </h3>
              <div className="flex flex-col gap-2 text-sm">
                <Link
                  href="/impressum"
                  className="whitespace-nowrap text-[#F4F2E6]/85 hover:text-[#A09048] transition-colors no-underline"
                >
                  Impressum
                </Link>
                <Link
                  href="/datenschutz"
                  className="whitespace-nowrap text-[#F4F2E6]/85 hover:text-[#A09048] transition-colors no-underline"
                >
                  Datenschutzerklärung
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Copyright Bar with Dynamic Current Year */}
        <motion.div
          {...reveal(0.28)}
          className="pt-6 flex items-center justify-start text-left text-xs text-[#F4F2E6]/65"
        >
          <p className="m-0 lg:whitespace-nowrap">
            © {currentYear} {company.name} — {company.legalName}. Alle Rechte vorbehalten.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
