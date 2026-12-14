export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // The admin lives behind a login and must stay out of the index; the API
      // routes carry no crawlable content.
      disallow: ['/admin', '/api/'],
    },
    sitemap: 'https://dog-camper.de/sitemap.xml',
  };
}
