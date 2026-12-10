/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  // `next dev` and `next build` both write to .next, so a production build
  // run while the dev server is up deletes the cache files that server is
  // still using (ENOENT on 0.pack.gz). Setting NEXT_DIST_DIR gives a build
  // its own directory and leaves the running dev server alone.
  // Unset, this is exactly the default.
  distDir: process.env.NEXT_DIST_DIR || '.next',
};

export default nextConfig;
