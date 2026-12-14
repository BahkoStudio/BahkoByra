'use client';

/* Kakel 0413: Facebook som egen rad i Kontakt (Mathias 2026-12-14: "lägg den på sektionen Kontakt
   istället så man ser den"). Mallen (🔒 DemoSida) har bara en Instagram-rad där, så raden monteras
   sist i #kontakt:s kontaktrader via en portal, som KontaktFalt.js och BildUpload.js.
   Stilen är mallens egen (.kontaktRad). Adressen kommer från page.js (FACEBOOK), samma som i sameAs. */
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import s from '../_mall/mall.module.css';

export default function FacebookRad({ url }) {
  const [mal, setMal] = useState(null);

  useEffect(() => {
    const rader = document.querySelector('#kontakt [class*="kontaktRader"]');
    if (!rader) return undefined;
    const ruta = document.createElement('div');
    ruta.style.display = 'contents';
    rader.appendChild(ruta);
    setMal(ruta);
    return () => ruta.remove();
  }, []);

  if (!mal) return null;
  return createPortal(
    <a className={s.kontaktRad} href={url} target="_blank" rel="noopener">
      <span>Facebook</span>
      <b>Kakel 0413 AB</b>
    </a>,
    mal,
  );
}
