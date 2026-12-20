import DemoSida from '../_mall/DemoSida';

/* ===========================================================================
   BYGG WILLIAM — kostnadsfritt hemsideförslag från Bahko Byrå
   Lead: instagram.com/byggwilliam · Gnesta / Södermanland · HAR enkel Google Sites-sida (byggwilliam.com).

   Bärande idé: ett byggjobb från grund till tak, med samma snickare från
   första mätningen till sista listen, utan mellanhänder eller krångel.

   VERIFIERAT (byggwilliam.com + IG @byggwilliam + skärmbilder från Mathias, 2026-12-20):
   Firmanamn "Bygg William" · kontaktperson William Salenius Abring (skriver
   "William Abring" på hemsidan) · baserad i Gnesta, arbetar i hela Södermanland
   ("Vi befinner oss i hela Södermanland!", "Snickare i Södermanland") ·
   telefon 076-801 23 40 · e-post byggwilliam@gmail.com · telefontid 08.00 till 17.00 ·
   Instagram @byggwilliam (32 inlägg, 262 följare) · Facebook-sida (61551780465649) ·
   egna ord i bio och på sajten: "Allt inom bygg & totalentreprenad", "Från grund till tak",
   "snickerier med hög kvalité till rätt pris och alltid enligt kundens önskemål",
   "prisvärda tjänster, kvalité, proffsigt utförande, bra service" ·
   verifierade tjänster från byggwilliam.com: finsnickeri (renovera skåp/fönster, tillverka möbler),
   altanbygge (dold infästning, fris), golvläggning (lägga nytt och slipa gamla),
   nybyggnation och renoveringar (utbyggnad, entré, friggebod), betongjobb (gjuta platta,
   mura växthus), mindre grävjobb (elkablar, plintar, plana till tomter), kök (renovera,
   kakla över diskbänk, bygga nytt) och badrum (byta plastmatta till kakel och klinker) ·
   16 egna projektfoton från byggwilliam.com/bilder och /hem, vart och ett använt en gång ·
   3 egna Instagram-inlägg inbäddade direkt från @byggwilliam (DVYQwHpDcGZ, DQraMO-jHm6, DMVzcT2I8ra).

   INTE verifierat, och finns därför inte på sidan: org.nr, F-skatt/försäkringstext,
   antal år i branschen, antal utförda projekt, priser, ledtider, garantier eller
   riktiga kundomdömen på Google/Reco.

   FLAGGOR: formuläret går till mathias@bahkobyra.se (demonyckeln); hero-filmen
   är en genererad altanförvandling (Nano Banana 3 + Muse Video 2.0, 11,5 krediter);
   tjänsternas 3D-märken är genererade (Nano Banana 3); alla stillbilder på tjänster
   och i jobbanden samt Varför- och Kontaktfilmen kommer från Bygg Williams egna
   foton; omdömena står i exempelläge (exempel: true, inget betyg); logotypen är
   frilagd ur Instagrams profilbild och byts gärna mot originalfil vid skarp drift.
   =========================================================================== */

export const metadata = {
  title: 'Snickare i Södermanland | Bygg William',
  description:
    'Snickare och totalentreprenad i Gnesta och hela Södermanland. Altanbygge, kök, renovering, finsnickeri, betong och mindre grävjobb. Kostnadsfri offert.',
  robots: { index: false, follow: false },
};

const M = '/byggwilliam/media';

const data = {
  namn: 'Bygg William',
  tema: {
    mork: '#0D1F16',
    accent: '#1E6B3A',
    accentHover: '#16532C',
    accentText: '#165B30',
    accentLjus: '#7ED49B',
    paAccent: '#fff',
  },
  logo: {
    src: M + '/logo-byggwilliam.png',
    ljus: M + '/logo-byggwilliam-ljus.png',
    w: 700,
    h: 348,
    alt: 'Bygg William',
    topp: 'fri',
  },
  kontakt: {
    tel: '076-801 23 40',
    telHref: 'tel:+46768012340',
    epost: 'byggwilliam@gmail.com',
    adress: 'Gnesta, hela Södermanland',
    oppet: 'Telefontid 08.00 till 17.00',
    ig: 'https://www.instagram.com/byggwilliam/',
    igHandle: '@byggwilliam',
    fb: 'https://www.facebook.com/profile.php?id=61551780465649',
  },
  cta: { txt: 'Begär kostnadsfri offert', kort: 'Begär offert', lank: 'Begär offert' },
  nav: {
    vanster: [{ href: '#tjanster', txt: 'Tjänster' }, { href: '#jobb', txt: 'Våra jobb' }],
    hoger: [{ href: '#om', txt: 'Om oss' }, { href: '#fragor', txt: 'Frågor' }],
  },

  hero: {
    ort: 'Södermanland',
    tjanster: ['Snickeri', 'Totalentreprenad'],
    video: M + '/video-hero.mp4',
    videoMobil: M + '/video-hero-mobil.mp4',
    poster: M + '/poster-hero.jpg',
    posterMobil: M + '/poster-hero-mobil.jpg',
  },
  tejp: ['Altanbygge', 'Finsnickeri', 'Köksrenovering', 'Badrum', 'Golvläggning', 'Nybyggnation', 'Betongjobb', 'Södermanland'],

  tjanster: {
    eyebrow: 'Vad vi gör',
    rubrik: ['Från grund', 'till tak'],
    lead: 'Allt inom bygg och totalentreprenad i Södermanland. Samma snickare från första skissen till färdig detalj.',
    kort: [
      {
        id: 'altan',
        namn: 'Altan och utemiljö',
        bild: M + '/tjanst-altan.jpg',
        marke: M + '/marke-altan.webp',
        alt: 'Nybyggd träaltan med kryssräcke och trappa framför en röd stuga',
        text: 'Trädäck, trappor, räcken och bryggor byggda för att hålla rakt år efter år. Vi bygger gärna med fris och dold infästning när du vill ha en ren yta utan synliga skruvskallar.',
        punkter: ['Altan med dold infästning och fris', 'Trappor, kryssräcken och spaljéer', 'Bryggor och platsbyggda grindar'],
      },
      {
        id: 'renovering',
        namn: 'Renovering, kök och badrum',
        bild: M + '/tjanst-renovering.jpg',
        marke: M + '/marke-renovering.webp',
        alt: 'Ompanelad röd träfasad under pågående renovering',
        text: 'Köksrenovering, nytt kakel över diskbänken, badrum med kakel och klinker eller en uppfräschad entré och fasad. Vi håller ihop arbetet så att du slipper jaga olika hantverkare.',
        punkter: ['Renovera eller bygga nytt kök', 'Badrum med kakel och klinker', 'Fasadbyte, entré och ombyggnation'],
      },
      {
        id: 'finsnickeri',
        namn: 'Finsnickeri och golv',
        bild: M + '/tjanst-finsnickeri.jpg',
        marke: M + '/marke-finsnickeri.webp',
        alt: 'Handgjort soffbord i massiv ek med kryssben',
        text: 'Har du ett gammalt skåp eller fönster som behöver kärlek, eller en idé om en platsbyggd möbel? Vi renoverar gammalt, bygger nytt i trä, lägger nya golv och slipar befintliga.',
        punkter: ['Platsbyggda möbler och förvaring', 'Renovering av fönster och skåp', 'Golvläggning och golvslipning'],
      },
      {
        id: 'nybyggnation',
        namn: 'Nybyggnation, betong och gräv',
        bild: M + '/tjanst-nybyggnation.jpg',
        marke: M + '/marke-nybyggnation.webp',
        alt: 'Nybyggd friggebod i träpanel med vita fönster och dörr',
        text: 'Utbyggnad, friggebod, gjuten betongplatta eller murad grund till växthus. Med egen minigrävare sköter vi även mindre grävjobb för plintar, elkablar och planing av tomten.',
        punkter: ['Utbyggnation och friggebodar', 'Betongplattor och murning', 'Mindre grävjobb för plintar och kabel'],
      },
    ],
  },

  jobb: {
    eyebrow: 'Våra jobb',
    rubrik: ['Byggt på plats', 'i Södermanland'],
    lead: 'Altaner, grunder, snickerier och renoveringar från våra egna uppdrag.',
    not: 'Alla projektbilder kommer från Bygg Williams egna arbeten.',
    tid: '70s',
    rad1: [
      { src: M + '/jobb-altan-spabad.jpg', alt: 'Träaltan med kryssräcke och nedsänkt spabad', txt: 'Altan med nedsänkt spabad' },
      { src: M + '/jobb-altan-svart-racke.jpg', alt: 'Nybyggd altan med trappa och svart räcke vid gul villa', txt: 'Altan med svart räcke och trappa' },
      { src: M + '/jobb-trall-mot-berg.jpg', alt: 'Trallgolv figursågat tätt mot naturberg och röd husvägg', txt: 'Figursågad trall mot berghäll' },
      { src: M + '/jobb-altan-rod-stuga.jpg', alt: 'Altan med trappa och kryssräcke framför röd träfasad', txt: 'Altan och entrétrappa vid stuga' },
      { src: M + '/jobb-ny-brygga.jpg', alt: 'Nybyggd träbrygga som sträcker sig ut i en sjö', txt: 'Nybyggd träbrygga vid sjön' },
      { src: M + '/jobb-vit-tragrind.jpg', alt: 'Platsbyggd vit dubbelgrind i trä med kryssmönster', txt: 'Platsbyggd dubbelgrind i trä' },
    ],
    rad2: [
      { src: M + '/jobb-sanksag-trall.jpg', alt: 'Snickare som sågar trallvirke rakt med sänksåg på skena', txt: 'Raka snitt med sänksåg på plats' },
      { src: M + '/jobb-dold-infastning.jpg', alt: 'Montering av dold skruvinfästning i altantrall', txt: 'Dold infästning i trallvirket' },
      { src: M + '/jobb-regelstomme.jpg', alt: 'Färdig regelstomme i tryckimpregnerat virke för stor altan', txt: 'Stabil regelstomme under altanen' },
      { src: M + '/jobb-betongplatta.jpg', alt: 'Nygjuten betongplatta på grusbädd med minigrävare i bakgrunden', txt: 'Gjuten betongplatta för nybygge' },
      { src: M + '/jobb-murat-vaxthus.jpg', alt: 'Murad tegelgrund på betongplatta för växthus', txt: 'Murad grund till växthus' },
      { src: M + '/jobb-gravjobb.jpg', alt: 'Minigrävare som gräver på villatomt', txt: 'Mindre grävjobb på tomten' },
    ],
  },

  varfor: {
    eyebrow: 'Varför Bygg William',
    rubrik: ['Samma snickare', 'från första spiken'],
    lead: 'När samma person både ritar upp lösningen, gräver för plintarna och sätter sista listen slipper du missförstånd mellan olika hantverkare.',
    punkter: [
      { rubrik: 'Hög kvalitet till rätt pris', text: 'Du får ett tydligt upplägg och ett rakt pris innan arbetet drar igång, alltid utformat efter dina önskemål.' },
      { rubrik: 'Från grund till tak', text: 'Eftersom vi gör både gräv, betong, stomme och finsnickeri håller en och samma kontakt ihop hela bygget.' },
      { rubrik: 'Detaljerna märks efteråt', text: 'Dold infästning, figursågning mot berg och raka foder tar lite extra omsorg, och det är precis det som skiljer ett snyggt jobb från ett hastverk.' },
      { rubrik: 'Ärliga råd före affär', text: 'Räcker det att slipa ditt gamla golv eller renovera ett fönster säger vi det, i stället för att sälja på dig att riva ut allt.' },
    ],
    video: M + '/video-varfor.mp4',
    poster: M + '/poster-varfor.jpg',
    videoAlt: 'Långsam inzoomning mot en nybyggd träaltan med trappa och kryssräcke framför en röd stuga. Filmen slutar med Bygg Williams logotyp.',
  },

  om: {
    eyebrow: 'Om Bygg William',
    rubrik: ['Byggföretag i Gnesta', 'för hela Södermanland'],
    kortRad: 'Gnesta och hela Södermanland',
    stycken: [
      'Bygg William drivs av William Abring och hjälper husägare i hela Södermanland med allt inom bygg, snickeri och totalentreprenad.',
      'Målet är enkelt: att du som anlitar oss ska mötas av trevligt bemötande, bra utförda jobb och snabb service, oavsett om det handlar om en platsbyggd möbel, en ny altan eller en hel renovering.',
    ],
    bevis: [
      { ord: 'Grund till tak', text: 'gräv, betong, stomme och finsnickeri' },
      { ord: 'Hela Södermanland', text: 'utgår från Gnesta och tar jobb i länet' },
      { ord: 'Direktkontakt', text: 'du pratar direkt med den som bygger' },
    ],
  },

  steg: {
    eyebrow: 'Så går det till',
    rubrik: ['Från idé till', 'färdigt bygge'],
    lead: 'Enkelt upplägg utan krångel. Du vet vad som händer i varje steg.',
    lista: [
      { namn: 'Hör av dig', text: 'Ring på telefontid 08.00 till 17.00 eller skicka en förfrågan här på sidan och berätta vad du vill bygga.' },
      { namn: 'Genomgång på plats', text: 'Vi tittar på förutsättningarna tillsammans, mäter och går igenom dina önskemål och materialval.' },
      { namn: 'Tydlig offert', text: 'Du får ett rakt förslag på upplägg, vad som ingår och vad jobbet kostar innan vi bokar start.' },
      { namn: 'Vi bygger', text: 'Noggrant utfört arbete från grund till färdig detalj, med löpande avstämning längs vägen.' },
      { namn: 'Färdigt att använda', text: 'Vi går igenom det färdiga resultatet tillsammans och ser till att du är helt nöjd.' },
    ],
  },

  omdomen: {
    eyebrow: 'Omdömen',
    rubrik: ['Så ser omdömen', 'ut på sidan'],
    lista: [
      {
        namn: 'Exempel, altanbygge',
        kalla: 'Gnesta',
        exempel: true,
        text: 'Här hamnar era riktiga kundomdömen från Google eller mejl när ni vill visa vad tidigare kunder tycker om era altaner och snickerier.',
      },
      {
        namn: 'Exempel, köksrenovering',
        kalla: 'Södermanland',
        exempel: true,
        text: 'Kunder som funderar på att renovera kök eller badrum läser nästan alltid omdömen först. Tre korta, äkta röster gör stor skillnad.',
      },
      {
        namn: 'Exempel, utbyggnation',
        kalla: 'Södermanland',
        exempel: true,
        text: 'Byts enkelt ut mot riktiga citat från nöjda kunder så fort ni har samlat in eller skickat dem till oss.',
      },
    ],
    not: 'Exempel som byts mot era riktiga omdömen.',
  },

  instagram: {
    eyebrow: 'Instagram',
    rubrik: ['Följ projekten', 'på riktigt'],
    lead: 'De senaste jobben direkt från vårt flöde på Instagram.',
    bio: 'Snickare · Allt inom bygg & totalentreprenad · Södermanland',
    koder: ['DVYQwHpDcGZ', 'DQraMO-jHm6', 'DMVzcT2I8ra'],
  },

  fragor: {
    eyebrow: 'Vanliga frågor',
    rubrik: ['Det du undrar', 'innan vi börjar'],
    lead: 'Korta svar på det husägare oftast frågar om.',
    kort: { rubrik: 'Har du ett projekt på gång?', text: 'Ring på 076-801 23 40 mellan 08.00 och 17.00, eller skicka några rader så återkommer vi.' },
    lista: [
      { q: 'Var i landet tar ni uppdrag?', a: 'Vi utgår från Gnesta och jobbar i hela Södermanland. Hör av dig med var huset ligger så tar vi det därifrån.' },
      { q: 'Vad kostar det att få en offert?', a: 'Ingenting. Berätta vad du vill ha gjort så går vi igenom jobbet och återkommer med en tydlig offert.' },
      { q: 'Kan ni ta hand om hela projektet med totalentreprenad?', a: 'Ja. Vi utför både snickeri, renovering, mindre grävjobb och betong, och håller ihop totalentreprenaden så att du bara behöver en kontakt.' },
      { q: 'Bygger ni altaner med dold infästning och fris?', a: 'Ja, absolut. Dold infästning ger en ren yta utan synliga skruvskallar, och en fris ramar in altanen snyggt runt kanterna.' },
      { q: 'Renoverar ni både kök och badrum?', a: 'Ja. Vi renoverar befintliga kök, kaklar över diskbänk eller bygger nytt, och hjälper även till när du vill förnya badrummet med kakel och klinker.' },
      { q: 'Gör ni mindre jobb också, som golv eller platsbyggda möbler?', a: 'Ja. Vi både lägger nya golv och slipar gamla, renoverar gamla fönster och skåp och bygger måttanpassade möbler efter dina idéer.' },
    ],
  },

  kontaktSektion: {
    eyebrow: 'Kontakt',
    rubrik: ['Berätta om ditt projekt,', 'vi hör av oss'],
    lead: 'Ring på telefontid 08.00 till 17.00 eller skriv några rader här. Ju tydligare du beskriver jobbet, desto snabbare kan vi ge dig ett bra svar.',
    checkar: ['Kostnadsfri genomgång och offert', 'Snickare i hela Södermanland', 'Direktkontakt med William'],
    video: M + '/video-kontakt.mp4',
    poster: M + '/poster-kontakt.jpg',
    formRubrik: 'Skicka en förfrågan',
    placeholder: 'Berätta vad du vill bygga eller renovera, var i Södermanland huset ligger och ungefär när du vill dra igång',
    formNot: 'Beskriv gärna jobbet kort så kan vi ge ett vettigt svar direkt när vi hör av oss.',
  },

  popup: {
    rubrik: 'Planerar du altan eller renovering?',
    text: 'Skicka en kort beskrivning av ditt projekt så återkommer vi med förslag och offert utan kostnad.',
  },

  footer: {
    text: 'Allt inom bygg, snickeri och totalentreprenad i Gnesta och hela Södermanland. Från grund till tak.',
  },

  modal: {
    rubrik: 'Så här kan Bygg William se ut på nätet',
    text: 'Det här är ett kostnadsfritt förslag byggt på det du själv visar på byggwilliam.com och Instagram, med dina egna projektfoton. Formuläret på provsidan skickar ännu inte till din inkorg. Vill du gå igenom förslaget tillsammans? Boka ett kostnadsfritt 15 minuters samtal med Mathias.',
  },
};

export default function ByggWilliamDemo() {
  return <DemoSida data={data} />;
}
