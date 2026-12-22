import { TJANSTER, GARANTI_VILLKOR } from '../data';
import styles from './Garanti.module.css';

/* Garantin på Google-tillägget, alltid med hela villkoret (Mathias 2026-12-22: "det är vår garanti").
   Texten kommer ur data.js så att den är ordagrant samma överallt. */
const GOOGLE = TJANSTER.find((t) => t.slug === 'hemsidor').tillagg[1];

export default function Garanti() {
  return (
    <section className={styles.yta} id="garanti">
      <div className={`wrap ${styles.inner}`}>
        <h2>Första sidan på Google inom 90 dagar. Annars får ni pengarna tillbaka.</h2>
        <div>
          <p>Garantin gäller {GARANTI_VILLKOR}</p>
          <p className={styles.pris}>
            Tillägget kostar {GOOGLE.pris} ex moms, utan bindningstid. I Premium ingår det de första 3 månaderna.
          </p>
        </div>
      </div>
    </section>
  );
}
