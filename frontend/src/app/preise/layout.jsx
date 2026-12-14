export const metadata = {
  title: 'Preise & Mietbedingungen | Dog-Camper Wohnmobilvermietung',
  description:
    'Ganzjährige Festpreise ab 89,- € / Tag ohne Hunde-Aufpreis: Saisonzeiträume, Pauschalen, Kaution, Freikilometer, Urlaubsschutzbrief & Mietbedingungen.',
  alternates: {
    canonical: 'https://dog-camper.de/preise',
  },
  openGraph: {
    title: 'Preise & Mietbedingungen | Dog-Camper',
    description:
      'Ein Preis, volle Planungssicherheit: Ganzjährige Festpreise ohne versteckte Haustiergebühren.',
    url: 'https://dog-camper.de/preise',
    images: [
      {
        url: '/images/og-preise.jpg',
        width: 1200,
        height: 630,
        alt: 'Dog-Camper Preise & Mietbedingungen',
      },
    ],
    locale: 'de_DE',
    type: 'website',
  },
};

export default function PreiseLayout({ children }) {
  return children;
}
