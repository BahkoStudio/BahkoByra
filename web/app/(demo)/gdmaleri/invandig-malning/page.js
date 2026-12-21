import DemoSida from '../../_mall/DemoSida';
import { M, tema, logo, kontakt, cta, formular, bokning, kundtyp, formNot, epostNamn, footerTjanster, footerBild, footerLankar, footerOrter, menyExtra, navUndersida, hero, varfor, om, steg, instagramBas, RECO, SKV_ROT, samarbeten, tjanstSchema, GOOGLE_BETYG, GOOGLE_OMDOMEN, skapadAv, BAND, sidaMeta, SeoSkript } from '../_gd';

/* ===========================================================================
   GD MÅLERI STHLM AB — tjänstesida INVÄNDIG MÅLNING (/gdmaleri/invandig-malning/), 2026-10-08.
   Samma mall, tema, logotyp, filmer och kontakt som huvudsidan (gemensamt i ../_gd.js).
   Struktur efter förebilden marlonshantverksgrupp.se/invandigt-maleri/, ingen text kopierad.

   VERIFIERAT (2026-10-08), utöver huvudsidans VERIFIERAT-block:
   gdmaleri.se: invändig målning, tapetsering, bredspackling & tapetborttagning,
   takmålning (= INNERTAK), snickerier & fönstermålning, dörrmålning; "spackling,
   slipning och grundmålning", "hjälpa till med färgval och designförslag",
   "lägenhet, villa, kontorslokal eller trapphus".
   Reco, femmor från verifierade kunder, ordagrant (kortade med …): Nils F
   2024-09-22 (innertak med sprickor i 20-talslägenhet), Elin Linnea G 2024-09-09
   (flera våningar, många färgval), Pia T 2025-11-11 (lägenhetens väggar).
   Ytor ur Reco: lägenhet 80 kvm (Anneli N, verifierad), radhus 125 kvm invändigt
   (Oskar Matteus E, verifierad). IG DeNI1zEkcpW: "180 kvm Tak/Vägg målning samt
   microlituppsättning och snobbkant" (Södertälje).
   Skatteverket (hämtat 2026-10-08): "måla golv, tak, väggar, fönster och element",
   "måla eller lacka dörrar", "tapetsera" ger rotavdrag; bara arbetskostnaden.

   INTE verifierat, och finns därför inte på sidan: priser per kvm, ledtider,
   färgmärken utöver Flügger, antal rum/projekt.

   NYA BILDER (2026-10-09, Ghandi via Mathias: senaste jobbfotona från IG):
   invandig-sodertalje-1/-2.webp är bild 2 och 3 ur senaste inlägget DeNI1zEkcpW
   (publicerat 2026-10-07, Södertälje), ordagrant: "180 kvm Tak/Vägg målning samt
   microlituppsättning och snobbkant". Bild 1 har inbränd text och används inte.
   Beskurna 4:3, först i övre bandet.
   NYA BILDER (2026-10-18, daglig IG-koll): inlägget DeoISssEUS9 (publicerat 2026-10-18,
   platstagg Stockholm), ordagrant: "Från flagande tak och sättningar till fräscha och
   fina tak..Det blir alltid snyggt och fräsch med armeringsduk och special spackel".
   Fyra bilder med inbränd text Före/Före/Efter/Efter. invandig-tak-fore-efter.webp är
   SAMMANSATT: övre halvan bild 1 (före, sprucket innertak), nedre halvan bild 4 (efter);
   bildtexten säger att det är två foton. invandig-tak-efter.webp = bild 3 (efter).
   Ingen yta eller ort utöver platstaggen, så ingen står på sidan. Lagt i jobb.utvalda.
   NYA BILDER (2026-11-02, daglig IG-koll): inlägget DfMZ0jGkSyx (publicerat 2026-11-01,
   platstagg Östermalm), ordagrant: "Väggar Tak Golvlister karmar Golvslipning Furugolv
   från gammalt till nytt". Samma lägenhet som golvjobbet på golv/ (klart 2026-10-24).
   invandig-ostermalm-1/-2/-3.webp = bild 4, 2 och 1 ur inlägget, beskurna 4:3, först i
   övre bandet. Ingen yta i inlägget, så ingen står på sidan.
   NYA BILDER (2026-11-04, daglig IG-koll): inlägget DfS6foSEcmT (publicerat 2026-11-03,
   ingen platstagg), ordagrant: "Hotell Projekt 6 rum Grundmålade..Fortsättning Följer".
   Pågående jobb: panelväggar och dörrar grundmålade. invandig-hotell-1/-2/-3.webp =
   bild 1, 2 och 11 ur inlägget, beskurna 4:3, först i övre bandet. Ingen ort, så ingen står.
   NYA BILDER (2026-11-06, daglig IG-koll): inlägget DfY1r9VAmW4 (publicerat 2026-11-06,
   ingen platstagg), ordagrant: "Hotell projekt..Nu kör vi boys👍". Fortsättning på samma
   hotelljobb. invandig-hotell-4/-5.webp = bild 1 och 2 ur inlägget, beskurna 4:3, först i
   övre bandet. Ingen ort, så ingen står.
   NYA BILDER (2026-11-07, daglig IG-koll): inlägget DfalV-RERKA (publicerat 2026-11-06,
   platstagg Stockholm), ordagrant: "Hotell projekt alla rum Kompletterade och fogade..Nästa
   steg slipning sen ifyllning av kompletteringar". Samma hotelljobb, 15 bilder.
   invandig-hotell-6/-7/-8.webp = bild 3, 8 och 9 ur inlägget, beskurna 4:3, först i övre bandet.
   NYA BILDER (2026-12-21, Instagram DhKYTB_kZkb, ca 2026-12-20, platstagg Bromma): ordagrant
   "Nya projekt klara denna gång fick denna lägenhet en riktig uppfräschning i Bromma.
   Golvslipning/Golvläggning Väggar Tak Dörrkarmar Golvlister Garderob Fönster foder", 7 bilder
   (barn DhKX...), bara efterbilder. invandig-bromma-1/-2/-3.webp = bild 1, 2 och 7, beskurna 4:3,
   först i övre bandet.
   NYA BILDER (2026-12-10, Ghandi via WhatsApp 2026-12-08, 15 foton + 10 filmer): samma
   hotelljobb, nu färdigmålat (panelväggar, dörrar, stuckatur; bågfönster mot vattnet).
   invandig-hotell-9..16.webp = foto 1, 3, 4, 7, 8, 9, 14, 15 (filordning), beskurna 4:3,
   först i övre bandet. video-hotell-vaggar.mp4 (17 s, tyst, 4:3, poster-hotell-vaggar.jpg) =
   film 23.46.12 (0–9 s), 23.46.14 (6–15 s) och 23.46.15 (2–9 s), de enda i 576×1024, tonade
   ihop och 1,4× snabbare. Ligger på tjänstekortet Väggar (mallfältet tjanster.kort[].video):
   Ghandi 2026-12-11 "Byt på denna" (skärmbild på Väggar-kortet), "Hotellet", "Videona".
   Fanns 2026-12-10 först i utvalda som 3:4 (video-hotell-klart.mp4), flyttad hit; utvalda är
   tillbaka till innertaksjobbet. De sju andra filmerna är 352×624 efter WhatsApp, oanvända.
   Fem foton valdes bort (plast för fönster, öppna takluckor, byggröra). Ingen text eller
   ort följde med, så ingen står. Parketten nämns inte: inte belagt att GD lade den.
   FLAGGOR: alla bilder är GD:s egna foton (samma som huvudsidan). Omdömena här
   är fasta (inte levande), så att de handlar om invändig målning.
   GOOGLE (2026-10-09, se ../_gd.js GOOGLE_OMDOMEN): betygsbrickan 4,8 av 5 (18)
   och tre Google-kort utan stjärnor: Viktor E (tre rum, tapeter och tak),
   Matteus E (radhus 125 kvm invändigt, kortat av Google) och Maja B.
   OPTIMERING: egen titel och beskrivning, JSON-LD Service → HousePainter
   (@id gdmaleri.se/#business), inget betygsschema, noindex tills flytten.
   =========================================================================== */

export const metadata = {
  ...sidaMeta({
    title: 'Invändig målning i Stockholm | GD Måleri',
    description:
      'Invändig målning i Stockholm: väggar, innertak, tapetsering, bredspackling, dörrar och snickerier. Kostnadsfri offert, ROT på fakturan och 4,9 av 5 på Reco.',
    sokvag: '/malning-invandigt/',
  }),
  robots: { index: false, follow: false },
};

const schema = tjanstSchema({
  namn: 'Invändig målning i Stockholm',
  typ: 'Invändig målning',
  beskrivning: 'Målning av väggar och innertak, tapetsering, bredspackling och tapetborttagning, och målning av dörrar och snickerier i Stockholm. ROT dras direkt på fakturan.',
});

const data = {
  namn: 'GD Måleri Sthlm AB',
  tema,
  logo,
  kontakt,
  cta,
  formular,
  bokning,
  nav: { ...navUndersida, extra: menyExtra('/gdmaleri/invandig-malning/') },

  hero: { ...hero, rubrik: { fraga: 'Målare inomhus i Stockholm', svar: 'Invändig målning & Tapet.' }, ingress: 'GD Måleri spacklar, tapetserar och målar väggar, tak och snickerier inomhus i hela Stockholm.' },
  tejp: ['Väggar', 'Innertak', 'Tapetsering', 'Bredspackling', 'Tapetborttagning', 'Dörrar och lister', '4,9 av 5 på Reco', 'ROT direkt på fakturan'],

  tjanster: {
    eyebrow: 'Invändig målning',
    rubrik: ['Väggar, tak och', 'allt förarbete'],
    lead: 'Från en lägenhet på 80 kvm till ett radhus på 125 kvm. Vi spacklar, slipar och grundar själva, och golv och möbler täcks innan vi börjar.',
    lattKort: true,
    kort: [
      { id: 'vaggar', namn: 'Väggar', video: `${M}/video-hotell-vaggar.mp4`, bild: `${M}/poster-hotell-vaggar.jpg`, alt: 'Film: färdigmålade panelväggar i ett hotellrum, ljusgrå med fyllningsfält, och svarta bågfönster', text: 'Ett rum eller hela hemmet, i kulören du väljer.', punkter: ['Spackling och slipning', 'Hjälp med färgval', 'Golv och möbler täcks'], ritning: (<><path d="M30 26h140v72H30z" /><path d="M30 26l22 16h96l22-16" /><path d="M52 42v56M148 42v56" /><path d="M84 60h32v24H84z" /></>) },
      { id: 'innertak', namn: 'Innertak', bild: `${M}/tjanst-invandig.jpg`, alt: 'Rum med mörkblått målat tak, ljusa väggar och vitt fönster', text: 'Sprickor lagas och taket målas jämnt.', punkter: ['Sprickor lagas', 'Spackling och grundmålning', 'Kulört eller vitt'], ritning: (<><path d="M20 30h160" /><path d="M20 30l30 24h100l30-24" /><path d="M50 54v46M150 54v46" /><path d="M70 40l10 6M110 38l-6 8" /></>) },
      { id: 'tapet', namn: 'Tapet och bredspackling', bild: `${M}/tjanst-tapet.jpg`, alt: 'Nyuppsatt mönstrad tapet runt en dörr', text: 'Gammal tapet bort, väggen slät, ny tapet eller färg upp.', punkter: ['Tapetborttagning', 'Bredspackling', 'Tapetsering'], ritning: (<><path d="M40 16h50v88H40zM90 16h50v88H90z" /><path d="M140 16h20v88h-20" /><path d="M56 40l10 10M106 60l10 10M56 80l10 10" /></>) },
      { id: 'snickerier', namn: 'Dörrar och snickerier', bild: `${M}/tjanst-snickerier.jpg`, alt: 'Spegeldörr målad i mörkgrönt i en ljus lägenhet', text: 'Dörrar, foder och lister skrapas, slipas och målas.', punkter: ['Dörrmålning', 'Foder och lister', 'Fönster inifrån'], ritning: (<><path d="M54 16h92v88H54z" /><path d="M66 28h68v30H66zM66 68h68v26H66z" /><path d="M136 62h4" /></>) },
    ],
  },

  jobb: {
    eyebrow: 'Våra jobb',
    rubrik: ['Rum vi har', 'målat om'],
    lead: 'Hallar, vardagsrum, tak och trappor. Alla bilder är från våra egna projekt.',
    not: 'Fler jobb, med ort och yta, finns på vårt Instagram.',
    tid: '70s',
    // Utvalda (mallfältet jobb.utvalda): senaste innertaksjobbet, se NYA BILDER 2026-10-18 ovan. Hotellfilmen ligger på Väggar-kortet.
    utvalda: [
      { src: `${M}/invandig-tak-fore-efter.webp`, w: 900, h: 1200, etikett: 'Före och efter', txt: 'Flagnande innertak med sprickor, lagat med armeringsduk och specialspackel. Två foton: före överst, efter nederst.', alt: 'Sammansatt före/efter-bild av ett innertak: övre halvan visar ett flagnande, sprucket tak runt en rund taklampa, nedre halvan ett slätt, nymålat vitt tak med taklampa ovanför ett fönster', lank: { href: 'https://www.instagram.com/p/DeoISssEUS9/', txt: 'Se jobbet på Instagram' } },
      { src: `${M}/invandig-tak-efter.webp`, w: 900, h: 1200, etikett: 'Efter', txt: 'Slätt och nymålat tak, klart i oktober 2026.', alt: 'Ljust rum med slätt, nymålat vitt innertak, taklampa, bokhylla och trägolv efter jobbet', lank: { href: 'https://www.instagram.com/p/DeoISssEUS9/', txt: 'Se jobbet på Instagram' } },
    ],
    rad1: [
      { src: `${M}/invandig-bromma-1.webp`, alt: 'Nyrenoverat rum i Bromma med ljust fiskbensgolv, målade grå väggar och vitt tak', txt: 'Bromma: lägenhet uppfräschad' },
      { src: `${M}/invandig-bromma-2.webp`, alt: 'Rum med slipat fiskbensgolv, nymålade väggar och vita golvlister fram mot fönstret', txt: 'Bromma: golvslipning och väggar' },
      { src: `${M}/invandig-bromma-3.webp`, alt: 'Sovrum med nytt ljust trägolv, målade väggar och tak och en garderob med spegeldörr', txt: 'Bromma: garderob, karmar och lister' },
      { src: `${M}/invandig-hotell-12.webp`, alt: 'Färdigmålat hotellrum med ljusgrå panelväggar, ett bågfönster och en glasad balkongdörr mot vattnet', txt: 'Hotellprojekt: klart' },
      { src: `${M}/invandig-hotell-13.webp`, alt: 'Lång panelvägg med fyllningsfält i två gråtoner, målad, med bågfönster i rummets bortre ände', txt: 'Hotellprojekt: panelväggar färdigmålade' },
      { src: `${M}/invandig-hotell-16.webp`, alt: 'Hotellrum med målade paneler, svart glasdörr och bågfönster med radiatorgaller under', txt: 'Hotellprojekt: klart' },
      { src: `${M}/invandig-hotell-10.webp`, alt: 'Målad skjutdörr med fyllningar bredvid panelvägg, vit stuckatur längs taket', txt: 'Hotellprojekt: dörrar och paneler' },
      { src: `${M}/invandig-hotell-9.webp`, alt: 'Rum med färdigmålade panelväggar i varmgrått och vit taklist', txt: 'Hotellprojekt: färdigmålat rum' },
      { src: `${M}/invandig-hotell-11.webp`, alt: 'Hörn med målad panel och bågfönster, väggen i två kulörer ovanför och under listen', txt: 'Hotellprojekt: två kulörer' },
      { src: `${M}/invandig-hotell-15.webp`, alt: 'Färdigmålade paneler med fyllningsfält runt en glasad bågdörr', txt: 'Hotellprojekt: paneler runt dörren' },
      { src: `${M}/invandig-hotell-14.webp`, alt: 'Bågfönster mot vattnet och målad panelvägg i ett hotellrum', txt: 'Hotellprojekt: färdigmålat' },
      { src: `${M}/invandig-hotell-6.webp`, alt: 'Panelvägg med fyllningsfält i ett hotellrum, kompletterad och fogad, inplastat rundbågefönster i hörnet', txt: 'Hotellprojekt: alla rum kompletterade och fogade' },
      { src: `${M}/invandig-hotell-7.webp`, alt: 'Höga panelade väggar och dörr i ett hotellrum med spacklade och fogade skarvar, skyddspapp på golvet', txt: 'Hotellprojekt: paneler fogade' },
      { src: `${M}/invandig-hotell-8.webp`, alt: 'Fyllningsdörr i hotellrum med nyspacklade lagningar på väggen bredvid, inför slipning', txt: 'Hotellprojekt: nästa steg slipning' },
      { src: `${M}/invandig-hotell-4.webp`, alt: 'Hotellkorridor med vita pelare, färgburkar och dammsugare på golvet under pågående målning', txt: 'Hotellprojekt: korridor under arbete' },
      { src: `${M}/invandig-hotell-5.webp`, alt: 'Rum med uppsatt dammspärr och TEBO-zipp, arbetsbänk och spruta framför en vit pelare', txt: 'Hotellprojekt: dammspärr uppsatt' },
      { src: `${M}/invandig-hotell-1.webp`, alt: 'Hotellrum med grundmålade panelväggar och fyllningsfält, skyddspapp på golvet', txt: 'Hotellprojekt, 6 rum: panelväggar grundmålade' },
      { src: `${M}/invandig-hotell-2.webp`, alt: 'Grundmålad vit spegeldörr och panelade väggar i ett hotellrum under arbete', txt: 'Hotellprojekt: dörrar och paneler' },
      { src: `${M}/invandig-hotell-3.webp`, alt: 'Lång panelvägg med fyllningar och stuckatur i taket, grundmålad, med arbetslampa i rummet', txt: 'Hotellprojekt: fortsättning följer' },
      { src: `${M}/invandig-ostermalm-1.webp`, alt: 'Nymålat rum med ljusa väggar och vita snickerier, balkongdörrar och slipat trägolv, i en lägenhet på Östermalm', txt: 'Östermalm: väggar och snickerier' },
      { src: `${M}/invandig-ostermalm-2.webp`, alt: 'Ljus hall med nymålade väggar och vita listor, en glasad vit dörr och slipat trägolv, på Östermalm', txt: 'Östermalm: väggar, lister, karmar' },
      { src: `${M}/invandig-ostermalm-3.webp`, alt: 'Nymålat vitt innertak med spotlights ovanför ljusa väggar och en radiator, i en lägenhet på Östermalm', txt: 'Östermalm: tak och väggar' },
      { src: `${M}/invandig-sodertalje-1.webp`, alt: 'Nymålat rum med ljusa väggar, vit taklist och skrivbord vid fönstret i Södertälje', txt: 'Södertälje: tak och väggar, 180 kvm' },
      { src: `${M}/invandig-sodertalje-2.webp`, alt: 'Nymålat vitt tak med taklampa och bred taklist mot ljusgrå väggar, en öppen dörr med glasrutor, i Södertälje', txt: 'Södertälje: nymålat tak' },
      { src: `${M}/jobb-sekelskifte.jpg`, alt: 'Ljust rum med två höga spröjsade fönster och radiatorer', txt: 'Rum målat i ljust' },
      { src: `${M}/jobb-gul-hall.jpg`, alt: 'Hall i varmgul kulör med vita snickerier och balkongdörr', txt: 'Hall målad i gult' },
      { src: `${M}/jobb-bla-tak.jpg`, alt: 'Ljusblått målat tak med spotlightskena och bokhylla', txt: 'Tak målat ljusblått' },
      { src: `${M}/jobb-panelvagg.jpg`, alt: 'Vitmålad bröstpanel under en ljusgrön vägg', txt: 'Bröstpanel målad vit' },
      { src: `${M}/jobb-trapphus.jpg`, alt: 'Trappa i ett hem med mörkrosa nederdel och ljus vägg ovanför', txt: 'Trappa målad i två kulörer' },
      { src: `${M}/jobb-spackel-tak.jpg`, alt: 'Målare i vit t-shirt spacklar ett innertak', txt: 'Innertak spacklas' },
      BAND.spacklingFonster,
      BAND.golvRumEfter,
      { src: `${M}/jobb-bredspackling.jpg`, alt: 'Vägg under bredspackling, golvet täckt med papper', txt: 'Vägg bredspacklas före målning' },
    ],
    rad2: [
      { src: `${M}/jobb-fonster-maskerade.jpg`, alt: 'Spröjsade fönster maskerade med blå tejp inför målning', txt: 'Fönster maskade före målning' },
      { src: `${M}/jobb-rod-fonster.jpg`, alt: 'Vitmålat spröjsat fönster i en röd träfasad', txt: 'Fönster målade vita' },
      { src: `${M}/jobb-fonsterbleck.jpg`, alt: 'Närbild på vitmålad fönsterbåge och svart fönsterbleck mot panel', txt: 'Fönsterbåge målad' },
      { src: `${M}/tjanst-fasad.jpg`, alt: 'Nymålad laxrosa panelfasad med vitt burspråksfönster och svart stuprör', txt: 'Panelfasad målad' },
      { src: `${M}/jobb-terrass.jpg`, alt: 'Nymålad laxrosa fasad och vit dörr vid en trädäcksaltan', txt: 'Fasad och dörr målade' },
      { src: `${M}/jobb-rod-timmer.jpg`, alt: 'Närbild på en rödmålad timmervägg med vit knutbräda och altanräcke', txt: 'Timmervägg målad i rött' },
    ],
  },

  varfor,
  om,
  steg,

  omdomen: {
    eyebrow: 'Omdömen',
    rubrik: ['Kunderna om', 'jobben inomhus'],
    betyg: GOOGLE_BETYG,
    lista: [
      { namn: 'Nils F', kalla: 'Verifierad kund · Reco', text: 'Vi anlitade GD Måleri för att åtgärda taket i vår 20-talslägenhet, som hade stora sprickor på flera ställen. Vi fick dem rekommenderade av en granne och förstår verkligen varför. Vi är otroligt nöjda med resultatet! … När vissa områden behövde en andra omgång, kom de snabbt tillbaka och fixade det utan problem.' },
      { namn: 'Elin Linnea G', kalla: 'Verifierad kund · Reco', text: 'Större målning på flera våningar hos oss, med många olika färgval etc. Det hanterade de jättebra. Bra dialoger innan och under, lätta att få tag på och bra att resonera med. … Blev jättefint hemma - rekommenderar!' },
      { namn: 'Pia T', kalla: 'Verifierad kund · Reco', text: 'Väggarna i min lägenhet blev fint målade precis med den färg som jag önskade. Likaså gick det snabbt! Bra kommunikation o bästa samarbete. Tack - jag är så nöjd!' },
      GOOGLE_OMDOMEN.viktor,
      GOOGLE_OMDOMEN.matteus,
      GOOGLE_OMDOMEN.maja,
    ],
    not: 'Från Google (4,8 av 5, 20 recensioner) och Reco.se, där kundrelationen kontrolleras. Ordagrant, hämtade 2026-10-09, antalet 2026-12-14; tre av dem kortade där det står …',
    lank: RECO,
  },

  instagram: { ...instagramBas, koder: ['DeoISssEUS9', 'DeNI1zEkcpW', 'Dd-zVd3ggOI'] },

  fragor: {
    oppna: true,
    eyebrow: 'Vanliga frågor om invändig målning',
    rubrik: ['Det ni brukar', 'fråga först'],
    lead: 'Pengar och risk först, det praktiska sedan.',
    kort: { rubrik: 'Hittar du inte svaret?', text: 'Ring och berätta om rummen, så svarar vi på just ditt hem.' },
    lista: [
      { q: 'Vad kostar det att måla om inne?', a: 'Det beror på ytan, skicket och vad som ska göras. Därför börjar vi med en offert, och den är kostnadsfri. Offerten tar med material, arbete, förarbete som spackling och slipning, städning och bortforsling.' },
      { q: 'Får jag ROT-avdrag?', a: <>Ja, på arbetskostnaden. Skatteverket räknar att måla väggar, tak, dörrar och fönster och att tapetsera som rotarbete. Vi drar av det direkt på fakturan. Avdraget är 30 procent av arbetskostnaden, högst 50 000 kronor per person och år (rot och rut tillsammans högst 75 000 kronor). Material ger inget avdrag. Bor du i bostadsrätt gäller det arbete inne i lägenheten. Källa: <a href={SKV_ROT} target="_blank" rel="noopener">Skatteverket, Ger arbetet rätt till rotavdrag?</a></> },
      { q: 'Hur skyddar ni hemmet?', a: 'Allt som inte ska målas täcks med plast eller papper, och vi skyddar möbler och golv innan vi börjar.' },
      { q: 'Hjälper ni till med färgval?', a: 'Ja. Vi hjälper till med färgval och kulörer, och färgen är Flügger. Miljövänliga alternativ finns.' },
      { q: 'När betalar jag?', a: 'Du får fakturan när arbetet är klart, ingen förskottsbetalning.' },
      { q: 'Har ni garanti?', a: 'Ja, ett år på måleriarbetet. Behöver något åtgärdas under den tiden gör vi det utan extra kostnad.' },
      { q: 'Målar ni kontor också?', a: 'Ja. Vi målar hemma hos privatpersoner och åt företag, från lägenheter och villor till kontorslokaler.' },
      { q: 'Var arbetar ni?', a: <>I hela Stockholm. Under 2026 har vi bland annat målat tak och väggar på 180 kvm i Södertälje, läs mer om <a href="/gdmaleri/malare-sodertalje/">målare i Södertälje</a>.</> },
    ],
  },

  kontaktSektion: {
    eyebrow: 'Kontakt',
    rubrik: ['Begär en offert,', 'den kostar ingenting'],
    lead: 'Ring, eller skriv några rader om rummen. Du får en kostnadsfri offert där allt ingår, från förarbete till bortforsling.',
    checkar: ['Svar inom 24 timmar', 'Kostnadsfri offert, allt inräknat', 'ROT dras direkt på fakturan'],
    video: `${M}/video-kontakt.mp4`,
    poster: `${M}/poster-kontakt.jpg`,
    formRubrik: 'Berätta kort om jobbet',
    placeholder: 'Vilka rum, väggar, tak eller tapet, ungefärlig yta, och var i Stockholm',
    kundtyp,
    formNot,
    epostNamn,
    formNotBock: true,
  },

  popup: {
    rubrik: 'Dags att måla om?',
    text: 'Berätta vilka rum det gäller så får du en offert som inte kostar något. ROT dras direkt på fakturan.',
  },

  footer: {
    text: 'Invändig målning i Stockholm: väggar, innertak, tapetsering, bredspackling, dörrar och snickerier. Kostnadsfri offert och slutbesiktning innan fakturan.',
    tjanster: footerTjanster,
    bild: footerBild, // Stockholms siluett i skymning, se _gd.js
    lankar: footerLankar, // Integritet och Cookieinställningar, se _gd.js
    orter: footerOrter, // Där vi jobbar: ortssidorna, se _gd.js
  },

  // KUND, inte förslag (Mathias 2026-10-09): ingen demo-knapp, ingen Bahko-modal, ingen byråtext i footern.
  kund: true,
  skapadAv,
  samarbeten,
};

export default function GdMaleriInvandig() {
  return (
    <>
      <SeoSkript schema={schema} fragor={data.fragor.lista} smulor={[{ namn: 'GD Måleri', url: 'https://gdmaleri.se/' }, { namn: 'Invändig målning i Stockholm', url: 'https://gdmaleri.se/malning-invandigt/' }]} />
      <DemoSida data={data} />
    </>
  );
}
