import { skapadAv } from '../gdmaleri/_gd';

/* Gemensamt för alla Bromma-sidor (startsida + landningssidor). VERIFIERAT/FLAGGOR: page.js. */
export const M = '/bromma/media';
export const DOMAN = 'https://brommatradgardsservice.se';
const FILBAS = 'https://www.bahkobyra.se';

// Landningssidorna. Sluggarna tradgardsskotsel/, hackklippning/ och tradgardsskotsel-brf/ är
// samma som på nuvarande brommatradgardsservice.se, så inga URL:er försvinner vid domänbytet.
export const SIDOR = [
  { href: '/bromma/snorojning/', txt: 'Snöröjning och halkbekämpning' },
  { href: '/bromma/tradgardsskotsel-brf/', txt: 'BRF-avtal' },
  { href: '/bromma/tradgardsskotsel/', txt: 'Trädgårdsskötsel' },
  { href: '/bromma/hackklippning/', txt: 'Häckklippning och häckplantering' },
];
export const SKV_RUT = 'https://www.skatteverket.se/privat/etjansterochblanketter/svarpavanligafragor/rotochrutarbete/privatrotochrutarbetefaq/vilkentypavtradgardsarbetekanjagfarutavdragfor.5.64a656d113f4c75970170a.html';
export const SKV_BRF = 'https://www.skatteverket.se/privat/etjansterochblanketter/svarpavanligafragor/rotochrutarbete/privatrotochrutarbetefaq/kanvisomarmedlemmarienbostadsrattsforeningfaavdragforrutarbeteomvilaterforetagetsomstadartrapphusetochtvattstuganfaktureraossistalletforforeningen.5.383cc9f31134f01c98a80003209.html';

export const foretag = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${DOMAN}/#business`,
  name: 'Bromma Trädgårdsservice',
  url: `${DOMAN}/`,
  logo: `${FILBAS}/bromma/media/logo-ljus.png`,
  image: `${FILBAS}/bromma/media/anlagd-tradgard-planteringar.webp`,
  description: 'Snöröjning och halkbekämpning, trädgårdsskötsel, häckar, anläggning och skötselavtal för BRF i Bromma och Storstockholm.',
  telephone: '+46707666514',
  email: 'jens@brommatradgardsservice.se',
  address: { '@type': 'PostalAddress', addressLocality: 'Bromma', addressRegion: 'Stockholms län', addressCountry: 'SE' },
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], opens: '07:00', closes: '22:00' },
  areaServed: ['Bromma','Västerort','Täby','Lidingö','Nacka','Saltsjö-Boo','Ekerö','Salem','Rönninge','Solna','Sundbyberg','Stockholm'].map((name) => ({ '@type': 'Place', name })),
  sameAs: ['https://www.instagram.com/brommatradgardsservice/', 'https://maps.google.com/?cid=3748114357443815533'],
};
export const tjanstSchema = ({ namn, typ, beskrivning }) => ({
  '@context': 'https://schema.org', '@type': 'Service', name: namn, serviceType: typ, description: beskrivning,
  provider: { '@type': 'HomeAndConstructionBusiness', '@id': `${DOMAN}/#business`, name: 'Bromma Trädgårdsservice', telephone: '+46707666514' },
  areaServed: foretag.areaServed,
});
// FAQPage bara för synlig text på sidan (frågorna står ordagrant i fragor.lista). a måste vara ren sträng.
export const faqSchema = (lista) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: lista.filter((f) => typeof f.a === 'string').map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
export const smulorSchema = (slug, namn) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Startsida', item: `${DOMAN}/` },
    ...(slug ? [{ '@type': 'ListItem', position: 2, name: namn, item: `${DOMAN}/${slug}/` }] : []),
  ],
});
// Undersidorna: samma fyra tjänstesidor plus Startsida (loggan i headern länkar bara till sidtoppen).
export const navUndersida = {
  vanster: [{ href: '/bromma/', txt: 'Startsida' }, { href: '/bromma/snorojning/', txt: 'Snöröjning' }, { href: '/bromma/tradgardsskotsel-brf/', txt: 'BRF-avtal' }],
  hoger: [{ href: '/bromma/tradgardsskotsel/', txt: 'Trädgårdsskötsel' }, { href: '/bromma/hackklippning/', txt: 'Häckklippning' }],
};

export const GOOGLE = 'https://maps.google.com/?cid=3748114357443815533';
const OMDOME = 'https://g.page/r/CW3o-lQm-gM0EBM/review';
const G = (namn, kalla, text) => ({ namn, kalla, google: true, text });
const E = (namn, kalla, text) => ({ namn, kalla, text });

export const bas = {
  namn: 'Bromma Trädgårdsservice',
  tema: { mork: '#0E1A12', accent: '#2E6E2C', accentHover: '#255A24', accentText: '#2A6428', accentLjus: '#9FE08A', paAccent: '#fff' },
  logo: { src: `${M}/logo-ljus.png`, ljus: `${M}/logo.png`, w: 1920, h: 600, alt: 'Bromma Trädgårdsservice', topp: 'fri' },
  kontakt: {
    tel: '070-766 65 14',
    telHref: 'tel:+46707666514',
    epost: 'jens@brommatradgardsservice.se',
    ig: 'https://www.instagram.com/brommatradgardsservice/',
    igHandle: '@brommatradgardsservice',
    oppet: 'Alla dagar 07–22',
  },
  cta: { txt: 'Boka kostnadsfritt besök', kort: 'Begär offert', lank: 'Begär offert' },
  formular: {
    nyckel: '62471305-bee5-477f-bc2b-b0d6fffffa58',
    amne: 'Ny förfrågan via brommatradgardsservice.se',
    fran: 'Bromma Trädgårdsservice hemsida',
    kvittens: ['Tack! Din förfrågan är skickad.', 'Du får svar inom 24 timmar. Har du bråttom, ring 070-766 65 14.'],
  },
  nav: {
    // Design-loop struktur 2026-11-09 (ribba hemfrid.se): de fyra tjänstesidorna i headern, ett klick
    // från varje skärm. Omdömen och frågor nås på vägen ner. Mathias: BRF ska synas direkt.
    vanster: [{ href: '/bromma/snorojning/', txt: 'Snöröjning' }, { href: '/bromma/tradgardsskotsel-brf/', txt: 'BRF-avtal' }],
    hoger: [{ href: '/bromma/tradgardsskotsel/', txt: 'Trädgårdsskötsel' }, { href: '/bromma/hackklippning/', txt: 'Häckklippning' }],
  },

  hero: {
    rubrik: { fraga: 'Snöröjning och trädgård i Bromma', svar: 'Året om.' },
    ingress: 'Bromma Trädgårdsservice röjer snö och sköter trädgårdar i Bromma och hela Storstockholm, åt villor, föreningar och företag.',
    video: `${M}/video-hero.mp4`,
    videoMobil: `${M}/video-hero-mobil.mp4`,
    poster: `${M}/poster-hero.jpg`,
    posterMobil: `${M}/poster-hero-mobil.jpg`,
  },
  tejp: ['Snöröjning', 'Halkbekämpning', 'Uppfarter och gångar', 'Parkeringar', 'BRF-avtal', 'Trädgårdsskötsel', 'Häckklippning', 'Fem stjärnor på Google'],

  tjanster: {
    eyebrow: 'Vad vi gör',
    rubrik: ['Det här gör vi:', 'snö, BRF, trädgård och häck'],
    lead: 'Fyra tjänster, fyra sidor. Välj den som gäller dig.',
    lattKort: true,
    kort: [
      { id: 'sno', lank: { href: '/bromma/snorojning/', txt: 'Allt om snöröjning' }, namn: 'Snöröjning och halkbekämpning', bild: `${M}/snorojning-illustration.webp`, alt: 'Illustrationsbild: nyskottad uppfart framför en röd villa en vintermorgon', text: 'Uppfarter, gångar och parkeringar röjs genom hela vintern.', punkter: ['Uppfarter och gångar', 'Parkeringar', 'Halkbekämpning vid behov'], ritning: (<><path d="M100 14v92M60 37l80 46M60 83l80-46" /><path d="M88 22l12 10 12-10M88 98l12-10 12 10" /></>) },
      { id: 'brf', lank: { href: '/bromma/tradgardsskotsel-brf/', txt: 'Allt om BRF-avtal' }, namn: 'BRF-avtal', bild: `${M}/f-efter-4.webp`, alt: 'Klippt gräsmatta med raka kanter på en gård', text: 'Snöröjning på vintern, gräs, häck och löv på sommaren. Ett avtal.', punkter: ['Bostadsrättsföreningar', 'Fastighetsägare', 'Fast månadsavgift'], ritning: (<><path d="M30 100V40h60v60M110 100V20h60v80M20 100h160" /></>) },
      { id: 'skotsel', lank: { href: '/bromma/tradgardsskotsel/', txt: 'Allt om trädgårdsskötsel' }, namn: 'Trädgårdsskötsel', bild: `${M}/efter-klippt-grasmatta-rabatter.webp`, alt: 'Nyklippt gräsmatta och rensade rabatter', text: 'Gräs, rabatter, beskärning och anläggning, med fast intervall eller efter behov.', punkter: ['Gräsklippning och rabatter', 'Beskärning och löv', 'Anläggning och rullgräs'], ritning: (<><path d="M20 100h160M40 100V60M70 100V50M100 100V45M130 100V50M160 100V60" /></>) },
      { id: 'hack', lank: { href: '/bromma/hackklippning/', txt: 'Allt om häck' }, namn: 'Häckklippning och häckplantering', bild: `${M}/nyplanterad-hack-raka-linjer.webp`, alt: 'Nyplanterad häck i raka linjer', text: 'Klippa, plantera eller ta bort, med plantor, jord och bortforsling.', punkter: ['Formklippning', 'Tuja och liguster', 'Borttagning med rothals'], ritning: (<><path d="M14 100h172M30 100c20-30 40-30 60 0M90 100c20-40 50-40 80 0" /></>) },
    ],
  },

  /* 2026-12-28: raden påstod att bilderna var från egna jobb. Ursprunget är inte belagt,
     så rubrik, lead, bildtexter och alt beskriver nu tjänsten och vad som syns, inte ett visst jobb.
     Skriv inte "våra jobb", "före" eller "efter" här igen förrän Jens egna foton ligger i raden. */
  jobb: {
    eyebrow: 'Trädgård',
    rubrik: ['Röjning, klippning', 'och löpande skötsel'],
    lead: 'Röjning, gräsklippning, häckklippning och rabatter.',
    tid: '60s',
    rad1: [
      { src: `${M}/fore-igenvuxen-tradgard.webp`, alt: 'Igenvuxen trädgård med högt gräs och vildvuxen häck', txt: 'Röjning av igenvuxen tomt' },
      { src: `${M}/f-fore-1.webp`, alt: 'Högt gräs och ogräs kring pallkragar och gångplattor', txt: 'Ogräsrensning' },
      { src: `${M}/f-fore-4.webp`, alt: 'Klippt gräsmatta med pallkragar och utemöbler', txt: 'Gräsklippning' },
      { src: `${M}/f-fore-7.webp`, alt: 'Klippt häck, gräsmatta och blommor i pallkragar', txt: 'Häckklippning' },
      { src: `${M}/anlagd-tradgard-planteringar.webp`, alt: 'Färdiganlagd trädgård med planteringar', txt: 'Anlagd trädgård' },
    ],
    rad2: [
      { src: `${M}/f-efter-1.webp`, alt: 'Klippt gräsmatta, formklippt häck och blommor i pallkragar', txt: 'Klippt och rensat' },
      { src: `${M}/f-efter-4.webp`, alt: 'Klippt gräsmatta och raka kanter', txt: 'Raka kanter' },
      { src: `${M}/f-efter-7.webp`, alt: 'Trädgård med klippt häck, gräsmatta och blommor', txt: 'Bortforsling ingår' },
      { src: `${M}/poster-varfor.jpg`, alt: 'Klippt gräsmatta och häck en sommarkväll', txt: 'Löpande skötsel' },
      { src: `${M}/jobb-fore-ovan.jpg`, alt: 'Igenvuxen trädgård med högt gräs och sly', txt: 'Sly och högt gräs' },
    ],
  },

  varfor: {
    eyebrow: 'Varför Bromma Trädgårdsservice',
    rubrik: ['Fyra skäl att', 'välja oss'],
    lead: 'Den som svarar i telefon är samma person som leder jobbet. På sommaren i trädgården, på vintern på uppfarten.',
    punkter: [
      { rubrik: 'En kontaktperson', text: 'Jens leder arbetet och är den du pratar med, från första besöket till sista lasset.' },
      { rubrik: 'Pris innan start', text: 'Du får priset efter ett kostnadsfritt hembesök, innan vi börjar.' },
      { rubrik: 'Ansvarsförsäkrade', text: 'Händer något på tomten eller uppfarten är det vår försäkring som gäller, inte din.' },
      { rubrik: 'Egna maskiner', text: 'Minigrävare, Avant kompaktlastare och Husqvarna. Ingen väntan på inhyrd utrustning.' },
    ],
    // Mathias 2026-11-09: Brommas tidigare herofilm (egen film, gammal/video-hero.mp4) med loggan som slutbild.
    video: `${M}/video-varfor-hero.mp4`,
    poster: `${M}/poster-varfor-hero.jpg`,
    videoAlt: 'Brommas egen film från ett jobb, avslutad med företagets logotyp.',
  },

  om: {
    eyebrow: 'Om oss',
    rubrik: ['Ett litet företag', 'från Bromma'],
    stycken: [
      'Bromma Trädgårdsservice drivs av Jens Amnesten och jobbar åt villaägare, bostadsrättsföreningar och fastighetsägare i hela Storstockholm.',
      'Vi utgår från Bromma och kör i hela Storstockholm, från Ekerö i väster till Lidingö och Nacka i öster.',
    ],
    bevis: [
      { ord: '5 av 5', text: 'på varje omdöme på Google' },
      { ord: '07–22', text: 'nås vi alla dagar' },
      { ord: '0 kr', text: 'kostar hembesöket' },
    ],
  },

  steg: {
    eyebrow: 'Så går det till',
    rubrik: ['Fyra steg från', 'samtal till klart'],
    lista: [
      { namn: 'Du hör av dig', text: 'Ring eller skicka en förfrågan. Svar inom 24 timmar från den som gör jobbet.', ikon: 'kontakt' },
      { namn: 'Vi kommer ut', text: 'Vi går igenom tomten eller uppfarten med dig. Besöket är gratis.', ikon: 'offert' },
      { namn: 'Du får priset', text: 'Allt inräknat. Tillkommer något hör vi av oss först.', ikon: 'arbete' },
      { namn: 'Vi gör klart', text: 'På utsatt tid, och vi lämnar det städat efter oss.', ikon: 'klart' },
    ],
  },

  omdomen: {
    eyebrow: 'Omdömen',
    rubrik: ['Vad kunderna', 'faktiskt säger'],
    googleLista: [
      G('Marta Bronowicka', 'Tujahäck, Rönninge', 'Vi är supernöjda med vår nya tujahäck! Från första kontakt har det varit otroligt smidigt, de är extremt pålitliga och lätta att kommunicera med. Det märks att de kan sin sak, vi kunde diskutera olika lösningar och fick ett proffsigt bemötande hela vägen. Arbetet utfördes snabbt, noggrant och med ett strålande resultat.'),
      G('Christoffer Rydberg', 'Jordutjämning, Saltsjö-Boo', 'Väldigt nöjd med avjämning av trädgården från lerhögar till plan trädgård där gräset kommer växa fin fint!'),
      G('Albert Ribeh', 'Recension på Google', 'Hög kvalitet och mycket bra service! Kan varmt rekommendera.'),
      G('Felix Janson', 'Recension på Google', 'Toppenverksamhet! Jens är verkligen trevlig och engagerad.'),
      G('Marina Karromy', 'Recension på Google', 'Trevligt bemötande och smidig kontakt. Rekommenderas väldigt starkt!'),
      G('Jaba Napishvili', 'Recension på Google', 'Vi är otroligt nöjda. Proffsig service och bra kommunikation.'),
    ],
    lista: [
      E('Sifat Bin', 'Häckbyte, Rönninge', 'Jag är otroligt nöjd med servicen, verkligen en helhetslösning från början till slut. Jens är mycket kunnig, effektiv och snabb i sitt arbete. De hjälpte till med hela häckprojektet, från beställning av material till leverans av jord och täckmaterial, samt borttagning och bortforsling av den gamla häcken. Priset var dessutom mycket rimligt, lägre än många andra företag.'),
      E('Martin', 'Gräsmatta 100 kvm, Lidingö', 'Snabba, duktiga och klart inom budget. Satte in ny gräsmatta på en besvärlig tomt med mycket manuellt arbete. De satte även in sprinklers vi hade köpt på ett bra sätt.'),
      E('Thomas', 'Trädgårdsskötsel, Ekerö', 'Mycket professionellt utfört arbete. Kom i tid och höll utlovad plan. Rekommenderas starkt!'),
    ],
    // "Lämna ett omdöme" tillbaka 2026-12-28. Länken är profilens egen omdömeslänk, samma som på gamla sajten
    // (bahkobyra/cloud/brommatradgardsservice/index.html) och i 2-kunder/kunder/bromma/seo-geo-aeo.md.
    not: (<>Omdömen märkta med Google kommer från företagets Google-profil och återges i original. <a href={OMDOME} target="_blank" rel="noopener" style={{ color: 'var(--accent-text)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }}>Lämna ett omdöme</a></>),
    lank: { href: GOOGLE, txt: 'Läs alla på Google' },
  },

  /* Instagram (Mathias 2026-11-09: sektionen ska tillbaka). Tre riktiga reels från
     @brommatradgardsservice, hämtade via vidIQ 2026-11-09: halka på uppfarten (DdjgpN0MVLL),
     rutavdraget på fakturan (De6idNLM3A9), första snön (Dej2dQDsmle). Bion ordagrant från profilen.
     Byt koderna när nya inlägg ska visas, eller gå över till levande flöde som GD (instagram.levande). */
  instagram: {
    eyebrow: 'Instagram',
    rubrik: ['Följ oss', 'på Instagram'],
    lead: 'Tips inför vintern och glimtar från jobben.',
    bio: 'Trädgårdsskötsel & underhåll · Stockholm',
    koder: ['DdjgpN0MVLL', 'De6idNLM3A9', 'Dej2dQDsmle'],
  },

  fragor: {
    oppna: true,
    eyebrow: 'Vanliga frågor',
    rubrik: ['Frågor vi', 'får ofta'],
    kort: { rubrik: 'Hittar du inte svaret?', text: 'Ring 070-766 65 14 så får du besked direkt.' },
    lista: [
      { q: 'Vad röjer ni på vintern?', a: 'Uppfarter, gångar och parkeringar, genom hela vintersäsongen. Halkbekämpning gör vi vid behov.' },
      { q: 'Kan en BRF få snöröjning och sommarskötsel i samma avtal?', a: 'Ja. Gräs, häckar, rabatter och löv genom säsongen och snöröjning genom vintern, i samma avtal och med samma kontaktperson.' },
      { q: 'Vad kostar det?', a: 'Det beror på ytan och åtkomsten. Vi kommer ut, räknar och du får ett pris med allt inräknat innan vi börjar.' },
      { q: 'Får jag rutavdrag på trädgårdsarbete?', a: 'På skötsel, ja: gräsklippning, häckklippning, ogräsrensning, krattning och beskärning. På nyanläggning, nej. Vi delar upp posterna på fakturan så att avdraget hamnar rätt.' },
      { q: 'Måste jag vara hemma när ni jobbar?', a: 'Nej. Vi går igenom jobbet vid hembesöket och sköter resten själva.' },
      { q: 'Vilka områden kör ni till?', a: 'Vi utgår från Bromma och tar jobb i hela Storstockholm, bland annat Västerort, Täby, Lidingö, Nacka, Saltsjö-Boo, Ekerö, Salem, Rönninge, Solna och Sundbyberg.' },
    ],
  },

  kontaktSektion: {
    eyebrow: 'Kontakt',
    rubrik: ['Boka besök', 'eller begär offert'],
    lead: 'Skriv några rader om uppfarten, gången eller tomten. Du får svar inom 24 timmar med ett pris eller en tid för hembesök.',
    checkar: ['Ingen bindning', 'Rutavdrag på skötsel', 'Jens svarar själv'],
    video: `${M}/video-kontakt.mp4`,
    poster: `${M}/poster-kontakt.jpg`,
    formRubrik: 'Berätta kort vad som ska göras',
    placeholder: 'Snöröjning, skötsel eller anläggning, ungefärlig yta och var du bor',
    kundtyp: ['Privatperson', 'BRF', 'Företag'],
    formNot: 'Vi ringer eller mejlar, som du vill.',
    epostNamn: 'email',
  },

  popup: { rubrik: 'Snöröjning i vinter?', text: 'Boka ett gratis besök så har du priset klart innan snön kommer.' },

  footer: {
    text: 'Snöröjning, halkbekämpning och trädgårdsservice i Bromma och hela Storstockholm. Kostnadsfritt hembesök och pris innan start.',
    // Integritetssidan och cookievalet (2026-12-14, lokal SEO-SOP steg 4.9). #cookieval öppnar samtyckesrutan (extern/bromma/app/Matning.js).
    lankar: [{ href: '/bromma/integritet/', txt: 'Integritet' }, { href: '#cookieval', txt: 'Cookieinställningar' }],
    /* Mathias 2026-11-19: en bild på Stockholm i footern. Stadshuset över Riddarfjärden i skymning.
       Foto: Philip Myrtorp på Unsplash, https://unsplash.com/photos/JebUD5fN8aw, Unsplash License
       (fri för kommersiellt bruk, ingen attribution krävs), hämtad 2026-11-19. Inte samma bild som GD Måleri.
       footer-stockholm.webp = 2,4:1, 1920×800; footer-stockholm-mobil.webp = 3:4 runt tornet, 900×1200. */
    bild: {
      src: `${M}/footer-stockholm.webp`,
      srcMobil: `${M}/footer-stockholm-mobil.webp`,
      alt: 'Stockholms stadshus vid Riddarfjärden i skymning, med tornet speglat i vattnet.',
    },
  },

  kund: true,
  skapadAv,
};

