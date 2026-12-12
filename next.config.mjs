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
      {
        source: '/datenschutzerklaerung',
        destination: '/datenschutz',
        permanent: true,
      },
      {
        source: '/fahrzeuge',
        destination: '/fahrzeugvorstellung',
        permanent: true,
      },
      {
        source: '/verfuegbarkeit',
        destination: '/verfuegbarkeitskalender',
        permanent: true,
      },
      {
        source: '/trip',
        destination: '/',
        permanent: true,
      },
      {
        source: '/beispiel-seite',
        destination: '/',
        permanent: true,
      },
      {
        source: '/dt_gallery',
        destination: '/fahrzeugvorstellung',
        permanent: true,
      },
      {
        source: '/dt_gallery/:path*',
        destination: '/fahrzeugvorstellung',
        permanent: true,
      },
      {
        source: '/category/:path*',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/author/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/2016/:path*',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/2017/:path*',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/2022/:path*',
        destination: '/blog',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
