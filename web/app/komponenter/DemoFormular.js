'use client';

import { useEffect, useRef, useState } from 'react';
import { DEMO_NYCKEL } from '../formular';

/* Formuläret i ett hemsideförslag.

   Skickar till Web3Forms och landar hos Bahko Byrå, inte hos firman i förslaget.
   Blir förslaget en skarp sajt byts nyckeln mot kundens egen och inget annat ändras.

   Besökaren lämnar ALDRIG sidan: kvittensen visas på plats. Ett förslag ska kännas
   som firmans egen sajt hela vägen, och en omdirigering till bahkobyra.se avslöjar
   att det inte är det.

   Går anropet inte igenom påstår kvittensen aldrig att något skickats. Då visas
   felet och besökaren får försöka igen eller ringa. Samma regel som på kundsajterna. */

export default function DemoFormular({ className, amne, children, nyckel = DEMO_NYCKEL, fran = 'Bahko-förslag', tack, kvittens, reserv = 'mailto:mathias@bahkobyra.se', tel, sortera, kvittensFor }) {
  const [lage, setLage] = useState('redo');
  // sortera(data) -> t.ex. 'PASSAR' eller 'KOLLA'. Läggs i fältet sortering, så att
  // {sortering} i ämnesraden fylls i. Besökaren ser bara kvittensFor(sorteringen).
  // Utan de två propsen beter sig formuläret precis som förut (alla demosidor).
  const [sortering, setSortering] = useState(null);
  // Kvittensen är mycket kortare än formuläret: utan det här hamnade tacket ovanför skärmen
  // på telefon (Rena Rör 2026-11-11, mätt top -159 px). Skrolla dit och flytta fokus.
  const kvittoRef = useRef(null);
  useEffect(() => {
    if ((lage !== 'klar' && lage !== 'fel') || !kvittoRef.current) return;
    kvittoRef.current.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    kvittoRef.current.focus({ preventScroll: true });
  }, [lage]);

  async function skicka(e) {
    const form = e.currentTarget;
    // Ingen nyckel ifylld: låt formuläret göra som förut (mailto via action), skicka inget tomt.
    if (!nyckel) return;
    e.preventDefault();
    setLage('skickar');
    try {
      const data = new FormData(form);
      // set, inte append: de dolda fälten finns redan i formuläret för besökare utan
      // JavaScript. Dubbletter gör anropet ogiltigt.
      data.set('access_key', nyckel);
      if (sortera) {
        const s = sortera(data);
        data.set('sortering', s);
        setSortering(s);
      }
      // {falt} i ämnesraden byts mot fältets värde, t.ex. "Ny förfrågan – {kundtyp}". Utan klamrar: oförändrad.
      // amne/fran = null: skicka inga sådana fält, så gäller ämne och avsändare från kundens Web3Forms-panel.
      if (amne) data.set('subject', amne.replace(/\{(\w+)\}/g, (_, f) => String(data.get(f) || '').trim()));
      else data.delete('subject');
      if (fran) data.set('from_name', fran);
      else data.delete('from_name');
      // Web3Forms svarar 303 med Location när redirect finns med, och då kan
      // webbläsaren inte läsa svaret: inskicket gick fram men sidan visade fel.
      // Reservläget utan JavaScript behöver fältet, det här anropet gör inte det.
      data.delete('redirect');
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      const svar = await res.json().catch(() => ({}));
      const ok = res.ok && svar.success !== false;
      // analytics.js räknar det här som generate_lead, bara när inskicket gick fram.
      if (ok) window.dispatchEvent(new CustomEvent('bb:skickat', { detail: amne }));
      setLage(ok ? 'klar' : 'fel');
    } catch (err) {
      setLage('fel');
    }
  }

  if (lage === 'klar') {
    return (
      <div className={className} role="status" aria-live="polite" ref={kvittoRef} tabIndex={-1}>
        {(kvittensFor && kvittensFor(sortering)) || kvittens || (
          <>
            <p style={{ fontWeight: 700, fontSize: '1.15rem' }}>Tack! Din förfrågan är skickad.</p>
            <p>Vi läser den så snart vi kan och hör av oss. Har du bråttom går det bra att ringa.</p>
          </>
        )}
      </div>
    );
  }

  return (
    <form
      className={className}
      onSubmit={skicka}
      aria-describedby="form-not"
      {...(nyckel && !tack ? {} : { action: reserv, method: 'post', encType: 'text/plain' })}
    >
      {/* Skräppost 2026-12-21: 48 robotinskick på ett dygn via /kontakt, alla med reservämnet
          "Nytt demoformulär via ..." och tom sortering. Robotarna postade alltså HTML-formuläret
          rakt av, utan JavaScript. Därför står varken nyckeln eller adressen till Web3Forms i HTML:en
          längre: nyckeln läggs bara till i skicka() ovan. Utan JavaScript visas raden nedan i stället. */}
      {/* Bara på Bahkos egna formulär (tack): på kundernas sidor är reserv Bahkos mejl och ska inte synas. */}
      {tack && nyckel ? (
        <noscript>
          <p style={{ fontWeight: 600 }}>
            Formuläret behöver JavaScript. Mejla <a href={reserv}>{reserv.replace(/^mailto:/, '')}</a>
            {tel ? <> eller ring <a href={`tel:${tel.replace(/[^+\d]/g, '')}`}>{tel}</a></> : null} i stället.
          </p>
        </noscript>
      ) : null}
      {/* Honungsfälla mot skräppost. Robotar fyller i den, människor ser den inte. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" style={{ display: 'none' }} />
      <fieldset disabled={lage === 'skickar'} style={{ border: 0, margin: 0, padding: 0, display: 'contents' }}>
        {children}
      </fieldset>
      {lage === 'skickar' ? <p role="status" aria-live="polite">Skickar...</p> : null}
      {lage === 'fel' ? (
        <p role="alert" style={{ fontWeight: 600 }} ref={kvittoRef} tabIndex={-1}>
          Något gick fel och förfrågan skickades inte. Försök igen, eller ring oss direkt
          {tel ? (
            <>
              {' '}på <a href={`tel:${tel.replace(/[^+\d]/g, '')}`}>{tel}</a>
            </>
          ) : null}
          .
        </p>
      ) : null}
    </form>
  );
}
