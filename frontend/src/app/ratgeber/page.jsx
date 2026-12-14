import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { fetchCmsServer, resolveMediaUrl } from '@/lib/api';
import { SubpageHeader } from '@/components/SubpageHeader';
import { BlogClientShell } from '@/components/BlogClientShell';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Ratgeber | Dog-Camper Wohnmobilvermietung',
  description:
    'Reisetipps, Fahrzeug-Neuheiten und Geschichten rund um den Wohnmobilurlaub mit Hund bei Dog-Camper.',
  alternates: {
    canonical: 'https://dog-camper.de/ratgeber',
  },
  openGraph: {
    title: 'Dog-Camper Ratgeber | Reisen mit Hund im Wohnmobil',
    description:
      'Tipps, Neuigkeiten und Erfahrungsberichte für Euren Campingurlaub mit Hund.',
    url: 'https://dog-camper.de/ratgeber',
    images: [
      {
        url: '/images/og-blog.jpg',
        width: 1200,
        height: 630,
        alt: 'Dog-Camper Ratgeber — Reisen mit Hund',
      },
    ],
    locale: 'de_DE',
    type: 'website',
  },
};

function formatDateDe(isoDate) {
  try {
    return new Intl.DateTimeFormat('de-DE', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export default async function RatgeberOverviewPage() {
  const cms = await fetchCmsServer();
  const posts = (cms?.blogPosts || [])
    .filter((p) => p.published)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <BlogClientShell>
      <SubpageHeader
        badge="Dog-Camper Ratgeber"
        iconName="book"
        currentLabel="Ratgeber"
        bgImage="/images/philosophy-dogs.webp"
        title="Neuigkeiten &amp; Reisetipps mit Hund"
        subtitle="Geschichten von unterwegs, praktische Tipps für Eure erste Wohnmobilreise mit Hund und Neuigkeiten rund um unsere Flotte."
      />

      <section className="py-16 sm:py-24 bg-[#F4F2E6]/45">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          {posts.length === 0 ? (
            <div className="bg-white border border-[#A09048]/35 p-10 text-center">
              <p className="font-body text-base text-[#585828] m-0">
                Aktuell sind noch keine Beiträge veröffentlicht.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="group bg-white border border-[#A09048]/35 hover:border-[#A09048] shadow-[0_20px_50px_-28px_rgba(23,32,2,0.18)] flex flex-col justify-between overflow-hidden transition-colors duration-300"
                >
                  <div>
                    <Link
                      href={`/ratgeber/${post.slug}`}
                      className="block relative aspect-[16/10] overflow-hidden bg-[#172002]"
                    >
                      <img
                        src={resolveMediaUrl(post.coverImage) || '/images/philosophy-dogs.webp'}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>

                    <div className="p-6 sm:p-7 space-y-3">
                      <div className="inline-flex items-center gap-1.5 font-spartan font-bold text-xs uppercase tracking-[0.1em] text-[#889028]">
                        <Calendar className="w-3.5 h-3.5" />
                        <time dateTime={post.date}>{formatDateDe(post.date)}</time>
                      </div>

                      <h2 className="font-spartan font-extrabold uppercase text-xl text-[#384808] leading-snug m-0">
                        <Link
                          href={`/ratgeber/${post.slug}`}
                          className="text-[#384808] hover:text-[#889028] transition-colors no-underline"
                        >
                          {post.title}
                        </Link>
                      </h2>

                      <p className="font-body text-sm text-[#585828] leading-relaxed m-0">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-[#F4F2E6]">
                    <Link
                      href={`/ratgeber/${post.slug}`}
                      className="inline-flex items-center gap-2 font-spartan font-extrabold text-xs uppercase tracking-[0.12em] text-[#384808] hover:text-[#889028] transition-colors no-underline"
                    >
                      <span>Beitrag lesen</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </BlogClientShell>
  );
}
