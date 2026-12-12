import fs from 'fs';
import path from 'path';
import { siteContent } from '@/data/content';
import { pricingPageData, vehiclePagesData } from '@/data/pages';

const DATA_DIR = path.join(process.cwd(), 'data');
const CMS_FILE = path.join(DATA_DIR, 'cms.json');

export function slugify(input) {
  return String(input || '')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || `beitrag-${Date.now()}`;
}

function buildInitialCmsData() {
  return {
    texts: {
      heroHeadline: siteContent.hero.headline,
      heroSubheadline: siteContent.hero.subheadline,
      welcomeTag: 'Dog-Camper',
      welcomeHeadline:
        'Dein Wohlbefinden & Eure Sicherheit stehen bei Dog-Camper an erster Stelle',
      abverkaufHeadline: siteContent.resale.headline,
      abverkaufDesc: siteContent.resale.desc,
      aboutHeadline: siteContent.aboutUs.headline,
      contactPhone: siteContent.company.phoneDisplay,
      contactEmail: siteContent.company.email,
    },
    vehicles: vehiclePagesData.map((v) => ({
      ...v,
      visible: true,
    })),
    pricing: {
      vehicleRates: pricingPageData.vehicleRates,
      fees: pricingPageData.fees,
      seasons: pricingPageData.seasons,
      protection: pricingPageData.protection,
    },
    reviews: siteContent.testimonials.items.map((item, idx) => ({
      id: `review-${idx + 1}`,
      ...item,
    })),
    blogPosts: [
      {
        id: 'post-1',
        slug: 'entspannt-mit-hund-im-wohnmobil-tipps-fuer-die-erste-reise',
        title: 'Entspannt mit Hund im Wohnmobil: Tipps für die erste Reise',
        date: '2026-12-01',
        excerpt:
          'Worauf Ihr bei der ersten Wohnmobil-Tour mit Eurem Vierbeiner achten solltet — von der Sicherung während der Fahrt bis zum passenden Stellplatz.',
        coverImage: '/images/philosophy-dogs.jpg',
        content:
          'Ein Urlaub im Wohnmobil bedeutet Freiheit pur — besonders, wenn der Hund einfach mitreisen darf.\n\n## Sicherheit während der Fahrt\n\nIn jedem unserer Dog-Camper ist eine passende Sicherungsangel und ein Gurtschloss-Adapter serienmäßig an Bord. So reist Euer Hund sicher und entspannt mit.\n\n## Alles Wichtige bereits eingepackt\n\nTrinknapf, Fressnapf, Hundeapotheke, Zeckenzange, Kotbeutel und Handtuch warten schon im Fahrzeug auf Euch — einfach einsteigen und losfahren.',
        published: true,
      },
      {
        id: 'post-2',
        slug: 'neu-ab-2027-dog-camper-action-cross-und-crossover-allrad',
        title: 'Neu ab 2027: Dog-Camper Action Cross & Crossover Allrad',
        date: '2026-11-18',
        excerpt:
          'Kompakter Reisewohnwagen mit Fußbodenerwärmung oder kraftvoller Hymer ML-T 570 Allrad — unsere Highlights für die Saison 2027.',
        coverImage: '/images/live/action-cross.jpg',
        content:
          'Für die kommende Reisesaison erweitern wir unsere Flotte um spannende Möglichkeiten für Aktivurlauber mit Hund.\n\n## Der Dog-Camper Action Cross\n\nMit 590 cm Länge und max. 1.500 kg Gesamtgewicht bleibt der Action Cross kompakt und wendig. Elektrische Fußbodenerwärmung, Backofen, Dusche und Smart-TV sorgen für maximalen Komfort.\n\n## Hymer ML-T 570 Crossover Allrad\n\n190 PS, Automatik und echte Autarkie — ideal für alle, die auch abseits der klassischen Routen unterwegs sein möchten.',
        published: true,
      },
    ],
  };
}

export function readCmsData() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(CMS_FILE)) {
    const initial = buildInitialCmsData();
    fs.writeFileSync(CMS_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  const raw = fs.readFileSync(CMS_FILE, 'utf8');
  return JSON.parse(raw);
}

export function writeCmsData(nextData) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${CMS_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(nextData, null, 2), 'utf8');
  fs.renameSync(tmpFile, CMS_FILE);
  return nextData;
}
