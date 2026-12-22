import { siteContent as staticContent } from '@/data/content';
import { RENTAL_OVERVIEW_WIDGET_URL, pricingPageData, vehiclePagesData } from '@/data/pages';

const pick = (value, fallback) =>
  typeof value === 'string' && value.trim() ? value : fallback;

const isLegacyWpUrl = (val) =>
  typeof val === 'string' && /dog-camper\.de\/wp-content\//i.test(val);

const pickSafeImg = (value, fallback) =>
  typeof value === 'string' && value.trim() && !isLegacyWpUrl(value) ? value : fallback;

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
      verkaufLabel: pick(texts.verkaufLabel, 'Fahrzeugverkauf'),
      verkaufImage: pick(texts.verkaufImage, '/images/live/fahrzeugverkauf.webp'),
      fellnasenLabel: pick(texts.fellnasenLabel, 'Fellnasenposing'),
      fellnasenImage: pick(texts.fellnasenImage, '/images/live/fellnasenposing.webp'),
      actionCrossImage: pick(texts.actionCrossImage, '/images/live/action-cross.webp'),
      crossoverImage: pick(texts.crossoverImage, '/images/live/crossover.webp'),
      neu2027Badge: pick(texts.neu2027Badge, 'Neu ab 2027'),
      neu2027Label: pick(texts.neu2027Label, 'Neu ab 2027 :'),
      neu2027Text: pick(
        texts.neu2027Text,
        'Ab Januar 2027 bieten wir unseren Dog-Camper Action Cross an. Ein kompakter kerniger Reisewohnwagen, Länge 590 cm mit max 1.500 KG. Sehr gut ausgestattet mit eletrischer Fußbodenerwärmung, Dusche und Backofen uvm.',
      ),
      crossover2027Badge: pick(texts.crossover2027Badge, 'Crossover Reisen'),
      crossover2027Label: pick(texts.crossover2027Label, 'Auch in 2027 :'),
      crossover2027Text: pick(
        texts.crossover2027Text,
        'Erlebe den Hymer ML-T 570 Crossover: Das Allrad-Wohnmobil auf Mercedes-Basis mit 190 PS, Automatik und Komplettausstattung. Hunde reisen kostenlos mit – perfekt auch zum Testen vor einem Hymer-Kauf.',
      ),
      regionTag: pick(texts.regionTag, 'Du findest uns in der Region'),
      regionHeadline: pick(
        texts.regionHeadline,
        'Wohnmobilvermietung am Niederrhein & im Großraum Düsseldorf',
      ),
      regionCitiesText: pick(
        texts.regionCitiesText,
        'Düsseldorf, Mönchengladbach, Viersen, Krefeld, Nettetal, Neuss, Köln, Leverkusen, Aachen',
      ),
      regionDesc: pick(
        texts.regionDesc,
        'Ideal gelegen für deine Reise mit Hund – egal ob Kurztrip oder längere Auszeit.',
      ),
      highlightsHeadline: pick(texts.highlightsHeadline, 'Das zeichnet Dog-Camper aus'),
      highlight1: pick(
        texts.highlight1,
        'Hundefreundliche Wohnmobilvermietung ohne Zusatzkosten',
      ),
      highlight2: pick(
        texts.highlight2,
        'Moderne, gepflegte & komplett ausgestattete Fahrzeuge',
      ),
      highlight3: pick(texts.highlight3, 'Persönliche Beratung & langjährige Erfahrung'),
      highlight4: pick(
        texts.highlight4,
        'Die Einzelbetten-Modelle sind fahrbar mit Führerscheinklasse B (3,5 t)',
      ),
      highlight5: pick(
        texts.highlight5,
        'Der Crossover ist fahrbar mit Führerscheinklasse bis C1 (7,5 t )',
      ),
      ctaHeadline: pick(
        texts.ctaHeadline,
        'Jetzt Wohnmobil mieten oder Camper kaufen bei Dog-Camper',
      ),
      ctaClosing: pick(
        texts.ctaClosing,
        'Dog-Camper – hier beginnt eure Traumreise mit Hund.',
      ),
      nrwPoint1Title: pick(texts.nrwPoint1Title, 'In Ihrer Nähe in NRW'),
      nrwPoint1Desc: pick(
        texts.nrwPoint1Desc,
        'Ihre persönliche Wohnmobilvermietung am Niederrhein',
      ),
      nrwPoint2Title: pick(texts.nrwPoint2Title, 'Flexibilität'),
      nrwPoint2Desc: pick(
        texts.nrwPoint2Desc,
        'Flexibilität bei den Übergabenzeiten, Ausstattung, Erreichbarkeit',
      ),
      nrwPoint3Title: pick(texts.nrwPoint3Title, 'Komplett ausgestattet'),
      nrwPoint3Desc: pick(texts.nrwPoint3Desc, 'Die Fahrzeuge sind komplett ausgestattet.'),
      nrwPoint4Title: pick(texts.nrwPoint4Title, 'Viele Fahrzeugtypen'),
      nrwPoint4Desc: pick(
        texts.nrwPoint4Desc,
        'Wir bieten nicht nur Kastenwägen an. Bei uns findest Du auch Wohnwagen und kleine Vans.',
      ),
      nrwPoint5Title: pick(texts.nrwPoint5Title, 'Erfahrung'),
      nrwPoint5Desc: pick(
        texts.nrwPoint5Desc,
        'Profitiere von unserer langjährigen Erfahrung in der Vermietung ( seit 2015 )',
      ),
      nrwPoint6Title: pick(texts.nrwPoint6Title, 'Einzigartiger Ort'),
      nrwPoint6Desc: pick(
        texts.nrwPoint6Desc,
        'Der besondere Ort wo wir sitzen und Euch den Wagen übergeben.',
      ),
    },
    resale: {
      ...staticContent.resale,
      badge: pick(texts.stationBadge, 'Dog-Camper-Station'),
      headline: pick(
        texts.abverkaufHeadline,
        'Jetzt aktuell: Abverkauf unserer Dog-Camper Wohnmobile',
      ),
      desc: pick(
        texts.abverkaufDesc,
        'Du möchtest nicht mieten, sondern einen erfahrenen CamperVan kaufen? Dann ist jetzt der perfekte Zeitpunkt.',
      ),
      desc2: pick(
        texts.abverkaufDesc2,
        'Wir verkaufen unsere gepflegten Dog-Camper Fahrzeuge aus der Vermietflotte – selbstverständlich vollständig ausgestattet und sofort einsatzbereit.',
      ),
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
      chapters: pickJson(texts.aboutChaptersJson, staticContent.aboutUs.chapters),
      booking: {
        ...staticContent.aboutUs.booking,
        heading: pick(texts.aboutBookingHeading, staticContent.aboutUs.booking.heading),
        email,
        phone: phoneDisplay,
        phoneHref: telHref(phoneDisplay, staticContent.aboutUs.booking.phoneHref),
        greeting: pick(texts.aboutBookingGreeting, staticContent.aboutUs.booking.greeting),
        teamLabel: pick(texts.aboutBookingTeamLabel, staticContent.aboutUs.booking.teamLabel),
        names: pick(texts.aboutBookingNames, staticContent.aboutUs.booking.names),
      },
    },
    addons: {
      ...staticContent.addons,
      tag: pick(texts.addonsTag, staticContent.addons.tag),
      headline: pick(texts.addonsHeadline, staticContent.addons.headline),
      subheadline: pick(texts.addonsSubheadline, staticContent.addons.subheadline),
      items: pickJson(texts.addonsItemsJson, staticContent.addons.items),
    },
    podcast: {
      enabled: texts.podcastEnabled !== 'false',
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
      headline: pick(texts.fleetHeadline, staticContent.fleet.headline),
      vehicles: (cmsVehicles.length
        ? cmsVehicles
            .filter((v) => v && v.visible !== false)
            .map((v) => {
              const base =
                staticContent.fleet.vehicles.find((fv) => fv.id === v.id) || {};
              return {
                ...base,
                ...v,
                id: v.id || base.id,
                name: pick(v.name || v.title, base.name || v.shortTitle || 'Dog-Camper'),
                subtitle: pick(v.subtitle, base.subtitle || ''),
                badge: pick(v.badge, base.badge || ''),
                priceNote: pick(v.priceNote, base.priceNote || 'Ganzjähriger Festpreis'),
                pricePerNight: pick(v.pricePerNight, base.pricePerNight || ''),
                priceUnit: pick(v.priceUnit, base.priceUnit || '/ Tag'),
                dogBadge: pick(v.dogBadge, base.dogBadge || '0 € Hund'),
                license: pick(v.license, base.license || ''),
                sleeps: pick(v.sleeps, base.sleeps || ''),
                dogs: pick(v.dogs, base.dogs || 'Hund kostenlos'),
                image: pickSafeImg(
                  v.image || (Array.isArray(v.images) ? v.images[0] : ''),
                  base.image || '/images/philosophy-dogs.webp',
                ),
                description: pick(
                  v.description || v.introText,
                  base.description || '',
                ),
                equipHeading: pick(
                  v.equipHeading,
                  base.equipHeading || 'Voll ausgestattet für euer Abenteuer',
                ),
                highlights:
                  Array.isArray(v.highlights) && v.highlights.length
                    ? v.highlights
                    : base.highlights || v.coreSpecs || [],
                comfortHeading: pick(
                  v.comfortHeading,
                  base.comfortHeading || 'Mehr Komfort für Mensch & Hund',
                ),
                comfortItems:
                  Array.isArray(v.comfortItems) && v.comfortItems.length
                    ? v.comfortItems
                    : base.comfortItems || [],
                closingLine: pick(
                  v.closingLine || v.importantNote,
                  base.closingLine || '',
                ),
                galleryLabel: pick(v.galleryLabel, base.galleryLabel || 'Innenraum'),
                galleryUrl: (() => {
                  const rawUrl = pick(v.galleryUrl, base.galleryUrl || '');
                  const targetId = v.id || base.id || '';
                  if (!rawUrl || /^https?:\/\/(www\.)?dog-camper\.de\/fahrzeugvorstellung\/?$/i.test(rawUrl) || /^\/fahrzeugvorstellung\/?$/i.test(rawUrl)) {
                    return targetId ? `/fahrzeugvorstellung#${targetId}` : '/fahrzeugvorstellung';
                  }
                  return rawUrl;
                })(),
                ctaLabel: pick(v.ctaLabel, base.ctaLabel || 'Anfragen'),
                bookingUrl: pick(
                  v.bookingUrl || v.bookingWidgetUrl,
                  base.bookingUrl || '',
                ),
              };
            })
        : staticContent.fleet.vehicles.filter((v) => !hiddenIds.has(v.id))),
    },
    pages: {
      preise: {
        title: pick(texts.preiseHeroTitle, 'Preise & Mietbedingungen'),
        subtitle: pick(
          texts.preiseHeroSubtitle,
          'Ein Preis, volle Planungssicherheit: Ganzjährige Festpreise in allen vier Saisonzeiträumen — ohne versteckte Haustiergebühren.',
        ),
        image: pick(texts.preiseHeroImage, '/images/fleet-einzelbetten-1.webp'),
        seasonsTag: pick(texts.preiseSeasonsTag, 'Ganzjährige Festpreise'),
        seasonsHeadline: pick(texts.preiseSeasonsHeadline, 'Saisonzeiträume & Tagespreise'),
      },
      fleet: {
        title: pick(texts.fleetPageTitle, 'Unsere Dog-Camper im Detail'),
        subtitle: pick(
          texts.fleetPageSubtitle,
          'Entdeckt alle fünf Fahrzeuge mit vollständiger Ausstattung, Grundrissen, Innenraumfotos, Hundeausstattung und direkter Verfügbarkeitsprüfung.',
        ),
        image: pick(texts.fleetPageImage, '/images/fleet-crossover.webp'),
      },
      calendar: {
        badge: pick(texts.calHeroBadge, 'Verfügbarkeit'),
        title: pick(texts.calHeroTitle, 'Verfügbarkeitskalender aller Fahrzeuge'),
        subtitle: pick(
          texts.calHeroSubtitle,
          'Prüft freie Reisezeiträume in der Gesamtübersicht oder direkt im Kalender Eures gewünschten Dog-Campers — Hunde reisen bei uns immer kostenlos mit.',
        ),
        image: pick(texts.calHeroImage, '/images/fleet-einzelbetten-1.webp'),
        overviewTag: pick(texts.calOverviewTag, 'Live-Suche'),
        overviewHeadline: pick(
          texts.calOverviewHeadline,
          'Gesamtübersicht Verfügbarkeit Dog-Camper',
        ),
        singleTag: pick(texts.calSingleTag, 'Einzelkalender'),
        singleHeadline: pick(texts.calSingleHeadline, 'Fahrzeug direkt auswählen'),
      },
    },
  };

  const vehiclePages = (cmsVehicles.length ? cmsVehicles : vehiclePagesData)
    .filter((v) => v && v.visible !== false)
    .map((v) => {
      const base = staticContent.fleet.vehicles.find((fv) => fv.id === v.id) || {};
      const cleanImgs = (Array.isArray(v.images) ? v.images : []).filter(
        (img) => img && !isLegacyWpUrl(img),
      );
      const fallbackImg = pickSafeImg(v.image, base.image || '/images/philosophy-dogs.webp');
      return {
        ...v,
        images: cleanImgs.length ? cleanImgs : [fallbackImg],
      };
    });

  const seasonFallbacks = {
    fruehjahr: '/images/live/einzelbetten-1.webp',
    sommer: '/images/live/action-cross.webp',
    herbst: '/images/live/crossover.webp',
    winter: '/images/live/wohnwagen-2.webp',
  };
  const rawSeasons = Array.isArray(cms.pricing?.seasons) && cms.pricing.seasons.length
    ? cms.pricing.seasons
    : pricingPageData.seasons;

  const pricing = {
    ...pricingPageData,
    ...(cms.pricing || {}),
    seasons: rawSeasons.map((s) => ({
      ...s,
      image: pickSafeImg(s.image, seasonFallbacks[s.id] || '/images/live/einzelbetten-1.webp'),
    })),
    conditions:
      Array.isArray(cms.pricing?.conditions) && cms.pricing.conditions.length
        ? cms.pricing.conditions
        : pricingPageData.conditions,
  };

  return { content, vehiclePages, pricing };
}
