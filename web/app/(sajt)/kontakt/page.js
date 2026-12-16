import Link from 'next/link';
import Maskot from '../../komponenter/Maskot';
import DemoFragor from '../../komponenter/DemoFragor';
import styles from './kontakt.module.css';

export const metadata = {
  title: 'Kontakt: kostnadsfritt hemsideförslag',
  description:
    'Svara på fyra korta frågor. Passar det bygger vi ett förslag på din nya hemsida inom 48 timmar, kostnadsfritt. Bahko Byrå, Kungsängsvägen 27 i Huskvarna, 076-254 09 51.',
  alternates: { canonical: '/kontakt/' },
};


const LOFTEN = [
  'Förslaget är kostnadsfritt och binder er inte vid något',
  'Ni ser hela sidan innan ni bestämmer er',
  'Svar inom 24 timmar, förslag inom 48 om det passar',
];

export default function Kontakt() {
  return (
    <section className={styles.yta}>
      <div className={`wrap ${styles.inner}`}>
        <div data-trapp>
          <span className="eyebrow">Kostnadsfritt förslag</span>
          <h1>Se er nya sida innan ni bestämmer er.</h1>
          <p className="lede" style={{ marginTop: '1.1rem' }}>
            Svara på fyra korta frågor. Passar det bygger vi ett förslag inom 48 timmar.
            Gillar ni det kör vi. Gillar ni det inte kostar det ingenting.
          </p>

          <ul className={styles.loften}>
            {LOFTEN.map((l) => (
              <li key={l}>
                <span aria-hidden="true">✓</span>
                {l}
              </li>
            ))}
          </ul>

          <p className={styles.maskotRad}>
            <Maskot pose="vinkar" stil="stor" alt="Bahko-maskoten vinkar" />
            <span>Vi läser varje förfrågan själva. Ingen bot, ingen säljavdelning.</span>
          </p>

          <p className={styles.direkt}>
            Hellre prata direkt? Ring <a href="tel:+46762540951">076-254 09 51</a> eller mejla{' '}
            <a href="mailto:mathias@bahkobyra.se">mathias@bahkobyra.se</a>. Vi svarar alla dagar 8 till 22,
            och möten på kontoret på Kungsängsvägen 27 i Huskvarna bokar vi gärna. Är ni i
            Jönköpingstrakten? Läs om{' '}
            <Link href="/webbyra-jonkoping/">vår webbyrå för företag i Jönköping</Link>.
          </p>
        </div>

        <div className={styles.formYta} data-avsloja="upp">
          <DemoFragor fran="bahkobyra.se/kontakt" />
        </div>
      </div>
    </section>
  );
}
