import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CalendarDays, Check, HelpCircle } from 'lucide-react';
import { fetchCmsServer, resolveMediaUrl } from '@/lib/api';
import { SubpageHeader } from '@/components/SubpageHeader';
import { BlogClientShell } from '@/components/BlogClientShell';
import { MarkdownArticle } from '@/components/MarkdownArticle';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cms = await fetchCmsServer();
  const post = (cms?.blogPosts || []).find((p) => p.slug === slug && p.published);
  if (!post) {
    return { title: 'Beitrag nicht gefunden | Dog-Camper' };
  }
  const cover = resolveMediaUrl(post.coverImage);
  const seoTitle = post.metaTitle?.trim() || `${post.title} | Dog-Camper Ratgeber`;
  const seoDesc = post.metaDescription?.trim() || post.excerpt;
  return {
    title: seoTitle,
    description: seoDesc,
    keywords: post.focusKeyword || undefined,
    alternates: {
      canonical: `https://dog-camper.de/ratgeber/${post.slug}`,
    },
    openGraph: {
      title: seoTitle,
      description: seoDesc,
      url: `https://dog-camper.de/ratgeber/${post.slug}`,
      images: [{ url: cover || '/images/og-blog.jpg', alt: post.altText || post.title }],
      locale: 'de_DE',
      type: 'article',
    },
  };
}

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

export default async function RatgeberPostPage({ params }) {
  const { slug } = await params;
  const cms = await fetchCmsServer();
  const post = (cms?.blogPosts || []).find((p) => p.slug === slug && p.published);

  if (!post) {
    notFound();
  }

  return (
    <BlogClientShell>
      <SubpageHeader
        badge={formatDateDe(post.date)}
        iconName="calendar"
        currentLabel="Ratgeber"
        bgImage={resolveMediaUrl(post.coverImage) || '/images/philosophy-dogs.webp'}
        title={post.title}
        subtitle={post.excerpt}
      />

      <article className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <Link
            href="/ratgeber"
            className="inline-flex items-center gap-2 font-spartan font-bold text-xs uppercase tracking-[0.12em] text-[#384808] hover:text-[#889028] transition-colors no-underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Zurück zur Ratgeber-Übersicht</span>
          </Link>

          {post.coverImage && (
            <div className="border border-[#A09048]/40 bg-[#172002] overflow-hidden shadow-[0_24px_60px_-28px_rgba(23,32,2,0.22)]">
              <img
                src={resolveMediaUrl(post.coverImage)}
                alt={post.altText || post.title}
                loading="lazy"
                decoding="async"
                className="w-full max-h-[520px] object-cover"
              />
            </div>
          )}

          {Array.isArray(post.takeaways) && post.takeaways.length > 0 && (
            <div className="bg-[#F4F2E6] border border-[#A09048]/45 p-6 space-y-3">
              <div className="font-spartan font-extrabold uppercase text-xs tracking-[0.14em] text-[#384808]">
                Auf einen Blick
              </div>
              <ul className="space-y-2 m-0 p-0 list-none">
                {post.takeaways.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-[#384808]">
                    <Check className="w-4 h-4 text-[#889028] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <MarkdownArticle content={post.content} />

          {Array.isArray(post.faqs) && post.faqs.some((f) => f.q?.trim()) && (
            <div className="pt-8 border-t border-[#A09048]/25 space-y-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#889028]" />
                <h2 className="font-spartan font-extrabold uppercase text-2xl text-[#384808] m-0">
                  Häufige Fragen (FAQ)
                </h2>
              </div>
              <div className="space-y-3">
                {post.faqs
                  .filter((f) => f.q?.trim())
                  .map((faq, i) => (
                    <div key={i} className="bg-[#F4F2E6]/55 border border-[#A09048]/35 p-5 space-y-1.5">
                      <h3 className="font-spartan font-extrabold text-base text-[#384808] m-0">
                        {faq.q}
                      </h3>
                      <p className="font-body text-sm sm:text-base text-[#585828] m-0 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {(post.ctaHeading || post.ctaLabel) && (
            <div className="bg-[#384808] text-white border border-[#A09048]/50 p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <h3 className="font-spartan font-extrabold uppercase text-xl text-white m-0">
                  {post.ctaHeading || 'Bereit für euren Urlaub mit Hund?'}
                </h3>
                {post.ctaDesc && (
                  <p className="font-body text-sm text-[#F4F2E6]/90 m-0">{post.ctaDesc}</p>
                )}
              </div>
              <Link
                href={post.ctaHref || '/verfuegbarkeitskalender'}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#A09048] hover:bg-white text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider no-underline shrink-0 transition-colors"
              >
                <span>{post.ctaLabel || 'Verfügbarkeit prüfen'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@graph': [
                  {
                    '@type': 'BlogPosting',
                    headline: post.title,
                    description: post.metaDescription || post.excerpt,
                    image: resolveMediaUrl(post.coverImage) || undefined,
                    datePublished: post.date,
                    dateModified: post.updatedDate || post.date,
                    author: { '@type': 'Person', name: post.author || 'Dog-Camper Redaktion' },
                  },
                  ...(Array.isArray(post.faqs) && post.faqs.some((f) => f.q?.trim())
                    ? [
                        {
                          '@type': 'FAQPage',
                          mainEntity: post.faqs
                            .filter((f) => f.q?.trim() && f.a?.trim())
                            .map((f) => ({
                              '@type': 'Question',
                              name: f.q,
                              acceptedAnswer: { '@type': 'Answer', text: f.a },
                            })),
                        },
                      ]
                    : []),
                ],
              }),
            }}
          />

          <div className="pt-8 border-t border-[#A09048]/25 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/ratgeber"
              className="inline-flex items-center gap-2 h-11 px-5 bg-[#F4F2E6] border border-[#A09048]/40 text-[#384808] hover:bg-[#384808] hover:text-white font-spartan font-bold text-xs uppercase tracking-wider transition-colors no-underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Alle Beiträge</span>
            </Link>

            <Link
              href="/verfuegbarkeitskalender"
              className="inline-flex items-center gap-2 h-11 px-6 bg-[#384808] hover:bg-[#A09048] text-white hover:text-[#172002] font-spartan font-extrabold text-xs uppercase tracking-wider transition-colors no-underline"
            >
              <CalendarDays className="w-4 h-4" />
              <span>Verfügbarkeit prüfen</span>
            </Link>
          </div>
        </div>
      </article>
    </BlogClientShell>
  );
}
