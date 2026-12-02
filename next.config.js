/** @type {import('next').NextConfig} */

// Old English page addresses → new Estonian ones (permanent, so Google moves rankings over).
// With i18n on, each rule also covers /en/... and /ru/... automatically.
const renamed = {
  '/ceiling-types': '/pinglae-tuubid',
  '/pricing': '/pinglae-hind',
  '/services': '/teenused',
  '/about': '/meist',
  '/faq': '/kkk',
  '/gallery': '/meie-tood',
  '/contact': '/kontakt',
  '/callback': '/telli-kone',
  '/privacy-policy': '/privaatsuspoliitika',
};

const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ['et', 'en', 'ru'],
    defaultLocale: 'et',
    localeDetection: false,
  },
  async redirects() {
    return [
      // Old Google Ads landing page address (points straight to the new page, no redirect chain)
      { source: '/pinglaed/hinnapakkumine', destination: '/pinglae-hind', permanent: true },
      { source: '/pinglaed', destination: '/pinglae-hind', permanent: true },
      ...Object.entries(renamed).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
};

module.exports = nextConfig;
