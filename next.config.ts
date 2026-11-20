import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  distDir: 'dist',
  /**
   * Container builds emit a standalone server; Vercel and local builds do not.
   *
   * The Dockerfile used to copy the build output and run `next start` in a
   * stage with no `src/`. `/og` reads its Arabic font from `src/app/og/` at
   * request time, so every social card in a container returned 500 (reproduced:
   * ENOENT on the .ttf). Standalone output traces the font in through
   * `outputFileTracingIncludes`, so it survives into a minimal image.
   *
   * Headers and redirects were suspected too and turned out fine: they are
   * compiled into `routes-manifest.json` at build time, which the old image did
   * copy. Recorded so nobody "fixes" that again. Gated on an explicit variable
   * so Vercel's own pipeline and `next start` for the browser suite are
   * untouched.
   */
  output: process.env.NEXT_OUTPUT === 'standalone' ? 'standalone' : undefined,
  reactStrictMode: true,
  // Metadata in <head> for every client, not streamed into <body>. Next 15
  // streams it on request-time pages for any user agent it does not recognise
  // as a bot, and /[lang]/faq became request-time (admin-edited FAQs):
  // Lighthouse then found no meta description (SEO 91), and so would any link
  // preview crawler missing from Next's bot list. Prerendered pages are
  // unaffected either way.
  htmlLimitedBots: /.*/,
  // `X-Powered-By: Next.js` tells a scanner which framework to look for
  // exploits against, and buys the visitor nothing.
  poweredByHeader: false,
  // The /og social-card route reads this font off disk at request time; without
  // an explicit trace entry it is not copied into the deployed function bundle
  // and every Arabic card renders as tofu boxes (or 500s).
  outputFileTracingIncludes: {
    '/og': ['./src/app/og/*.ttf'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    // No remote image hosts are allowed. A leftover entry for a random-face
    // avatar service sat here from the template; this site shows no people it
    // cannot name, so there is nothing to fetch and nothing to proxy.
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          // Browsers removed the XSS auditor; where it lingers, `1; mode=block`
          // can be abused to selectively blank parts of a page. OWASP's current
          // advice is to send `0` and rely on CSP instead.
          {
            key: 'X-XSS-Protection',
            value: '0',
          },
          // A deliberately narrow CSP: only directives that cannot break the
          // page. Next.js inlines bootstrap scripts and this site inlines a
          // lang/dir script, so a script-src policy needs nonces and is a
          // separate change. These four still close real holes: no injected
          // <base> rewriting every relative URL, no plugin content, forms can
          // only post back to this origin, and only this origin may frame us
          // (the CSP successor to X-Frame-Options: SAMEORIGIN).
          {
            key: 'Content-Security-Policy',
            value: "base-uri 'self'; object-src 'none'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests",
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
  async redirects() {
    // Arabic is Novixa's default and primary language.
    return [
      {
        source: '/',
        destination: '/ar',
        permanent: true,
      },
      {
        source: '/team',
        destination: '/ar/team',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/ar/contact',
        permanent: true,
      },
      {
        source: '/services',
        destination: '/ar/services',
        permanent: true,
      },
      {
        source: '/solutions',
        destination: '/ar/solutions',
        permanent: true,
      },
      {
        source: '/products',
        destination: '/ar/products',
        permanent: true,
      },
      {
        source: '/work',
        destination: '/ar/work',
        permanent: true,
      },
      {
        source: '/insights',
        destination: '/ar/insights',
        permanent: true,
      },
      {
        source: '/industries',
        destination: '/ar/industries',
        permanent: true,
      },
      {
        source: '/start-project',
        destination: '/ar/start-project',
        permanent: true,
      },
      {
        source: '/about',
        destination: '/ar/about',
        permanent: true,
      },
      {
        source: '/about-us',
        destination: '/ar/about',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
