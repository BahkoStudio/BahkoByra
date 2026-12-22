import Link from 'next/link';
import Faq from '../../komponenter/Faq';
import RubrikMedMaskot from '../../komponenter/RubrikMedMaskot';
import styles from './prisguide.module.css';
import { PRISMODELL } from '../../data.js';

export const metadata = {
  title: 'Vad kostar en hemsida?',
  description:
    'En hemsida hos Bahko Byrå kostar 10 000, 13 000 eller 25 000 kr ex moms. Vad som skiljer paketen åt, och fällorna att se upp med.',
  alternates: { canonical: '/vad-kostar-en-hemsida/' },
};

const PIL = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

/* Sidan förklarar VAD som avgör priset. Paketen med fasta priser står på
   /tjanster/hemsidor/ (publicerade 2026-10-20), och det exakta priset för en
   firma står i det kostnadsfria förslaget. */

const AVGOR = [
  {
    h: 'Hur mycket som redan finns',
    p: 'Har ni bilder från riktiga jobb, texter och en logga går bygget fort. Ska allt tas fram från noll är det mer arbete, och det är oftast innehållet som avgör tiden, inte tekniken.',
  },
  {
    h: 'Antal sidor och tjänster',
    p: 'En firma med tre tjänster i en stad behöver färre sidor än en med åtta tjänster i tre kommuner. Varje tjänst som ska kunna hittas på Google behöver sin egen sida.',
  },
  {
    h: 'Vad sidan ska göra',
    p: 'Ett offertformulär och en ringknapp är standard. Bokningskalender, priskalkylator eller kundportal är egna byggen som kostar mer, och som bara ska byggas när de faktiskt behövs.',
  },
  {
    h: 'Bygget och det löpande',
    p: 'Hos oss har bygget ett fast pris och sidan blir er, med domän och innehåll. Underhåll och grundläggande SEO och ranking på Google är valfria tillägg med ett pris i månaden, och byter ni domän kostar det extra. Allt står i förslaget, och ingen bindningstid låser fast er.',
  },
];

const FALLOR = [
  {
    h: 'Avtalet ni inte kommer ur',
    p: 'En låg månadskostnad låter tryggt, men räkna på tre år och fråga efter bindningstiden. Fråga också vad som händer med sidan, domänen och innehållet om ni säger upp avtalet. Är svaret att allt försvinner betalar ni hyra, inte pris.',
  },
  {
    h: 'Ni äger inte er egen domän',
    p: 'Registrerar leverantören domänen i sitt namn sitter de på er adress den dag ni vill byta. Domänen ska stå på er firma. Alltid, oavsett vem som bygger.',
  },
  {
    h: 'Kostnadsfritt tills det inte är det',
    p: 'De kostnadsfria verktygen tar betalt i annat: reklam på er sida, en adress ni inte äger och timmarna ni själva lägger. För en firma som lever på förfrågningar är en sida som inte hittas dyrast av allt.',
  },
  {
    h: 'Priset utan innehåll',
    p: 'Ett lågt pris som inte inkluderar texter och bildhantering är inte lågt. Fråga vad som ingår och vem som gör vad, annars jämför ni två offerter som inte går att jämföra.',
  },
];

const FRAGOR_PRIS = [
  {
    fraga: 'Vad kostar en hemsida hos er?',
    svar: `${PRISMODELL} Vilket paket som passar er ser ni i det kostnadsfria förslaget, och det priset gäller. Ingen bindningstid.`,
  },
  {
    fraga: 'Vad ingår i priset hos er?',
    svar:
      'Design, texter, bilder ni skickat inlagda, domän kopplad, publicering och att sidan funkar i mobilen. Ni äger sidan och domänen när den är klar. Det som kostar extra säger vi innan, aldrig efter.',
  },
  {
    fraga: 'Hur får jag veta exakt vad det kostar för oss?',
    svar:
      'Begär det kostnadsfria förslaget. Inom 48 timmar får ni se ett färdigt förslag på er nya sida tillsammans med ett exakt fast pris, innan ni bestämmer er. Gillar ni det inte kostar det ingenting och ni slipper tjat.',
  },
  {
    fraga: 'Är en dyrare hemsida alltid bättre?',
    svar:
      'Nej. En sida som visar era jobb, förklarar rätt avdrag och gör det lätt att ringa slår en dubbelt så dyr sida som saknar det. Betala för det som ger förfrågningar, inte för det som ser mest påkostat ut.',
  },
];

export default function Prisguide() {
  return (
    <>
      <section className={`mork ${styles.topp}`}>
        <div className="wrap">
          <nav className={styles.brod} aria-label="Brödsmulor">
            <Link href="/">Start</Link>
            <span aria-hidden="true">/</span>
            <span>Vad kostar en hemsida?</span>
          </nav>
          <RubrikMedMaskot pose="vinkar" alt="Bahko-maskoten hälsar">
            Vad kostar en hemsida?
          </RubrikMedMaskot>
          <p className="lede" style={{ marginTop: '1.1rem' }}>
            Hos oss kostar en hemsida 10 000, 13 000 eller 25 000 kr ex moms. Fast pris, ingen
            bindningstid. Här är vad som skiljer paketen åt, och fällorna att se upp med.
          </p>
          <div className={styles.toppKnappar}>
            <Link href="/kontakt/" className="btn btn-primar">
              Få exakt pris i kostnadsfritt förslag {PIL}
            </Link>
            <Link href="/tjanster/hemsidor/#paket" className="btn btn-sekundar">
              Se vad som ingår
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <span className="eyebrow">Det som avgör</span>
          <h2>Fyra saker styr priset</h2>
          <div className={styles.punktNat}>
            {AVGOR.map((p) => (
              <div key={p.h} className="kort">
                <h3>{p.h}</h3>
                <p>{p.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.fallYta}>
        <div className="wrap">
          <span className="eyebrow">Se upp med</span>
          <h2>Fällorna som gör billigt dyrt</h2>
          <div className={styles.punktNat}>
            {FALLOR.map((p) => (
              <div key={p.h} className="kort">
                <h3>{p.h}</h3>
                <p>{p.p}</p>
              </div>
            ))}
          </div>

          <div className={styles.cta}>
            <div>
              <h3>Så får ni ert pris, svart på vitt</h3>
              <p>
                Bahko Byrå bygger ett färdigt förslag på er nya sida inom 48 timmar, om det passar, med exakt
                fast pris för bygget och priserna för de valfria tilläggen utskrivna. Ingen
                bindningstid. Kostar ingenting att se, och ni bestämmer sen. Har ni ert företag i
                Jönköpingstrakten? Se{' '}
                <Link href="/webbyra-jonkoping/#pris" className="textlank">vad en hemsida kostar i Jönköping</Link>.
                Undrar ni vad en sida kan vara värd? Se{' '}
                <Link href="/sveriges-vardefullaste-hemsidor/" className="textlank">Sveriges värdefullaste hemsidor</Link>.
              </p>
            </div>
            <Link href="/kontakt/" className="btn btn-primar">
              Få kostnadsfritt förslag {PIL}
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <span className="eyebrow">Vanliga frågor</span>
          <h2>Raka svar om pris</h2>
          <div style={{ marginTop: '2rem' }}>
            <Faq frager={FRAGOR_PRIS} />
          </div>
        </div>
      </section>
    </>
  );
}
