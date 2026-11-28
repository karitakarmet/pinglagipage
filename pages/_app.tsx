import type { AppProps } from 'next/app';
import { useEffect } from 'react';
import { ChakraProvider } from '@chakra-ui/react';
import { GoogleTagManager } from '@next/third-parties/google';

import theme from '@/lib/theme';
import { track } from '@/lib/track';

export default function App({ Component, pageProps }: AppProps) {
  // Track clicks on any phone or email link on the site.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.('a[href^="tel:"], a[href^="mailto:"]');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      track(href.startsWith('tel:') ? 'phone_click' : 'email_click', { page: window.location.pathname });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return (
    <>
      <GoogleTagManager gtmId='GTM-TRQSTNNH' />
      <ChakraProvider theme={theme}>
        <Component {...pageProps} />
      </ChakraProvider>
    </>
  );
}
