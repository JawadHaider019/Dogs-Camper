'use client';

import React from 'react';
import { PartnersSection } from '@/components/PartnersSection';
import { Footer } from '@/components/Footer';

/**
 * Closing section: Partners list followed by the Footer in normal document flow.
 */
export function FooterCurtainStage() {
  return (
    <div className="relative bg-white">
      <PartnersSection />
      {/* The "Kontakt" menu item's target directly above the footer's contact block. */}
      <span id="kontakt" aria-hidden="true" className="block h-px w-px" />
      <Footer />
    </div>
  );
}
