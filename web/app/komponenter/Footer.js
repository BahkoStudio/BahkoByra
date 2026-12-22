import Link from 'next/link';
import { TJANSTER } from '../data';
import { NISCHER } from '../nischer';
import Maskot from './Maskot';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.foot}>
      <div className={styles.inner}>
        {/* Quizen överst i sidfoten (Mathias 2026-10-23): sista chansen på varje sida */}
        <Link href="/var-lacker-jobben/" className={styles.quiz}>
          <span className={styles.quizTagg}>Fem frågor, inget att skriva</span>
          <span className={styles.quizText}>
            <strong>Var läcker jobben?</strong>
            <span>Ett tryck per fråga. Svaret i klartext direkt, och ett kostnadsfritt förslag om ni vill.</span>
          </span>
          <span className="btn btn-primar">Starta</span>
        </Link>

        <div className={styles.kolumner}>
          <div>
            <Link href="/" className={styles.marke}>
              <img src="/brand/mark.svg" alt="" width="30" height="30" />
              <span>Bahko Byrå</span>
            </Link>
            <p className={styles.tagline}>Synlighet som säljer.</p>
            <span className={styles.maskot}>
              <Maskot pose="vilar" stil="rund" alt="Bahko-maskoten vilar" />
            </span>
          </div>

          <nav aria-label="Tjänster">
            <h2 className={styles.kolrubrik}>Tjänster</h2>
            <ul>
              {TJANSTER.filter((t) => ['hemsidor', 'seo'].includes(t.slug)).map((t) => (
                <li key={t.slug}>
                  <Link href={`/tjanster/${t.slug}/`}>{t.namn}</Link>
                </li>
              ))}
              <li>
                <Link href="/hardast-arbetande-seo-experten-i-sverige/">Hårdast arbetande SEO-experten i Sverige</Link>
              </li>
              <li>
                <Link href="/hardast-arbetande-webbyran-i-sverige/">Hårdast arbetande webbyrån i Sverige</Link>
              </li>
              <li>
                <Link href="/sveriges-vardefullaste-hemsidor/">Sveriges värdefullaste hemsidor</Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Hemsida för ert yrke">
            <h2 className={styles.kolrubrik}>Hemsida för</h2>
            <ul>
              {NISCHER.map((n) => (
                <li key={n.slug}>
                  <Link href={`/${n.slug}/`}>{n.title.replace('Hemsida för ', '')}</Link>
                </li>
              ))}
              <li>
                <Link href="/vad-kostar-en-hemsida/">Vad kostar en hemsida?</Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Sidor">
            <h2 className={styles.kolrubrik}>Byrån</h2>
            <ul>
              <li>
                <Link href="/case/">Kunder</Link>
              </li>
              <li>
                <Link href="/om-oss/">Om oss</Link>
              </li>
              <li>
                <Link href="/webbyra-jonkoping/">Webbyrå i Jönköping</Link>
              </li>
              <li>
                <Link href="/seo-jonkoping/">SEO-byrå i Jönköping</Link>
              </li>
              <li>
                <Link href="/kontakt/">Kontakt</Link>
              </li>
              <li>
                <Link href="/sms/">7 färdiga sms</Link>
              </li>
              <li>
                <a href="/foretag/gratis-granskning.html">Kostnadsfri analys</a>
              </li>
              <li>
                <a href="/foretag/gratis-guide.html">Kostnadsfri guide</a>
              </li>
              <li>
                <Link href="/var-lacker-jobben/">Var läcker jobben?</Link>
              </li>
              <li>
                <Link href="/mobiltestet/">Mobiltestet</Link>
              </li>
              <li>
                <Link href="/basta-webbyran-i-sverige/">Så väljer du webbyrå</Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className={styles.kolrubrik}>Kontakt</h2>
            <ul>
              <li>
                {/* NAP: samma format som i Google Företagsprofilen, ändra båda ihop. */}
                <a href="tel:+46762540951">076-254 09 51</a>
              </li>
              <li>
                <a href="mailto:mathias@bahkobyra.se">mathias@bahkobyra.se</a>
              </li>
              <li>
                <span className={styles.adress}>
                  Kungsängsvägen 27
                  <br />
                  561 51 Huskvarna
                </span>
              </li>
              <li>
                <a href="https://g.page/r/CY8e778hr3z7EAE" target="_blank" rel="noopener">Hitta hit på Google Maps</a>
              </li>
              <li>
                <a href="https://www.instagram.com/jm.bahko/" target="_blank" rel="noopener">
                  Instagram
                </a>
              </li>
              <li>
                {/* Google Företagsprofilen, recensionsläget. Recensioner på Google är den
                    enskilt största lokala rankingfaktorn vi själva kan påverka. */}
                <a href="https://g.page/r/CY8e778hr3z7EAE/review" target="_blank" rel="noopener">
                  Lämna en recension på Google
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.botten}>
          <span>© {new Date().getFullYear()} Bahko Byrå</span>
          <span>Org.nr 650816-7738 · Godkänd för F-skatt</span>
          <span>
            <Link href="/integritet/">Integritet</Link> · <a href="#cookieval">Cookieinställningar</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
