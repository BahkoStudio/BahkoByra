import Link from 'next/link';
import SmsMallar from '../../komponenter/SmsMallar';
import styles from './sms.module.css';

/* Leadmagneten (Mathias 2026-12-22: "vi vill också ha en leadmagnet"). Tre sms öppna för alla,
   fyra öppnas med firma och e-post. Texterna ligger i komponenter/SmsMallar.js. */

const TITEL = '7 färdiga sms för hantverkare | Bahko Byrå';
const BESKRIVNING =
  'Färdiga sms att kopiera: offerten ingen svarat på, det missade samtalet, omdömet du glömt be om. Kostnadsfritt, för hantverkare.';

export const metadata = {
  title: { absolute: TITEL },
  description: BESKRIVNING,
  alternates: { canonical: '/sms/' },
  openGraph: { title: TITEL, description: BESKRIVNING, url: '/sms/', images: ['/brand/logo-raster-16x9.png'] },
};

export default function Sms() {
  return (
    <>
      <section className={`mork ${styles.topp}`}>
        <div className="wrap">
          <h1>7 färdiga sms till dina kunder</h1>
          <p className="lede">
            Offerten ingen svarat på. Samtalet du missade. Omdömet du glömt be om. Kopiera, byt ut det gröna
            och skicka.
          </p>
        </div>
      </section>

      <section className={styles.yta}>
        <div className="wrap">
          <SmsMallar />
        </div>
      </section>

      <section className="mork">
        <div className={`wrap ${styles.slut}`}>
          <div>
            <h2>Sms:en hjälper när kunden redan har ditt nummer.</h2>
            <p className="lede">
              Vill du att fler ska hitta dig? Svara på fyra korta frågor. Passar det bygger jag en gratis demo av din
              nya hemsida inom 48 timmar.
            </p>
          </div>
          <Link href="/demo/" className="btn btn-primar">
            Få en gratis demo
          </Link>
        </div>
      </section>
    </>
  );
}
