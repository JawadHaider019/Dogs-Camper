import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { readCmsData, slugify, writeCmsData } from '@/lib/cms';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = readCmsData();
  return NextResponse.json(data);
}

export async function PUT(request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'Nicht angemeldet.' }, { status: 401 });
  }

  try {
    const incoming = await request.json();
    const current = readCmsData();

    const next = {
      texts: incoming.texts ?? current.texts,
      vehicles: Array.isArray(incoming.vehicles) ? incoming.vehicles : current.vehicles,
      pricing: incoming.pricing ?? current.pricing,
      reviews: Array.isArray(incoming.reviews) ? incoming.reviews : current.reviews,
      blogPosts: Array.isArray(incoming.blogPosts)
        ? incoming.blogPosts.map((post) => ({
            ...post,
            slug: post.slug ? slugify(post.slug) : slugify(post.title),
          }))
        : current.blogPosts,
    };

    writeCmsData(next);
    return NextResponse.json({ ok: true, data: next });
  } catch {
    return NextResponse.json(
      { error: 'Daten konnten nicht gespeichert werden.' },
      { status: 400 },
    );
  }
}
