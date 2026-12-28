import Image from 'next/image';
import localFont from 'next/font/local';
import styles from './proffsmaskiner.module.css';
import DemoFormular from '../../komponenter/DemoFormular';
import Matning from './Matning';
import { MASKINSIDOR, maskinsida, MASKINSIDOR_SYNLIGA } from './maskiner';
import { TEL, TEL_HREF, EPOST, ADRESS, IG, KUND_NYCKEL, ICONS, STEG } from './page';

/* PROFFSMASKINER SVERIGE AB: mallen för maskinsidorna (2026-12-28). Texterna och källorna står i ./maskiner.js.
   FINNS BARA PÅ KUNDDOMÄNEN: web/middleware.js skriver om proffsmaskiner.se/<slug>/ till ./kund/<slug>/
   (kundsidor). Därför rotlänkar ("/", "/hyra-karnborr/") och statisk metadata med index och canonical.
   Samma typsnitt, färger och formulär som startsidan (../page.js). Ingen film och ingen popup: sidan ska
   svara på en sökning och ge telefonnumret direkt. */

const display = localFont({
  src: [
    { path: '../../typsnitt/archivo-normal-variabel.woff2', weight: '400', style: 'normal' },
    { path: '../../typsnitt/archivo-normal-variabel.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  variable: '--pm-display',
});
const displayKursiv = localFont({
  src: [
    { path: '../../typsnitt/archivo-italic-variabel.woff2', weight: '400', style: 'italic' },
    { path: '../../typsnitt/archivo-italic-variabel.woff2', weight: '600', style: 'italic' },
  ],
  display: 'swap',
  preload: false,
  variable: '--pm-display-kursiv',
});
const ui = localFont({
  src: [
    { path: '../../typsnitt/inter-normal-variabel.woff2', weight: '400', style: 'normal' },
    { path: '../../typsnitt/inter-normal-variabel.woff2', weight: '500', style: 'normal' },
    { path: '../../typsnitt/inter-normal-variabel.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  variable: '--pm-ui',
});

const DOMAN = 'https://proffsmaskiner.se';
// Delningsbilden är startsidans (illustration med loggan). Alt-texten säger bara vems den är.
const OG_BILD = { url: '/proffsmaskiner/media/og.jpg', width: 1200, height: 630, alt: 'Proffsmaskiner Sverige AB, maskinuthyrning i Sollentuna' };

export function maskinMetadata(slug) {
  const m = maskinsida(slug);
  const url = `${DOMAN}/${m.slug}/`;
  return {
    title: m.title,
    description: m.beskrivning,
    metadataBase: new URL(DOMAN),
    alternates: { canonical: url },
    robots: { index: MASKINSIDOR_SYNLIGA, follow: true },
    icons: ICONS,
    openGraph: { title: m.title, description: m.beskrivning, url, siteName: 'Proffsmaskiner Sverige AB', locale: 'sv_SE', type: 'website', images: [OG_BILD] },
    twitter: { card: 'summary_large_image', title: m.title, description: m.beskrivning, images: [OG_BILD.url] },
  };
}

export default function Maskinsida({ slug }) {
  const m = maskinsida(slug);
  const andra = MASKINSIDOR.filter((x) => x.slug !== slug);
  const meny = [{ href: '/', txt: 'Startsida' }, ...MASKINSIDOR.map((x) => ({ href: `/${x.slug}/`, txt: x.kort }))];
  return (
    <div className={`${display.variable} ${displayKursiv.variable} ${ui.variable} ${styles.sida}`}>
      <header className={styles.hdr}>
        <div className={styles.hdrIn}>
          <a className={styles.brand} href="/"><span className={styles.brandTxt}><b>Proffsmaskiner</b><i>Sollentuna</i></span></a>
          <nav className={styles.nav} aria-label="Sidor">{meny.map((l) => <a href={l.href} key={l.href} aria-current={l.href === `/${slug}/` ? 'page' : undefined}>{l.txt}</a>)}</nav>
          <a className={styles.mobilNavKnapp} href="#meny"><span>Meny</span><span className={styles.mobilNavIkon} aria-hidden="true" /></a>
          <a className={styles.hdrTel} href={TEL_HREF} aria-label={`Ring ${TEL}`}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg><span className={styles.hdrTelNr} aria-hidden="true">{TEL}</span><span className={styles.hdrTelKort} aria-hidden="true">Ring</span></a>
        </div>
      </header>

      <main>
        <section className={styles.msTopp} id="top">
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>{m.kategori} · Uthyrning</p>
            <h1 className={styles.msRubrik}>{m.h1}</h1>
            <p className={styles.msIngress}>{m.ingress}</p>
            <div className={styles.heroCta}>
              <a className={styles.btn} href="#kontakt">Få offert på maskin</a>
              <a className={`${styles.btn} ${styles.btnGhost}`} href={TEL_HREF}>Ring {TEL}</a>
            </div>
          </div>
        </section>

        <section className={`${styles.sek} ${styles.sekLjus}`}>
          <div className={styles.wrap}>
            <div className={styles.msDelad}>
              <div className={styles.msText}>
                <h2 className={styles.h2}>{m.h2}</h2>
                {m.stycken.map((s) => <p key={s}>{s}</p>)}
              </div>
              <figure className={styles.msBild}>
                <Image src="/proffsmaskiner/media/sociala-maskinhallen.jpg" alt="Hyllor med maskinväskor i maskinhallen hos Proffsmaskiner på Bäckvägen 20 i Sollentuna" width={1200} height={1200} sizes="(max-width: 900px) 100vw, 40vw" />
                <figcaption>Maskinhallen på Bäckvägen 20 i Sollentuna.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className={styles.sek}>
          <div className={styles.wrap}>
            <div className={styles.sekHuvud}><h2 className={styles.h2}>{m.h2Steg}</h2><p className={styles.sekLead}>Inget konto, inga dolda avgifter.</p></div>
            <ol className={styles.msSteg}>{STEG.map((s) => <li key={s.nr}><b>{s.namn}</b><span>{s.text}</span></li>)}</ol>
          </div>
        </section>

        <section className={`${styles.sek} ${styles.sekLjus}`} id="fragor">
          <div className={styles.wrap}>
            <div className={styles.sekHuvud}><h2 className={styles.h2}>{m.h2Fragor}</h2></div>
            <div className={styles.fragorGrid}>
              <div className={styles.fragor}>{m.fragor.map((f) => <details className={styles.fraga} open key={f.q}><summary>{f.q}<span className={styles.fragaIkon} aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div>
              <aside className={styles.fragaKort}><h3>Hittar du inte svaret?</h3><p>Ring och fråga rakt ut. Vi säger vilken maskin jobbet kräver.</p><a className={`${styles.btn} ${styles.btnMork}`} href={TEL_HREF}>Ring {TEL}</a></aside>
            </div>
          </div>
        </section>

        <section className={styles.sek} id="fler">
          <div className={styles.wrap}>
            <div className={styles.sekHuvud}><h2 className={styles.h2}>Fler maskiner att hyra i Sollentuna</h2></div>
            <ul className={styles.msFler}>
              {andra.map((x) => <li key={x.slug}><a href={`/${x.slug}/`}><b>{x.lank}</b><span>{x.lankRad}</span></a></li>)}
              <li><a href="/"><b>Maskinuthyrning i Sollentuna</b><span>Startsidan: alla maskiner för bygg, rivning, sanering och håltagning.</span></a></li>
            </ul>
          </div>
        </section>

        <section className={styles.kontakt} id="kontakt">
          <div className={styles.wrap}>
            <div className={styles.kontaktGrid}>
              <div>
                <p className={styles.eyebrow}>Kontakt</p>
                <h2 className={styles.h2}>Vad ska göras,<br /><em>och när?</em></h2>
                <p className={styles.sekLead}>Ring, eller skriv några rader om jobbet. Du får pris innan du bokar.</p>
                <div className={styles.kontaktRader}>
                  <a className={styles.kontaktRad} href={TEL_HREF}><span>Telefon</span><b>{TEL}</b></a>
                  <a className={styles.kontaktRad} href={`mailto:${EPOST}`}><span>E-post</span><b>{EPOST}</b></a>
                  <div className={styles.kontaktRad}><span>Butik och hämtning</span><b>{ADRESS}</b></div>
                  <a className={styles.kontaktRad} href={IG} target="_blank" rel="noopener"><span>Instagram</span><b>@proffsmaskinerab</b></a>
                </div>
              </div>
              <DemoFormular
                className={styles.form}
                amne={KUND_NYCKEL ? 'Ny förfrågan från {foretag} via proffsmaskiner.se' : 'Proffsmaskiner - hyresförfrågan (kundsajt)'}
                fran={KUND_NYCKEL ? 'Proffsmaskiner Sverige AB' : undefined}
                nyckel={KUND_NYCKEL || undefined}
              >
                {/* Säger Peter vilken sida förfrågan kom från. Ingen personuppgift. */}
                <input type="hidden" name="sida" value={m.lank} />
                <label>Företag<input type="text" name="foretag" autoComplete="organization" required /></label>
                <label>Telefon<input type="tel" name="telefon" autoComplete="tel" required /></label>
                <label>E-post (valfritt)<input type="email" name="epost" autoComplete="email" /></label>
                <label>Vad behöver ni?<select name="typ" defaultValue={m.kategori}><option>Bygg</option><option>Rivning</option><option>Sanering</option><option>Håltagning</option><option>Köpa maskin eller verktyg</option><option>Något annat</option></select></label>
                <label>Hur hittade du oss? (valfritt)<select name="hittade_oss" defaultValue=""><option value="">Välj</option><option>Google</option><option>Google Maps</option><option>ChatGPT eller annan AI</option><option>Rekommendation</option><option>Instagram eller Facebook</option><option>Såg er bil eller skylt</option><option>Annat</option></select></label>
                <label>Kort om jobbet<textarea name="meddelande" rows={4} placeholder="Vad som ska göras, var, hur länge, och om ni vill ha maskinen levererad" /></label>
                <button className={styles.btn} type="submit">Få offert på maskin</button>
                <a className={`${styles.btn} ${styles.btnGhost}`} href={TEL_HREF}>Eller ring {TEL}</a>
                <p className={styles.formNot} id="form-not">Skriv kort om jobbet, så kan vi föreslå rätt maskin redan i första samtalet. Inga massutskick, ingen säljlista.</p>
              </DemoFormular>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.ftr}>
        <div className={styles.wrap}>
          <div className={styles.ftrGrid}>
            <div><span className={styles.brandTxt}><b>Proffsmaskiner Sverige AB</b><i>Maskinuthyrning</i></span><p className={styles.ftrText}>Uthyrning och försäljning för bygg, rivning, sanering och håltagning i Stockholm med omnejd. Återförsäljare av maskiner, handverktyg och förbrukningsmaterial. Leverans till arbetsplatsen.</p></div>
            <div className={styles.ftrLankar}>{meny.map((l) => <a href={l.href} key={l.href}>{l.txt}</a>)}<a href={TEL_HREF}>{TEL}</a><a href={`mailto:${EPOST}`}>{EPOST}</a><a href={IG} target="_blank" rel="noopener">@proffsmaskinerab</a><a href="/integritet/">Integritet</a><a href="#cookieval">Cookieinställningar</a></div>
          </div>
          <div className={styles.ftrBar}><span>Proffsmaskiner Sverige AB · Org.nr 559154-6329 · {ADRESS}</span><span>Hemsida av <a href="https://www.bahkobyra.se" target="_blank" rel="noopener">Bahko Byrå</a></span></div>
        </div>
      </footer>

      <div className={styles.mobilMenyLager} id="meny"><a className={styles.mobilMenySkugga} href="#stangd" tabIndex={-1} aria-hidden="true" /><nav className={styles.mobilMenyPanel} aria-label="Meny">{meny.map((l) => <a href={l.href} key={l.href}>{l.txt}</a>)}<a href="#kontakt">Kontakt</a><a className={styles.mobilMenyStang} href="#stangd">Stäng menyn</a></nav></div>
      <span className={styles.stangdAnkare} id="stangd" />
      <Matning />
    </div>
  );
}
