/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  // `next dev` and `next build` both write to .next, so a production build
  // run while the dev server is up deletes the cache files that server is
  // still using. Setting NEXT_DIST_DIR gives a build its own directory.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  async redirects() {
    return [
      // The blog became the Ratgeber; the old URLs stay indexed and linked,
      // so they move permanently rather than 404.
      {
        source: '/blog',
        destination: '/ratgeber',
        statusCode: 301,
      },
      {
        source: '/blog/:slug',
        destination: '/ratgeber/:slug',
        statusCode: 301,
      },
      {
        source: '/datenschutzerklaerung',
        destination: '/datenschutz',
        statusCode: 301,
      },
      {
        source: '/fahrzeuge',
        destination: '/fahrzeugvorstellung',
        statusCode: 301,
      },
      {
        source: '/verfuegbarkeit',
        destination: '/verfuegbarkeitskalender',
        statusCode: 301,
      },
      {
        source: '/trip',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/beispiel-seite',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/dt_gallery',
        destination: '/fahrzeugvorstellung',
        statusCode: 301,
      },
      {
        source: '/dt_gallery/:path*',
        destination: '/fahrzeugvorstellung',
        statusCode: 301,
      },
      {
        source: '/category/:path*',
        destination: '/ratgeber',
        statusCode: 301,
      },
      {
        source: '/author/:path*',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/2016/:path*',
        destination: '/ratgeber',
        statusCode: 301,
      },
      {
        source: '/2017/:path*',
        destination: '/ratgeber',
        statusCode: 301,
      },
      {
        source: '/2022/:path*',
        destination: '/ratgeber',
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
