'use client';

import React, { createContext, useContext } from 'react';
import { siteContent as staticContent } from '@/data/content';
import { pricingPageData, vehiclePagesData } from '@/data/pages';

/**
 * Carries the merged content (see lib/siteData.js) from the server layout to
 * every client component on the page.
 *
 * The components used to import the static file directly, which is why an
 * admin save never reached them. They read this instead.
 *
 * The default value is the shipped static content, so a component rendered
 * outside the provider still has real data rather than crashing.
 */
const FALLBACK = {
  content: staticContent,
  vehiclePages: vehiclePagesData,
  pricing: pricingPageData,
};

const SiteContentContext = createContext(FALLBACK);

export function SiteContentProvider({ value, children }) {
  // A context default only applies where there is no Provider at all — a
  // Provider holding `undefined` hands `undefined` to every consumer. So the
  // fallback is substituted here, not left to createContext.
  return (
    <SiteContentContext.Provider value={value || FALLBACK}>
      {children}
    </SiteContentContext.Provider>
  );
}

/** The merged equivalent of the old `siteContent` import. */
export function useSiteContent() {
  return useContext(SiteContentContext).content;
}

/** The visible vehicles, as the admin's vehicle list defines them. */
export function useVehiclePages() {
  return useContext(SiteContentContext).vehiclePages;
}

/** Season tables, fees and protection, as edited in the admin. */
export function usePricingData() {
  return useContext(SiteContentContext).pricing;
}
