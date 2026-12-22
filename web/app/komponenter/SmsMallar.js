'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { NYCKEL_KONTAKT } from '../formular';
import styles from './SmsMallar.module.css';

/* Sju sms-mallar. Tre är öppna, fyra öppnas med firma och e-post.
   Det som ska bytas ut står inom [hakparentes] och visas grönt.

   Regler bakom texterna: inget i utbyte mot omdömen och fråga alla kunder, inte bara nöjda (Googles
   regler), sista platsen bara om den är sann, och sms till gamla kunder ska gå att tacka nej till
   (marknadsföringslagen 19 §). Ändra inte bort det. */
const SMS = [
  {
    nar: 'Du har skickat offerten',
    text: 'Hej [namn]! Nu ligger offerten i din mejl. Den gäller till [datum]. Är något oklart så ring mig, eller skriv här. /[ditt namn], [firma]',
    tips: 'Skicka direkt. Offerter hamnar i skräpposten, och då tror kunden att du glömt.',
  },
  {
    nar: 'Kunden har inte svarat på tre dagar',
    text: 'Hej [namn]! Har du hunnit titta på offerten för [jobbet]? Jag planerar vecka [vecka] nu. Vill du att jag räknar med dig, eller ska vi avvakta? /[ditt namn]',
    tips: 'Det ska vara lika lätt att svara nej som ja. Då får du ett svar.',
  },
  {
    nar: 'Du missade samtalet',
    text: 'Hej! Jag såg att du ringde, jag står mitt i ett jobb. Jag ringer upp efter [klockslag]. Skriv gärna vad det gäller och var, så är jag förberedd. /[ditt namn], [firma]',
    tips: 'Skicka inom några minuter, innan kunden hinner ringa nästa firma.',
  },
  {
    nar: 'Jobbet är klart och du vill ha ett omdöme',
    text: 'Hej [namn]! Tack för förtroendet med [jobbet]. Skulle du vilja skriva ett par rader på Google om hur det var? Det tar en minut och betyder mycket för en liten firma: [din länk] /[ditt namn]',
    tips: 'Fråga alla kunder, inte bara de nöjda, och ge aldrig något i utbyte. Så vill Google ha det. Länken hittar du i din Google-profil under "Be om recensioner".',
  },
  {
    nar: 'Någon frågar "vad kostar det?"',
    text: 'Hej [namn]! Liknande jobb brukar landa på [lägsta] till [högsta] kr inklusive moms. Skicka två bilder och adressen, så får du ett riktigt pris senast [dag]. /[ditt namn], [firma]',
    tips: 'Ett spann du kan stå för är bättre än "det beror på". Bilderna visar vem som menar allvar.',
  },
  {
    nar: 'Dagen innan du kommer',
    text: 'Hej [namn]! I morgon kommer vi mellan [tid] och [tid]. Bra om [bilen är flyttad]. Ring mig på det här numret om något ändras. /[ditt namn], [firma]',
    tips: 'Du slipper stå utanför en låst dörr, och kunden slipper undra.',
  },
  {
    nar: 'En gammal kund du vill höra av dig till',
    text: 'Hej [namn]! Det är [ditt namn] på [firma], vi gjorde [jobbet] åt dig [året]. Hur har det hållit? Vi har lediga dagar i [månad] om du har något på gång. Svara nej om du inte vill att jag hör av mig igen.',
    tips: 'Skicka till den som redan köpt av dig, inte till inköpta nummer. Låt sista meningen stå kvar, kunden ska kunna tacka nej.',
  },
];
const OPPNA = 3;
const MINNE = 'bb_sms_oppna';

function Text({ text }) {
  return text.split(/(\[[^\]]+\])/).map((d, i) =>
    d.startsWith('[') ? <mark key={i}>{d}</mark> : <span key={i}>{d}</span>
  );
}

function Kopiera({ text }) {
  const [lage, setLage] = useState('');
  const kopiera = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLage('ok');
    } catch {
      setLage('fel');
    }
    window.setTimeout(() => setLage(''), 2500);
  };
  return (
    <button type="button" className={styles.kopiera} onClick={kopiera} aria-live="polite">
      {lage === 'ok' ? 'Kopierat' : lage === 'fel' ? 'Markera texten och kopiera' : 'Kopiera'}
    </button>
  );
}

function Mall({ sms }) {
  return (
    <li className={styles.mall}>
      <h2>{sms.nar}</h2>
      <div className={styles.bubbla}>
        <p>
          <Text text={sms.text} />
        </p>
      </div>
      <Kopiera text={sms.text} />
      <p className={styles.tips}>{sms.tips}</p>
    </li>
  );
}

export default function SmsMallar() {
  const [oppet, setOppet] = useState(false);
  const [skickar, setSkickar] = useState(false);
  const [fel, setFel] = useState('');

  useEffect(() => {
    try {
      if (localStorage.getItem(MINNE) === '1') setOppet(true);
    } catch {}
  }, []);

  const skicka = async (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get('botcheck')) return;
    setFel('');
    setSkickar(true);
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: NYCKEL_KONTAKT,
          subject: `SMS-mallar: ${f.get('foretag')}${f.get('demo') ? ' (vill ha demo)' : ''}`,
          from_name: 'bahkobyra.se/sms',
          foretag: f.get('foretag'),
          email: f.get('email'),
          kontakta_om_demo: f.get('demo') ? 'Ja' : 'Nej, bara mallarna',
        }),
      });
      const j = await r.json();
      if (!j.success) throw new Error(j.message || 'Kunde inte skicka');
      window.dispatchEvent(new CustomEvent('bb:skickat', { detail: 'sms-mallar' }));
      try {
        localStorage.setItem(MINNE, '1');
      } catch {}
      setOppet(true);
    } catch {
      setFel('Det gick inte att skicka. Försök igen, eller ring 076-254 09 51 så får du dem ändå.');
    } finally {
      setSkickar(false);
    }
  };

  return (
    <>
      <ul className={styles.lista}>
        {SMS.slice(0, OPPNA).map((s) => (
          <Mall key={s.nar} sms={s} />
        ))}
      </ul>

      {oppet ? (
        <ul className={`${styles.lista} ${styles.fler}`}>
          {SMS.slice(OPPNA).map((s) => (
            <Mall key={s.nar} sms={s} />
          ))}
        </ul>
      ) : (
        <div className={styles.las} id="fler">
          <div>
            <h2>Fyra sms till</h2>
            <ul className={styles.kvar}>
              {SMS.slice(OPPNA).map((s) => (
                <li key={s.nar}>{s.nar}</li>
              ))}
            </ul>
          </div>
          <form className={styles.form} onSubmit={skicka}>
            <label>
              Firma
              <input type="text" name="foretag" required autoComplete="organization" placeholder="Svenssons Bygg" />
            </label>
            <label>
              E-post
              <input type="email" name="email" required autoComplete="email" placeholder="anna@svenssonsbygg.se" />
            </label>
            <label className={styles.kryss}>
              <input type="checkbox" name="demo" value="ja" />
              <span>Hör gärna av dig om en gratis demo av min nya hemsida.</span>
            </label>
            <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" style={{ display: 'none' }} />
            {fel && (
              <p className={styles.fel} role="alert">
                {fel}
              </p>
            )}
            <button type="submit" className="btn btn-primar" disabled={skickar}>
              {skickar ? 'Öppnar' : 'Visa de fyra andra'}
            </button>
            <p className={styles.finstilt}>
              De visas här direkt. Inget nyhetsbrev. <Link href="/integritet/">Så hanterar jag uppgifterna</Link>.
            </p>
          </form>
        </div>
      )}
    </>
  );
}
