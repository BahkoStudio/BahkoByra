'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Faq.module.css';

/**
 * Dragspel: en fråga i taget. Öppnar man en ny stängs den förra automatiskt.
 * Byggt med knappar och aria-expanded i stället för <details> så att höjden
 * kan animeras mjukt (grid-template-rows 0fr → 1fr).
 */
export default function Faq({ frager, mork = false, visa = 0 }) {
  const [oppen, setOppen] = useState(null);
  // visa = antal frågor som syns från början. Resten ligger kvar i HTML:en, bakom en knapp.
  const [alla, setAlla] = useState(!visa);

  return (
    <div className={`${styles.lista} ${mork ? styles.mork : ''}`}>
      {frager.map((f, i) => {
        const aktiv = oppen === i;
        return (
          <div key={f.fraga} className={`${styles.post} ${aktiv ? styles.aktiv : ''}`} hidden={!alla && i >= visa}>
            <h3 className={styles.rubrik}>
              <button
                type="button"
                className={styles.knapp}
                aria-expanded={aktiv}
                aria-controls={`faq-svar-${i}`}
                onClick={() => setOppen(aktiv ? null : i)}
              >
                <span>{f.fraga}</span>
                <span className={styles.tecken} aria-hidden="true" />
              </button>
            </h3>
            {/* Ingen hidden-attribut här: den skulle döda höjdanimationen.
                CSS sköter både utfällningen och att stängt svar tas ur läsordningen. */}
            <div id={`faq-svar-${i}`} className={styles.svarYta} role="region">
              <div className={styles.svarInner}>
                <p>
                  {f.svar}
                  {/* Valfri länk efter svaret. FAQ-schemat tar med länktexten, så text och schema är lika. */}
                  {f.lank && (
                    <>
                      {' '}
                      <Link href={f.lank.href} className="textlank">
                        {f.lank.text}
                      </Link>
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        );
      })}
      {!alla && (
        <button type="button" className={styles.fler} onClick={() => setAlla(true)}>
          Visa fler frågor
        </button>
      )}
    </div>
  );
}
