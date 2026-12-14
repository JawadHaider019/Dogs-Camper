import { Anton, DM_Sans, League_Spartan } from 'next/font/google';
import { MotionProvider } from '@/components/MotionProvider';
import { SiteContentProvider } from '@/components/SiteContentProvider';
import { getSiteData } from '@/lib/siteData';
import { HashBangHandler } from '@/components/HashBangHandler';
import { siteContent } from '@/data/content';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const leagueSpartan = League_Spartan({
  subsets: ['latin'],
  variable: '--font-league-spartan',
  display: 'swap',
});

// Condensed poster face for the hero statement only.
const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-anton',
  display: 'swap',
});

// The admin promises the client that a save is visible immediately, so the
// layout reads the CMS per request instead of being cached at build time.
export const dynamic = 'force-dynamic';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL('https://dog-camper.de'),
  title: 'Dog-Camper | Wohnmobilvermietung für Urlaub mit Hund am Niederrhein',
  description:
    'Bei Dog-Camper reisen Hunde als Ehrengäste kostenlos mit. Voll ausgestattete Wohnmobile, Allrad-Camper & Wohnwagen ab Niederkrüchten — ein Projekt der DS-Caravaning GmbH.',
  keywords: [
    'Wohnmobil mieten mit Hund',
    'Dog-Camper',
    'hundefreundliche Wohnmobilvermietung',
    'Wohnmobilvermietung Niederrhein',
    'Wohnmobilvermietung Düsseldorf',
    'Camper mieten mit Hund NRW',
  ],
  robots:
    process.env.NEXT_PUBLIC_SITE_NOINDEX === 'true'
      ? { index: false, follow: false }
      : { index: true, follow: true },
  alternates: {
    canonical: 'https://dog-camper.de/',
  },
  // Header, footer, admin and the favicon all resolve to this one path, so
  // swapping the logo file in src/data/content.js changes every appearance.
  icons: {
    icon: siteContent.brand.logo,
    shortcut: siteContent.brand.logo,
    apple: siteContent.brand.logo,
  },
  openGraph: {
    type: 'website',
    url: 'https://dog-camper.de/',
    locale: 'de_DE',
    title: 'Dog-Camper | Freiheit auf vier Rädern. Und vier Pfoten.',
    description:
      'Voll ausgestattete Wohnmobile & Wohnwagen speziell für den Urlaub mit Hund — ohne Aufpreis für Ihren Vierbeiner.',
    images: [
      {
        url: '/images/og-dog-camper.jpg',
        width: 1200,
        height: 630,
        alt: 'Dog-Camper Wohnmobilvermietung — Campingurlaub mit Hund',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dog-Camper | Wohnmobilurlaub mit Hund',
    description:
      'Voll ausgestattete Wohnmobile & Wohnwagen speziell für den Urlaub mit Hund — ohne Aufpreis für Ihren Vierbeiner.',
    images: ['/images/og-dog-camper.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Dog-Camper Wohnmobilvermietung (DS-Caravaning GmbH)',
  url: 'https://dog-camper.de',
  telephone: '+49-172-2111189',
  email: 'mietmich@dog-camper.de',
  founder: {
    '@type': 'Person',
    name: 'Detlef Scheer',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Wiesenstraße 48',
    postalCode: '41372',
    addressLocality: 'Niederkrüchten',
    addressCountry: 'DE',
  },
  sameAs: [
    'https://ds-caravaning.de',
    'https://caravan-vermieter-bund.de',
  ],
};

export default async function RootLayout({ children }) {
  const siteData = await getSiteData();

  return (
    <html
      lang="de-DE"
      className={`${dmSans.variable} ${leagueSpartan.variable} ${anton.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Scroll entrances ship with their start state inline, so without
            scripting the copy would never appear. Passed as a raw string:
            a browser with scripting on parses noscript children as text,
            and letting React hydrate them as elements breaks the page. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: '<style>main section:not(#top) [style*="opacity:0"],footer [style*="opacity:0"]{opacity:1 !important}main section:not(#top) [style*="translate"],footer [style*="translate"]{transform:none !important}main section:not(#top) [style*="blur("],footer [style*="blur("]{filter:none !important}main section:not(#top) [style*="clip-path:inset"],main section:not(#top) [style*="clip-path: inset"]{clip-path:none !important}.animate-marquee,.animate-marquee-reverse{animation:none !important}</style>',
          }}
        />
      </head>
      <body className="bg-[#FFFFFF] text-[#585828] antialiased selection:bg-[#A09048] selection:text-white">
        <a
          href="#hauptinhalt"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10000] focus:inline-flex focus:items-center focus:px-5 focus:py-3 focus:rounded-full focus:bg-[#384808] focus:text-white focus:font-spartan focus:font-bold focus:text-sm focus:uppercase focus:tracking-wider focus:shadow-lg focus:no-underline"
        >
          Zum Hauptinhalt springen
        </a>
        <HashBangHandler />
        <SiteContentProvider value={siteData}>
          <MotionProvider>{children}</MotionProvider>
        </SiteContentProvider>
      </body>
    </html>
  );
}
