import { fetchCmsServer } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const baseUrl = 'https://dog-camper.de';
  const lastModified = new Date();
  const cms = await fetchCmsServer();

  const staticRoutes = [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/fahrzeugvorstellung`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/verfuegbarkeitskalender`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/preise`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/ratgeber`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/impressum`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/datenschutz`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const blogRoutes = (cms?.blogPosts || [])
    .filter((p) => p.published && p.slug)
    .map((post) => ({
      url: `${baseUrl}/ratgeber/${post.slug}`,
      lastModified: post.date ? new Date(post.date) : lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

  return [...staticRoutes, ...blogRoutes];
}
