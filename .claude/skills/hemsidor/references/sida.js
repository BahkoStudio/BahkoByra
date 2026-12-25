import DemoSida from '../_mall/DemoSida';

/* ===========================================================================
   <FIRMANAMN>: kostnadsfritt hemsideförslag från Bahko Byrå
   Lead: <Instagram, sajt> · <ort>

   Bärande idé: <en mening som är sann för kunden och skiljer den från andra i nischen>

   VERIFIERAT (<källa>, <datum>):
   <allt som får påstås på sidan: namn, ort, telefon, e-post, tjänster i deras ord, omdömen, bildkällor>

   INTE verifierat, och finns därför inte på sidan:
   <till exempel org.nr, priser, garantier, antal år, betyg>

   FLAGGOR:
   <genererad film, lånade bilder, exempelomdömen, logotyp som inte är original>
   =========================================================================== */

export const metadata = {
  title: '<Tjänst> i <ort> | <Firmanamn>',
  description: '<En till två meningar: vad, var, hur man går vidare.>',
  robots: { index: false, follow: false },
};

const M = '/<kund>/media';

const data = {
  namn: '<Firmanamn>',
  // Sex färger ur logotypen. Kraven: se SKILL.md, Färgerna.
  tema: { mork: '#0D1F16', accent: '#1E6B3A', accentHover: '#16532C', accentText: '#165B30', accentLjus: '#7ED49B', paAccent: '#fff' },
  // Vanlig logotyp: topp 'fri' + ljus. Detaljrik 3D-logotyp: topp 'bricka', ingen ljus. Ingen logotyp: ta bort logo och skriv ordmarke: '<Namn>'
  logo: { src: `${M}/logo-<kund>.png`, ljus: `${M}/logo-<kund>-ljus.png`, w: 1400, h: 600, alt: '<Firmanamn>', topp: 'fri' },
  // Bara det som är verifierat. Utan tel byter mallen själv Ring-knapparna mot formuläret.
  kontakt: { tel: '070-000 00 00', telHref: 'tel:+46700000000', epost: '', adress: '', oppet: '', ig: '', igHandle: '@', fb: '', orgnr: '' },
  // Samma verb i alla tre, och samma verb på hela sidan.
  cta: { txt: 'Begär offert', kort: 'Begär offert', lank: 'Begär offert' }, // 'Boka hembesök' och 'gratis' bara om firman själv skriver det
  nav: {
    vanster: [{ href: '#tjanster', txt: 'Tjänster' }, { href: '#jobb', txt: 'Våra jobb' }],
    hoger: [{ href: '#om', txt: 'Om oss' }, { href: '#fragor', txt: 'Frågor' }],
  },

  // Heron har ingen annan text. Orten så som firman själv skriver den, och de två viktigaste tjänsterna med ett ord var.
  hero: {
    ort: '<Ort>', tjanster: ['<Ett>', '<Två>'], // ort: ett namn, inte två. Den andra orten får plats i om.kortRad och footern
    video: `${M}/video-hero.mp4`, videoMobil: `${M}/video-hero-mobil.mp4`, poster: `${M}/poster-hero.jpg`, posterMobil: `${M}/poster-hero-mobil.jpg`,
  },
  tejp: ['', '', '', '', '', '', '', ''], // åtta korta ord: tjänster och gärna orten

  // I alla rubriker: första delen rak, andra delen kursiv i accentfärg. Den kursiva delen ska vara poängen.
  tjanster: {
    eyebrow: 'Vad vi gör', rubrik: ['', ''], lead: '',
    kort: [ // tre eller fyra kort
      { id: '', namn: '', bild: `${M}/tjanst-.jpg`, marke: `${M}/marke-.webp`, alt: '', text: '', punkter: ['', '', ''] },
    ],
  },

  jobb: {
    eyebrow: 'Våra jobb', rubrik: ['', ''], lead: '',
    not: 'Alla bilder är från våra egna jobb.', // lånade eller genererade: 'Illustrationsbilder, byts mot era egna projektfoton.'
    tid: '70s', // cirka 10 s per bild
    rad1: [{ src: `${M}/jobb-.jpg`, alt: '', txt: '' }], // fem till sju per rad. txt: vad som gjordes, 2 till 4 ord. alt: vad som syns
    rad2: [{ src: `${M}/jobb-.jpg`, alt: '', txt: '' }],
  },

  varfor: {
    eyebrow: 'Varför <Firman>', rubrik: ['', ''],
    lead: '', // den bärande idén
    punkter: [{ rubrik: '', text: '' }, { rubrik: '', text: '' }, { rubrik: '', text: '' }, { rubrik: '', text: '' }], // en av dem avstår försäljning
    video: `${M}/video-varfor.mp4`, poster: `${M}/poster-varfor.jpg`, videoAlt: 'Långsam inzoomning mot <motivet>. Filmen slutar med <firmans> logotyp.',
  },

  om: {
    eyebrow: 'Om <Firman>', rubrik: ['', ''], kortRad: '<Ort>', stycken: ['', ''],
    bevis: [{ ord: '', text: '' }, { ord: '', text: '' }, { ord: '', text: '' }], // ord, inte räknare. Bara verifierat
  },

  steg: {
    eyebrow: 'Så går det till', rubrik: ['', ''], lead: '',
    lista: [ // fyra eller fem. Ikonerna kommer av sig själva i ordningen kontakt, besök, offert, arbete, klart
      { namn: '', text: '' },
    ],
  },

  // Riktiga omdömen: { namn, kalla: 'Recension på Google', google: true, text } ordagrant, och betyg: { varde: '5,0', text: '2 recensioner på Google' }.
  // Inga riktiga: exempelkort som nedan och inget betyg.
  omdomen: {
    eyebrow: 'Omdömen', rubrik: ['Vad kunderna', 'säger'],
    lista: [
      { namn: 'Villaägare', kalla: '<tjänst>', exempel: true, text: 'Här står ett riktigt omdöme från en kund, med namn och ort som de själva skrivit det.' },
      { namn: 'Husägare', kalla: '<tjänst>', exempel: true, text: 'Ett andra kort, hämtat ur er Google-profil när den är på plats.' },
      { namn: 'Fritidshusägare', kalla: '<tjänst>', exempel: true, text: 'Ett tredje kort. Tre riktiga omdömen räcker för att sidan ska kännas sann.' },
    ],
    not: 'Exempel: byts mot era riktiga omdömen.',
  },

  // Utan konto: ta bort hela sektionen. Utan koder: se falt.md, kort-läget.
  instagram: { eyebrow: 'Instagram', rubrik: ['', ''], lead: '', bio: '', koder: ['', '', ''] },

  fragor: {
    eyebrow: 'Vanliga frågor', rubrik: ['', ''], lead: '', kort: { rubrik: 'Hittar du inte svaret?', text: '' },
    lista: [{ q: '', a: '' }], // sex till åtta. Pengar och risk först
  },

  kontaktSektion: {
    eyebrow: 'Kontakt', rubrik: ['', ''], lead: '', checkar: ['', '', ''],
    video: `${M}/video-kontakt.mp4`, poster: `${M}/poster-kontakt.jpg`,
    formRubrik: '', placeholder: '', formNot: '',
  },

  popup: { rubrik: '', text: '' },
  footer: { text: '' },
  modal: {
    rubrik: 'Så här kan <Firman> se ut på nätet',
    text: 'Det här är ett kostnadsfritt förslag, byggt på det ni själva visar på <källorna>. Ingen beställning, inget åtagande. <Vad som är illustration eller exempel.> Vill ni se den skarpt med ett formulär som landar i er inkorg? Boka ett kostnadsfritt 15-minuterssamtal med Mathias.',
  },
};

export default function Demo() {
  return <DemoSida data={data} />;
}
