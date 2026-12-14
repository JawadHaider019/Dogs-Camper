import { siteContent as staticContent } from '@/data/content';
import { pricingPageData, vehiclePagesData } from '@/data/pages';

const pick = (value, fallback) =>
  typeof value === 'string' && value.trim() ? value : fallback;

const telHref = (display, fallback) => {
  const digits = String(display || '').replace(/[^\d+]/g, '');
  if (!digits) return fallback;
  return digits.startsWith('+') ? `tel:${digits}` : `tel:+49${digits.replace(/^0/, '')}`;
};

export function mergeSiteData(cms) {
  if (!cms) {
    return {
      content: staticContent,
      vehiclePages: vehiclePagesData,
      pricing: pricingPageData,
    };
  }

  const texts = cms.texts || {};
  const cmsVehicles = Array.isArray(cms.vehicles) ? cms.vehicles : [];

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
      items: reviews.length ? reviews : staticContent.testimonials.items,
    },
    fleet: {
      ...staticContent.fleet,
      vehicles: staticContent.fleet.vehicles.filter((v) => !hiddenIds.has(v.id)),
    },
  };

  const vehiclePages = (cmsVehicles.length ? cmsVehicles : vehiclePagesData).filter(
    (v) => v && v.visible !== false,
  );

  const pricing = {
    ...pricingPageData,
    ...(cms.pricing || {}),
    conditions: pricingPageData.conditions,
  };

  return { content, vehiclePages, pricing };
}
