import { siteContent as staticContent } from '@/data/content';
import { pricingPageData, vehiclePagesData } from '@/data/pages';
import { fetchCmsServer } from '@/lib/api';

/**
 * The single source the website renders from.
 *
 * Until now the admin wrote to data/cms.json and the website read from
 * src/data/*.js, so saving changed nothing a visitor could see. This merges
 * the two: the static files are the defaults and the shipped copy, the CMS
 * holds whatever the client has since edited, and the CMS wins wherever it
 * has something to say.
 *
 * Two rules keep that safe:
 *   1. An empty field is not an edit. A blank input falls back to the
 *      shipped text rather than emptying a heading on the live site.
 *   2. A missing or unreadable cms.json is not an outage. The site renders
 *      its defaults, exactly as it did before.
 *
 * Server-only: it reads the filesystem. Client components receive the result
 * through SiteContentProvider.
 */

/** A CMS value only counts as an edit when it actually holds text. */
const pick = (value, fallback) =>
  typeof value === 'string' && value.trim() ? value : fallback;

/** Phone numbers are stored for display; the tel: link is derived from them. */
const telHref = (display, fallback) => {
  const digits = String(display || '').replace(/[^\d+]/g, '');
  if (!digits) return fallback;
  return digits.startsWith('+') ? `tel:${digits}` : `tel:+49${digits.replace(/^0/, '')}`;
};

export async function getSiteData() {
  let cms = null;
  try {
    cms = await fetchCmsServer();
  } catch {
    cms = null;
  }

  if (!cms) {
    return {
      content: staticContent,
      vehiclePages: vehiclePagesData,
      pricing: pricingPageData,
    };
  }

  const texts = cms.texts || {};
  const cmsVehicles = Array.isArray(cms.vehicles) ? cms.vehicles : [];

  // "A hidden vehicle disappears from all pages, but its data stays so it can
  // be shown again" — so visibility is filtered at render, never deleted.
  const hiddenIds = new Set(
    cmsVehicles.filter((v) => v && v.visible === false).map((v) => v.id),
  );

  const phoneDisplay = pick(texts.contactPhone, staticContent.company.phoneDisplay);
  const email = pick(texts.contactEmail, staticContent.company.email);

  const reviews = Array.isArray(cms.reviews) ? cms.reviews.filter((r) => r && r.quote) : [];

  const content = {
    ...staticContent,

    hero: {
      ...staticContent.hero,
      headlineLine1: pick(texts.heroHeadlineLine1, staticContent.hero.headlineLine1),
      headlineLine2: pick(texts.heroHeadlineLine2, staticContent.hero.headlineLine2),
      subheadline: pick(texts.heroSubheadline, staticContent.hero.subheadline),
    },

    // The welcome block's heading lives in PhilosophySection, which had it
    // hardcoded; it is editable now, so it is carried here.
    welcome: {
      tag: pick(texts.welcomeTag, 'Dog-Camper'),
      headline: pick(
        texts.welcomeHeadline,
        'Dein Wohlbefinden & Eure Sicherheit stehen bei Dog-Camper an erster Stelle',
      ),
    },

    resale: {
      ...staticContent.resale,
      headline: pick(texts.abverkaufHeadline, staticContent.resale.headline),
      desc: pick(texts.abverkaufDesc, staticContent.resale.desc),
    },

    aboutUs: {
      ...staticContent.aboutUs,
      headline: pick(texts.aboutHeadline, staticContent.aboutUs.headline),
    },

    company: {
      ...staticContent.company,
      phoneDisplay,
      phoneHref: telHref(phoneDisplay, staticContent.company.phoneHref),
      email,
    },

    testimonials: {
      ...staticContent.testimonials,
      // Removing every review in the admin shows the shipped ones rather
      // than an empty section.
      items: reviews.length ? reviews : staticContent.testimonials.items,
    },

    fleet: {
      ...staticContent.fleet,
      vehicles: staticContent.fleet.vehicles.filter((v) => !hiddenIds.has(v.id)),
    },
  };

  // The vehicle pages are the CMS's own list, so additions made in the admin
  // appear without a code change. Each keeps its booking widget URL.
  const vehiclePages = (cmsVehicles.length ? cmsVehicles : vehiclePagesData).filter(
    (v) => v && v.visible !== false,
  );

  const pricing = {
    ...pricingPageData,
    ...(cms.pricing || {}),
    // `conditions` is long-form legal copy that the admin does not edit.
    conditions: pricingPageData.conditions,
  };

  return { content, vehiclePages, pricing };
}
