import DemoFragor from '../../komponenter/DemoFragor';
import kontaktStil from '../kontakt/kontakt.module.css';
import styles from './demo.module.css';

/* /demo: dit DEMO-kommentaren i Instagram och de långa videorna leder (Mathias 2026-12-16).
   Inte i menyn och inte i sitemapen. Se OneDrive Content/bahkobyra-instagram/design-saljsystemet.md. */

export const metadata = {
  title: { absolute: 'Gratis demo av din nya hemsida | Bahko Byrå' },
  description: 'Svara på fyra korta frågor. Passar det bygger jag en gratis demo av din nya hemsida inom 48 timmar.',
  alternates: { canonical: '/demo/' },
  robots: { index: false, follow: false },
};

const STEG = [
  { h: 'Du svarar på fyra frågor.', p: 'Det tar en minut.' },
  { h: 'Jag bygger din demo.', p: 'Inom 48 timmar, gratis, om det passar.' },
  { h: 'Jag visar den för dig.', p: '15 minuter. Sedan bestämmer du själv.' },
];

export default function Demo() {
  return (
    <section className={kontaktStil.yta}>
      <div className={`wrap ${kontaktStil.inner}`}>
        <div data-trapp>
          <span className="eyebrow">Gratis demo</span>
          <h1>
            Se hur din nya hemsida kan se ut, <span className="accent">innan du bestämmer dig.</span>
          </h1>
          <ol className={styles.steg}>
            {STEG.map((s, i) => (
              <li key={s.h}>
                <span className={styles.nr} aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <strong>{s.h}</strong> {s.p}
                </div>
              </li>
            ))}
          </ol>
          <p className={styles.bevis}>
            En trädgårdsfirma i Stockholm fick 35+ förfrågningar via sin nya hemsida på tre månader.
          </p>
          <p className={kontaktStil.direkt}>
            Hellre prata direkt? Ring <a href="tel:+46762540951">076-254 09 51</a>.
          </p>
        </div>
        <div className={kontaktStil.formYta} id="formular" data-avsloja="upp">
          <DemoFragor fran="bahkobyra.se/demo" />
        </div>
      </div>
    </section>
  );
}
