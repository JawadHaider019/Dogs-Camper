import { siteContent as staticContent } from '@/data/content';
import { RENTAL_OVERVIEW_WIDGET_URL, pricingPageData, vehiclePagesData } from '@/data/pages';

const pick = (value, fallback) =>
  typeof value === 'string' && value.trim() ? value : fallback;

const pickJson = (value, fallback) => {
  if (!value) return fallback;
  if (typeof value === 'object') return value;
  try {
    const parsed = JSON.parse(value);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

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
      posterSrc: pick(texts.heroPoster, staticContent.hero.posterSrc),
      primaryCtaLabel: pick(texts.heroPrimaryCtaLabel, 'Verfügbarkeit prüfen'),
      primaryCtaHref: pick(texts.heroPrimaryCtaHref, '#verfuegbarkeit'),
      secondaryCtaLabel: pick(texts.heroSecondaryCtaLabel, 'Fahrzeuge ansehen'),
      secondaryCtaHref: pick(texts.heroSecondaryCtaHref, '#flotte'),
      bentoTiles: {
        leftTop: pick(texts.bentoLeftTop, '/images/fleet-einzelbetten-1.webp'),
        leftBottom: pick(texts.bentoLeftBottom, '/images/philosophy-dogs.webp'),
        centerTop: pick(texts.bentoCenterTop, '/images/live/einzelbetten-2.webp'),
        centerBottom: pick(texts.bentoCenterBottom, '/images/fleet-crossover.webp'),
        rightTop: pick(texts.bentoRightTop, '/images/fleet-action-cross.webp'),
        rightBottom: pick(texts.bentoRightBottom, '/images/live/crossover.webp'),
      },
    },
    welcome: {
      tag: pick(texts.welcomeTag, 'Dog-Camper'),
      subheadline: pick(
        texts.welcomeSubheadline,
        'Willkommen bei Dog-Camper. Der Wohnmobilvermietung wo Hunde zuhause sind.',
      ),
      headline: pick(
        texts.welcomeHeadline,
        'Dein Wohlbefinden & Eure Sicherheit stehen bei Dog-Camper an erster Stelle',
      ),
      p1: pick(
        texts.welcomeP1,
        'Bei Dog-Camper – der Wohnmobilvermietung für Hundebesitzer dreht sich alles um dich, deinen Hund und eure gemeinsame Auszeit. Ihr verbringt die wertvollste Zeit des Jahres im Wohnmobil – deshalb sorgen wir dafür, dass ihr euch von der ersten Minute an wohl und sicher fühlt.',
      ),
      p2: pick(
        texts.welcomeP2,
        'Unsere Wohnmobile sind neuwertig, top gewartet und bieten dir höchsten Komfort, moderne Technik und eine durchdachte Ausstattung – perfekt für entspannte Reisen mit Hund.',
      ),
      pillarsHeading: pick(
        texts.welcomePillarsHeading,
        'Dog-Camper – die Wohnmobilvermietung für Hundebesitzer',
      ),
      pillar1: pick(
        texts.welcomePillar1,
        'Hunde sind Ehrengäste – dein Hund reist bei uns kostenlos mit',
      ),
      pillar2: pick(
        texts.welcomePillar2,
        'Voll ausgestattete Wohnmobile – teilweise mit Standklimaanlage',
      ),
      pillar3: pick(
        texts.welcomePillar3,
        'Kein Einräumen nötig – Geschirr, Kaffeemaschine & Campingzubehör sind bereits an Bord',
      ),
      pillarsClosing: pick(
        texts.welcomePillarsClosing,
        'Bei Dog-Camper gilt: Ein Preis, volle Planungssicherheit. Keine versteckten Kosten – einfach einsteigen und losfahren.',
      ),
      verkaufImage: pick(texts.verkaufImage, '/images/live/fahrzeugverkauf.webp'),
      fellnasenImage: pick(texts.fellnasenImage, '/images/live/fellnasenposing.webp'),
      actionCrossImage: pick(texts.actionCrossImage, '/images/live/action-cross.webp'),
      crossoverImage: pick(texts.crossoverImage, '/images/live/crossover.webp'),
      neu2027Text: pick(
        texts.neu2027Text,
        'Ab Januar 2027 bieten wir unseren Dog-Camper Action Cross an. Ein kompakter kerniger Reisewohnwagen, Länge 590 cm mit max 1.500 KG. Sehr gut ausgestattet mit eletrischer Fußbodenerwärmung, Dusche und Backofen uvm.',
      ),
      crossover2027Text: pick(
        texts.crossover2027Text,
        'Erlebe den Hymer ML-T 570 Crossover: Das Allrad-Wohnmobil auf Mercedes-Basis mit 190 PS, Automatik und Komplettausstattung. Hunde reisen kostenlos mit – perfekt auch zum Testen vor einem Hymer-Kauf.',
      ),
    },
    resale: {
      ...staticContent.resale,
      headline: pick(texts.abverkaufHeadline, staticContent.resale.headline),
      desc: pick(texts.abverkaufDesc, staticContent.resale.desc),
      image: pick(texts.stationImage, '/images/live/station.webp'),
    },
    availability: {
      tag: pick(texts.availabilityTag, 'Verfügbarkeit'),
      headline: pick(
        texts.availabilityHeadline,
        'Gesamtübersicht Verfügbarkeit Dog-Camper',
      ),
      widgetUrl: pick(texts.availabilityWidgetUrl, RENTAL_OVERVIEW_WIDGET_URL),
      ctaLabel: pick(texts.availabilityCtaLabel, 'Verfügbarkeitskalender aller Fahrzeuge'),
      ctaHref: pick(texts.availabilityCtaHref, '/verfuegbarkeitskalender'),
    },
    aboutUs: {
      ...staticContent.aboutUs,
      tag: pick(texts.aboutTag, staticContent.aboutUs.tag),
      headline: pick(texts.aboutHeadline, staticContent.aboutUs.headline),
      lead: pick(texts.aboutLead, staticContent.aboutUs.lead),
      image: pick(texts.aboutImage, staticContent.aboutUs.image),
      stats: pickJson(texts.aboutStatsJson, staticContent.aboutUs.stats),
    },
    addons: {
      ...staticContent.addons,
      tag: pick(texts.addonsTag, staticContent.addons.tag),
      headline: pick(texts.addonsHeadline, staticContent.addons.headline),
      subheadline: pick(texts.addonsSubheadline, staticContent.addons.subheadline),
      items: pickJson(texts.addonsItemsJson, staticContent.addons.items),
    },
    podcast: {
      embedUrl: pick(
        texts.podcastEmbedUrl,
        'https://open.spotify.com/embed/episode/6PfaeolmmDGZ87mJmAkZoq?utm_source=generator&theme=0',
      ),
    },
    company: {
      ...staticContent.company,
      phoneDisplay,
      phoneHref: telHref(phoneDisplay, staticContent.company.phoneHref),
      email,
      street: pick(texts.contactStreet, staticContent.company.street),
      zipCity: pick(texts.contactZipCity, staticContent.company.zipCity),
      facebookUrl: pick(texts.facebookUrl, staticContent.company.facebookUrl),
      instagramUrl: pick(texts.instagramUrl, staticContent.company.instagramUrl),
    },
    partners: {
      ...staticContent.partners,
      items: pickJson(texts.partnersItemsJson, staticContent.partners.items),
    },
    testimonials: {
      ...staticContent.testimonials,
      tag: pick(texts.testimonialsTag, staticContent.testimonials.tag),
      headline: pick(texts.testimonialsHeadline, staticContent.testimonials.headline),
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
