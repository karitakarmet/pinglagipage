import { Box } from '@chakra-ui/react';
import Header from './Header';
import Footer from './Footer';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useT } from '@/lib/useT';
import { LOCALES, DEFAULT_LOCALE, SITE_URL, localeUrl, ogLocale, businessJsonLd } from '@/lib/site';

type Props = {
  children: React.ReactNode;
  pageTitle?: string;
  // Full <title> for search results; overrides the "pageTitle – brand" pattern.
  metaTitle?: string;
  description?: string;
  noindex?: boolean;
  // Extra structured data for this page (e.g. a city service page).
  jsonLd?: object;
};

export default function Layout({ children, pageTitle, metaTitle, description, noindex, jsonLd }: Props) {
  const t = useT();
  const { locale = DEFAULT_LOCALE, asPath } = useRouter();
  const title = metaTitle ?? (pageTitle ? `${pageTitle} – ${t.brand}` : `${t.brand} – ${t.footer.tagline}`);
  const path = asPath.split(/[?#]/)[0] || '/';
  const canonical = localeUrl(path, locale);
  const image = `${SITE_URL}/og-image.jpg`;

  return (
    <Box>
      <Head>
        <title>{title}</title>
        {description && <meta name="description" content={description} />}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {noindex && <meta name="robots" content="noindex, follow" />}

        <link rel="canonical" href={canonical} />
        {LOCALES.map((l) => (
          <link key={l} rel="alternate" hrefLang={l} href={localeUrl(path, l)} />
        ))}
        <link rel="alternate" hrefLang="x-default" href={localeUrl(path, DEFAULT_LOCALE)} />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={t.brand} />
        <meta property="og:title" content={title} />
        {description && <meta property="og:description" content={description} />}
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content={ogLocale(locale)} />
        <meta name="twitter:card" content="summary_large_image" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        {jsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        )}
      </Head>
      <Header />
      <Box as="main" minH="60vh">
        {children}
      </Box>
      <Footer />
    </Box>
  );
}
