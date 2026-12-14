import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getSiteData } from '@/lib/siteData';

export const metadata = {
  title: 'Datenschutz | Dog-Camper',
  description: 'Datenschutzerklärung gemäß DSGVO der Dog-Camper Wohnmobilvermietung (DS-Caravaning GmbH).',
  alternates: {
    canonical: 'https://dog-camper.de/datenschutz',
  },
};

export default async function DatenschutzPage() {
  const { company } = (await getSiteData()).content;
  return (
    <main className="min-h-screen bg-[#FFFFFF] py-16 sm:py-24 px-4 sm:px-6 lg:px-10">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-spartan font-bold text-[#384808] hover:text-[#889028] mb-8 no-underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Zurück zur Startseite</span>
        </Link>

        <div className="tech-card-cream p-8 sm:p-12 space-y-6">
          <h1 className="font-spartan font-extrabold text-3xl sm:text-4xl text-[#384808]">
            Datenschutzerklärung
          </h1>
          <div className="space-y-4 font-body text-sm sm:text-base text-[#585828] leading-relaxed">
            <p>
              Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Wir verarbeiten
              Ihre Daten daher ausschließlich auf Grundlage der gesetzlichen Bestimmungen (DSGVO,
              TKG).
            </p>
            <p>
              <strong>Verantwortliche Stelle:</strong>
              <br />
              {company.legalName} ({company.name})
              <br />
              {company.street}, {company.zipCity}
              <br />
              E-Mail: {company.email}
            </p>
            <p>
              <strong>Mietanfragen & Kontaktaufnahme:</strong>
              <br />
              Wenn Sie per E-Mail oder über unser Anfrageformular Kontakt mit uns aufnehmen, werden
              Ihre angegebenen Daten zwecks Bearbeitung der Anfrage und für den Fall von
              Anschlussfragen bei uns verarbeitet. Diese Daten geben wir nicht ohne Ihre
              Einwilligung weiter.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
