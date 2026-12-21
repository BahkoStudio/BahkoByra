import Matning from './Matning';

// Rot-layout för renaror.se. Sidorna kommer från web/app/(demo)/renaror/ (kopiera.mjs).
// Matning = GA4 efter samtycke (2026-12-21), bara på domänen.
// Search Consoles meta-tagg för https://www.renaror.se/ (egendomen lades till av Cowork 2026-12-21, webbadressprefix).
// Värdet är publikt av design: det står i sidans HTML. RENAROR_GSC_META i Vercel går före, om den sätts.
const GSC_META = process.env.RENAROR_GSC_META || 'Ctm76JTfwoVF4RQpjE7FqgRfPXJNEtQMRJOc0AV32S0';

export const metadata = {
  metadataBase: new URL('https://www.renaror.se'),
  openGraph: { type: 'website', locale: 'sv_SE', siteName: 'Rena Rör i Väst' },
};

export default function Layout({ children }) {
  return (
    <html lang="sv">
      <head>{GSC_META ? <meta name="google-site-verification" content={GSC_META} /> : null}</head>
      <body>
        {children}
        <Matning />
      </body>
    </html>
  );
}
