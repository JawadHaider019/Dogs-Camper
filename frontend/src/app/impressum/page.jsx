import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getSiteData } from '@/lib/siteData';

export const metadata = {
  title: 'Impressum | Dog-Camper Wohnmobilvermietung',
  description: 'Impressum und gesetzliche Angaben der DS-Caravaning GmbH / Dog-Camper.',
  alternates: {
    canonical: 'https://dog-camper.de/impressum',
  },
};

export default async function ImpressumPage() {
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
            Impressum
          </h1>
          <div className="space-y-4 font-body text-sm sm:text-base text-[#585828] leading-relaxed">
            <p>
              <strong>{company.name} — Wohnmobilvermietung</strong>
              <br />
              {company.legalName}
              <br />
              {company.street}
              <br />
              {company.zipCity}
            </p>
            <p>
              <strong>Geschäftsführer:</strong> {company.founder}
            </p>
            <p>
              <strong>Kontakt:</strong>
              <br />
              Telefon: {company.phoneDisplay}
              <br />
              E-Mail: {company.email}
            </p>
            <p>
              <strong>Registereintrag &amp; Steuernummer:</strong>
              <br />
              Handelsregister: {company.hrb}
              <br />
              USt-IdNr.: {company.ustId}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
