export const metadata = {
  title: 'Fahrzeugvorstellung | Dog-Camper Wohnmobilvermietung',
  description:
    'Alle Dog-Camper Modelle im Detail: Hymer Crossover Allrad, Einzelbetten 1 & 2 mit Klima, Action Cross und Wohnwagen — inklusive Hundeausstattung.',
  alternates: {
    canonical: 'https://dog-camper.de/fahrzeugvorstellung',
  },
  openGraph: {
    title: 'Fahrzeugvorstellung | Dog-Camper',
    description:
      'Entdeckt alle fünf hundefreundlichen Wohnmobile und Wohnwagen von Dog-Camper im Detail.',
    url: 'https://dog-camper.de/fahrzeugvorstellung',
    images: [
      {
        url: '/images/og-fahrzeugvorstellung.jpg',
        width: 1200,
        height: 630,
        alt: 'Die Dog-Camper Fahrzeugflotte',
      },
    ],
    locale: 'de_DE',
    type: 'website',
  },
};

export default function FahrzeugvorstellungLayout({ children }) {
  return children;
}
