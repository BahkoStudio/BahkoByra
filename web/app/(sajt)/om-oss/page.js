import Link from 'next/link';
import RubrikMedMaskot from '../../komponenter/RubrikMedMaskot';
import styles from './om.module.css';

export const metadata = {
  title: 'Om Bahko Byrå, webbyrå i Huskvarna',
  description:
    'Bahko Byrå är en webbyrå i Huskvarna som bygger hemsidor åt hantverkare och lokala företag i hela Sverige. Du ser sidan innan du betalar och äger allt.',
  alternates: { canonical: '/om-oss/' },
};

const PIL = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const PRINCIPER = [
  {
    h: 'Förslaget först, betalningen sen',
    p: 'Vi bygger en riktig sida åt er innan ni bestämt något. Är den inte värd pengarna ser ni det direkt, och då har det inte kostat er något.',
  },
  {
    h: 'Ni äger allt',
    p: 'Sidan, domänen, texterna och bilderna är era. Underhåll och SEO betalas per månad, men utan bindningstid: ni kan sluta när ni vill och tar med er allt.',
  },
  {
    h: 'Vi lovar bara det vi styr över',
    p: 'Vi kan bygga en sida som gör det lätt att höra av sig. Vi kan inte lova hur många som ringer. Det vi garanterar står skrivet: med Google-tillägget kommer ni till första sidan på Google inom 90 dagar, på sökorden vi skriftligt kommit överens om. Annars får ni tillbaka det ni betalat för tillägget.',
  },
  {
    h: 'En nisch, inte alla',
    p: 'Bygg och hantverk. Vi vet vad era kunder söker på, vad de vill se innan de ringer och varför de hoppar av. Det går inte att kunna för alla branscher samtidigt.',
  },
];

export default function OmOss() {
  return (
    <>
      <section className={`mork ${styles.topp}`}>
        <div className="wrap">
          <span className="eyebrow">Om byrån</span>
          <RubrikMedMaskot pose="vinkar" alt="Bahko-maskoten hälsar">
            Vi bygger sidor för folk som <span className="accent">jobbar med händerna.</span>
          </RubrikMedMaskot>
          <div className={styles.jag}>
            <img
              src="/img/mathias-bahko.webp"
              alt="Mathias Bahko, Bahko Byrå"
              width="800"
              height="1000"
              decoding="async"
            />
            <div>
              <p className="lede">
                Jag heter Mathias Bahko och driver Bahko Byrå i Huskvarna. Det är jag som bygger din sida
                och svarar när du ringer.
              </p>
              <p className={styles.jagRad}>
                Jag gör hemsidor åt hantverkare och lokala företag, och visar dem innan du betalar.
              </p>
              <a href="tel:+46762540951" className="btn btn-sekundar">
                Ring mig, 076-254 09 51
              </a>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <span className="eyebrow">Så tänker vi</span>
          <h2>Fyra principer vi inte gör avsteg från</h2>
          <div className={styles.nat}>
            {PRINCIPER.map((p) => (
              <div key={p.h} className="kort">
                <h3>{p.h}</h3>
                <p>{p.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.slutYta}>
        <div className="wrap">
          <div className={styles.cta}>
            <div>
              <h2>Nyfiken på hur er sida skulle se ut?</h2>
              <p>Förslaget är kostnadsfritt och kommer inom 48 timmar, om det passar.</p>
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
