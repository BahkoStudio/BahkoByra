/** @type {import('next').NextConfig} */
// 301:or från den gamla WordPress-sajten på renaror.se (page-sitemap.xml hämtad 2026-12-21, 13 sidor).
// Samma slug som förut, ingen regel: avloppsspolning, rorinspektion, stamspolning, avloppsjour, byta-avlopp.
const SAKERHETSHEADERS = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];
const GAMLA = {
  'rensa-avloppsbrunn': '/avloppsbrunn/',
  'stopp-i-avlopp': '/avloppsspolning/',
  'stopp-i-toaletten': '/avloppsspolning/',
  'vanliga-avloppsproblem': '/',
  'spolbilar': '/',
  'prislista': '/#priser',
  'kontakta-oss': '/#kontakt',
};
const nextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  // Vercels bildoptimering svarade 402 (kvoten slut) 2026-12-14. Ett nytt projekt har ingen cache att falla
  // tillbaka på, så bilderna serveras som de är. Filerna i public/renaror/media är redan nedskalade.
  images: { unoptimized: true },
  async headers() {
    return [{ source: '/:path*', headers: SAKERHETSHEADERS }];
  },
  async redirects() {
    return [
      ...Object.entries(GAMLA).map(([s, destination]) => ({ source: `/${s}/`, destination, statusCode: 301 })),
      // Demoadressens prefix, om någon länkat /renaror/... på domänen. Media ligger kvar under /renaror/media/.
      { source: '/renaror', destination: '/', statusCode: 301 },
      { source: '/renaror/:slug((?!media$)[^/]+)', destination: '/:slug/', statusCode: 301 },
      // WordPress-filer och flöden som kan vara länkade eller indexerade.
      { source: '/wp-content/:path*', destination: '/', statusCode: 301 },
      { source: '/wp-admin/:path*', destination: '/', statusCode: 302 },
      { source: '/feed', destination: '/', statusCode: 301 },
    ];
  },
};

export default nextConfig;
