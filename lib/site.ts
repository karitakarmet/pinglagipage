export const SITE_URL = 'https://www.pinglagi.eu';
export const LOCALES = ['et', 'en', 'ru'] as const;
export const DEFAULT_LOCALE = 'et';

// City landing pages (pages/pinglaed-*.tsx).
export const CITY_PATHS = {
  tallinn: '/pinglaed-tallinnas',
  haapsalu: '/pinglaed-haapsalus',
} as const;

const OG_LOCALE: Record<string, string> = { et: 'et_EE', en: 'en_GB', ru: 'ru_RU' };

// Absolute URL of a path in a given locale (default locale has no prefix).
export function localeUrl(path: string, locale: string): string {
  const clean = path === '/' ? '' : path.replace(/\/$/, '');
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
  return `${SITE_URL}${prefix}${clean}` || SITE_URL;
}

export function ogLocale(locale: string): string {
  return OG_LOCALE[locale] ?? OG_LOCALE[DEFAULT_LOCALE];
}

// Structured data so Google understands the business (name, phone, service area).
export const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: 'Pinglagi',
  url: SITE_URL,
  logo: `${SITE_URL}/logo-pinglagi-2.svg`,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: '+37258051866',
  email: 'info@pinglagi.eu',
  areaServed: { '@type': 'Country', name: 'Estonia' },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  knowsLanguage: ['et', 'ru', 'en'],
};
