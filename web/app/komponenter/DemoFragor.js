'use client';

import Link from 'next/link';
import DemoFormular from './DemoFormular';
import { NYCKEL_KONTAKT, BOKNING } from '../formular';
import { sortera, SVAR } from './demoSortering';
import kontaktStil from '../(sajt)/kontakt/kontakt.module.css';
import styles from './DemoFragor.module.css';

/* Demoformuläret: fyra frågor och kontaktuppgifter (Mathias 2026-12-16, "enkelt och tydligt").
   Används på /demo, /kontakt och /forslag. Sorteringen (demoSortering.js) sätter PASSAR eller
   KOLLA först i ämnesraden. Besökaren ser aldrig ett nej.

   Nyckeln är kontaktnyckeln: den har autosvar i Mathias röst (sätts i Web3Forms dashboard)
   och autosvaret går till fältet "email". DEMO_NYCKEL används inte här, den har autosvar av
   med flit för de tjugo demosidorna. */

const FRAGOR = [
  { namn: 'igang', fraga: 'Har företaget kunder i dag?', val: Object.values(SVAR.igang) },
  { namn: 'hemsida', fraga: 'Hur ser hemsidan ut i dag?', val: Object.values(SVAR.hemsida) },
  { namn: 'vill', fraga: 'Vad vill ni mest?', val: Object.values(SVAR.vill) },
];

function Kvittens({ sortering }) {
  if (sortering === 'PASSAR') {
    return (
      <>
        <p className={kontaktStil.kvittensRubrik}>Tack! Du passar för en gratis demo.</p>
        {BOKNING ? (
          <>
            <p>Jag bygger den inom 48 timmar. Boka redan nu en tid då jag visar den för dig.</p>
            <a className={`btn btn-primar ${styles.boka}`} href={BOKNING} target="_blank" rel="noopener">
              Boka 15 minuter
            </a>
          </>
        ) : (
          <p>Jag bygger den inom 48 timmar och ringer dig för att visa den.</p>
        )}
      </>
    );
  }
  return (
    <>
      <p className={kontaktStil.kvittensRubrik}>Tack! Nu har jag dina svar.</p>
      <p>Jag läser dem själv och hör av mig inom 24 timmar.</p>
    </>
  );
}

export default function DemoFragor({ fran }) {
  return (
    <DemoFormular
      className={`${kontaktStil.form} ${styles.fragor}`}
      amne={`{sortering}: {foretag}, {ort} (via ${fran})`}
      nyckel={NYCKEL_KONTAKT}
      fran={fran}
      tel="076-254 09 51"
      tack
      sortera={(data) => sortera(Object.fromEntries(data))}
      kvittensFor={(s) => <Kvittens sortering={s} />}
    >
      <fieldset className={styles.fraga}>
        <legend>
          <span className={styles.nr} aria-hidden="true">1</span> Ert företag
        </legend>
        <div className={kontaktStil.rad}>
          <label>
            Företag
            <input type="text" name="foretag" required placeholder="Svenssons Bygg" />
          </label>
          <label>
            Ort
            <input type="text" name="ort" required placeholder="Jönköping" />
          </label>
        </div>
      </fieldset>

      {FRAGOR.map((f, i) => (
        <fieldset key={f.namn} className={styles.fraga}>
          <legend>
            <span className={styles.nr} aria-hidden="true">{i + 2}</span> {f.fraga}
          </legend>
          <div className={styles.valen}>
            {f.val.map((v, j) => (
              <label key={v} className={styles.val}>
                <input type="radio" name={f.namn} value={v} required={j === 0} />
                <span>{v}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <fieldset className={styles.fraga}>
        <legend className={styles.kontakt}>
          Hur når jag dig?
        </legend>
        <label>
          Namn
          <input type="text" name="namn" required autoComplete="name" placeholder="Anna Svensson" />
        </label>
        <div className={kontaktStil.rad}>
          <label>
            Telefon
            <input type="tel" name="telefon" required autoComplete="tel" placeholder="070 000 00 00" />
          </label>
          <label>
            E-post
            <input type="email" name="email" required autoComplete="email" placeholder="anna@svenssonsbygg.se" />
          </label>
        </div>
      </fieldset>

      <button type="submit" className="btn btn-primar">
        Skicka mina svar
      </button>
      <p className={styles.integritet}>
        Jag använder uppgifterna bara för att höra av mig om demon. Inget nyhetsbrev, och jag delar dem
        inte med någon. <Link href="/integritet/">Så hanterar jag uppgifterna</Link>.
      </p>
    </DemoFormular>
  );
}
