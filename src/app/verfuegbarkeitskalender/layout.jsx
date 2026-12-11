export const metadata = {
  title: 'Verfügbarkeitskalender | Dog-Camper Wohnmobilvermietung',
  description:
    'Live-Verfügbarkeit aller Dog-Camper Wohnmobile und Wohnwagen prüfen — Gesamtübersicht und Einzelkalender für Crossover Allrad, Einzelbetten, Action Cross & Wohnwagen.',
  alternates: {
    canonical: 'https://dog-camper.de/verfuegbarkeitskalender',
  },
  openGraph: {
    title: 'Verfügbarkeitskalender aller Fahrzeuge | Dog-Camper',
    description:
      'Freie Reisezeiträume für Ihren Wohnmobilurlaub mit Hund direkt online prüfen.',
    url: 'https://dog-camper.de/verfuegbarkeitskalender',
    locale: 'de_DE',
    type: 'website',
  },
};

export default function VerfuegbarkeitskalenderLayout({ children }) {
  return children;
}
