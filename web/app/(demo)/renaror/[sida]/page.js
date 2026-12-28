import { notFound } from 'next/navigation';
import DemoSida from '../../_mall/DemoSida';
import { sida, tjanstKort, kontaktSektion, href, TEL, TELHREF, BAS, ORTER, ORTNAMN, TJANSTER, metadataBas, ikoner, delning, M, kontakt } from '../_rr';
import BildUpload from '../BildUpload';

/* ===========================================================================
   RENA RÖR I VÄST — landningssidorna (2026-11-11). Sex tjänstesidor, BRF-sidan och
   sju ortssidor. Runda 2 i kundloopen: alla i mallens andra layout (layout: 'styrelse',
   som gdmaleri.se/brf/, Mathias: "brf-sidan ska vara mer som gdmaleri.se brf-sida"):
   egen rubrik och ingress, egen bild, numrerade steg, egna frågor, bara tre rader
   tjänster. Kortare än startsidan och inte en kopia av den.

   Sanningsregeln: varje mening står på renaror.se (tjänstesidorna, prislistan,
   spolbilssidan, stopp-i-avlopp, stopp-i-toaletten, byta-avlopp, rensa-avloppsbrunn)
   eller i deras Instagram-bildtexter, se ../page.js VERIFIERAT. Ortssidorna hittar
   inte på lokala jobb; bara Göteborg nämner jobb med plats (Gårda, Tuve, Eriksberg,
   Instagram). BRF-sidans bild och herobilden är genererade (FLAGGOR i ../page.js).
   =========================================================================== */

const B = (fil, alt) => ({ src: `${M}/${fil}`, w: 800, h: 600, alt });
const STEG_RING = { namn: 'Ring eller boka', text: `Dygnet runt på ${TEL}, eller via formuläret.` };
const STEG_PRIS = { namn: 'Pris innan vi åker', text: 'Du får priset när vi bekräftar tiden.' };

const SIDOR = {
  avloppsspolning: {
    titel: 'Avloppsspolning i Göteborg · 2 250 kr efter ROT · Rena Rör',
    besk: 'Stopp i kök, toalett eller golvbrunn? Vi spolar med 60-gradigt hetvatten och roterande munstycken. 2 250 kr efter ROT, framkörning ingår.',
    hero: {
      eyebrow: 'Rena Rör i Väst',
      h1: ['Avloppsspolning i Göteborg.', 'Vi spolar bort stoppet.'],
      ingress: 'Hetvatten på 60 grader och roterande munstycken. Bara rent vatten, inga kemikalier. 2 250 kr efter ROT, framkörningen ingår.',
      bevis: ['2 250 kr efter ROT', 'Framkörning ingår', 'Jour dygnet runt'],
      bild: B('tjanst-spolning.jpg', 'Avloppstekniker drar spolslangen från spolbilen ner i en brunn på en villagata'),
    },
    steg: [STEG_RING, STEG_PRIS,
      { namn: 'Hetvatten och munstycken', text: 'Vi spolar kök, toalett eller avloppsbrunn med 60 grader varmt vatten.' },
      { namn: 'Vattenlåset kontrolleras', text: 'Vi tittar på vattenlåset innan vi åker.' },
      { namn: 'Kommer stoppet tillbaka?', text: 'Då filmar vi och visar vad som sitter i röret.' }],
    rader: ['rorinspektion', 'avloppsjour', 'avloppsbrunn'],
    fragor: [
      { q: 'Vad kostar det?', a: '2 250 kr efter ROT, inklusive moms. Med filmning efteråt 3 500 kr.' },
      { q: 'Vad ingår?', a: 'Framkörning, en timmes arbete, spolning av kök, toalett eller avloppsbrunn och kontroll av vattenlåset.' },
      { q: 'Hur vet jag att det behövs?', a: 'Vattnet rinner sakta, det kluckar eller luktar.' },
      { q: 'Jag har hällt i propplösare. Gör det något?', a: 'Säg det när du ringer. Det är för vår säkerhet.' },
      { q: 'Är rörspolning och avloppsrensning samma sak?', a: 'Ja. Rörspolning, avloppsrensning och avloppsspolning är olika namn på samma jobb: vi kommer med spolbil och spolar rent ledningen.' },
      { q: 'Kan jag prova själv först?', a: (<>Ibland. Läs hur du gör vid <a href={href('stopp-i-toaletten')}>stopp i toaletten</a> och vid <a href={href('stopp-i-avlopp')}>stopp i köksavloppet</a>.</>) },
    ],
  },
  rorinspektion: {
    titel: 'Rörinspektion med kamera i Göteborg · Rena Rör',
    besk: 'Kommer stoppet tillbaka? Vi filmar avloppet och visar var felet sitter: rötter, sprickor, läckor eller fel fall. Spolning och filmning 3 500 kr efter ROT.',
    hero: {
      eyebrow: 'Rena Rör i Väst',
      h1: ['Rörinspektion i Göteborg.', 'Se felet innan du gräver.'],
      ingress: 'Kameran åker in i röret och visar var det sitter. Du ser felet innan någon gräver.',
      bevis: ['3 500 kr efter ROT', 'Filmfiler om du vill', 'Rötter, sprickor, läckor'],
      bild: B('jobb-kamera-falt.jpg', 'Rörkamerans skärm visar insidan av ett avloppsrör, ute på en gårdsplan'),
    },
    steg: [STEG_RING, STEG_PRIS,
      { namn: 'Spolning', text: 'Först spolar vi rent, så att kameran ser något.' },
      { namn: 'Filmning', text: 'Kameran visar rötter, sprickor, trasiga fogar och rör med fel fall.' },
      { namn: 'Filmen till dig', text: 'Vill du ha dokumentation och filmfilerna får du dem.' }],
    rader: ['byta-avlopp', 'avloppsspolning', 'stamspolning'],
    fragor: [
      { q: 'Vad kostar det?', a: 'Spolning och filmning 3 500 kr efter ROT. Med dokumentation och filmfilerna till dig 4 750 kr.' },
      { q: 'När behövs kamera?', a: 'När stoppet kommer tillbaka, när det luktar, inför en renovering. Eller när en fläck av gräsmattan växer fortare än resten.' },
      { q: 'Vad hittar ni?', a: 'Rötter, sprickor, trasiga fogar, läckor och rör med fel fall.' },
      { q: 'Slipper jag gräva?', a: 'Kameran visar var felet sitter. Då gräver ingen på chans.' },
      { q: 'Kan jag få filmen?', a: 'Ja. Dokumentation och filmfilerna ingår i paketet för 4 750 kr.' },
    ],
  },
  stamspolning: {
    titel: 'Stamspolning i Göteborg · 995 kr per lägenhet · Rena Rör',
    besk: 'Stamspolning för föreningar och fastighetsägare: kök, golvbrunnar, tvättställ och utgående stammar. 995 kr per lägenhet ex moms vid 5–10 lägenheter.',
    hero: {
      eyebrow: 'Rena Rör i Väst',
      h1: ['Stamspolning i Göteborg.', 'Hela huset på en gång.'],
      ingress: 'Varje lägenhet först, sedan de utgående stammarna. Ett pris per lägenhet.',
      bevis: ['995 kr/lgh ex moms', '5–10 lägenheter', 'Större hus: offert'],
      bild: B('tjanst-stam.jpg', 'Avloppstekniker drar ut den blå spolslangen ur spolbilen'),
    },
    steg: [STEG_RING,
      { namn: 'Pris per lägenhet', text: '995 kr exklusive moms vid 5–10 lägenheter. Fler än tio: offert.' },
      { namn: 'Lägenhet för lägenhet', text: 'Kök, golvbrunnar och tvättställ spolas.' },
      { namn: 'Vattenlåsen', text: 'Vi tar isär och kontrollerar vattenlåsen.' },
      { namn: 'Stammarna', text: 'Sist spolar vi de utgående stammarna.' }],
    rader: ['rorinspektion', 'avloppsjour', 'byta-avlopp'],
    fragor: [
      { q: 'Vad kostar det?', a: '995 kr per lägenhet exklusive moms vid 5–10 lägenheter. Större fastigheter får offert.' },
      { q: 'När är det dags?', a: 'Vattnet rinner sakta, det luktar, stoppen kommer tillbaka. Eller efter en renovering, när byggavfall har hamnat i rören.' },
      { q: 'Kan ni filma stammarna?', a: (<>Ja. <a href={href('rorinspektion')}>Mer om rörinspektion</a>.</>) },
      { q: 'Får föreningen ROT-avdrag?', a: 'Nej. ROT gäller privatpersoner, inte föreningens gemensamma stammar.' },
      { q: 'Har ni jour för de boende?', a: `Ja, dygnet runt på ${TEL}.` },
    ],
  },
  avloppsjour: {
    titel: 'Avloppsjour dygnet runt i Göteborg · Rena Rör',
    besk: `Akut stopp i toalett, kök eller golvbrunn? Avloppsjour dygnet runt, året runt i Göteborg med omnejd. Ring ${TEL}.`,
    hero: {
      eyebrow: 'Rena Rör i Väst',
      h1: ['Avloppsjour i Göteborg.', 'Vi svarar dygnet runt.'],
      ingress: 'Stopp kommer sällan på kontorstid. Därför svarar vi dygnet runt, året runt.',
      bevis: ['Dygnet runt', 'Året runt', 'Frusna avlopp tinas'],
      bild: B('tjanst-jour.jpg', 'Avloppstekniker från Rena Rör framför spolbilen'),
    },
    steg: [
      { namn: 'Ring', text: `${TEL}, dygnet runt.` },
      { namn: 'Berätta vad som hänt', text: 'Var stoppet sitter, och om du hällt i något.' },
      STEG_PRIS,
      { namn: 'Vi kommer', text: 'Med spolbilen, till dig i Göteborgstrakten.' },
      { namn: 'Rena rör', text: 'Vi spolar loss stoppet och kontrollerar vattenlåset.' }],
    rader: ['avloppsspolning', 'rorinspektion', 'avloppsbrunn'],
    fragor: [
      { q: 'När svarar ni?', a: `Dygnet runt, året runt. Ring ${TEL}.` },
      { q: 'Vad kostar jouren?', a: 'Kvällar och helger får du priset i telefon innan vi åker.' },
      { q: 'Tinar ni frusna avlopp?', a: 'Ja. Ring, så kommer vi med spolbilen.' },
      { q: 'Jag har hällt i propplösare. Gör det något?', a: 'Säg det när du ringer. Det är för vår säkerhet.' },
      { q: 'Kan jag hälla kokande vatten i toaletten?', a: 'Nej. Porslinet kan spricka.' },
    ],
  },
  avloppsbrunn: {
    titel: 'Rensa avloppsbrunn och byta pumpbrunn i Göteborg · Rena Rör',
    besk: 'Igensatt brunn på tomten? Vi spolar, slamsuger och byter uttjänta brunnar och pumpbrunnar i Göteborg med omnejd.',
    hero: {
      eyebrow: 'Rena Rör i Väst',
      h1: ['Rensa avloppsbrunn i Göteborg.', 'Eller byt den.'],
      ingress: 'Löv, grus och slam sätter igen brunnen. Vi spolar rent, slamsuger eller byter den.',
      bevis: ['Spolning', 'Slamsugning', 'Nya pumpbrunnar'],
      bild: B('jobb-andalen.jpg', 'Liten grävmaskin och en hög makadam på en gräsmatta, där en ny pumpbrunn ska ner'),
    },
    steg: [STEG_RING, STEG_PRIS,
      { namn: 'Spolning', text: 'Vi spolar brunnen och ledningen ren.' },
      { namn: 'Slamsugning', text: 'Slam och grus sugs upp.' },
      { namn: 'Byte vid behov', text: 'Går brunnen inte att rädda sätter vi en ny.' }],
    rader: ['avloppsspolning', 'byta-avlopp', 'rorinspektion'],
    fragor: [
      { q: 'Varför blir brunnen igensatt?', a: 'Kvistar, grus, löv och slam samlas med åren.' },
      { q: 'Går den att rädda?', a: 'En brunn på 50–60 år går inte alltid att rädda med spolning. Då byter vi den.' },
      { q: 'Byter ni pumpbrunnar?', a: 'Ja. Vi har bytt en egenbyggd pumpbrunn från 80-talet mot en ny, godkänd av kommunen.' },
      { q: 'Slamsuger ni?', a: 'Ja.' },
      { q: 'Får jag ROT-avdrag?', a: 'Ja, på arbetskostnaden.' },
    ],
  },
  'byta-avlopp': {
    titel: 'Byta avlopp i Göteborg · filmning, offert, ROT · Rena Rör',
    besk: 'Återkommande stopp, rötter eller spröda 70-talsrör? Vi filmar, lämnar offert, gräver och lägger nytt avlopp. ROT-avdrag på arbetet.',
    hero: {
      eyebrow: 'Rena Rör i Väst',
      h1: ['Byta avlopp i Göteborg.', 'När spolning inte räcker.'],
      ingress: 'Vi filmar först. Sedan får du en offert. Sist gräver vi och lägger nytt.',
      bevis: ['Filmning först', 'Offert innan vi gräver', 'ROT-avdrag'],
      bild: B('tjanst-byte.jpg', 'Uppgrävd grop där ett gammalt avloppsrör ligger blottat i leran'),
    },
    steg: [STEG_RING,
      { namn: 'Filmning', text: 'Kameran visar vad som är trasigt och om allt behöver bytas.' },
      { namn: 'Offert', text: 'Du får en offert innan något grävs.' },
      { namn: 'Grävning och nya rör', text: 'Vi tar bort det gamla och lägger nytt.' },
      { namn: 'Tomten återställs', text: 'Vi fyller igen och återställer trädgården så gott det går.' }],
    rader: ['rorinspektion', 'avloppsbrunn', 'avloppsspolning'],
    fragor: [
      { q: 'Hur vet jag att det är dags?', a: 'Stoppen kommer tillbaka, det luktar, det är fuktigt. Gjutjärnsrör över 40 år och vita plaströr i 60- och 70-talsvillor är vanliga syndare.' },
      { q: 'Hur lång tid tar det?', a: 'Räkna med ett par veckor.' },
      { q: 'Får jag ROT-avdrag?', a: 'Ja, på arbetskostnaden. Vi hjälper dig med pappren.' },
      { q: 'Kan vi använda avloppet under tiden?', a: 'Det blir vissa avbrott. Vi gör allt vi kan för att hålla dem små.' },
      { q: 'Vad kostar det?', a: 'Det beror på hur mycket som ska bytas. Därför filmar vi först och lämnar offert.' },
    ],
  },
  brf: {
    titel: 'Avlopp för BRF och fastighetsägare i Göteborg · Rena Rör',
    besk: 'Stamspolning 995 kr per lägenhet ex moms, rörinspektion med kamera, rörbyten och jour dygnet runt för bostadsrättsföreningar i Göteborg med omnejd.',
    hero: {
      eyebrow: 'För styrelser i Göteborg',
      h1: ['Avlopp för BRF i Göteborg.', 'Ett pris per lägenhet.'],
      ingress: 'Stamspolning för 995 kr per lägenhet exklusive moms. Kamera när ni behöver se, rörbyten när det är dags och jour för de boende.',
      bevis: ['995 kr/lgh ex moms', 'Jour för de boende', '4,7 av 5 på Google'],
      bild: { src: `${M}/brf-hero.jpg`, w: 1440, h: 1080, alt: 'Illustration: spolbil med Rena Rörs logotyp utanför ett landshövdingehus, spolslangen dragen in i källaren' },
    },
    steg: [
      { namn: 'Styrelsen hör av sig', text: `Ring ${TEL} eller skriv. Berätta hur många lägenheter föreningen har.` },
      { namn: 'Pris', text: '995 kr per lägenhet exklusive moms vid 5–10 lägenheter. Större föreningar får offert.' },
      { namn: 'Lägenhet för lägenhet', text: 'Kök, golvbrunnar och tvättställ spolas. Vattenlåsen tas isär och kontrolleras.' },
      { namn: 'Stammarna', text: 'Sist spolar vi de utgående stammarna.' },
      { namn: 'Kamera vid behov', text: 'Vill styrelsen se skicket på rören filmar vi dem.' }],
    rader: ['stamspolning', 'rorinspektion', 'avloppsjour'],
    raderRubrik: { eyebrow: 'Tjänster för föreningen', rubrik: ['Allt föreningen', 'behöver för avloppen'] },
    fragor: [
      { q: 'Vad kostar stamspolning?', a: '995 kr per lägenhet exklusive moms vid 5–10 lägenheter. Större fastigheter får offert.' },
      { q: 'Får föreningen ROT-avdrag?', a: 'Nej. ROT gäller privatpersoner, inte föreningens gemensamma stammar. Priset 995 kr är exklusive moms.' },
      { q: 'Vad ingår?', a: 'Kök, golvbrunnar och tvättställ i varje lägenhet, kontroll av vattenlåsen och spolning av de utgående stammarna.' },
      { q: 'Har ni jobbat åt föreningar?', a: 'Ja. Hos en förening i Gårda spolade vi en liggande ledning i garaget och hittade ett genomrostat rör. Röret byttes.' },
      { q: 'Har ni jour för de boende?', a: `Ja, dygnet runt på ${TEL}.` },
      { q: 'Kan ni filma stammarna?', a: 'Ja, med rörkamera.' },
    ],
    kundtypVald: 'BRF',
  },
};

const ORTBILD = ['jobb-projekt.jpg', 'jobb-slangar.jpg', 'jobb-vattenledning.jpg', 'jobb-andalen.jpg', 'brf-hero.jpg', 'jobb-relining.jpg', 'jobb-kamera-falt.jpg'];
const ORTSIDOR = Object.fromEntries(ORTER.map(({ ort, slug }, i) => {
  const andra = ORTNAMN.filter((o) => o !== ort);
  const lista = `${andra.slice(0, -1).join(', ')} och ${andra[andra.length - 1]}`;
  return [slug, {
    ort,
    titel: `Avlopp och avloppsjour i ${ort} · Rena Rör i Väst`,
    besk: `Stopp i avloppet i ${ort}? Spolning 2 250 kr efter ROT, framkörning ingår. Kamera, stamspolning och avloppsbyten. Jour dygnet runt på ${TEL}.`,
    hero: {
      eyebrow: 'Rena Rör i Väst',
      h1: [`Avloppsspolning i ${ort}.`, 'Ring, så kommer vi.'],
      ingress: ort === 'Göteborg'
        ? 'Från Tuve till Eriksberg och Gårda. Spolning 2 250 kr efter ROT, framkörningen ingår.'
        : `Spolning 2 250 kr efter ROT, framkörningen till ${ort} ingår. Jour dygnet runt.`,
      bevis: ['2 250 kr efter ROT', 'Framkörning ingår', 'Jour dygnet runt'],
      bild: B(ORTBILD[i % ORTBILD.length], 'Ett av Rena Rörs jobb i Göteborgstrakten'),
    },
    steg: [STEG_RING, STEG_PRIS,
      { namn: `Vi kommer till ${ort}`, text: 'Med spolbilen och allt som behövs.' },
      { namn: 'Rena rör', text: 'Vi spolar loss stoppet och kontrollerar vattenlåset.' }],
    rader: ['avloppsspolning', 'rorinspektion', 'avloppsjour'],
    fragor: [
      ort === 'Göteborg'
        ? { q: 'Var i Göteborg jobbar ni?', ren: `I hela Göteborg, till exempel Tuve, Eriksberg och Gårda. Och i ${lista}.`, a: (<>I hela Göteborg, till exempel Tuve, Eriksberg och Gårda. Och i {lista}. Bilder från jobben finns på <a href={`${BAS}/`}>Rena Rörs startsida</a>.</>) }
        : { q: `Kommer ni till ${ort}?`, a: `Ja. Vi jobbar i ${ort} och i ${lista}.` },
      ort === 'Göteborg'
        ? { q: 'Vad ingår i spolningen?', a: 'Framkörning, en timmes arbete, hetvatten och kontroll av vattenlåset. 2 250 kr efter ROT.' }
        : { q: 'Kostar det extra att köra hit?', a: 'Inte för spolningen. Framkörningen ingår i 2 250 kr efter ROT.' },
      { q: `Har ni jour i ${ort}?`, a: `Ja, dygnet runt. Ring ${TEL}.` },
      { q: 'Får jag priset innan ni kommer?', a: 'Ja, när vi bekräftar tiden.' },
      { q: 'Vad kostar filmning?', a: '3 500 kr med spolning, efter ROT. Med dokumentation och filmfiler 4 750 kr.' },
    ],
  }];
}));

/* Guiderna på den gamla sajtens adresser (2026-12-21, se GUIDER i ../_rr.js). Innehållet är Rena Rörs eget, ur sidorna med samma
   adress på deras gamla sajt (web.archive.org, juni och augusti 2026) och prislistan, plus några allmänna råd (sluta spola, fett i
   soporna). Claudio ska läsa dem. Utelämnat: rådet om kemisk rensare varje
   månad, som säger emot deras egen varning för gjutjärnsrör. */
const GUIDSIDOR = {
  'stopp-i-toaletten': {
    titel: 'Stopp i toaletten? Tipsen som fungerar · Rena Rör i Väst',
    besk: 'Så rensar du avloppet i toaletten själv: vaskrensare, toalettrensare och rensorm, steg för steg. Och en sak du aldrig ska göra.',
    hero: {
      eyebrow: 'Guide från Rena Rör',
      h1: ['Stopp i toaletten.', 'Så rensar du själv.'],
      ingress: 'Börja med en vaskrensare. Den går att använda med stolen på plats och räcker ofta vid mindre stopp. Hjälper den inte: toalettrensare eller rensorm. Häll aldrig kokande vatten i stolen, porslinet kan spricka.',
      bevis: ['Börja med vaskrensaren', 'Aldrig kokande vatten', 'Jour dygnet runt'],
      bild: B('jobb-rens.jpg', 'Grått avloppsrör med rensanslutning bakom en öppnad vägg'),
    },
    stegRubrik: { eyebrow: 'Gör så här', rubrik: ['Rensa toaletten', 'steg för steg'] },
    steg: [
      { namn: 'Sluta spola', text: 'Står vattnet högt i stolen rinner det över nästa gång. Vänta tills det sjunkit undan.' },
      { namn: 'Vaskrensare', text: 'Pumpa så att det blir ett vakuum. Det suger loss stoppet. Stolen kan sitta kvar.' },
      { namn: 'Toalettrensare', text: 'En fjäderspiral som bryter upp stoppet. Ta bort toalettstolen först, annars repas emaljen, och reporna går inte att få bort. För spiralen fram och tillbaka.' },
      { namn: 'Rensorm', text: 'Tryck in den och veva. Ha mycket vatten i röret hela tiden, det hjälper till att trycka på stoppet. Också här bör stolen vara borta.' },
      { namn: 'Lyssna', text: 'Sjunker vattnet undan plötsligt och det gurglar har stoppet släppt. Sätt tillbaka stolen och provspola.' }],
    varforRubrik: { eyebrow: 'Orsaker', rubrik: ['Därför blir det', 'stopp i toaletten'] },
    varfor: [
      ['Våtservetter, bindor och bomullspinnar', 'De löses inte upp. De fastnar i röret.'],
      ['Mycket papper och lite vatten', 'Snålspolande toaletter och mycket papper orsakar många stopp varje år.'],
      ['Fett och olja', 'Det stelnar i röret och blir hårt som stearin.'],
      ['Saker som ramlat i', 'Leksaker, smycken och korkar till schampoflaskor.']],
    rader: ['avloppsspolning', 'avloppsjour', 'rorinspektion'],
    raderRubrik: { eyebrow: 'När det inte räcker', rubrik: ['Då kommer vi', 'med spolbilen'] },
    fragor: [
      { q: 'Kan jag hälla kokande vatten i toaletten?', a: 'Nej. Porslinet kan spricka.' },
      { q: 'Hjälper propplösare?', a: 'Använd det försiktigt. Det är frätande, och är huset från 50-talet eller äldre kan rören vara av gjutjärn, som inte tål det. Ringer du oss efteråt: säg vad du hällt i. Det är för vår säkerhet.' },
      { q: 'När ska jag ringa en firma?', ren: 'När stoppet sitter kvar efter vaskrensare och rensorm, när det kommer tillbaka, eller när det är stopp på fler ställen i huset.', a: (<>När stoppet sitter kvar efter vaskrensare och rensorm, när det kommer tillbaka, eller när det är stopp på fler ställen i huset. Är det akut finns <a href={href('avloppsjour')}>avloppsjouren i Göteborg</a>.</>) },
      { q: 'Varför kommer stoppet tillbaka?', a: (<>Då sitter felet oftast längre in i ledningen. <a href={href('rorinspektion')}>Kameran visar var</a>.</>) },
      { q: 'Vad kostar det att få hjälp?', a: (<><a href={`${BAS}/`}>Avloppsspolning i Göteborg</a> med omnejd kostar 2 250 kr efter ROT. Framkörning och en timmes arbete ingår. <a href={href('prislista')}>Hela prislistan</a>.</>) },
      { q: 'Hur undviker jag stopp?', a: 'Spola bara ner kiss, bajs och toalettpapper. Spola två gånger om det är mycket papper.' },
    ],
  },
  'stopp-i-avlopp': {
    titel: 'Stopp i avloppet i köket? Gör så här · Rena Rör i Väst',
    besk: 'Tre sätt att få bort stopp i köksavloppet själv, misstagen som gör det värre och när du behöver spolbil. Av avloppsteknikerna på Rena Rör.',
    hero: {
      eyebrow: 'Guide från Rena Rör',
      h1: ['Stopp i avloppet.', 'Gör så här i köket.'],
      ingress: 'Prova vaskrensaren först, sedan bakpulver och ättika. Det räcker vid mindre stopp. Sitter det kvar, eller kommer tillbaka, ligger stoppet längre in och behöver spolas.',
      bevis: ['Vaskrensare först', 'Försiktigt med propplösare', 'Jour dygnet runt'],
      bild: B('jobb-slangar.jpg', 'Avloppstekniker bär en bunt spolslangar framför spolbilen'),
    },
    stegRubrik: { eyebrow: 'Gör så här', rubrik: ['Tre sätt att', 'rensa själv'] },
    steg: [
      { namn: 'Vaskrensare', text: 'Pumpa över avloppet så att det blir ett vakuum som suger upp proppen. Bra på små stopp, sämre på stora.' },
      { namn: 'Bakpulver och ättika', text: 'Blanda en halv kopp av varje och häll i avloppet. Låt det bubbla några minuter och skölj med varmt vatten.' },
      { namn: 'Avloppsrensare ur flaska', text: 'Följ förpackningen noga och ta inte mer än det står. Medlet är frätande.' },
      { namn: 'Ring när det inte hjälper', text: `Vi svarar dygnet runt på ${TEL}. Berätta vad du redan hällt i.` }],
    varforRubrik: { eyebrow: 'Misstag', rubrik: ['Det här gör', 'stoppet värre'] },
    varfor: [
      ['För mycket propplösare', 'Pulvret kan härda i röret och göra proppen hårdare än den var.'],
      ['Frätande medel i gamla rör', 'Hus från 50-talet eller äldre kan ha gjutjärnsrör. De tål det inte.'],
      ['Att vänta', 'Lukt blir fukt, och i värsta fall översvämning. Mögel kommer efter.']],
    rader: ['avloppsspolning', 'rorinspektion', 'avloppsjour'],
    raderRubrik: { eyebrow: 'När det inte räcker', rubrik: ['Då kommer vi', 'med spolbilen'] },
    fragor: [
      { q: 'Vad gör jag vid akut stopp?', ren: `Sluta använda vattnet i huset, så att det inte rinner över. Ring sedan ${TEL}, dygnet runt.`, a: (<>Sluta använda vattnet i huset, så att det inte rinner över. Ring sedan {TEL}, dygnet runt. <a href={href('avloppsjour')}>Så går avloppsjouren till</a>.</>) },
      { q: 'Varför är det stopp i flera avlopp samtidigt?', a: 'Då sitter stoppet oftast i den gemensamma ledningen eller i brunnen på tomten. Det löser ingen vaskrensare. Det behöver spolas.' },
      { q: 'Vad kostar det att få bort ett stopp?', a: (<>2 250 kr efter ROT, inklusive framkörning och en timmes arbete. Vi <a href={`${BAS}/`}>spolar avlopp i Göteborg</a> med omnejd. <a href={href('prislista')}>Hela prislistan</a>.</>) },
      { q: 'Använder ni kemikalier?', a: 'Nej. Bara hetvatten på 60 grader och roterande munstycken.' },
      { q: 'Är det toaletten som krånglar?', a: (<>Läs i stället <a href={href('stopp-i-toaletten')}>guiden om stopp i toaletten</a>.</>) },
    ],
  },
  'vanliga-avloppsproblem': {
    titel: 'Problem med avloppet? De tre vanligaste · Rena Rör i Väst',
    besk: 'Stopp i köket, stopp i toaletten eller trasiga rör. Så känner du igen problemet med avloppet, vad du kan göra själv och när rören behöver bytas.',
    hero: {
      eyebrow: 'Guide från Rena Rör',
      h1: ['Vanliga avloppsproblem.', 'Så känner du igen dem.'],
      ingress: 'Tre problem står för det mesta vi åker på: stopp i avloppet, stopp i toaletten och trasiga rör. En del löser du själv. Andra tar en timme med spolbil.',
      bevis: ['Rinner det sakta?', 'Luktar det?', 'Kommer det tillbaka?'],
      bild: B('jobb-kamera-falt.jpg', 'Rörkamerans skärm visar insidan av ett avloppsrör, ute på en gårdsplan'),
    },
    stegRubrik: { eyebrow: 'Känn igen problemet', rubrik: ['Tre problem', 'vi ser oftast'] },
    steg: [
      { namn: 'Stopp i avloppet', text: (<>Vattnet står kvar i diskhon, kluckar eller luktar. <a href={href('stopp-i-avlopp')}>Så rensar du köksavloppet</a>.</>) },
      { namn: 'Stopp i toaletten', text: (<>Vattnet stiger när du spolar. <a href={href('stopp-i-toaletten')}>Så rensar du toaletten</a>.</>) },
      { namn: 'Trasiga rör', text: (<>Stoppen kommer tillbaka, det luktar och är fuktigt. Gjutjärnsrör över 40 år och vita plaströr från 60- och 70-talet är vanliga. <a href={href('byta-avlopp')}>Så går ett byte till</a>.</>) }],
    varforRubrik: { eyebrow: 'Förebygg', rubrik: ['Så håller du', 'avloppet friskt'] },
    varfor: [
      ['Fett i soporna', 'Torka ur stekpannan. Fett stelnar i röret.'],
      ['Rensa brunnen ute', 'Löv, grus och slam samlas med åren.'],
      ['Filma i ett äldre hus', 'Kameran visar sprickor och rötter innan de blir ett stopp.']],
    rader: ['avloppsspolning', 'rorinspektion', 'byta-avlopp'],
    raderRubrik: { eyebrow: 'Det här gör vi', rubrik: ['Spola, filma', 'eller byta'] },
    fragor: [
      { q: 'Hur vet jag om avloppet är dåligt?', a: 'Vattnet rinner sakta, det kluckar eller luktar, eller så kommer stoppen tillbaka. Fukt i källaren eller en fläck i gräsmattan som växer fortare än resten kan betyda en läcka.' },
      { q: 'Varför luktar det avlopp inne?', a: 'Ett stopp kan ge lukt i huset. Kommer lukten tillbaka efter rensning kan röret vara trasigt.' },
      { q: 'Behöver rören bytas?', a: (<>Inte alltid. Vi filmar först, så att du ser vad som är trasigt. <a href={href('rorinspektion')}>Mer om rörinspektion</a>.</>) },
      { q: 'Vad kostar det?', a: (<>Spolning 2 250 kr och spolning med filmning 3 500 kr, efter ROT. <a href={href('prislista')}>Hela prislistan</a>.</>) },
    ],
  },
  prislista: {
    titel: 'Pris på avloppsspolning och rörinspektion · Rena Rör i Väst',
    besk: 'Avloppsspolning 2 250 kr, spolning och rörinspektion 3 500 kr, efter ROT. Stamspolning 995 kr per lägenhet ex moms. Göteborg med omnejd.',
    hero: {
      eyebrow: 'Prislista · Göteborg med omnejd',
      h1: ['Pris på avloppsspolning.', 'Du vet det innan vi åker.'],
      ingress: 'Avloppsspolning kostar 2 250 kr. Spolning med rörinspektion kostar 3 500 kr. Priserna är inklusive moms och efter ROT-avdrag. Framkörningen ingår.',
      bevis: ['2 250 kr efter ROT', 'Framkörning ingår', 'Pris innan vi kommer'],
      bild: B('jobb-slangar.jpg', 'Avloppstekniker bär en bunt spolslangar framför spolbilen'),
    },
    stegRubrik: { eyebrow: 'Priser', rubrik: ['Det här', 'kostar det'] },
    steg: [
      { namn: 'Spolning med efterkontroll: 2 250 kr', text: 'Efter ROT, inklusive moms. Framkörning, en timmes arbete, hetvatten på 60 grader, roterande munstycken och kontroll av vattenlåset ingår.' },
      { namn: 'Spolning och filmning: 3 500 kr', text: 'Efter ROT, inklusive moms. Samma som ovan, och rörkamera efteråt.' },
      { namn: 'Spolning, filmning och dokumentation: 4 750 kr', text: 'Efter ROT, inklusive moms. Du får dokumentationen och filmfilerna.' },
      { namn: 'Stamspolning: 995 kr per lägenhet', text: 'Exklusive moms, för föreningar och företag med 5–10 lägenheter. Fler än tio: offert.' }],
    varforRubrik: { eyebrow: 'Bra att veta', rubrik: ['Vad som styr', 'priset'] },
    varfor: [
      ['Fast pris på spolning', 'Du får priset när vi bekräftar tiden, inte efteråt.'],
      ['Kamera bara när den behövs', 'Filmning kostar mer. Vi rekommenderar den inte i onödan.'],
      ['Små spolbilar', 'De drar mindre bränsle, och det håller nere priset.']],
    rader: ['avloppsspolning', 'rorinspektion', 'stamspolning'],
    raderRubrik: { eyebrow: 'Tjänsterna', rubrik: ['Vad du får', 'för pengarna'] },
    fragor: [
      { q: 'Vad kostar avloppsspolning?', a: '2 250 kr efter ROT, inklusive moms, i Göteborg med omnejd. Framkörning och en timmes arbete ingår.' },
      { q: 'Vad kostar en rörinspektion?', a: '3 500 kr efter ROT, inklusive moms. Då ingår spolningen, för kameran ser inget i ett smutsigt rör. Med dokumentation och filmfiler 4 750 kr.' },
      { q: 'Vad kostar stamspolning?', a: '995 kr per lägenhet exklusive moms vid 5–10 lägenheter. Större fastigheter får offert.' },
      { q: 'Vad kostar jouren?', ren: 'Kvällar och helger får du priset i telefon innan vi åker.', a: (<>Kvällar och helger får du priset i telefon innan vi åker. <a href={href('avloppsjour')}>Mer om avloppsjouren</a>.</>) },
      { q: 'Vad kostar det att byta avlopp?', a: (<>Det beror på hur mycket som ska bytas. Vi filmar först och lämnar offert innan något grävs. <a href={href('byta-avlopp')}>Så går ett avloppsbyte till</a>.</>) },
      { q: 'Hur fungerar ROT-avdraget?', a: 'Priserna för privatpersoner är redan efter ROT. Ha fastighetsbeteckningen till hands när du bokar, så sköter vi resten.' },
    ],
  },
};
const ALLA = { ...SIDOR, ...ORTSIDOR, ...GUIDSIDOR };
const TJ_FORST = { brf: 'stamspolning', ...Object.fromEntries(Object.keys(GUIDSIDOR).map((s) => [s, 'avloppsspolning'])) };

/* Schema (2026-12-21): undersidorna hade inget. Service på tjänsterna, BRF och orterna, brödsmulor och frågor på alla.
   Bara svar i ren text kommer med i frågorna. Uppgifterna är samma som i schemat på startsidan. */
const DOMAN = 'https://www.renaror.se';
const schemaFor = (slug, p) => {
  const namn = TJANSTER.find((t) => t.slug === slug)?.namn || (p.ort ? `Avloppsspolning i ${p.ort}` : slug === 'brf' ? 'Avlopp för bostadsrättsföreningar' : p.hero.h1[0].replace(/\.$/, ''));
  const ut = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Startsida', item: `${DOMAN}/` }, { '@type': 'ListItem', position: 2, name: namn, item: `${DOMAN}/${slug}/` }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.fragor.filter((f) => typeof (f.ren || f.a) === 'string').map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.ren || f.a } })) },
  ];
  if (!GUIDSIDOR[slug]) ut.push({ '@context': 'https://schema.org', '@type': 'Service', name: namn, serviceType: namn, description: p.besk, url: `${DOMAN}/${slug}/`, areaServed: (p.ort ? [p.ort] : ORTNAMN).map((o) => ({ '@type': 'City', name: o })), provider: { '@type': 'Plumber', name: 'Rena Rör i Väst', url: `${DOMAN}/`, telephone: '+46704139700', address: { '@type': 'PostalAddress', streetAddress: 'Bååthsgatan 5', postalCode: '417 20', addressLocality: 'Göteborg', addressCountry: 'SE' } } });
  return ut;
};

// Egna Därför-punkter per sida (runda 2: landningssidorna var för lika startsidan).
const VARFOR = {
  "avloppsspolning": [
    [
      "Fast pris",
      "2 250 kr efter ROT. Framkörning och första timmen ingår."
    ],
    [
      "Bara vatten",
      "Hetvatten och munstycken. Inga kemikalier som skadar gamla rör."
    ],
    [
      "Kamera bara när den behövs",
      "Filmning kostar mer. Vi rekommenderar den inte i onödan."
    ]
  ],
  "rorinspektion": [
    [
      "Du ser själv",
      "Kameran visar röret inifrån. Inga gissningar."
    ],
    [
      "Filmen blir din",
      "Dokumentation och filmfiler i paketet för 4 750 kr."
    ],
    [
      "Gräv bara där det behövs",
      "Felet syns innan någon tar fram spaden."
    ]
  ],
  "stamspolning": [
    [
      "Ett pris per lägenhet",
      "995 kr exklusive moms vid 5–10 lägenheter."
    ],
    [
      "Varje vattenlås",
      "Tas isär och kontrolleras, lägenhet för lägenhet."
    ],
    [
      "Jour för de boende",
      "Dygnet runt, året runt."
    ]
  ],
  "avloppsjour": [
    [
      "Dygnet runt",
      "Året runt, även helger."
    ],
    [
      "Frusna avlopp", "Vi tinar dem."
    ],
    [
      "Små spolbilar",
      "Kommer in på trånga uppfarter och smala gator."
    ]
  ],
  "avloppsbrunn": [
    [
      "Spola eller byta",
      "Vi säger vad som behövs. En gammal brunn går inte alltid att rädda."
    ],
    [
      "Pumpbrunnar",
      "Nya brunnar som kommunen godkänner."
    ],
    [
      "Slamsugning",
      "Slam och grus sugs upp på plats."
    ]
  ],
  "byta-avlopp": [
    [
      "Filmning först",
      "Du ser vad som är trasigt innan något grävs."
    ],
    [
      "Offert innan grävning",
      "Du vet vilka kostnader du kan förvänta dig."
    ],
    [
      "ROT-avdrag",
      "På arbetet. Vi hjälper dig med pappren."
    ]
  ],
  "brf": [
    [
      "Ett pris per lägenhet",
      "995 kr exklusive moms vid 5–10 lägenheter."
    ],
    [
      "Jour för de boende",
      "Ett nummer att ge de boende: dygnet runt, året runt."
    ],
    [
      "Kamera när ni vill se",
      "Vill styrelsen se skicket filmar vi stammarna."
    ],
    [
      "Nöjda, annars fortsätter vi",
      "Vår kundnöjdhetsgaranti gäller föreningen också."
    ]
  ]
};
const varforFor = (slug, p) => {
  if (VARFOR[slug]) return VARFOR[slug];
  return [['Framkörning ingår', p.ort === 'Göteborg' ? 'Spolningen kostar 2 250 kr efter ROT, med framkörning.' : `Spolningen kostar 2 250 kr efter ROT, även i ${p.ort}.`], ['Jour dygnet runt', `Stopp i ${p.ort} en söndagskväll? Ring.`], ['Små spolbilar', 'Kommer in på trånga uppfarter.']];
};

// BRF-sidans kontaktdel och rader är skrivna för styrelsen.
const BRF_KONTAKT = {
  rubrik: ['Pris för', 'föreningen'],
  lead: 'Berätta hur många lägenheter föreningen har, så får ni pris.',
  checkar: ['995 kr/lgh ex moms', 'Större föreningar: offert', 'Jour för de boende'],
  formRubrik: 'Begär pris',
  placeholder: 'Föreningens namn och adress, antal lägenheter och vad ni vill ha gjort.',
  formNot: 'Vi återkommer med pris till styrelsen.',
};
const BRF_RADER = {
  stamspolning: { text: 'Kök, golvbrunnar och tvättställ i varje lägenhet. Sist de utgående stammarna.', punkter: ['995 kr/lgh ex moms', 'Vattenlåsen kontrolleras'] },
  rorinspektion: { text: 'Se skicket på stammarna innan styrelsen bestämmer något.', punkter: ['Kamera i stammarna', 'Se innan ni beslutar'] },
  avloppsjour: { text: 'Ett nummer de boende kan ringa när det stoppar.', punkter: ['Dygnet runt', 'Året runt'] },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(ALLA).map((s) => ({ sida: s }));
}

export async function generateMetadata({ params }) {
  const { sida: slug } = await params;
  const p = ALLA[slug];
  if (!p) return {};
  return { title: p.titel, description: p.besk, icons: ikoner, openGraph: { ...delning, title: p.titel, description: p.besk }, ...metadataBas };
}

export default async function RenaRorSida({ params }) {
  const { sida: slug } = await params;
  const p = ALLA[slug];
  if (!p) notFound();
  const alla = tjanstKort();
  const rader = p.rader.map((r) => ({ ...alla.find((k) => k.id === r), ...(slug === 'brf' ? BRF_RADER[r] : {}) }));
  const data = sida({
    layout: 'styrelse',
    hero: { ...p.hero, knapp: { href: '#kontakt', txt: 'Boka tid' } },
    steg: { ...(p.stegRubrik || { eyebrow: 'Så går det till', rubrik: ['Från samtal', 'till rena rör'] }), lista: p.steg },
    tjanster: { ...(p.raderRubrik || { eyebrow: 'Mer vi gör', rubrik: ['Det här', 'gör vi också'] }), kort: rader },
    varfor: { ...sida().varfor, ...(p.varforRubrik || { rubrik: slug === 'brf' ? ['Det här kan', 'styrelsen räkna med'] : ['Det här kan', 'du räkna med'] }), lead: '', punkter: (p.varfor || varforFor(slug, p)).map(([rubrik, text]) => ({ rubrik, text })) },
    nav: {
      vanster: [{ href: `${BAS}/`, txt: 'Startsida' }, { href: '#process', txt: p.stegRubrik ? p.stegRubrik.eyebrow : 'Så går det till' }],
      hoger: [{ href: '#omdomen', txt: 'Omdömen' }, slug === 'brf' ? { href: '#kontakt', txt: 'Begär pris' } : slug === 'prislista' ? { href: '#tjanster', txt: 'Tjänster' } : { href: `${BAS}/#priser`, txt: 'Priser' }],
      extra: [...(slug === 'brf' ? [] : [{ href: href('brf'), txt: 'För BRF' }]), { href: TELHREF, txt: `Ring ${TEL}` }],
    },
    fragor: {
      oppna: true,
      eyebrow: 'Vanliga frågor',
      rubrik: ['Det du undrar', 'innan du ringer'],
      kort: slug === 'brf' ? { rubrik: 'Sitter du i styrelsen?', text: `Ring ${TEL} och berätta hur många lägenheter föreningen har.` } : { rubrik: 'Akut stopp?', text: `Ring ${TEL}. Vi svarar dygnet runt.` },
      lista: p.fragor,
    },
    kontaktSektion: { ...kontaktSektion(p.ort, TJ_FORST[slug] || slug), ...(slug === 'brf' ? BRF_KONTAKT : {}), ...(p.kundtypVald ? { kundtypVald: p.kundtypVald } : {}) },
  });
  delete data.priser;
  delete data.priserForst;
  delete data.siffror;
  delete data.tejp;
  delete data.jobb;
  delete data.om;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(slug, p)) }} />
      <DemoSida data={data} />
      <BildUpload epost={kontakt.epost} />
    </>
  );
}
