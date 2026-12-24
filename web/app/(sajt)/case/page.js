import Link from 'next/link';
import BevisBromma from '../../komponenter/BevisBromma';
import styles from './case.module.css';

export const metadata = {
  title: 'Kunder och demos',
  description:
    'Riktiga sajter vi byggt åt hantverkare och lokala företag, plus demos ni kan klicka runt i.',
  alternates: { canonical: '/case/' },
};

const PIL = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

/* Varje stycke är skrivet för att tåla att lyftas ut ur sidan: firmanamn och
   ort utskrivna, konkreta detaljer i stället för adjektiv. Det är det som gör
   texten citerbar för både sökmotorer och AI-svar. */
const KUNDER = [
  {
    namn: 'Rena Rör i Väst',
    bransch: 'Avlopp · kund i Göteborg',
    url: 'https://www.renaror.se/',
    bild: '/img/portfolj/renaror.jpg',
    lang: 'Rena Rör i Väst AB spolar, filmar och byter avlopp i Göteborg med omnejd, med jour dygnet runt. Bahko Byrå byggde nya renaror.se, live sedan 21 december 2026. Journumret går att trycka på i mobilen, prislistan ligger öppet på sidan och varje tjänst har en egen sida. Den som har stopp i avloppet vill veta två saker, vem som kommer och vad det kostar, och båda svaren finns där.',
  },
  {
    namn: 'Smålands Måleri',
    bransch: 'Måleri · Jönköping',
    url: 'https://smamaleri.se/',
    bild: '/img/demo-smalands-maleri.webp',
    // Kontextuell länk till ortssidan, under kortet (SEO-disken 2026-10-27)
    ortLank: {
      fore: 'Har ni också ett företag i Jönköpingstrakten? Läs om vår ',
      text: 'webbdesign i Jönköping',
      href: '/webbyra-jonkoping/',
      efter: '.',
    },
    lang: 'Smålands Måleri är en målerifirma i Jönköping som saknade en egen plats på nätet. Bahko Byrå byggde smamaleri.se med ett offertflöde som funkar i mobilen och en ROT-sektion som förklarar avdraget enligt Skatteverkets regler, med länk direkt till källan. Den som ska anlita en målare vill förstå avdraget innan de hör av sig, och det är förvånansvärt många sajter som förklarar det fel.',
  },
  {
    namn: 'GD Måleri',
    bransch: 'Måleri · kund i Stockholm',
    url: 'https://gdmaleri.se/',
    bild: '/img/portfolj/gdmaleri.jpg',
    lang: 'GD Måleri Sthlm AB är en målerifirma i Stockholmsområdet. Bahko Byrå byggde gdmaleri.se i Next.js, live sedan oktober 2026, med egna sidor för fasadmålning, takmålning, invändig målning, tapetsering, golv och bostadsrättsföreningar, och ROT-avdraget dras direkt på fakturan. Bilderna på sajten är firmans egna jobb.',
  },
  {
    namn: 'Proffsmaskiner',
    bransch: 'Maskinuthyrning · kund i Sollentuna',
    url: 'https://proffsmaskiner.se/',
    bild: '/img/portfolj/proffsmaskiner.jpg',
    lang: 'Proffsmaskiner Sverige AB hyr ut maskiner i Sollentuna. Bahko Byrå byggde proffsmaskiner.se så att kunden kan se maskinerna och be om offert direkt i mobilen, från arbetsplatsen.',
  },
  {
    namn: 'Kakel 0413',
    bransch: 'Kakel · kund i Eslöv',
    url: 'https://kakel0413.se/',
    bild: '/img/portfolj/kakel0413.jpg',
    lang: 'Kakel 0413 AB är kakelsättare i Eslöv och arbetar i Skåne. Bahko Byrå byggde kakel0413.se, där kunden skickar sin förfrågan från mobilen och kan bifoga bilder på rummet.',
  },
  {
    namn: "Mayka's Kitchen",
    bransch: 'Kokbok · Säljsida',
    url: 'https://maykagulo.se',
    bild: '/img/maykaskitchen.jpg',
    lang: "Mayka Gulo gav ut kokboken Maykas gröna kök och behövde en sida som säljer den. Bahko Byrå byggde maykagulo.se som bokens egen säljsida: boken i 3D på första skärmen, smakprov ur recepten, berättelsen bakom köket och en köpknapp som följer med hela vägen ner.",
  },
];

const DEMOS = [
  { namn: 'GRANIT Bygg', bransch: 'Bygg & entreprenad', url: '/cloud/bygg/', bild: '/img/demo-granit-bygg.webp' },
  { namn: 'Asmar Relining', bransch: 'Relining & VVS', url: '/asmar/', bild: '/img/demo-asmar-relining.webp' },
];

export default function Case() {
  return (
    <>
      <section className={`mork ${styles.topp}`}>
        <div className="wrap">
          <span className="eyebrow">Leveranser i drift</span>
          <h1>
            Riktiga sajter, <span className="accent">riktiga firmor.</span>
          </h1>
          <p className="lede" style={{ marginTop: '1.1rem' }}>
            Klicka in i sajterna. Det här är inga mockuper, det är sidor i drift. Vi sitter i Huskvarna, nära Jönköping,
            och har kunder i hela Sverige, lokalt för dem.
          </p>
        </div>
      </section>

      {/* Bromma först och för sig: det enda caset med räknade förfrågningar (audit 2026-12-22). */}
      <section className={`mork ${styles.caseYta}`} id="bromma">
        <div className={`wrap ${styles.caseNat}`}>
          <div>
            <span className="eyebrow">Trädgård, kund i Stockholm</span>
            <h2>Bromma Trädgårdsservice</h2>
            <ul className={styles.rader}>
              <li>1:a i Googles platslista på &quot;trädgårdsservice i Stockholm&quot;, 30 juli 2026, före en firma med 117 omdömen.</li>
              <li>Nämndes först när ChatGPT fick samma fråga, samma dag.</li>
              <li>35+ förfrågningar via hemsidan på tre månader.</li>
            </ul>
            <blockquote className={styles.citat}>
              <p>
                &quot;Det märks att ni bryr er om både vårt företag och resultatet. Stort tack för ert engagemang och
                för hjälpen med att göra oss mer synliga på nätet.&quot;
              </p>
              <footer>Jens Amnesten, Bromma Trädgårdsservice, ur omdömet på Google</footer>
            </blockquote>
            <p className={styles.gjort}>
              Vi byggde sidan med numret synligt på varje skärm, egna sidor för häckklippning och trädgårdsskötsel, och
              RUT förklarat per tjänst.
            </p>
            <a href="https://brommatradgardsservice.se/" target="_blank" rel="noopener" className="btn btn-sekundar">
              Öppna sajten {PIL}
            </a>
          </div>
          <BevisBromma />
        </div>
      </section>

      <section>
        <div className="wrap">
          <span className="eyebrow">Fler kunder</span>
          <h2>Sajter i drift</h2>
          <div className={styles.nat}>
            {KUNDER.map((k) => (
              /* Kortet är en div med länken inuti, så att ortLank kan ligga i samma kort
                 utan att en länk hamnar inne i en annan. */
              <div key={k.namn} className={styles.kort}>
                <a href={k.url} target="_blank" rel="noopener" className={styles.kortYta}>
                  <span className={styles.bild}>
                    <img src={k.bild} alt={`Förhandsvisning av ${k.namn}`} loading="lazy" />
                  </span>
                  <span className={styles.kropp}>
                    <strong>{k.namn}</strong>
                    <em>{k.bransch}</em>
                    <span className={styles.text}>{k.lang}</span>
                    <span className={styles.oppna}>Öppna sajt {PIL}</span>
                  </span>
                </a>
                {k.ortLank && (
                  <p className={styles.ortRad}>
                    {k.ortLank.fore}
                    <Link href={k.ortLank.href} className="textlank">
                      {k.ortLank.text}
                    </Link>
                    {k.ortLank.efter}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.demoYta}>
        <div className="wrap">
          <span className="eyebrow">Demos</span>
          <h2>Byggda för att visa, inte för att sälja</h2>
          <p className="lede" style={{ marginTop: '1rem' }}>
            Så här ser ett förslag ut när det landar hos er. Sidorna är byggda på riktigt, klicka
            runt i dem.
          </p>
          <div className={styles.nat}>
            {DEMOS.map((d) => (
              <a key={d.namn} href={d.url} target="_blank" rel="noopener" className={styles.kort}>
                <span className={styles.bild}>
                  <img src={d.bild} alt={`Förhandsvisning av ${d.namn}`} loading="lazy" />
                </span>
                <span className={styles.kropp}>
                  <strong>{d.namn}</strong>
                  <em>{d.bransch}</em>
                  <span className={styles.oppna}>Öppna demo {PIL}</span>
                </span>
              </a>
            ))}
          </div>

          <div className={styles.cta}>
            <div>
              <h3>Vill ni se er egen firma på en sådan här sida?</h3>
              <p>Passar det bygger vi förslaget inom 48 timmar. Kostnadsfritt.</p>
            </div>
            <Link href="/kontakt/" className="btn btn-primar">
              Få kostnadsfritt förslag {PIL}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
