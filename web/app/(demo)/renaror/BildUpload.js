'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

/* Rena Rör: bilduppladdning i kontaktformuläret (Mathias 2026-12-21: "lägg också med bilder på
   kontaktformulären"). Samma komponent som kakel0413/BildUpload.js, egen kopia här eftersom
   extern/renaror bara kopierar den här mappen. Mallen (🔒 DemoSida/DemoFormular) har inget filfält,
   så fältet monteras under meddelanderutan via en portal. DemoFormular bygger FormData(form) av hela
   formuläret, så fälten bild1 … bild5 följer med till Web3Forms utan att mallen rörs.

   BILAGOR_PA: filbilagor är en PRO-funktion hos Web3Forms. Kontot har PRO (Mathias 2026-12-21). */
export const BILAGOR_PA = true;
/* Format enligt Web3Forms docs (File Attachments): standarduppladdaren tar EN fil per fält, högst 5 MB,
   och flera filer skickas som separata fält ("multiple file attachments ... we process them together").
   Väljaren nedan har därför inget name; varje vald bild läggs i ett eget dolt fält bild1 … bild5.
   DemoFormular skickar FormData utan Content-Type-header, så webbläsaren sätter multipart själv. */
const MAX_ANTAL = 5;
const MAX_MB = 5;

export default function BildUpload({ epost }) {
  const [mal, setMal] = useState(null);
  const [filer, setFiler] = useState([]);
  const [fel, setFel] = useState('');
  const [dolda, setDolda] = useState(null);

  useEffect(() => {
    const falt = document.querySelector('#kontakt textarea[name="meddelande"]');
    const etikett = falt?.closest('label');
    if (!etikett) return undefined;
    const ruta = document.createElement('div');
    etikett.after(ruta);
    setMal(ruta);
    return () => ruta.remove();
  }, []);

  function valj(e) {
    const valda = Array.from(e.target.files || []);
    let meddelande = '';
    if (valda.length > MAX_ANTAL) meddelande = `Välj högst ${MAX_ANTAL} bilder.`;
    else if (valda.some((f) => f.size > MAX_MB * 1024 * 1024)) meddelande = `Varje bild får vara högst ${MAX_MB} MB.`;
    else if (valda.some((f) => !f.type.startsWith('image/'))) meddelande = 'Välj bara bildfiler.';
    const ok = meddelande ? [] : valda;
    if (meddelande) e.target.value = '';
    setFiler(ok);
    setFel(meddelande);
    // Ett dolt filfält per bild (bild1 … bild5), töms när valet ändras.
    if (dolda) dolda.querySelectorAll('input').forEach((falt, i) => {
      const dt = new DataTransfer();
      if (ok[i]) dt.items.add(ok[i]);
      falt.files = dt.files;
      falt.disabled = !ok[i];
    });
  }

  if (!mal) return null;
  return createPortal(
    <label style={{ display: 'grid', gap: '0.35rem' }}>
      Bilder på stoppet (valfritt)
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={valj}
        style={{ padding: '0.6rem', border: '1px dashed #C8CCD1', borderRadius: 10, background: '#fff', font: 'inherit', fontSize: '0.95rem', cursor: 'pointer' }}
      />
      <span style={{ fontSize: '0.85rem', fontWeight: 400, opacity: 0.8 }} aria-live="polite">
        {fel || (filer.length ? `${filer.length} ${filer.length === 1 ? 'bild vald' : 'bilder valda'}.` : `Upp till ${MAX_ANTAL} bilder, högst ${MAX_MB} MB styck.`)}
        {!BILAGOR_PA && filer.length ? <> Mejla gärna bilderna till <a href={`mailto:${epost}`}>{epost}</a> också.</> : null}
      </span>
      {BILAGOR_PA ? (
        <span ref={setDolda} hidden>
          {Array.from({ length: MAX_ANTAL }, (_, i) => <input key={i} type="file" name={`bild${i + 1}`} accept="image/*" tabIndex={-1} aria-hidden="true" disabled />)}
        </span>
      ) : null}
    </label>,
    mal,
  );
}
