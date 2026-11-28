import { Html, Head, Main, NextScript, DocumentProps } from 'next/document';

export default function Document(props: DocumentProps) {
  // Tell browsers and Google which language each page is in (et / en / ru).
  const lang = props.__NEXT_DATA__.locale ?? 'et';
  return (
    <Html lang={lang}>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
