// Rot-layout för renaror.se. Sidorna kommer från web/app/(demo)/renaror/ (kopiera.mjs).
// RENAROR_GSC_META = innehållet i Search Consoles meta-tagg, om verifieringen via DNS inte räcker. Valfri.
const GSC_META = process.env.RENAROR_GSC_META || '';

export const metadata = {
  metadataBase: new URL('https://www.renaror.se'),
  openGraph: { type: 'website', locale: 'sv_SE', siteName: 'Rena Rör i Väst' },
};

export default function Layout({ children }) {
  return (
    <html lang="sv">
      <head>{GSC_META ? <meta name="google-site-verification" content={GSC_META} /> : null}</head>
      <body>{children}</body>
    </html>
  );
}
