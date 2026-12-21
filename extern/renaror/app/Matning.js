'use client';

/* GA4 med samtycke för www.renaror.se (2026-12-21, Mathias: mätning för månadsrapporten, avtalet lovar
   uppföljning av besökare och förfrågningar). Samma beteende som på kakel0413.se och de andra kundsajterna:
   ingen mätkod, inga kakor och ingen begäran till Google innan besökaren sagt ja. Valet sparas i
   localStorage under rr-consent. Monteras bara på domänen (layout.js här), inte på bahkobyra.se/renaror/.
   Egendomen "Rena Rör i Väst" i kontot BahkoStudio (egendoms-ID 571244269), skapad av Cowork 2026-12-21.
   Händelser: tel_klick, mejl_klick och generate_lead (bara när Web3Forms bekräftat inskicket, bb:skickat i
   DemoFormular). Samma namn som på kakel0413.se och proffsmaskiner.se. Inga personuppgifter skickas.
   Länken "Cookieinställningar" i sidfoten (#cookieval) öppnar rutan igen. */
import { useEffect, useState } from 'react';

const GA4 = 'G-4HYGB57852';
const NYCKEL = 'rr-consent';

const las = () => { try { return localStorage.getItem(NYCKEL); } catch { return null; } };
const spara = (v) => { try { localStorage.setItem(NYCKEL, v); } catch {} };

function laddaGA() {
  if (typeof window === 'undefined' || window.__rrGaLaddad) return;
  window.__rrGaLaddad = true;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA4);
}

function track(namn, params = {}) {
  if (typeof window !== 'undefined' && window.gtag && window.__rrGaLaddad) {
    window.gtag('event', namn, params);
  }
}

// Färgerna följer sidans tema (mörkt blå, Rena Rörs gula som knapp).
const RUTA = {
  position: 'fixed', left: '50%', bottom: 'max(18px, env(safe-area-inset-bottom))', transform: 'translateX(-50%)',
  zIndex: 120, maxWidth: '28rem', width: 'calc(100% - 32px)', background: '#0A1420', color: '#F3F4F5',
  border: '1px solid rgba(243, 244, 245, 0.18)', padding: '1rem 1.1rem', borderRadius: '10px',
  boxShadow: '0 12px 40px rgba(0, 0, 0, 0.35)', fontSize: '0.95rem', lineHeight: 1.5,
  fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
};
const KNAPP = { flex: 1, cursor: 'pointer', font: 'inherit', fontWeight: 600, padding: '0.65rem 0.9rem', borderRadius: '8px' };

export default function Matning() {
  const [visa, setVisa] = useState(false);

  useEffect(() => {
    const c = las();
    if (c === 'ja') laddaGA();
    else if (c !== 'nej') setVisa(true);

    const klick = (e) => {
      const a = e.target.closest && e.target.closest('a');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (href === '#cookieval') {
        e.preventDefault();
        setVisa(true);
        return;
      }
      if (href.startsWith('tel:')) track('tel_klick', { sida: location.pathname });
      else if (href.startsWith('mailto:')) track('mejl_klick', { sida: location.pathname });
    };
    const skickat = () => track('generate_lead', { sida: location.pathname });
    addEventListener('click', klick);
    addEventListener('bb:skickat', skickat);
    return () => {
      removeEventListener('click', klick);
      removeEventListener('bb:skickat', skickat);
    };
  }, []);

  const svara = (ok) => {
    const hadeJa = las() === 'ja' || (typeof window !== 'undefined' && window.__rrGaLaddad);
    spara(ok ? 'ja' : 'nej');
    setVisa(false);
    if (ok) laddaGA();
    else if (hadeJa) location.reload();
  };

  if (!visa) return null;
  return (
    <div style={RUTA} role="dialog" aria-label="Samtycke till statistik">
      <p style={{ margin: '0 0 0.8rem' }}>Får vi använda Google Analytics för att se hur sajten används? Det sätter kakor, och sker bara om du godkänner det.</p>
      <div style={{ display: 'flex', gap: '0.6rem' }}>
        <button type="button" style={{ ...KNAPP, border: 0, background: '#FFBB00', color: '#0F172A' }} onClick={() => svara(true)}>Okej</button>
        <button type="button" style={{ ...KNAPP, border: '1px solid rgba(243, 244, 245, 0.3)', background: 'transparent', color: '#F3F4F5' }} onClick={() => svara(false)}>Nej tack</button>
      </div>
    </div>
  );
}
