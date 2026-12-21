'use client';

/* Tjänstesektionen visar stora, stilrena foton i rena kort (samma kortlayout som
   Smålands Måleri, anpassad till Färga Taks ljusa palett och dämpade korall).
   Mallen (🔒 _mall) rörs inte; komponenten portaleras in i #tjanster och
   mallens egen wrap döljs i CSS. */
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './tjanster.module.css';

const PIL = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const M = '/fargatak/media';

const KORT = [
  {
    id: 'takmalning',
    namn: 'Takmålning',
    text: 'Vi målar tak i hela Sverige.',
    bild: `${M}/tjanst-takmalning.webp`,
    alt: 'Nymålat mattsvart betongtak på en svensk villa',
    tagg: 'Tak',
  },
  {
    id: 'fargval',
    namn: 'Färgval',
    text: 'Du väljer kulör till taket.',
    bild: `${M}/tjanst-fargval.webp`,
    alt: 'Fyra målade takpanneprover i svart, antracitgrått, tegelrött och mörkbrunt',
    tagg: 'Kulör',
  },
  {
    id: 'klart',
    namn: 'Ett tak som ser nytt ut',
    text: 'Ett nymålat tak syns från gatan.',
    bild: `${M}/tjanst-klart.webp`,
    alt: 'Vit svensk villa med nymålat svart tak sedd från gatan',
    tagg: 'Resultat',
  },
  // 2026-12-14 (kunden): fasadtvätt erbjuds som tillägg vid en takmålning, inte som egen tjänst.
  {
    id: 'fasadtvatt',
    namn: 'Fasadtvätt',
    text: 'Som tillägg när vi målar taket.',
    bild: `${M}/tjanst-fasadtvatt.webp`,
    alt: 'Rentvättad ljusgrå träfasad med vita fönsterfoder på en svensk villa',
    tagg: 'Tillägg',
  },
];

export default function Tjanster() {
  const [mal, setMal] = useState(null);

  useEffect(() => {
    const sek = document.querySelector('section#tjanster');
    if (!sek) return;
    let mount = sek.querySelector('[data-ft-tjanster]');
    if (!mount) {
      mount = document.createElement('div');
      mount.setAttribute('data-ft-tjanster', '');
      sek.appendChild(mount);
    }
    setMal(mount);
  }, []);

  if (!mal) return null;

  return createPortal(
    <div className={styles.wrap}>
      <div className={styles.intro}>
        <span className={styles.kicker}>Tjänster</span>
        <h2 className={styles.rubrik}>
          Det här <span className={styles.accent}>gör vi.</span>
        </h2>
        <p className={styles.lede}>Takmålning i hela Sverige. Fasadtvätt kan du lägga till.</p>
      </div>
      <div className={styles.nat}>
        {KORT.map((t) => (
          <a key={t.id} href="#kontakt" className={styles.kort}>
            <div className={styles.bild}>
              <img src={t.bild} alt={t.alt} width="1200" height="900" loading="lazy" decoding="async" />
            </div>
            <div className={styles.meta}>
              <div className={styles.metaTop}>
                <h3>{t.namn}</h3>
                <span className={styles.tagg}>{t.tagg}</span>
              </div>
              <p>{t.text}</p>
              <span className={styles.fot}>
                <span className={styles.cta}>Begär offert</span>
                <span className={styles.pil}>{PIL}</span>
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>,
    mal,
  );
}
