import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, CalendarDays } from 'lucide-react';
import { fetchCmsServer, resolveMediaUrl } from '@/lib/api';
import { SubpageHeader } from '@/components/SubpageHeader';
import { BlogClientShell } from '@/components/BlogClientShell';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cms = await fetchCmsServer();
  const post = (cms?.blogPosts || []).find((p) => p.slug === slug && p.published);
  if (!post) {
    return { title: 'Beitrag nicht gefunden | Dog-Camper' };
  }
  const cover = resolveMediaUrl(post.coverImage);
  return {
    title: `${post.title} | Dog-Camper Blog`,
    description: post.excerpt,
    alternates: {
      canonical: `https://dog-camper.de/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://dog-camper.de/blog/${post.slug}`,
      images: [{ url: cover || '/images/og-blog.jpg' }],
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

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const cms = await fetchCmsServer();
  const post = (cms?.blogPosts || []).find((p) => p.slug === slug && p.published);

  if (!post) {
    notFound();
  }

  const blocks = String(post.content || '')
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <BlogClientShell>
      <SubpageHeader
        badge={formatDateDe(post.date)}
        iconName="calendar"
        currentLabel="Blog"
        bgImage={resolveMediaUrl(post.coverImage) || '/images/philosophy-dogs.webp'}
        title={post.title}
        subtitle={post.excerpt}
      />

      <article className="py-14 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-spartan font-bold text-xs uppercase tracking-[0.12em] text-[#384808] hover:text-[#889028] transition-colors no-underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Zurück zur Blog-Übersicht</span>
          </Link>

          {post.coverImage && (
            <div className="border border-[#A09048]/40 bg-[#172002] overflow-hidden shadow-[0_24px_60px_-28px_rgba(23,32,2,0.22)]">
              <img
                src={resolveMediaUrl(post.coverImage)}
                alt={post.title}
                loading="lazy"
                decoding="async"
                className="w-full max-h-[520px] object-cover"
              />
            </div>
          )}

          <div className="space-y-5 font-body text-base sm:text-lg text-[#585828] leading-relaxed">
            {blocks.map((block, idx) => {
              if (block.startsWith('## ')) {
                return (
                  <h2
                    key={idx}
                    className="font-spartan font-extrabold uppercase text-2xl sm:text-3xl text-[#384808] pt-4 m-0"
                  >
                    {block.replace(/^##\s+/, '')}
                  </h2>
                );
              }
              if (block.startsWith('![')) {
                const match = block.match(/^!\[(.*?)\]\((.*?)\)$/);
                if (match) {
                  return (
                    <figure key={idx} className="my-6 border border-[#A09048]/35 overflow-hidden">
                      <img src={match[2]} alt={match[1]} loading="lazy" decoding="async" className="w-full object-cover" />
                    </figure>
                  );
                }
              }
              return (
                <p key={idx} className="m-0">
                  {block}
                </p>
              );
            })}
          </div>

          <div className="pt-8 border-t border-[#A09048]/25 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/blog"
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
