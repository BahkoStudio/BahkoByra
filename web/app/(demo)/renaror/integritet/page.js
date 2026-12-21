import { BAS, TEL, TELHREF, kontakt, tema, metadataBas, ikoner } from '../_rr';

/* RENA RÖR I VÄST AB: integritet (/renaror/integritet/, på domänen www.renaror.se/integritet/).
   Skriven 2026-12-21, lokal SEO-SOP 2026-12-18 steg 4.9: integritetssida länkad i sidfoten.
   Mall: gdmaleri/integritet. extern/renaror/kopiera.mjs byter metadataBas mot canonical vid bygget.
   Håll den sann: byts formulärtjänst, mätning eller inbäddningar ändras texten samma dag.

   VERIFIERAT (ur koden 2026-12-21):
   - Formuläret skickas via Web3Forms med demonyckeln: förfrågan landar hos Bahko Byrå, som lämnar
     den vidare (formular i _rr.js har ingen egen nyckel än). NÄR CLAUDIOS NYCKEL LÄGGS IN: skriv om
     stycket Formuläret till "skickas via tjänsten Web3Forms till vår e-post".
   - Fälten: kundtyp, namn, telefon, e-post, vad det gäller, hur du hittade oss (valfritt),
     meddelande och upp till fem bilder (BildUpload.js).
   - "Föreslå en tid" öppnar ett mejl till kontakt@renaror.se i besökarens eget mejlprogram.
   - GA4 (G-4HYGB57852) laddas bara på www.renaror.se och bara efter ja i samtyckesrutan
     (extern/renaror/app/Matning.js, 'rr-consent'), sedan 2026-12-21. Demokopian på bahkobyra.se mäter inget.
     Inga Instagram-inbäddningar på sidorna.
   - Google-profilens karta är inbäddad som iframe från maps.google.com på startsidan (page.js). */
export const metadata = {
  title: 'Integritet · Rena Rör i Väst',
  description: 'Så hanterar Rena Rör i Väst AB uppgifterna du lämnar i formuläret på renaror.se.',
  icons: ikoner,
  ...metadataBas,
};

const MORK = tema.mork;
const LANK = tema.accentText;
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

export default function RenaRorIntegritet() {
  return (
    <div style={stil.sida}>
      <header style={stil.topp}>
        <a href={`${BAS}/`} style={stil.namn}>Rena Rör i Väst</a>
        <a href={`${BAS}/`} style={stil.tillbaka}>Till startsidan</a>
      </header>
      <main style={stil.inner}>
        <span style={stil.eyebrow}>Integritet</span>
        <h1 style={stil.h1}>Så hanterar vi dina uppgifter</h1>
        <p style={stil.lede}>
          Kort version: det du skriver i formuläret använder vi bara för att svara dig, boka en tid
          och lämna pris. Vi säljer inget vidare och skickar inga nyhetsbrev. Statistik från Google
          Analytics används bara om du säger ja.
        </p>

        <h2 style={stil.h2}>Vem som ansvarar</h2>
        <p style={stil.p}>
          Rena Rör i Väst AB, org.nr {kontakt.orgnr}, {kontakt.adress}. Frågor om dina uppgifter:{' '}
          <a style={stil.a} href={`mailto:${kontakt.epost}`}>{kontakt.epost}</a> eller{' '}
          <a style={stil.a} href={TELHREF}>{TEL}</a>.
        </p>

        <h2 style={stil.h2}>Formuläret</h2>
        <p style={stil.p}>
          Namn, telefon, e-post, om du är privatperson, förening eller företag, vad det gäller, ditt
          meddelande och de bilder du bifogar skickas via tjänsten Web3Forms. Förfrågan tas emot av
          Bahko Byrå, som sköter hemsidan åt oss och lämnar den vidare till oss. Svarar du på frågan
          om hur du hittade oss följer svaret med. Vi använder uppgifterna för att återkomma till
          dig, boka tid och lämna pris. De sparas så länge ärendet pågår och enligt bokföringslagen
          om det blir ett uppdrag.
        </p>

        <h2 style={stil.h2}>Cookies, statistik och kartan</h2>
        <p style={stil.p}>
          Sidan använder Google Analytics för att se hur många som besöker den och vilka sidor som
          leder till förfrågningar. Det sätter cookies och laddas bara om du har tryckt Okej i rutan
          som visas vid första besöket. Du kan ändra dig när som helst via länken{' '}
          <a style={stil.a} href="#cookieval">Cookieinställningar</a> i sidfoten. Ditt val sparas i din
          webbläsare.
        </p>
        <p style={stil.p}>
          Kartan på startsidan hämtas från Google Maps. När den visas får Google din IP-adress och kan
          sätta egna cookies enligt sin policy.
        </p>

        <h2 style={stil.h2}>Dina rättigheter</h2>
        <p style={stil.p}>
          Du kan be oss visa, rätta eller radera de uppgifter vi har om dig. Skriv till{' '}
          <a style={stil.a} href={`mailto:${kontakt.epost}`}>{kontakt.epost}</a>. Är du missnöjd med hur
          vi hanterar dina uppgifter kan du vända dig till Integritetsskyddsmyndigheten (IMY).
        </p>

        <p style={stil.fot}>Uppdaterad 21 december 2026.</p>
      </main>
    </div>
  );
}
