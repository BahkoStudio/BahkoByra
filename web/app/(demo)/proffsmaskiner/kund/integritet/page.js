import Matning from '../../Matning';

/* PROFFSMASKINER SVERIGE AB: integritet och cookies, proffsmaskiner.se/integritet/ (2026-12-14, Mathias ja).
   Lokal SEO-SOP 2026-12-11 steg 4.9: integritetssida länkad i sidfoten. Mall: gdmaleri/integritet.
   FINNS BARA PÅ KUNDDOMÄNEN: web/middleware.js skriver om proffsmaskiner.se/integritet/ hit (kundsidor),
   före regeln som skickar alla andra adresser till startsidan.
   Håll den sann: byts formulärtjänst, mätning eller inbäddningar ändras texten samma dag.

   VERIFIERAT (ur koden 2026-12-14):
   - Formuläret skickas via Web3Forms till Proffsmaskiners e-post (KUND_NYCKEL i ../../page.js), med
     fälten företag, telefon, e-post (valfritt), vad behöver ni och kort om jobbet.
   - GA4 laddas bara efter ja i samtyckesrutan (../../Matning.js, 'pm-consent').
   - Google-profilens karta är inbäddad som iframe från maps.google.com på startsidan.
   - Inga andra inbäddningar, inga externa typsnitt eller bilder. */
const DOMAN = 'https://proffsmaskiner.se';

export const metadata = {
  title: 'Integritet och cookies | Proffsmaskiner Sverige AB',
  description: 'Så hanterar Proffsmaskiner Sverige AB uppgifterna du lämnar i formuläret på proffsmaskiner.se, och vilka cookies sidan använder.',
  metadataBase: new URL(DOMAN),
  alternates: { canonical: `${DOMAN}/integritet/` },
  robots: { index: true, follow: true },
  icons: { icon: [{ url: '/proffsmaskiner/media/icon.png', type: 'image/png' }, { url: '/proffsmaskiner/media/favicon.ico' }], apple: '/proffsmaskiner/media/apple-touch-icon.png' },
};

const MORK = '#14181C';
const LANK = '#1F4E79';
const EPOST = 'info@proffsmaskiner.se';
const TEL = '08-545 899 90';
const TEL_HREF = 'tel:+46854589990';

const stil = {
  sida: { margin: 0, minHeight: '100vh', background: '#FBF8F3', color: MORK, fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', lineHeight: 1.6 },
  topp: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', padding: '1rem clamp(1rem, 4vw, 3rem)', borderBottom: '1px solid rgba(0,0,0,.1)', background: '#fff' },
  namn: { color: MORK, fontWeight: 700, fontSize: '1.1rem', textDecoration: 'none' },
  tillbaka: { color: LANK, textDecoration: 'underline', textUnderlineOffset: 3, fontWeight: 600, padding: '0.6rem 0' },
  inner: { maxWidth: 720, margin: '0 auto', padding: 'clamp(2rem, 6vw, 4rem) clamp(1rem, 4vw, 2rem) 5rem' },
  eyebrow: { color: LANK, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', fontSize: '.8rem' },
  h1: { fontSize: 'clamp(1.9rem, 5vw, 2.8rem)', lineHeight: 1.1, margin: '.4rem 0 1rem' },
  lede: { fontSize: '1.15rem', margin: '0 0 2rem' },
  h2: { fontSize: '1.25rem', margin: '2rem 0 .5rem' },
  p: { margin: '0 0 .9rem' },
  a: { color: LANK, textDecoration: 'underline', textUnderlineOffset: 3 },
  fot: { marginTop: '3rem', paddingTop: '1rem', borderTop: '1px solid rgba(0,0,0,.1)', fontSize: '.95rem' },
};

export default function ProffsmaskinerIntegritet() {
  return (
    <div style={stil.sida}>
      <header style={stil.topp}>
        <a href={'/'} style={stil.namn}>Proffsmaskiner Sverige AB</a>
        <a href={'/'} style={stil.tillbaka}>Till startsidan</a>
      </header>
      <main style={stil.inner}>
        <span style={stil.eyebrow}>Integritet</span>
        <h1 style={stil.h1}>Så hanterar vi dina uppgifter</h1>
        <p style={stil.lede}>
          Kort version: det du skriver i formuläret använder vi bara för att svara dig och lämna en
          offert. Vi säljer inget vidare och skickar inga nyhetsbrev. Statistik från Google Analytics
          används bara om du säger ja.
        </p>

        <h2 style={stil.h2}>Vem som ansvarar</h2>
        <p style={stil.p}>
          Proffsmaskiner Sverige AB, org.nr 559154-6329, Bäckvägen 20, 192 54 Sollentuna. Frågor om dina uppgifter:{' '}
          <a style={stil.a} href={`mailto:${EPOST}`}>{EPOST}</a> eller{' '}
          <a style={stil.a} href={TEL_HREF}>{TEL}</a>.
        </p>

        <h2 style={stil.h2}>Formuläret</h2>
        <p style={stil.p}>
          Företagsnamn, telefon, e-post om du anger den, vad ni behöver och det du skriver om jobbet skickas via tjänsten Web3Forms till vår e-post. Svarar du på frågan om hur du hittade oss följer svaret med. Vi använder uppgifterna för att
          återkomma till dig och för att lämna offert. De sparas i vår e-post så länge ärendet pågår
          och enligt bokföringslagen om det blir ett uppdrag.
        </p>

        <h2 style={stil.h2}>Cookies och statistik</h2>
        <p style={stil.p}>
          Sidan använder Google Analytics för att se hur många som besöker den och vilka sidor som
          leder till förfrågningar. Det sätter cookies och laddas bara om du har godkänt det i rutan
          som visas vid första besöket. Du kan ändra dig när som helst via länken{' '}
          <a style={stil.a} href="#cookieval">Cookieinställningar</a>. Ditt val sparas i din webbläsare.
        </p>
        <p style={stil.p}>
          Kartan på startsidan hämtas från Google Maps. När den visas får Google din IP-adress och kan
          sätta egna cookies enligt sin policy.
        </p>

        <h2 style={stil.h2}>Dina rättigheter</h2>
        <p style={stil.p}>
          Du kan be oss visa, rätta eller radera de uppgifter vi har om dig. Skriv till{' '}
          <a style={stil.a} href={`mailto:${EPOST}`}>{EPOST}</a>. Är du missnöjd med hur vi hanterar
          dina uppgifter kan du vända dig till Integritetsskyddsmyndigheten (IMY).
        </p>

        <p style={stil.fot}>Uppdaterad 21 december 2026.</p>
      </main>
      <Matning />
    </div>
  );
}
