import Image from 'next/image';
import { fontKlasser } from './fonter';
import { HeroFilmer, LatFilm } from './Film';
import Raknare from './Raknare';
import s from './mall.module.css';
import DemoFormular from '../../komponenter/DemoFormular';
import { googleOmdomen, recoOmdomen, instagramInlagg, kortaText } from './levande';

/* ===========================================================================
   DEMOMALLEN v3 — en serverkomponent, noll eget klient-JS.
   Varje demo (app/(demo)/<kund>/page.js) exporterar metadata och skickar ett
   data-objekt hit. Sektionsordningen är fast:
   1 hero · 2 tjänster (kort med bild) · 2b priser (valfri prislista) · 3 jobb (två band) · 4 varför (mörk,
   förvandlingsfilm med logotypen i slutet) · 5 om oss (med logotypen) ·
   6 så går det till · 7 omdömen (Google-stil) · 8 Instagram · 9 frågor ·
   10 kontakt (formulär över suddig film) · 10b samarbeten (valfri logotypremsa,
   sist) · 11 footer (med logotypen).
   Runt om: glaspiller-header med logotypen mitt bland länkarna, sidflik,
   popup, Bahkos demo-knapp och modal.

   Valfritt data.kund: true (GD Måleri 2026-10-09, första kunden på mallen) = sidan är
   kundens egen, inte ett förslag: ingen demo-knapp, ingen Bahko-modal (data.modal
   behövs inte) och ingen byråtext i footerns bottenrad (bara © och org.nr). Popupen
   flyttar ner till knappens plats. Allt annat som förut; utan fältet renderas sidan
   exakt som förut (pixeljämfört på swedcro).

   Valfritt data.layout: 'styrelse' (GD Måleri BRF 2026-10-09) = en andra sidstruktur för
   en styrelse/beslutsfattare: lugn delad hero utan film (rubrik, ingress, två knappar,
   bevisrad, stillbild med ett litet lager), numrerad lodrät process, tjänster som rader
   (bild/text omväxlande), ljust Därför-block, omdömen, frågor, bokning, kontakt, footer.
   Inget tjänsteband, inga jobbband, ingen Varför-film, inget Om oss, ingen Instagram.
   Headern är vit från start. Utan fältet renderas sidan exakt som förut (pixeljämfört).

   Fältbeskrivning och regler: ~/.claude/skills/hemsidor/SKILL.md
   =========================================================================== */

const T = {
  sv: {
    meny: 'Meny', stang: 'Stäng menyn', ring: 'Ring', kontakt: 'Kontakt', tillToppen: 'Till toppen',
    exempel: 'Exempel', femStjarnor: 'Fem stjärnor', exempelStjarnor: 'Exempelomdöme, inget betyg',
    folj: 'Följ på Instagram', foljFb: 'Följ på Facebook', inlagg: 'Instagram-inlägg från',
    namn: 'Namn', telefon: 'Telefon', epost: 'E-post (valfritt)', typ: 'Vad gäller det?', annat: 'Något annat',
    hittade: 'Hur hittade du oss? (valfritt)', hittadeValj: 'Välj', hittadeVal: ['Google', 'Google Maps', 'ChatGPT eller annan AI', 'Rekommendation', 'Instagram eller Facebook', 'Såg er bil eller skylt', 'Annat'],
    meddelande: 'Kort om jobbet', ellerRing: 'Eller ring', kundtyp: 'Förfrågan från',
    telRad: 'Telefon', epostRad: 'E-post', oppetRad: 'Öppettider', igRad: 'Instagram', adressRad: 'Adress',
    sidan: 'Sidan', tjanster: 'Tjänster', kontaktuppg: 'Kontaktuppgifter',
    byggd: 'Förslag byggt av', omForslaget: 'Om det här förslaget', stangKort: 'Stäng',
    modalBadge: 'Förslag av Bahko Byrå', modalCta: 'Boka 15 min kostnadsfritt samtal →', modalAlt: 'Eller mejla → mathias@bahkobyra.se',
    modalFot: 'Bahko Byrå · Synlighet som säljer.', ellerSkriv: 'Eller skriv några rader →', orgnr: 'Org.nr',
    // Bara de levande flödena (levande.js) använder raderna nedan.
    stjarnorAv: 'av 5 stjärnor', omdomenAntal: 'omdömen', lasGoogle: 'Läs alla på Google', igBild: 'Instagram-inlägg',
    notGoogle: 'Google-omdömena hämtas direkt från vår profil, i den ordning Google rankar dem som mest relevanta. Bara omdömen med text visas.',
    notReco: 'Reco-omdömena hämtas direkt från Reco.se.',
  },
  nb: {
    meny: 'Meny', stang: 'Lukk menyen', ring: 'Ring', kontakt: 'Kontakt', tillToppen: 'Til toppen',
    exempel: 'Eksempel', femStjarnor: 'Fem stjerner', exempelStjarnor: 'Eksempelomtale, ingen vurdering',
    folj: 'Følg på Instagram', foljFb: 'Følg på Facebook', inlagg: 'Instagram-innlegg fra',
    namn: 'Navn', telefon: 'Telefon', epost: 'E-post (valgfritt)', typ: 'Hva gjelder det?', annat: 'Noe annet',
    hittade: 'Hvordan fant du oss? (valgfritt)', hittadeValj: 'Velg', hittadeVal: ['Google', 'Google Maps', 'ChatGPT eller annen AI', 'Anbefaling', 'Instagram eller Facebook', 'Så bilen eller skiltet', 'Annet'],
    meddelande: 'Kort om jobben', ellerRing: 'Eller ring', kundtyp: 'Forespørsel fra',
    telRad: 'Telefon', epostRad: 'E-post', oppetRad: 'Åpningstider', igRad: 'Instagram', adressRad: 'Adresse',
    sidan: 'Siden', tjanster: 'Tjenester', kontaktuppg: 'Kontaktinformasjon',
    byggd: 'Forslag laget av', omForslaget: 'Om dette forslaget', stangKort: 'Lukk',
    modalBadge: 'Forslag fra Bahko Byrå', modalCta: 'Book 15 min gratis samtale →', modalAlt: 'Eller send e-post → mathias@bahkobyra.se',
    modalFot: 'Bahko Byrå · Synlighet som selger.', ellerSkriv: 'Eller skriv noen linjer →', orgnr: 'Org.nr',
    stjarnorAv: 'av 5 stjerner', omdomenAntal: 'omtaler', lasGoogle: 'Les alle på Google', igBild: 'Instagram-innlegg',
    notGoogle: 'Google-omtalene hentes direkte fra profilen vår, i den rekkefølgen Google rangerer dem som mest relevante. Bare omtaler med tekst vises.',
    notReco: 'Reco-omtalene hentes direkte fra Reco.se.',
  },
};

// Mörka nog för vit initial med marginal (#1A73E8 låg på 4,51:1).
const AVATARFARGER = ['#1967D2', '#B45309', '#188038', '#8E24AA', '#C5221F', '#00796B'];

const Tel = () => (<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>);
const Bock = () => (<svg className={s.bock} viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.8" /><path d="M7.8 12.3l2.9 2.9 5.6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>);
const Brev = () => (<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" /><path d="M3.5 7l8.5 6 8.5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>);
const Nal = () => (<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s7-6.1 7-11.5A7 7 0 005 9.500C5 14.900 12 21 12 21z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="12" cy="9.500" r="2.500" stroke="currentColor" strokeWidth="1.8" /></svg>);
const Klocka = () => (<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" /><path d="M12 7v5l3.2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>);
const Kalender = () => (<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" stroke="currentColor" strokeWidth="1.8" /><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>);
const IgIkon = () => (<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" /></svg>);
const FbIkon = () => (<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h2.500V4.500H14c-2.200 0-3.500 1.500-3.500 3.600V10H8v3.300h2.500V21h3.400v-7.700h2.600l.5-3.300h-3.100V8.500c0-.3.2-.5.6-.5z" fill="currentColor" /></svg>);
const GoogleG = ({ className }) => (<svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.400-.2-2H12v3.900h5.400a4.600 4.600 0 01-2 3v2.500h3.200c1.900-1.700 3-4.300 3-7.400z" /><path fill="#34A853" d="M12 22c2.700 0 5-.9 6.600-2.400l-3.200-2.500c-.9.6-2 1-3.400 1-2.600 0-4.800-1.800-5.600-4.100H3.100v2.600A10 10 0 0012 22z" /><path fill="#FBBC04" d="M6.400 14a6 6 0 010-3.800V7.600H3.100a10 10 0 000 9l3.300-2.600z" /><path fill="#EA4335" d="M12 6c1.500 0 2.800.5 3.800 1.500l2.900-2.900A10 10 0 003.100 7.600L6.400 10c.8-2.300 3-4 5.600-4z" /></svg>);
// Resans hållplatser. Ett steg väljer ikon med `ikon`, annars efter plats: kontakt, besök, offert, arbete, plan — och sist alltid klart.
const RESEIKONER = {
  kontakt: <path d="M8 11h32v21H23l-9 7v-7H8z" />,
  besok: <><path d="M7 24L24 9l17 15" /><path d="M12 21v18h24V21" /><path d="M20 39V29h8v10" /></>,
  offert: <><path d="M13 6h15l8 8v28H13z" /><path d="M28 6v8h8" /><path d="M18 23h12M18 29h12M18 35h7" /></>,
  arbete: <><path d="M9 39l17-17" /><path d="M23 13l9-5 8 8-5 9-7-2-3-3z" /></>,
  plan: <><rect x="8" y="10" width="32" height="30" rx="3" /><path d="M8 19h32M16 6v8M32 6v8" /><path d="M16 28l5 5 10-10" /></>,
  klart: <path d="M12 25l8 8 16-18" />,
};
const RESESTANDARD = ['kontakt', 'besok', 'offert', 'arbete', 'plan'];

const STJARNA = 'M12 2.500l2.900 6.100 6.600.8-4.900 4.600 1.300 6.500L12 17.300l-5.900 3.200 1.300-6.500L2.500 9.400l6.600-.8z';
const Stjarnor = ({ tomma, etikett, antal }) => (<span className={`${s.stjarnor} ${tomma ? s.stjarnorTomma : ''}`} role="img" aria-label={etikett}>{[0, 1, 2, 3, 4].map((i) => (<svg className={antal != null && i >= antal ? s.stjarnaTom : undefined} viewBox="0 0 24 24" aria-hidden="true" key={i}><path d={STJARNA} /></svg>))}</span>);

const Rubrik = ({ r, mork }) => (
  <div className={`${s.sekHuvud} ${mork ? s.paMork : ''}`}>
    <p className={s.eyebrow}>{r.eyebrow}</p>
    {/* Ingen tom h2 när sektionen saknar rubrik (dolda sektioner, Kakel 0413). */}
    {r.rubrik[0] ? <h2 className={s.h2}>{r.rubrik[0]}{r.rubrik[1] ? <> <em>{r.rubrik[1]}</em></> : null}{r.rubrik[2] || null}</h2> : null}
    {r.lead ? <p className={s.sekLead}>{r.lead}</p> : null}
  </div>
);

function Logo({ logo, ordmarke, klass, priority }) {
  if (!logo) return <span className={klass === 'ftr' ? s.ftrOrd : klass === 'om' ? s.omOrd : s.hdrOrd}>{ordmarke}</span>;
  return <Image src={logo.src} alt={logo.alt} width={logo.w} height={logo.h} priority={priority} sizes={klass === 'om' ? '340px' : klass === 'ftr' ? '250px' : '150px'} />;
}

// Headerns logotyp. topp: 'fri' (valfritt) = ingen bricka eller rundel bakom: den ljusa varianten över
// filmen tonar över till loggans egna färger när headern blivit vit. Annars som förut.
function HdrLogo({ d, priority }) {
  if (d.logo?.topp === 'fri' && d.logo.ljus) {
    return (
      <span className={s.logoFriPar}>
        <Image className={s.logoFriLjus} src={d.logo.ljus} alt="" width={d.logo.w} height={d.logo.h} priority={priority} sizes="150px" />
        <Image className={s.logoFriEgen} src={d.logo.src} alt="" width={d.logo.w} height={d.logo.h} priority={priority} sizes="150px" />
      </span>
    );
  }
  return <Logo logo={d.logo && { ...d.logo, alt: '' }} ordmarke={d.ordmarke} priority={priority} />;
}

// En grupp måste vara bredare än skärmen för att loopen ska vara sömlös (7 kort ≈ 2 640 px).
// Har kunden färre bilder fylls gruppen ut med samma bilder igen — hellre det än ett hål i bandet.
const fyllUt = (rad) => { const ut = [...rad]; while (ut.length < 7) ut.push(...rad.map((j) => ({ ...j, utfyllnad: true }))); return ut; };

const Band = ({ rad: kort, hoger, tid }) => { const rad = fyllUt(kort); return (
  <div className={`${s.band} ${hoger ? s.bandHoger : ''}`}>
    <div className={s.bandSpar} style={tid ? { '--bandtid': tid } : undefined}>
      {[false, true].map((kopia) => (
        <div className={`${s.bandGrupp} ${kopia ? s.bandKopia : ''}`} aria-hidden={kopia || undefined} key={kopia ? 'b' : 'a'}>
          {rad.map((j, i) => (
            <figure className={s.jobbKort} key={`${j.src}-${i}`} aria-hidden={(!kopia && j.utfyllnad) || undefined}>
              <Image src={j.src} alt={kopia || j.utfyllnad ? '' : j.alt} width={480} height={360} sizes="(max-width: 900px) 240px, 360px" loading="lazy" />
              {j.txt ? <figcaption>{j.txt}</figcaption> : null}
            </figure>
          ))}
        </div>
      ))}
    </div>
  </div>
); };

// Recos ordmärke (vektorn ur Recos egen widget på kundens sajt). Bara i Reco-widgeten.
const RecoLogga = () => (
  <svg viewBox="0 0 118 32" role="img" aria-label="Reco" fillRule="evenodd" clipRule="evenodd">
    <path fill="#000" d="M35.658 9.18c-.828-1.176-6.01-.088-8.537.826-.653.217-1.22.61-.74 1.653.522.958 1.045 2.045 1.045 2.741 0 4.308-1.394 8.311-2.57 11.487-.827 2.22-1.655 4.525-1.045 5.134.523.523 1.263.218 7.23-.087.61 0 .828-.13.958-.957 1.133-7.353 3.702-15.359 5.88-15.359.653.044.958.87 1.089 1.088 1.263 3.785 7.883-1.393 6.576-5.178-1.306-3.698-5.183-3.263-9.886 3.394.522-3.176.435-4.22 0-4.743Zm81.88 9.006c.436-9.964-10.017-12.792-18.728-6.918-3.048 2.219-5.226 6.83-5.226 10.703-.436 2.306-2.613 3.786-6.097 5.091-4.791 2.088-9.147-.74-9.582-6.831 0-2.132.87-4.525 2.177-6.527 1.743-2.871 6.533-4.09 5.662-1.044-.244 1.34-1.306 1.74-.87 3.22.626 2.12 3.92 2.132 5.226.217 3.484-4.438-1.742-8.093-8.711-7.44-6.969.61-12.63 5.874-12.63 12.923 0 4.307-8.276 7.658-12.631 5.047-1.307-.653-2.613-2.437-2.178-4.134 0-.609.436-.696.871-.696 4.356-.74 6.098-1.305 8.275-3.046 3.485-2.958 4.356-7.396.436-9.485-1.742-.826-8.275-1.87-13.937 1.915 0 .174-5.662 3.742-5.662 10.486 0 4.394 2.178 7.353 5.662 8.832 2.178.87 4.79 1.262 7.84.87 3.92-.348 8.275-2.784 10.452-4.438 1.307-.87 1.742-.522 2.178 0 7.404 8.833 17.857 3.177 22.212-.13 1.307-.827 1.742-.087 2.178.435 1.742 2.61 4.355 4.22 9.582 4.308 6.968.217 13.066-5.657 13.501-13.358Zm-64.023 1.262c-1.742-1.871 3.484-9.66 6.533-8.833 1.742.348 2.177 1.697 1.306 3.698-.87 2.611-6.533 6.31-7.84 5.135Zm60.104.87c-1.743 8.354-11.76 10.225-12.631 2.132-.435-6.788 6.098-13.793 11.324-10.225 1.742 1.305 2.178 4.7 1.307 8.093ZM20.675 5.524C17.583.216 10.701-1.568 5.475 1.5-5.326 7.765.989 24.038 14.535 25.69c0 0 1.436.174 2.046.174.523 0 .74-.435.218-.609-1.83-.609-2.918-1.61-3.484-3.176 7.578-1.827 11.15-9.964 7.36-16.534" />
    <path fill="#3096D0" d="M20.505 10.145c-.479-4.612-4.224-8.223-8.84-8.484v8.484h8.84Z" />
    <path fill="#C3DA4A" d="M11.664 20.631c4.922-.305 8.798-4.351 8.885-9.355h-8.885v9.355Z" />
    <path fill="#ED2281" d="M1.651 11.276c.074 5.004 3.986 9.05 8.885 9.355v-9.355H1.651Z" />
    <path fill="#F9C63C" d="M10.532 1.66c-4.617.27-8.362 3.86-8.842 8.485h8.842V1.66Z" />
  </svg>
);
const VerifIkon = () => (<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1l1.8 1.3 2.2-.1.7 2.1 1.8 1.3-.7 2.1.7 2.1-1.8 1.3-.7 2.1-2.2-.1L8 15l-1.8-1.3-2.2.1-.7-2.1-1.8-1.3.7-2.1-.7-2.1 1.8-1.3.7-2.1 2.2.1z" fill="#1E7F3C" /><path d="M5.2 8.2l1.9 1.9 3.8-3.9" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>);

// Reco-widget (valfritt omdomen.reco): omdömena i en karusell med scroll-snap (svep/skrolla,
// ingen JS; pilar via ::scroll-button där webbläsaren stöder det) och Recos siffror under.
// Siffrorna (betyg, antal, trovärdighet) sätts bara när de står på Reco — det är ett verifierat betyg.
function RecoWidget({ d, lista }) {
  const r = d.omdomen.reco;
  return (
    <div className={s.reco}>
      <div className={s.recoKarusell} role="region" aria-label={`Omdömen från Reco, ${lista.length} st — skrolla i sidled`} tabIndex={0}>
        <ul className={s.recoSpar}>
          {lista.map((o, i) => (
            <li className={s.recoKort} key={o.id || o.namn}>
              <div className={s.recoKortHuvud}>
                <span className={s.avatar} style={{ '--av': AVATARFARGER[i % AVATARFARGER.length] }} aria-hidden="true">{o.namn[0]}</span>
                <div>
                  <b>{o.namn}</b>
                  <span className={s.recoVerif}><VerifIkon />{o.kalla || 'Verifierad kund'}</span>
                </div>
              </div>
              <div className={s.recensionRad}>
                <Stjarnor antal={typeof o.betyg === 'number' ? o.betyg : 5} etikett={`${typeof o.betyg === 'number' ? o.betyg : 5} av 5 stjärnor`} />
                {o.datum ? <time className={s.recoDatum} dateTime={o.datum}>{o.datum}</time> : null}
              </div>
              <blockquote className={s.recoText}>{o.text}</blockquote>
              {o.lank ? <a className={s.recoLas} href={o.lank} target="_blank" rel="noopener" aria-label={`Läs hela omdömet från ${o.namn} på Reco`}>Läs hela på Reco</a> : null}
            </li>
          ))}
        </ul>
      </div>
      <div className={s.recoBetyg}>
        <div className={s.recoSiffra}><span>Omdömen totalt</span><b>{r.antal}</b></div>
        <div className={s.recoSiffra}><span>Snittbetyg</span><b><span className={s.betygTal}>{r.betyg}</span><small>/5</small><Stjarnor etikett={`${r.betyg} av 5 i snitt`} /></b></div>
        <div className={s.recoSiffra}><span>Trovärdighet</span><b className={s.recoTrov}><span className={s.recoMatare} aria-hidden="true"><i /><i /><i /><i /></span>{r.trovardighet}</b></div>
        <a className={s.recoLogga} href={r.lank} target="_blank" rel="noopener" aria-label={`${d.namn} på Reco`}><RecoLogga /></a>
      </div>
      {r.not ? <p className={s.recoNot}>{r.not}</p> : null}
    </div>
  );
}

// 7. Omdömen. `levande` = { g, r } från levande.js (null = statiskt läge, exakt som förut).
function Omdomen({ d, t, levande }) {
  const g = levande?.g;
  const r = levande?.r;
  const lista = levande
    ? [...(g?.lista || []), ...(r ? r.lista : d.omdomen.lista)].slice(0, d.omdomen.levande.max || 6)
    : d.omdomen.lista;
  const not = levande
    ? [g?.lista?.length ? t.notGoogle : null, r ? t.notReco : d.omdomen.not].filter(Boolean).join(' ')
    : d.omdomen.not;
  const fmt = (v) => v.toLocaleString(d.sprak === 'nb' ? 'nb-NO' : 'sv-SE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const b = d.omdomen.betyg;
  // Betygsbrickorna. Google: levande (g) eller statiskt omdomen.betyg { varde, text } — sedan GD Måleri
  // 2026-10-09 också { varde: 4.8, antal: 18, href } = talet formateras, stjärnorna avrundas och brickan
  // länkar till Google-profilen (som Bromma Trädgårdsservice). Reco: omdomen.recoBetyg { varde, antal, href }
  // (GD Måleri BRF 2026-10-09). Finns båda står de sida vid sida; finns en ritas den exakt som förut.
  const googleUri = g?.uri || (!g?.betyg && b?.href) || null;
  const googleBricka = g?.betyg ? (
    <a className={s.betyg} href={g.uri} target="_blank" rel="noopener">
      <GoogleG />
      <span className={s.betygTal}>{fmt(g.betyg)}</span>
      <span className={s.betygTxt}><Stjarnor antal={Math.round(g.betyg)} etikett={`${fmt(g.betyg)} ${t.stjarnorAv}`} /><span>{g.antal} {t.omdomenAntal} · <span className={s.googleMaps}>Google Maps</span></span></span>
    </a>
  ) : b ? (() => {
    const Tagg = b.href ? 'a' : 'div';
    const tal = typeof b.varde === 'number' ? fmt(b.varde) : b.varde;
    return (
      <Tagg className={s.betyg} {...(b.href ? { href: b.href, target: '_blank', rel: 'noopener' } : {})}>
        <GoogleG />
        <span className={s.betygTal}>{tal}</span>
        <span className={s.betygTxt}>
          {typeof b.varde === 'number' ? <Stjarnor antal={Math.round(b.varde)} etikett={`${tal} ${t.stjarnorAv}`} /> : <Stjarnor etikett={t.femStjarnor} />}
          <span>{b.text || `${b.antal} ${t.omdomenAntal} · Google`}</span>
        </span>
      </Tagg>
    );
  })() : null;
  const recoBricka = d.omdomen.recoBetyg ? (
    <a className={s.betyg} href={d.omdomen.recoBetyg.href} target="_blank" rel="noopener">
      <span className={s.betygReco} aria-hidden="true">Reco</span>
      <span className={s.betygTal}>{fmt(d.omdomen.recoBetyg.varde)}</span>
      <span className={s.betygTxt}><Stjarnor antal={Math.round(d.omdomen.recoBetyg.varde)} etikett={`${fmt(d.omdomen.recoBetyg.varde)} ${t.stjarnorAv}`} /><span>{d.omdomen.recoBetyg.antal} {t.omdomenAntal} · Reco.se</span></span>
    </a>
  ) : null;
  // Kort i Google-stil: vit yta, färgad initial, G-märke på Google-omdömen.
  const Kort = ({ o, i }) => (
    <figure className={s.recension}>
      <div className={s.recensionHuvud}>
        {/* Google kräver författarens bild, namn och länk till profilen när den finns. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <span className={s.avatar} style={{ '--av': AVATARFARGER[i % AVATARFARGER.length] }} aria-hidden="true">{o.foto ? <img src={o.foto} alt="" width={44} height={44} loading="lazy" referrerPolicy="no-referrer" /> : o.namn[0]}</span>
        <figcaption>
          <b>{o.profil ? <a href={o.profil} target="_blank" rel="noopener">{o.namn}</a> : o.namn}</b>
          {o.lank
            ? <a className={s.recensionKalla} href={o.lank} target="_blank" rel="noopener">{o.kalla}{o.maps ? <> · <span className={s.googleMaps}>Google Maps</span></> : null}</a>
            : <span>{o.kalla}</span>}
        </figcaption>
        {o.google ? <GoogleG className={s.recensionG} /> : null}
      </div>
      {/* stjarnor: false = omdömet har inget betyg i källan (t.ex. ett citat på kundens sajt). Rita inga stjärnor då. */}
      {o.stjarnor === false ? null : (
        <div className={s.recensionRad}>
          {typeof o.betyg === 'number'
            ? <Stjarnor antal={o.betyg} etikett={`${o.betyg} ${t.stjarnorAv}`} />
            : <Stjarnor tomma={o.exempel} etikett={o.exempel ? t.exempelStjarnor : t.femStjarnor} />}
          {o.exempel ? <span className={s.exempelTagg}>{t.exempel}</span> : null}
        </div>
      )}
      <blockquote>{o.text}</blockquote>
    </figure>
  );
  // Valfritt omdomen.googleLista (GD Måleri 2026-10-09): statiska Google-kort som egen rad FÖRE Reco-widgeten.
  // Visas inte när levande Google-kort redan finns (de går in i listan ovan).
  const googleLista = (d.omdomen.reco || d.omdomen.recoIframe) && !g?.lista?.length ? d.omdomen.googleLista : null;
  return (
    <section className={`${s.sek} ${s.sekMjuk}`} id="omdomen">
      <div className={s.wrap}>
        <div className={s.omdHuvud}>
          <Rubrik r={d.omdomen} />
          {googleBricka && recoBricka ? <div className={s.brickor}>{googleBricka}{recoBricka}</div> : googleBricka || recoBricka}
        </div>
        {googleLista?.length ? <div className={`${s.recensioner} ${s.recensionerFore}`}>{googleLista.map((o, i) => <Kort o={o} i={i} key={o.id || o.namn} />)}</div> : null}
        {/* Valfritt omdomen.recoIframe { src, titel, hojd } (GD Måleri 2026-10-14): Recos egen widget som iframe,
            levande med senaste omdömena och antalet. Går före den statiska RecoWidget. */}
        {d.omdomen.recoIframe ? (
          <div className={s.recoRam}>
            <iframe src={d.omdomen.recoIframe.src} title={d.omdomen.recoIframe.titel} height={d.omdomen.recoIframe.hojd || 225} loading="lazy" />
          </div>
        ) : d.omdomen.reco ? <RecoWidget d={d} lista={lista} /> : d.omdomen.lappar ? null : <div className={s.recensioner}>
          {lista.map((o, i) => <Kort o={o} i={i} key={o.id || o.namn} />)}
        </div>}
        {/* Valfritt omdomen.lappar: true (Rena Rör 2026-11-11, Mathias: "klisterlappar som går som ett band"): omdömena som
            lappar i olika pappersfärger, lätt snedställda med en tejpbit, i ett band som rullar åt vänster. Paus vid hover,
            stilla och sidledsskroll vid minskad rörelse. Samma innehåll som korten. */}
        {d.omdomen.lappar && !d.omdomen.reco && !d.omdomen.recoIframe ? (
          <div className={s.lappBand}>
            <div className={s.lappSpar}>
              {[false, true].map((kopia) => (
                <ul className={`${s.lappGrupp} ${kopia ? s.bandKopia : ''}`} aria-hidden={kopia || undefined} key={kopia ? 'b' : 'a'}>
                  {fyllUt(lista).map((o, i) => (
                    <li className={s.lapp} style={{ '--lapp': i % 4 }} key={`${o.namn}-${i}`} aria-hidden={(!kopia && o.utfyllnad) || undefined}>
                      <blockquote>{o.text}</blockquote>
                      <p className={s.lappFot}>
                        <b>{o.namn}</b>
                        <span>{o.google ? <><GoogleG className={s.lappG} />{typeof o.betyg === 'number' ? <Stjarnor antal={o.betyg} etikett={`${o.betyg} ${t.stjarnorAv}`} /> : null}</> : o.kalla}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ) : null}
        <div className={s.recensionerFot}>
          <p className={s.recensionerNot}>{not}</p>
          <div className={s.recensionerKnappar}>
            {googleUri ? <a className={`${s.btn} ${s.btnLjus}`} href={googleUri} target="_blank" rel="noopener">{t.lasGoogle}</a> : null}
            {d.omdomen.lank ? <a className={`${s.btn} ${s.btnLjus}`} href={d.omdomen.lank.href} target="_blank" rel="noopener">{d.omdomen.lank.txt}</a> : null}
            <a className={`${s.btn} ${s.btnMork}`} href="#kontakt">{d.cta.txt}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Hämtar på servern; svarar ingen källa ritas det statiska läget oförändrat.
async function OmdomenLevande({ d, t }) {
  const [g, r] = await Promise.all([googleOmdomen(d.omdomen.levande.google), recoOmdomen(d.omdomen.levande.reco)]);
  return <Omdomen d={d} t={t} levande={g || r ? { g, r } : null} />;
}

const IgKortIkoner = () => (
  <div className={s.igKortIkoner} aria-hidden="true">
    <svg viewBox="0 0 24 24"><path d="M12 20.500s-7.500-4.600-7.500-10A4.300 4.300 0 0112 7.800a4.300 4.300 0 017.500 2.700c0 5.400-7.500 10-7.500 10z" /></svg>
    <svg viewBox="0 0 24 24"><path d="M20.500 11.500a8.500 8.500 0 01-12.600 7.400L3.500 20.500l1.600-4.300A8.500 8.500 0 1120.500 11.500z" /></svg>
    <svg viewBox="0 0 24 24"><path d="M21 3L10.500 13.500M21 3l-6.500 18-4-7.500L3 9.500z" /></svg>
  </div>
);

// 8. Instagram. `inlagg` = levande inlägg från levande.js (null = statiskt läge, exakt som förut).
function Instagram({ d, t, inlagg }) {
  const k = d.kontakt;
  return (
    <section className={s.sek} id="instagram">
      <div className={s.wrap}>
        <Rubrik r={d.instagram} />
        <div className={s.igStapel}>
          <div className={s.igProfil}>
            <span className={s.igRing} aria-hidden="true"><span>{d.logo ? <Image src={d.logo.src} alt="" width={d.logo.w} height={d.logo.h} sizes="56px" /> : d.namn[0]}</span></span>
            <div><b>{k.igHandle}</b><small>{d.instagram.bio}</small></div>
          </div>
          <div className={s.igKnappar}>
            <a className={s.igKnapp} href={k.ig} target="_blank" rel="noopener"><IgIkon />{t.folj}</a>
            {k.fb ? <a className={`${s.igKnapp} ${s.fbKnapp}`} href={k.fb} target="_blank" rel="noopener"><FbIkon />{t.foljFb}</a> : null}
          </div>
        </div>
        <div className={s.igRutnat}>
          {inlagg
            ? inlagg.map((p) => (
              <a className={s.igInlagg} href={p.lank} target="_blank" rel="noopener" key={p.id}>
                <div className={s.igKortHuvud}><span className={s.igRing} aria-hidden="true"><span>{d.logo ? <Image src={d.logo.src} alt="" width={d.logo.w} height={d.logo.h} sizes="38px" /> : d.namn[0]}</span></span>{k.igHandle}</div>
                {/* Extern bild (Beholds eller Instagrams CDN): vanlig img, så att next.config inte behöver röras. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className={s.igKortBild}><img src={p.bild} alt={`${t.igBild}: ${kortaText(p.text, 100) || k.igHandle}`} width={800} height={800} loading="lazy" decoding="async" /></div>
                <IgKortIkoner />
                <p className={s.igKortTxt}><b>{k.igHandle}</b>{kortaText(p.text)}</p>
              </a>
            ))
            : d.instagram.koder
              ? d.instagram.koder.map((kod, i) => (
                <div className={s.igInlagg} key={kod}>
                  <iframe src={`https://www.instagram.com/p/${kod}/embed/captioned/`} title={`${t.inlagg} ${k.igHandle} (${i + 1})`} loading="lazy" allow="encrypted-media" />
                </div>
              ))
              : d.instagram.kort.map((ko) => (
                <a className={s.igInlagg} href={k.ig} target="_blank" rel="noopener" key={ko.bild}>
                  <div className={s.igKortHuvud}><span className={s.igRing} aria-hidden="true"><span>{d.namn[0]}</span></span>{k.igHandle}</div>
                  <div className={s.igKortBild}><Image src={ko.bild} alt={ko.alt} width={800} height={800} sizes="(max-width: 700px) 92vw, 380px" /></div>
                  <IgKortIkoner />
                  <p className={s.igKortTxt}><b>{k.igHandle}</b>{ko.text}</p>
                </a>
              ))}
        </div>
      </div>
    </section>
  );
}

async function InstagramLevande({ d, t }) {
  const inlagg = await instagramInlagg(d.instagram.levande);
  return <Instagram d={d} t={t} inlagg={inlagg} />;
}


// 9. Frågor: delas av båda layouterna (samma HTML som förut).
function Fragor({ d, t, k, harTel }) {
  return (
    <>
      {/* 9. Frågor */}
      <section className={`${s.sek} ${s.sekKram}`} id="fragor">
        <div className={s.wrap}>
          <div className={s.fragorGrid}>
            <div className={s.fragorSida}>
              <Rubrik r={d.fragor} />
              <aside className={s.fragaKort}>
                <h3>{d.fragor.kort.rubrik}</h3>
                <p>{d.fragor.kort.text}</p>
                <a className={s.btn} href={harTel ? k.telHref : '#kontakt'}>{harTel ? <><Tel />{t.ring} {k.tel}</> : d.cta.txt}</a>
                {d.bokning?.kortTxt ? (d.bokning.inbaddad ? <a className={s.pilLank} href="#boka">{d.bokning.kortTxt}</a> : <a className={s.pilLank} href={d.bokning.url} target="_blank" rel="noopener">{d.bokning.kortTxt}</a>) : null}
              </aside>
            </div>
            {/* Valfritt fragor.oppna (SEO-auditen 2026-11-23): alla svar visas öppna och går att fälla ihop. Utan fältet: ett i taget, som förut. */}
            <div className={s.fragor}>{d.fragor.lista.map((f) => <details key={f.q} className={s.fraga} open={d.fragor.oppna || undefined} name={d.fragor.oppna ? undefined : 'faq'}><summary>{f.q}<span className={s.fragaIkon} aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div>
          </div>
        </div>
      </section>
    </>
  );
}

// 9b. Bokning: kalendern inbäddad (valfri). Delas av båda layouterna.
function Boka({ d }) {
  return (
    <>
      {/* 9b. Valfritt d.bokning.inbaddad { eyebrow, rubrik, lead, titel, src? }: bokningskalendern (Cal.com) inbäddad som <iframe>,
          som Instagram-inläggen: ingen embed-JS, noll egen klient-JS. src utelämnad = bokning.url + ?embed=true&theme=light
          (theme=light: annars blir kalendern mörk hos besökare med mörkt läge). GD Måleri 2026-10-08. */}
      {d.bokning?.inbaddad ? (
        <section className={s.sek} id="boka">
          <div className={s.wrap}>
            <Rubrik r={d.bokning.inbaddad} />
            <div className={s.bokaRam}>
              <iframe src={d.bokning.inbaddad.src || `${d.bokning.url}${d.bokning.url.includes('?') ? '&' : '?'}embed=true&theme=light`} title={d.bokning.inbaddad.titel} loading="lazy" />
            </div>
            {d.bokning.ringUrl ? <p className={s.bokaFot}><a className={s.pilLank} href={d.bokning.ringUrl} target="_blank" rel="noopener">{d.bokning.ringTxt}</a></p> : null}
          </div>
        </section>
      ) : null}
    </>
  );
}

// 10. Kontakt: formulär över suddig film. Delas av båda layouterna.
function Kontakt({ d, t, k, harTel }) {
  return (
    <>
      {/* 10. Kontakt: formulär över suddig film */}
      <section className={s.kontakt} id="kontakt">
        <figure className={s.kontaktFilm} aria-hidden="true">
          <LatFilm src={d.kontaktSektion.video} poster={d.kontaktSektion.poster} />
        </figure>
        <div className={s.wrap}>
          <div className={s.kontaktGrid}>
            <div className={`${s.paMork} ${s.kontaktVanster}`}>
              <p className={s.eyebrow}>{d.kontaktSektion.eyebrow}</p>
              <h2 className={s.h2}>{d.kontaktSektion.rubrik[0]}{d.kontaktSektion.rubrik[1] ? <> <em>{d.kontaktSektion.rubrik[1]}</em></> : null}</h2>
              <p className={s.sekLead}>{d.kontaktSektion.lead}</p>
              <ul className={s.kontaktCheckar}>{d.kontaktSektion.checkar.map((c) => <li key={c}><Bock />{c}</li>)}</ul>
              {/* Valfritt d.bokning { url, txt, not?, ringUrl?, ringTxt?, kortTxt? }: vanliga länkar till en bokningssida (t.ex. Cal.com), ny flik. Formuläret förblir huvudvägen.
                  Med bokning.inbaddad står kalendern i egen sektion strax ovanför, och länkarna här utgår. */}
              {d.bokning && !d.bokning.inbaddad ? (
                <div className={s.kontaktBokning}>
                  <a className={`${s.btn} ${s.btnKontur}`} href={d.bokning.url} target="_blank" rel="noopener"><Kalender />{d.bokning.txt}</a>
                  {d.bokning.not ? <p className={s.bokningNot}>{d.bokning.not}</p> : null}
                  {d.bokning.ringUrl ? <a className={s.bokningRing} href={d.bokning.ringUrl} target="_blank" rel="noopener">{d.bokning.ringTxt}</a> : null}
                </div>
              ) : null}
              <div className={s.kontaktRader}>
                {harTel ? <a className={s.kontaktRad} href={k.telHref}><span>{t.telRad}</span><b>{k.tel}</b></a> : null}
                {k.epost ? <a className={s.kontaktRad} href={`mailto:${k.epost}`}><span>{t.epostRad}</span><b>{k.epost}</b></a> : null}
                {k.oppet ? <div className={s.kontaktRad}><span>{t.oppetRad}</span><b>{k.oppet}</b></div> : null}
                {k.ig ? <a className={s.kontaktRad} href={k.ig} target="_blank" rel="noopener"><span>{t.igRad}</span><b>{k.igHandle}</b></a> : null}
              </div>
            </div>
            {/* Valfritt d.formular { nyckel, amne, fran, kvittens: [rubrik, text] }: kundens egen Web3Forms-nyckel och egna rader.
                amne: null / fran: null = inga sådana fält i anropet; då gäller kundens inställningar i Web3Forms-panelen. */}
            {/* Egen nyckel = förfrågan landar hos kunden (formular.nyckel, eller web3nyckel från #235). Utan: demonyckeln. */}
            <DemoFormular
              className={s.form}
              amne={d.formular && 'amne' in d.formular ? d.formular.amne : `${d.namn}: ny förfrågan från förslaget`}
              {...(d.formular?.nyckel || d.web3nyckel ? { nyckel: d.formular?.nyckel || d.web3nyckel } : {})}
              {...(d.web3nyckel && !d.formular ? { fran: d.namn } : {})}
              tel={harTel ? k.tel : undefined}
              {...(d.formular && 'fran' in d.formular ? { fran: d.formular.fran } : {})}
              {...(d.formular?.kvittens ? { kvittens: <><p style={{ fontWeight: 700, fontSize: '1.15rem' }}>{d.formular.kvittens[0]}</p><p>{d.formular.kvittens[1]}</p></> } : {})}
            >
              <p className={s.formRubrik}>{d.kontaktSektion.formRubrik}</p>
              {/* Valfritt kontaktSektion.kundtyp: ['Privatperson', 'Företag', 'BRF'] = obligatoriskt val, följer med som fältet kundtyp.
                  Valfritt kontaktSektion.kundtypVald: 'BRF' = det valet är förbockat från start (BRF-sidan 2026-10-09). */}
              {d.kontaktSektion.kundtyp?.length ? (
                <fieldset className={s.kundtyp}>
                  <legend>{t.kundtyp}</legend>
                  <div className={s.kundtypVal}>{d.kontaktSektion.kundtyp.map((v) => <label key={v}><input type="radio" name="kundtyp" value={v} required defaultChecked={d.kontaktSektion.kundtypVald === v || undefined} />{v}</label>)}</div>
                </fieldset>
              ) : null}
              <div className={s.formRad}>
                <label>{t.namn}<input type="text" name="namn" autoComplete="name" required /></label>
                <label>{t.telefon}<input type="tel" name="telefon" autoComplete="tel" inputMode="tel" pattern={String.raw`[0-9 +\(\)\-]{6,}`} title={d.sprak === 'nb' ? 'Skriv et telefonnummer' : 'Skriv ett telefonnummer'} required /></label>
              </div>
              {/* Valfritt kontaktSektion.epostNamn: fältnamnet för e-post, t.ex. 'email' (Web3Forms autosvar går bara till fältet email). */}
              <label>{t.epost}<input type="email" name={d.kontaktSektion.epostNamn || 'epost'} autoComplete="email" /></label>
              {/* Valfritt kontaktSektion.typer ['…']: egna val i "Vad gäller det?" när korten inte är tjänster (GD Måleri guidesida 2026-10-14). */}
              <label>{t.typ}<select name="typ" defaultValue={d.kontaktSektion.typer?.[0] || d.tjanster.kort[0].namn}>{d.kontaktSektion.typer
                ? d.kontaktSektion.typer.map((v) => <option key={v}>{v}</option>)
                : d.tjanster.kort.map((tj) => <option key={tj.id}>{tj.namn}</option>)}<option>{t.annat}</option></select></label>
              {/* "Hur hittade du oss?" (AI SEO-SOP steg 1.6, 2026-12-21): valfritt val, följer med som fältet hittade_oss.
                  Visas bara på kundsajter (kund: true). Stängs av med kontaktSektion.hittadeOss: false. */}
              {d.kund && d.kontaktSektion.hittadeOss !== false ? (
                <label>{t.hittade}<select name="hittade_oss" defaultValue=""><option value="">{t.hittadeValj}</option>{t.hittadeVal.map((v) => <option key={v}>{v}</option>)}</select></label>
              ) : null}
              {/* Valfritt kontaktSektion.meddelandeEtikett: egen etikett på fritextfältet när "Kort om jobbet" inte passar nischen (Vantooro 2026-10-09: "Kort om bolaget"). */}
              <label>{d.kontaktSektion.meddelandeEtikett || t.meddelande}<textarea name="meddelande" rows={4} placeholder={d.kontaktSektion.placeholder} /></label>
              <button className={s.btn} type="submit">{d.cta.txt}</button>
              {harTel ? <a className={`${s.btn} ${s.btnLjus}`} href={k.telHref}><Tel />{t.ellerRing} {k.tel}</a> : null}
              <p className={s.formNot} id="form-not">{d.kontaktSektion.formNotBock ? <Bock /> : null}{d.kontaktSektion.formNot}</p>
            </DemoFormular>
          </div>
          {/* Valfritt kontaktSektion.karta { cid, titel } (lokal SEO-SOP 2026-11-13, steg 4.6): Google-profilens karta inbäddad,
              under formuläret. cid är profilens nummer ur maps.google.com/?cid=…. Utan fältet: ingen karta. */}
          {d.kontaktSektion.karta ? (
            <div className={s.kontaktKarta}>
              <iframe src={`https://maps.google.com/maps?cid=${d.kontaktSektion.karta.cid}&hl=${d.sprak === 'nb' ? 'no' : 'sv'}&output=embed`} title={d.kontaktSektion.karta.titel} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}

// 10b. Samarbeten: lugn logotypremsa SIST på sidan, strax före footern (valfri, GD Måleri 2026-10-09).
// Data: samarbeten { eyebrow, rubrik, lead?, lista[] { namn, text, href, bilder[] { src, w, h, alt, hojd? } } }.
// Logotyperna i gråskala som får färg vid hover (och alltid färg där hover inte finns). Delas av båda layouterna.
// Bara belagda samarbeten, officiella logotypfiler, varje fil en gång per sida. Utan fältet renderas inget.
// Valfritt samarbeten.band: true (GD Måleri 2026-10-09, som kundens eget band på gdmaleri.se): i stället för
// korten ett BAND som rullar åt vänster som tjänstebandet (samma rulla-loop, paus vid hover, stilla och
// sidledsskroll vid minskad rörelse, kopian aria-hidden med tomma alt), rubriken ovanför. Varje post i
// lista[] är ett märke i bandet, i färg, länkat i ny flik om href finns (utan href: ingen länk).
function Samarbeten({ d }) {
  if (!d.samarbeten) return null;
  const sa = d.samarbeten;
  if (sa.band) {
    const Marke = ({ p, kopia }) => p.bilder.map((b) => <Image src={b.src} alt={kopia ? '' : b.alt} width={b.w} height={b.h} sizes="300px" style={b.hojd ? { '--sam-h': `${b.hojd}px` } : undefined} key={b.src} />);
    return (
      <section className={`${s.sek} ${s.samarbeten}`} id="samarbeten">
        <div className={s.wrap}><Rubrik r={sa} /></div>
        <div className={s.samBand} role="group" aria-label={sa.eyebrow}>
          <div className={s.samSpar}>
            {[false, true].map((kopia) => (
              <ul className={`${s.samGrupp} ${kopia ? s.samKopia : ''}`} aria-hidden={kopia || undefined} key={kopia ? 'b' : 'a'}>
                {sa.lista.map((p) => (
                  <li key={p.namn}>
                    {p.href
                      ? <a href={p.href} target="_blank" rel="noopener" title={p.text} tabIndex={kopia ? -1 : undefined}><Marke p={p} kopia={kopia} /></a>
                      : <span title={p.text}><Marke p={p} kopia={kopia} /></span>}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className={`${s.sek} ${s.samarbeten}`} id="samarbeten">
      <div className={s.wrap}>
        <Rubrik r={sa} />
        <ul className={s.samList}>
          {sa.lista.map((p) => (
            <li className={p.bilder.length > 1 ? `${s.samKort} ${s.samKortBred}` : s.samKort} key={p.namn}>
              <a href={p.href} target="_blank" rel="noopener">
                <span className={s.samLogo}>
                  {p.bilder.map((b) => <Image src={b.src} alt={b.alt} width={b.w} height={b.h} sizes="300px" style={b.hojd ? { '--sam-h': `${b.hojd}px` } : undefined} key={b.src} />)}
                </span>
                <span className={s.samText}>{p.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- layout 'styrelse' (valfri, data.layout) ----------
   GD Måleri BRF 2026-10-09, Mathias: "två olika strukturer för BRF och vanliga demon".
   Förebild: alviksmaleri.se/malning-brf-… (lugnt upplägg: rubrik + ingress, citat, processlista,
   tjänsteblock, därför välja oss, FAQ) utan dess upprepningar. Ingen text är kopierad.
   Data: hero { eyebrow?, h1: [rak, kursiv], ingress, knapp? { href, txt }, bevis[], bild { src, w, h, alt }, lager? { src, w, h, alt } } ·
   steg (rubrikfält + lista[] { namn, text }) · tjanster (rubrikfält + kort[] som vanligt + not?) ·
   varfor (rubrikfält + punkter[]) · omdomen · fragor · bokning · kontaktSektion · footer. Inget tejp, jobb, om, instagram. */
function StyrelseMain({ d, t, k, harTel, andraVag }) {
  const h = d.hero;
  return (
    <main>
      {/* 1. Hero: delad, utan film. Vänster rubrik för styrelsen, höger stillbild med ett litet lager. */}
      <section className={s.stHero} id="top">
        <div className={s.wrap}>
          <div className={s.stHeroGrid}>
            <div className={s.stHeroTxt}>
              {h.eyebrow ? <p className={s.eyebrow}>{h.eyebrow}</p> : null}
              <h1 className={s.stH1}>{h.h1[0]}{h.h1[1] ? <> <em>{h.h1[1]}</em></> : null}</h1>
              <p className={s.stIngress}>{h.ingress}</p>
              <div className={s.stHeroCta}>
                <a className={s.btn} href={h.knapp?.href || '#kontakt'}>{h.knapp?.txt || d.cta.txt}</a>
                <a className={`${s.btn} ${s.btnLjus}`} href={andraVag.href} {...(andraVag.ny ? { target: '_blank', rel: 'noopener' } : {})}>{andraVag.ikon}{andraVag.txt}</a>
              </div>
              {h.bevis?.length ? <ul className={s.stBevis}>{h.bevis.map((b) => <li key={b}><Bock />{b}</li>)}</ul> : null}
            </div>
            <figure className={s.stHeroBild}>
              <Image className={s.stHeroFoto} src={h.bild.src} alt={h.bild.alt} width={h.bild.w} height={h.bild.h} priority sizes="(max-width: 900px) 92vw, 560px" />
              {h.lager ? <Image className={s.stHeroLager} src={h.lager.src} alt={h.lager.alt} width={h.lager.w} height={h.lager.h} sizes="210px" /> : null}
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Så går det till: numrerad lodrät process, rubriken klistrad till vänster */}
      <section className={`${s.sek} ${s.sekMjuk}`} id="process">
        <div className={s.wrap}>
          <div className={s.stTva}>
            <div className={s.stKlistrad}>
              <Rubrik r={d.steg} />
              <a className={s.btn} href="#kontakt">{d.cta.txt}</a>
            </div>
            <ol className={s.stProcess}>
              {d.steg.lista.map((st, i) => (
                <li key={st.namn}>
                  <span className={s.stNr} aria-hidden="true">{i + 1}</span>
                  <div><h3>{st.namn}</h3><p>{st.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 3. Tjänster som rader: bild och text omväxlande */}
      <section className={s.sek} id="tjanster">
        <div className={s.wrap}>
          <Rubrik r={d.tjanster} />
          <div className={s.stRader}>
            {d.tjanster.kort.map((tj, i) => (
              <article className={`${s.stRad}${i % 2 ? ` ${s.stRadVand}` : ''}`} key={tj.id}>
                <div className={s.stRadBild}><Image src={tj.bild} alt={tj.alt} width={800} height={600} sizes="(max-width: 900px) 92vw, 560px" loading={i ? 'lazy' : undefined} /></div>
                <div className={s.stRadTxt}>
                  {tj.marke ? <span className={s.stRadMarke} aria-hidden="true"><Image src={tj.marke} alt="" width={240} height={240} sizes="80px" loading="lazy" /></span> : tj.ritning ? <span className={s.stRadIkon} aria-hidden="true"><svg viewBox="0 0 200 120">{tj.ritning}</svg></span> : null}
                  <h3>{tj.namn}</h3>
                  <p>{tj.text}</p>
                  {tj.punkter?.length ? <ul>{tj.punkter.map((p) => <li key={p}><Bock />{p}</li>)}</ul> : null}
                  {tj.lank
                    ? <a className={s.pilLank} href={tj.lank.href}>{tj.lank.txt}</a>
                    : <a className={s.pilLank} href="#kontakt" aria-label={`${d.cta.lank} – ${tj.namn}`}>{d.cta.lank}</a>}
                </div>
              </article>
            ))}
          </div>
          {d.tjanster.not ? <p className={s.stNot}>{d.tjanster.not}</p> : null}
        </div>
      </section>

      {/* 4. Därför: ljust, lugnt block med punkter i vita kort */}
      <section className={`${s.sek} ${s.sekKram}`} id="varfor">
        <div className={s.wrap}>
          <div className={s.stTva}>
            <div className={s.stKlistrad}>
              <Rubrik r={d.varfor} />
              <div className={s.varforCta}>
                <a className={s.btn} href="#kontakt">{d.cta.txt}</a>
                {harTel ? <a className={`${s.btn} ${s.btnLjus}`} href={k.telHref}><Tel />{t.ring} {k.tel}</a> : null}
              </div>
            </div>
            <ul className={s.stVarfor}>{d.varfor.punkter.map((p) => <li key={p.rubrik}><Bock /><div><b>{p.rubrik}</b><span>{p.text}</span></div></li>)}</ul>
          </div>
        </div>
      </section>

      {/* 5. Omdömen (samma komponent som standardlayouten, levande om data slår på det) */}
      {d.omdomen.levande ? <OmdomenLevande d={d} t={t} /> : <Omdomen d={d} t={t} />}

      {/* 6. Frågor · 7. Bokning + kontakt · 7b. Samarbeten (valfri, sist) */}
      <Fragor d={d} t={t} k={k} harTel={harTel} />
      <Boka d={d} />
      <Kontakt d={d} t={t} k={k} harTel={harTel} />
      <Samarbeten d={d} />
    </main>
  );
}

export default function DemoSida({ data: d }) {
  const t = T[d.sprak || 'sv'];
  const k = d.kontakt;
  const harTel = Boolean(k.tel);
  const logoKlass = d.logo ? (d.logo.topp === 'bricka' ? s.logoBricka : d.logo.topp === 'vit' ? s.logoVit : d.logo.topp === 'fri' ? s.logoFri : '') : '';
  const lankar = [...d.nav.vanster, ...d.nav.hoger];
  // Utan logotyp är h1 firmanamnet i text. Längsta raden i stora tecken (en liten rad är 0,62 av höjden) styr storleken i CSS.
  const h1Rader = d.hero.h1 || [d.namn];
  const HeroLogoTagg = d.hero.rubrik ? 'p' : 'h1';
  const h1Tecken = Math.max(...h1Rader.map((rad) => (rad.txt ? rad.txt.length * (rad.liten ? 0.62 : 1) : rad.length))).toFixed(1);
  // 2b. Valfritt d.priser { eyebrow, rubrik, lead, kort: [{ namn, pris, villkor?, ingar[], ingarEj?[], utvald?, etikett? }], not? }:
  // prislista som kort (Rena Rör 2026-11-11). Bara priser kunden själv publicerat. Står efter tjänsterna,
  // eller före dem med d.priserForst. Utan fältet renderas sidan exakt som förut.
  const priserBlock = d.priser ? (
          <section className={s.sek} id="priser">
            <div className={s.wrap}>
              <Rubrik r={d.priser} />
              <ul className={`${s.priser}${d.priser.kort.length === 2 ? ` ${s.priser2}` : d.priser.kort.length >= 4 ? ` ${s.priser4}` : ''}`}>
                {d.priser.kort.map((p) => (
                  <li className={p.utvald ? `${s.prisKort} ${s.prisUtvald}` : s.prisKort} key={p.namn}>
                    {p.etikett ? <span className={s.prisEtikett}>{p.etikett}</span> : null}
                    <h3>{p.namn}</h3>
                    <p className={s.prisTal}>{p.pris}</p>
                    {p.villkor ? <p className={s.prisVillkor}>{p.villkor}</p> : null}
                    <ul className={s.prisLista}>
                      {p.ingar.map((r) => <li key={r}><Bock />{r}</li>)}
                      {(p.ingarEj || []).map((r) => <li className={s.prisEj} key={r}><span aria-hidden="true">–</span><span>{r}</span></li>)}
                    </ul>
                    <a className={p.utvald ? s.btn : `${s.btn} ${s.btnKontur} ${s.prisKnapp}`} href="#kontakt" aria-label={`${d.cta.lank} – ${p.namn}`}>{d.cta.lank}</a>
                  </li>
                ))}
              </ul>
              {d.priser.not ? <p className={s.prisNot}>{d.priser.not}</p> : null}
            </div>
          </section>
        ) : null;
  // Bandet under heron: egna ord i d.tejp, annars tjänsternas namn och punkter.
  const tejp = d.tejp || [...new Set(d.tjanster.kort.flatMap((tj) => [tj.namn, ...(tj.punkter || [])]))].slice(0, 10);
  const tema = {
    '--mork': d.tema.mork,
    '--accent': d.tema.accent,
    '--accent-hover': d.tema.accentHover,
    '--accent-text': d.tema.accentText,
    '--accent-ljus': d.tema.accentLjus,
    '--pa-accent': d.tema.paAccent || '#fff',
  };
  const andraVag = harTel
    ? { href: k.telHref, txt: `${t.ring} ${k.tel}`, ikon: <Tel /> }
    : { href: k.ig, txt: t.folj, ikon: <IgIkon />, ny: true };

  return (
    <div data-popup={d.popup === false ? 'av' : undefined} className={`${fontKlasser} ${s.sida}${d.kund ? ` ${s.kund}` : ''}`} style={tema}>
      <header className={d.layout === 'styrelse' ? `${s.hdr} ${s.hdrLjus}` : s.hdr}>
        <div className={s.hdrIn}>
          {harTel
            ? <a className={s.hdrTel} href={k.telHref} aria-label={`${t.ring} ${k.tel}`}><Tel /><span aria-hidden="true">{k.tel}</span></a>
            : <a className={s.hdrTel} href={k.ig} target="_blank" rel="noopener" aria-label={`${d.namn} Instagram`}><IgIkon /><span aria-hidden="true">{k.igHandle}</span></a>}
          <a className={`${s.hdrMobilLogo} ${logoKlass}`} href="#top" aria-label={d.namn}><HdrLogo d={d} /></a>
          <nav className={s.hdrPiller} aria-label={t.meny}>
            {d.nav.vanster.map((l) => <a href={l.href} key={l.href}>{l.txt}</a>)}
            <a className={`${s.hdrLogo} ${logoKlass}`} href="#top" aria-label={`${d.namn} – ${t.tillToppen.toLowerCase()}`}><HdrLogo d={d} priority /></a>
            {d.nav.hoger.map((l) => <a href={l.href} key={l.href}>{l.txt}</a>)}
          </nav>
          <div className={s.hdrHoger}>
            <a className={`${s.btn} ${s.hdrCta}`} href="#kontakt">{d.cta.kort}</a>
            {harTel ? <a className={s.hdrRing} href={k.telHref} aria-label={`${t.ring} ${k.tel}`}><Tel /><span aria-hidden="true">{t.ring}</span></a> : null}
            <a className={s.mobilNavKnapp} href="#meny"><span>{t.meny}</span><span className={s.mobilNavIkon} aria-hidden="true" /></a>
          </div>
        </div>
      </header>

      {d.layout === 'styrelse' ? <StyrelseMain d={d} t={t} k={k} harTel={harTel} andraVag={andraVag} /> : (
      <main>
        {/* 1. Hero */}
        {/* Valfritt: hero.foreEfter = kundens egen före/efter-bild bredvid texten i stället för film (Söderholms 2026-10-12). */}
        <section className={d.hero.foreEfter ? `${s.hero} ${s.heroDelad}` : s.hero} id="top">
          {d.hero.foreEfter ? null : (
            // Filmerna hämtas först efter montering, bara den som visas (Film.js, 2026-10-30).
            <HeroFilmer klass={{ figur: s.heroFilm, liggande: s.heroLiggande, staende: s.heroStaende }} liggande={d.hero.video} staende={d.hero.videoMobil} poster={d.hero.poster} posterMobil={d.hero.posterMobil} />
          )}
          <div className={d.hero.foreEfter ? `${s.wrap} ${s.heroDeladGrid}` : s.wrap}>
            <div className={s.heroIn}>
              {/* Valfritt hero.rubrik { fraga, svar } (GD Måleri guidesida 2026-10-14): h1 är texten, inte logotypen.
                  Logotypen ritas då som <p> med samma utseende, frågan i ortens stil och svaret i tjänsteradens.
                  hero.ort och hero.tjanster används inte. Utan fältet: exakt som förut. */}
              <HeroLogoTagg className={s.h1} style={{ '--h1-tecken': h1Tecken }}>
                {d.logo
                  ? <Image className={d.logo.ljus ? undefined : d.logo.topp === 'vit' ? s.heroLogoVit : d.logo.topp === 'bricka' ? s.heroLogoSken : undefined} src={d.logo.ljus || d.logo.src} alt={d.namn} width={d.logo.w} height={d.logo.h} style={{ '--logo-ar': (d.logo.w / d.logo.h).toFixed(3) }} priority sizes="460px" />
                  : h1Rader.map((rad, i) => <span className={rad.liten ? s.h1Liten : undefined} key={i}>{rad.txt || rad}</span>)}
              </HeroLogoTagg>
              {d.hero.rubrik ? (
                <h1 className={s.heroRubrik}><span className={s.heroOrt}>{d.hero.rubrik.fraga}</span>{d.hero.rubrik.svar ? <> <span className={s.heroTjanster}>{d.hero.rubrik.svar}</span></> : null}</h1>
              ) : (
                <>
                  {/* Entrén (Mathias 2026-11-11): orten bokstav för bokstav, tjänsteraden ord för ord. Spannen bär bara fördröjningen (--i). */}
                  {d.hero.ort ? <p className={s.heroOrt}>{[...d.hero.ort].map((tkn, i) => (tkn === ' ' ? ' ' : <span className={s.heroBokstav} style={{ '--i': i }} key={i}>{tkn}</span>))}</p> : null}
                  <p className={s.heroTjanster}><span className={s.heroOrd} style={{ '--i': 0 }}>{d.hero.tjanster[0]}</span> <span className={s.heroOrd} style={{ '--i': 1 }}>&amp;</span> <span className={s.heroOrd} style={{ '--i': 2 }}>{d.hero.tjanster[1]}.</span></p>
                </>
              )}
              {/* Valfritt hero.ingress (SEO-auditen 2026-11-23): en mening under rubriken om vad företaget gör och var. */}
              {d.hero.ingress ? <p className={s.heroIngress}>{d.hero.ingress}</p> : null}
              <div className={s.heroCta}>
                <a className={s.btn} href="#kontakt">{d.cta.txt}</a>
                <a className={`${s.btn} ${s.btnKontur}`} href={andraVag.href} {...(andraVag.ny ? { target: '_blank', rel: 'noopener' } : {})}>{andraVag.ikon}{andraVag.txt}</a>
              </div>
              {/* Valfritt hero.lank { href, txt } (Rena Rör 2026-11-11): en tredje, stillsam väg under knapparna, t.ex. prislistan. */}
              {d.hero.lank ? <a className={s.heroLank} href={d.hero.lank.href}>{d.hero.lank.txt}</a> : null}
            </div>
            {d.hero.foreEfter ? (
              <figure className={s.heroForeEfter}>
                <div className={s.heroForeEfterBild}><Image src={d.hero.foreEfter.src} alt={d.hero.foreEfter.alt} width={d.hero.foreEfter.w} height={d.hero.foreEfter.h} priority sizes="(max-width: 900px) 88vw, 520px" /></div>
                {d.hero.foreEfter.txt ? <figcaption><span>{d.hero.foreEfter.txt}</span></figcaption> : null}
              </figure>
            ) : null}
          </div>
        </section>

        {/* Tjänstebandet: rullar åt vänster */}
        <div className={s.tejp} role="group" aria-label={t.tjanster}>
          <div className={s.tejpSpar}>
            {[false, true].map((kopia) => (
              <div className={`${s.tejpGrupp} ${kopia ? s.tejpKopia : ''}`} aria-hidden={kopia || undefined} key={kopia ? 'b' : 'a'}>
                {[...tejp, ...(tejp.length % 2 ? tejp : [])].map((ord, i) => <span key={`${ord}-${i}`}>{ord}</span>)}
              </div>
            ))}
          </div>
        </div>

        {/* Valfritt d.siffror [{ tal, efter?, text }] (Rena Rör 2026-11-11, Mathias: "ha med detta efter heron, animerat efter skroll"):
            kundens EGNA siffror (källa i VERIFIERAT) som räknas upp när raden skrollas in. Bara CSS (scroll-tidslinje);
            utan stöd eller vid minskad rörelse står slutsiffran direkt. Utan fältet renderas sidan exakt som förut. */}
        {d.siffror ? (
          <div className={s.siffror}>
            <ul className={`${s.wrap} ${s.siffrorLista}`}>
              {d.siffror.map((x) => (
                <li key={x.text}>
                  <b className={s.siffraTal}><Raknare tal={x.tal} efter={x.efter || ''} klassIn={s.siffraIn} /></b>
                  <span className={s.siffraEtikett}>{x.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Valfritt d.priserForst: true (Rena Rör 2026-11-11): prislistan före tjänsterna, så priset syns inom två skrollar. */}
        {d.priserForst ? priserBlock : null}

        {/* 2. Tjänster: kort med bild */}
        <section className={`${s.sek} ${s.sekMjuk}${d.tjanster.lattKort ? ` ${s.lattKort}` : ''}`} id="tjanster">
          <div className={s.wrap}>
            <Rubrik r={d.tjanster} />
            <div className={`${s.tjanster}${d.tjanster.kolumner === 3 ? ` ${s.tjKol3}` : ''}`}>
              {d.tjanster.kort.map((tj) => (
                <article className={tj.marke ? `${s.tjanst} ${s.tjanstMedMarke}` : s.tjanst} key={tj.id}>
                  <div className={s.tjanstBild}>
                    {/* Valfritt tj.video: tyst 4:3-film i stället för bilden, tj.bild blir poster och tj.alt aria-label (GD Måleri 2026-12-11). */}
                    <div className={s.tjanstBildIn}>{tj.video
                      ? <LatFilm src={tj.video} poster={tj.bild} aria-label={tj.alt} />
                      : <Image src={tj.bild} alt={tj.alt} width={800} height={600} sizes="(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 300px" />}</div>
                    {/* Valfritt tj.marke (bildfil): runt 3D-märke på bildkanten i stället för linjeikonen, som tjänsterna på bahkobyra.se (Mathias 2026-11-11). */}
                    {tj.marke
                      ? <span className={s.tjanstMarke} aria-hidden="true"><Image src={tj.marke} alt="" width={240} height={240} sizes="112px" loading="lazy" /></span>
                      : tj.ritning ? <span className={s.tjanstIkon} aria-hidden="true"><svg viewBox="0 0 200 120">{tj.ritning}</svg></span> : null}
                  </div>
                  <div className={s.tjanstTxt}>
                    <h3>{tj.namn}</h3>
                    <p>{tj.text}</p>
                    {tj.punkter?.length ? <ul>{tj.punkter.map((p) => <li key={p}><Bock />{p}</li>)}</ul> : null}
                    {/* Valfritt tj.lank { href, txt }: kortet leder till tjänstens egen sida i stället för formuläret. */}
                    {tj.lank
                      ? <a className={s.pilLank} href={tj.lank.href}>{tj.lank.txt}</a>
                      : <a className={s.pilLank} href="#kontakt" aria-label={`${d.cta.lank} – ${tj.namn}`}>{d.cta.lank}</a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {d.priserForst ? null : priserBlock}

        {/* 3. Jobb: två band, första åt vänster, andra åt höger */}
        <section className={`${s.sek} ${s.jobb}`} id="jobb">
          <div className={s.wrap}><Rubrik r={d.jobb} /></div>
          {/* Valfritt: utvalda senaste jobb (t.ex. en före/efter-bild) som stående bilder före banden */}
          {d.jobb.utvalda ? (
            <div className={s.wrap}>
              <ul className={d.jobb.utvalda.length === 2 ? `${s.utvalda} ${s.utvalda2}` : s.utvalda}>
                {d.jobb.utvalda.map((u) => (
                  <li key={u.src}>
                    <figure className={s.utvaldKort}>
                      <div className={s.utvaldBild}>{u.video
                        ? <LatFilm src={u.video} poster={u.src} aria-label={u.alt} />
                        : <Image src={u.src} alt={u.alt} width={u.w} height={u.h} sizes="(max-width: 640px) 92vw, (max-width: 900px) 46vw, 380px" loading="lazy" />}</div>
                      <figcaption>{u.etikett ? <b>{u.etikett}</b> : null}<span>{u.txt}</span>{u.lank ? <a href={u.lank.href} target="_blank" rel="noopener">{u.lank.txt}</a> : null}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <Band rad={d.jobb.rad1} tid={d.jobb.tid} />
          <Band rad={d.jobb.rad2} tid={d.jobb.tid} hoger />
          <div className={s.wrap}>
            <div className={s.jobbFot}>
              <p className={s.jobbNot}>{d.jobb.not}</p>
              <a className={s.btn} href="#kontakt">{d.cta.txt}</a>
            </div>
          </div>
        </section>

        {/* 4. Varför: mörk sektion, förvandlingsfilm med logotypen i slutet */}
        <section className={`${s.sek} ${s.varfor}`} id="varfor">
          <div className={s.wrap}>
            <div className={s.varforGrid}>
              <div>
                <Rubrik r={d.varfor} mork />
                <ul className={s.varforPunkter}>{d.varfor.punkter.map((p) => <li key={p.rubrik}><Bock /><span><b>{p.rubrik}</b>{p.text}</span></li>)}</ul>
                <div className={s.varforCta}>
                  <a className={s.btn} href="#kontakt">{d.cta.txt}</a>
                  {harTel ? <a className={`${s.btn} ${s.btnKontur}`} href={k.telHref}><Tel />{t.ring} {k.tel}</a> : null}
                </div>
              </div>
              <div className={s.varforMedia}>
                <figure className={s.varforFilm}>
                  <LatFilm src={d.varfor.video} poster={d.varfor.poster} aria-label={d.varfor.videoAlt} />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Om oss: historien, med logotypen */}
        <section className={`${s.sek} ${s.sekKram}`} id="om">
          <div className={s.wrap}>
            <div className={s.omGrid}>
              <div className={`${s.omKort}${d.om.utanKort ? ` ${s.omKortFri}` : ''}`}>
                {/* Valfritt om.bild { src, w, h, alt, rundad? } i stället för logotypen (t.ex. ett märke). rundad = bilden är ett eget kort: hela bilden, 18 px radie och kortskugga. */}
                {d.om.bild ? <Image className={d.om.bild.rundad ? s.omBildRundad : undefined} src={d.om.bild.src} alt={d.om.bild.alt} width={d.om.bild.w} height={d.om.bild.h} sizes={d.om.bild.rundad ? '(max-width: 900px) 92vw, 440px' : '340px'} /> : <Logo logo={d.logo} ordmarke={d.ordmarke} klass="om" />}
                {d.om.kortRad ? <p className={s.omOrt}>{d.om.kortRad}</p> : null}
              </div>
              <div className={s.omTxt}>
                <p className={s.eyebrow}>{d.om.eyebrow}</p>
                {d.om.rubrik[0] ? <h2 className={s.h2}>{d.om.rubrik[0]}{d.om.rubrik[1] ? <> <em>{d.om.rubrik[1]}</em></> : null}</h2> : null}
                {/* Ett stycke får vara JSX med en länk (GD Måleri 2026-10-14); strängar som förut. */}
                <div className={s.stycken}>{d.om.stycken.map((st, i) => <p key={typeof st === 'string' ? st.slice(0, 24) : i}>{st}</p>)}</div>
                {d.om.bevis?.length ? <div className={s.omBevis}>{d.om.bevis.map((b) => <div key={b.ord}><b>{b.ord}</b><span>{b.text}</span></div>)}</div> : null}
                <a className={s.pilLank} href="#kontakt">{d.cta.lank}</a>
              </div>
            </div>
            {/* Valfritt d.team { eyebrow, rubrik, lista: [{ namn, roll, bild }] } (Rena Rör 2026-11-11, Mathias: "möt teamet"):
                porträtt med namn och roll på en ljus etikett, under Om oss. Bara riktiga anställda med egna foton. */}
            {d.team ? (
              <div className={s.team}>
                <Rubrik r={d.team} />
                <ul className={s.teamLista}>
                  {d.team.lista.map((p) => (
                    <li className={s.teamKort} key={p.namn}>
                      <Image src={p.bild} alt={`${p.namn}, ${p.roll.toLowerCase()}`} width={600} height={720} sizes="(max-width: 700px) 92vw, 380px" loading="lazy" />
                      <div className={s.teamEtikett}><b>{p.namn}</b><span>{p.roll}</span></div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>

        {/* 6. Så går det till (valfri: utelämna d.steg så försvinner sektionen) */}
        {d.steg ? (
          <section className={s.sek} id="process">
            <div className={s.wrap}>
              <Rubrik r={d.steg} />
              <ol className={s.resa} style={{ '--n': d.steg.lista.length }}>
                {d.steg.lista.map((st, i) => (
                  <li className={s.resaSteg} key={st.namn}>
                    <span className={s.resaNod} aria-hidden="true"><svg viewBox="0 0 48 48">{RESEIKONER[st.ikon || (i === d.steg.lista.length - 1 ? 'klart' : RESESTANDARD[i] || 'arbete')]}</svg></span>
                    <h3>{st.namn}</h3>
                    <p>{st.text}</p>
                  </li>
                ))}
              </ol>
              <div className={s.stegFot}><a className={s.btn} href="#kontakt">{d.cta.txt}</a></div>
            </div>
          </section>
        ) : null}

        {/* 7. Omdömen i Google-stil — levande från Google/Reco om data slår på det, annars statiska */}
        {d.omdomen.levande ? <OmdomenLevande d={d} t={t} /> : <Omdomen d={d} t={t} />}

        {/* 8. Instagram: riktiga inlägg som inbäddningar, annars egna bilder i IG-ram — eller levande flöde */}
        {d.instagram ? (d.instagram.levande ? <InstagramLevande d={d} t={t} /> : <Instagram d={d} t={t} />) : null}

        {/* 9. Frågor · 9b. Bokning · 10. Kontakt · 10b. Samarbeten (valfri, sist) */}
        <Fragor d={d} t={t} k={k} harTel={harTel} />
        <Boka d={d} />
        <Kontakt d={d} t={t} k={k} harTel={harTel} />
        <Samarbeten d={d} />
      </main>
      )}

      {/* 11. Footer: ljus, med logotypen. Valfritt footer.bild { src, srcMobil?, alt }: ett foto som bakgrund
          under en mörk slöja (mork 78 %), ljus text, ljusa ikoner och logo.ljus (GD Måleri 2026-10-09:
          Stockholms siluett i skymning). Utan fältet: exakt som förut. */}
      <footer className={d.footer.bild ? `${s.ftr} ${s.ftrMedBild}` : s.ftr}>
        {d.footer.bild ? (
          <picture className={s.ftrFoto}>
            {d.footer.bild.srcMobil ? <source media="(max-width: 760px)" srcSet={d.footer.bild.srcMobil} /> : null}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={d.footer.bild.src} alt={d.footer.bild.alt} loading="lazy" decoding="async" />
          </picture>
        ) : null}
        <div className={s.wrap}>
          <div className={s.ftrGrid}>
            <div>
              <a className={s.ftrLogo} href="#top" aria-label={`${d.namn} – ${t.tillToppen.toLowerCase()}`}><Logo logo={d.logo && { ...d.logo, src: (d.footer.bild && d.logo.ljus) || d.logo.src, alt: '' }} ordmarke={d.ordmarke} klass="ftr" /></a>
              <p className={s.ftrText}>{d.footer.text}</p>
              <div className={s.ftrSociala}>
                {k.ig ? <a href={k.ig} target="_blank" rel="noopener" aria-label={`${d.namn} Instagram`}><IgIkon /></a> : null}
                {k.fb ? <a href={k.fb} target="_blank" rel="noopener" aria-label={`${d.namn} Facebook`}><FbIkon /></a> : null}
              </div>
            </div>
            <nav className={s.ftrKol} aria-label={t.sidan}>
              <h3>{t.sidan}</h3>
              <ul>{lankar.map((l) => <li key={l.href}><a href={l.href}>{l.txt}</a></li>)}<li><a href="#kontakt">{t.kontakt}</a></li></ul>
            </nav>
            <div className={s.ftrKol}>
              <h3>{t.tjanster}</h3>
              {/* Valfritt footer.tjanster [{ href, txt }]: egna länkar (t.ex. tjänstesidorna) i stället för korten. */}
              <ul>{d.footer.tjanster
                ? d.footer.tjanster.map((l) => <li key={l.href}><a href={l.href}>{l.txt}</a></li>)
                : d.tjanster.kort.map((tj) => <li key={tj.id}><a href="#tjanster">{tj.namn}</a></li>)}</ul>
            </div>
            <div className={s.ftrKol}>
              <h3>{t.kontaktuppg}</h3>
              <ul>
                {harTel ? <li><a href={k.telHref}><Tel />{k.tel}</a></li> : null}
                {k.epost ? <li><a href={`mailto:${k.epost}`}><Brev />{k.epost}</a></li> : null}
                {k.adress ? <li><span><Nal />{k.adress}</span></li> : null}
                {k.oppet ? <li><span><Klocka />{k.oppet}</span></li> : null}
                {!harTel && k.ig ? <li><a href={k.ig} target="_blank" rel="noopener"><IgIkon />{k.igHandle}</a></li> : null}
              </ul>
            </div>
          </div>
          {/* Valfritt footer.orter { rubrik, lankar: [{ href, txt }] }: en diskret rad med ortssidorna ovanför
              bottenraden (GD Måleri 2026-10-14, "Där vi jobbar"). Utan fältet: exakt som förut. */}
          {d.footer.orter ? (
            <nav className={s.ftrOrter} aria-label={d.footer.orter.rubrik}>
              <h3>{d.footer.orter.rubrik}</h3>
              <ul>{d.footer.orter.lankar.map((l) => <li key={l.href}><a href={l.href}>{l.txt}</a></li>)}</ul>
            </nav>
          ) : null}
          <div className={s.ftrBar}>
            <span>© {new Date().getFullYear()} {d.namn}{k.orgnr ? ` · ${t.orgnr} ${k.orgnr}` : ''}</span>
            {/* Valfritt d.kund: kundens egen sida, ingen förslagstext i bottenraden (GD Måleri 2026-10-09).
                Valfritt d.skapadAv (t.ex. 'Hemsida skapad av'): kundsidan får en kreditrad till bahkobyra.se (Mathias 2026-10-14). */}
            {d.kund
              ? (d.skapadAv ? <span>{d.skapadAv} <a href="https://www.bahkobyra.se" target="_blank" rel="noopener">bahkobyra.se</a></span> : null)
              : <span>{t.byggd} <a href="https://www.bahkobyra.se" target="_blank" rel="noopener">Bahko Byrå</a></span>}
            {/* Valfritt footer.lankar [{ href, txt }]: integritet och cookieinställningar (GD Måleri 2026-10-13). */}
            {d.footer.lankar ? <span className={s.ftrLankar}>{d.footer.lankar.map((l) => <a href={l.href} key={l.href}>{l.txt}</a>)}</span> : null}
          </div>
        </div>
      </footer>

      {/* Sidflik: stående uppmaning i högerkanten (dold på mobil, där bär headern Ring-knappen) */}
      <a className={s.sidflik} href={harTel ? k.telHref : '#kontakt'}>{harTel ? <><Tel />{t.ring} {k.tel}</> : d.cta.kort}</a>

      <div className={s.mobilMenyLager} id="meny">
        <a className={s.mobilMenySkugga} href="#stangd" tabIndex={-1} aria-hidden="true" />
        <nav className={s.mobilMenyPanel} aria-label={t.meny}>
          {lankar.map((l) => <a href={l.href} key={l.href}>{l.txt}</a>)}
          {/* Valfritt nav.extra [{ href, txt }]: fler länkar bara i mobilmenyn (pillret rymmer två plus två). */}
          {d.nav.extra?.map((l) => <a href={l.href} key={l.href}>{l.txt}</a>)}
          <a href="#fragor">{d.fragor.eyebrow}</a>
          <a className={s.btn} href="#kontakt">{d.cta.txt}</a>
          <a className={s.mobilMenyStang} href="#stangd">{t.stang}</a>
        </nav>
      </div>
      <span className={s.stangdAnkare} id="stangd" />

      {d.popup === false ? null : (<>
      <input type="checkbox" id="popup-bort" className={s.popupBort} aria-hidden="true" tabIndex={-1} />
      <aside className={s.popup} aria-label={`${t.kontakt} ${d.namn}`}>
        <label className={s.popupX} htmlFor="popup-bort" role="button" aria-label={t.stangKort} tabIndex={0}>✕</label>
        <p className={s.popupEyebrow}>{d.popup.rubrik}</p>
        <p className={s.popupTxt}>{d.popup.text}</p>
        <a className={`${s.btn} ${s.popupCta}`} href={harTel ? k.telHref : '#kontakt'}>{harTel ? `${t.ring} ${k.tel}` : d.cta.txt}</a>
        {harTel ? <a className={s.popupAlt} href="#kontakt">{t.ellerSkriv}</a> : null}
      </aside>
      </>)}

      {/* Bahkos demo-knapp och modal: bara i förslag. En kunds egen sida (d.kund) har ingen av dem. */}
      {d.kund ? null : (
        <>
          <a className={s.demoKnapp} href="#bahko-demo">{t.omForslaget}</a>
          <div className={s.modalLager} id="bahko-demo">
            <a className={s.modalSkugga} href="#stangd" tabIndex={-1} aria-hidden="true" />
            <section className={s.modal} aria-labelledby="bahko-rubrik">
              <a className={s.modalX} href="#stangd" aria-label={t.stangKort}>✕</a>
              <span className={s.modalBadge}>{t.modalBadge}</span>
              <h3 id="bahko-rubrik">{d.modal.rubrik}</h3>
              <p>{d.modal.text}</p>
              <a className={s.modalCta} href="https://cal.eu/bahkobyra/15min" target="_blank" rel="noopener">{t.modalCta}</a>
              <a className={s.modalAlt} href={`mailto:mathias@bahkobyra.se?subject=${encodeURIComponent(`${d.namn} - förslag på hemsida`)}`}>{t.modalAlt}</a>
              <span className={s.modalFot}>{t.modalFot}</span>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
