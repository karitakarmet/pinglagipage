/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ['et', 'en', 'ru'],
    defaultLocale: 'et',
    localeDetection: false,
  },
  async redirects() {
    return [
      // Old Google Ads landing page address
      { source: '/pinglaed/hinnapakkumine', destination: '/pricing', permanent: true },
      { source: '/pinglaed', destination: '/pricing', permanent: true },
    ];
  },
};

module.exports = nextConfig;
