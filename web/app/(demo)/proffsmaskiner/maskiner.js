/* PROFFSMASKINER SVERIGE AB: de fyra maskinsidorna (byggda 2026-12-28, upplagda dolda: Peter ska godkänna texterna).
   Avtalet 2026-10-06 lovar "tydliga sidor för maskinkategorierna". En sida per maskintyp, bara på kunddomänen:
   proffsmaskiner.se/<slug>/ serveras från ./kund/<slug>/page.js via web/middleware.js (kundsidor).

   FAKTA: bara det som redan står på startsidan (../page.js) och som Peter bekräftade i mejlet 2026-11-11:
   - Maskintyperna: golvsågar och kärnborrar (Håltagning), bilningshammare (Rivning), stoftavskiljare (Bygg).
     Dessutom nämns sågar, fräsar, mattstrippers, luftrenare, klingor, plast, tejp och skyddsutrustning.
   - Bäckvägen 20 i Sollentuna, leverans i Stockholm med omnejd eller hämtning.
   - Kontrollerade och servade innan varje uthyrning. Felsökning, reparation eller ersättningsmaskin.
   - Inget konto, pris innan du bokar, inga dolda avgifter, rengöringen ingår.
   - Hyr ut och är återförsäljare av maskiner, handverktyg, förbrukningsmaterial och betongbearbetning.
   - Rötter i ett företag inom bygg, rivning, sanering och håltagning.
   INTE med, eftersom Peter inte bekräftat det: modeller, märke på hyrmaskinerna, storlekar, priser,
   leveranstid, kortaste hyrestid, borrkronor. Ingen sida om Brokk-robotar.
   Bilden på sidorna är Proffsmaskiners eget foto av maskinhallen. Inga AI-bilder. */

// false = sidorna öppnas med länk men har noindex och länkas inte från startsidan (väntar på Peters ja, 2026-12-28).
// När Peter sagt ja: sätt true, lägg de fyra adresserna i sidor för proffsmaskiner.se i web/middleware.js och i llms.txt.
export const MASKINSIDOR_SYNLIGA = false;

export const MASKINSIDOR = [
  {
    slug: 'hyra-golvsag',
    kort: 'Golvsåg',
    lank: 'Hyra golvsåg',
    lankRad: 'Golvsågar för sågning i betong.',
    h1: 'Hyra golvsåg i Sollentuna',
    title: 'Hyra golvsåg i Sollentuna | Proffsmaskiner Sverige AB',
    beskrivning: 'Hyr golvsåg för sågning i betong hos Proffsmaskiner i Sollentuna. Servad före varje uthyrning, klingor på samma ställe, leverans i Stockholm med omnejd.',
    kategori: 'Håltagning',
    ingress: 'Proffsmaskiner Sverige AB hyr ut golvsågar för sågning i betong. Du hämtar sågen på Bäckvägen 20 i Sollentuna, eller så levererar vi den till arbetsplatsen i Stockholm med omnejd.',
    h2: 'Golvsågen, klingorna och resten',
    stycken: [
      'Golvsågarna hör till håltagningen hos oss, ihop med kärnborrarna. Klingorna finns på samma ställe som sågen, så du slipper åka runt efter dem.',
      'Varje golvsåg är kontrollerad och servad innan den lämnar oss. Går något sönder ute på jobbet ringer du. Då hjälper vi till med felsökning, reparation eller en ersättningsmaskin, så att projektet inte stannar.',
      'Vilken såg ska du ha? Ring och säg vad som ska sågas. Vi har själva stått på fältet, och räcker en mindre maskin för jobbet säger vi det. Även när en större hade gett oss mer betalt.',
      'Vi säljer också. Vill du köpa maskin, klingor eller annat för betongbearbetning i stället för att hyra, säg det när du hör av dig.',
    ],
    h2Steg: 'Så hyr du en golvsåg',
    h2Fragor: 'Frågor om att hyra golvsåg',
    fragor: [
      { q: 'Vad kostar det att hyra en golvsåg?', a: 'Det beror på vilken såg jobbet kräver och hur länge du behöver den. Du får ett pris innan du bokar. Rengöringen ingår, och fakturan har inga dolda avgifter.' },
      { q: 'Kan ni leverera golvsågen till arbetsplatsen?', a: 'Ja. Vi levererar i Stockholm med omnejd, eller så hämtar du den på Bäckvägen 20 i Sollentuna. Behöver du den snabbt säger du det.' },
      { q: 'Har ni klingor till golvsågen?', a: 'Ja. Klingor finns hos oss, på samma ställe som maskinerna.' },
      { q: 'Måste jag ha ett konto för att hyra?', a: 'Nej. Ring eller skriv, så får du offert eller bokning direkt.' },
    ],
  },
  {
    slug: 'hyra-karnborr',
    kort: 'Kärnborr',
    lank: 'Hyra kärnborr',
    lankRad: 'Kärnborrar för håltagning i betong.',
    h1: 'Hyra kärnborr i Sollentuna',
    title: 'Hyra kärnborr i Sollentuna | Proffsmaskiner Sverige AB',
    beskrivning: 'Hyr kärnborr för håltagning i betong hos Proffsmaskiner i Sollentuna. Servad före varje uthyrning, hämtning på Bäckvägen 20 eller leverans i Stockholm.',
    kategori: 'Håltagning',
    ingress: 'Proffsmaskiner Sverige AB hyr ut kärnborrar för håltagning i betong. Hämta kärnborren på Bäckvägen 20 i Sollentuna, eller få den levererad till arbetsplatsen i Stockholm med omnejd.',
    h2: 'Kärnborr från folk som kan håltagning',
    stycken: [
      'Proffsmaskiner har sina rötter i ett företag som arbetar med bygg, rivning, sanering och håltagning. Därför vet vi vad en kärnborr ska klara ute på en arbetsplats.',
      'Säg vad som ska borras och var när du ringer, så säger vi vilken borr jobbet kräver. Räcker en mindre säger vi det.',
      'Kärnborren är kontrollerad och servad innan den lämnar oss. Går den sönder får du hjälp med felsökning, reparation eller en ersättningsmaskin.',
      'Golvsågar hyr du på samma ställe. Klingor och annat förbrukningsmaterial finns i butiken.',
    ],
    h2Steg: 'Så hyr du en kärnborr',
    h2Fragor: 'Frågor om att hyra kärnborr',
    fragor: [
      { q: 'Vad kostar det att hyra en kärnborr?', a: 'Det beror på vilken borr jobbet kräver och hur länge du behöver den. Du får ett pris innan du bokar, och fakturan har inga dolda avgifter.' },
      { q: 'Vilken kärnborr behöver jag?', a: 'Det beror på vad du ska borra i och hur stort hålet ska bli. Ring och berätta om jobbet, så säger vi vilken borr det kräver.' },
      { q: 'Levererar ni kärnborren?', a: 'Ja, till arbetsplatsen i Stockholm med omnejd. Du kan också hämta den själv på Bäckvägen 20 i Sollentuna.' },
      { q: 'Säljer ni kärnborrar också?', a: 'Ja. Vi hyr ut, och vi är återförsäljare av maskiner och produkter för betongbearbetning.' },
    ],
  },
  {
    slug: 'hyra-bilningshammare',
    kort: 'Bilningshammare',
    lank: 'Hyra bilningshammare',
    lankRad: 'Bilningshammare för rivning.',
    h1: 'Hyra bilningshammare i Sollentuna',
    title: 'Hyra bilningshammare i Sollentuna | Proffsmaskiner Sverige AB',
    beskrivning: 'Hyr bilningshammare för rivning hos Proffsmaskiner i Sollentuna. Servad före varje uthyrning, ersättningsmaskin om den går sönder, leverans i Stockholm.',
    kategori: 'Rivning',
    ingress: 'Proffsmaskiner Sverige AB hyr ut bilningshammare för rivning. Hämta den på Bäckvägen 20 i Sollentuna, eller få den levererad till arbetsplatsen i Stockholm med omnejd.',
    h2: 'Bilningshammare och resten av rivningen',
    stycken: [
      'Bilningshammaren är en av rivningsmaskinerna hos oss. Mattstrippers hyr du här också, och luftrenare som håller dammet nere medan ni jobbar.',
      'Ska rummet stängas av först? Plast, tejp och skyddsutrustning finns på samma ställe som maskinerna.',
      'Hammaren är kontrollerad och servad innan den lämnar oss. Går den sönder mitt i rivningen ringer du, och får felsökning, reparation eller en ersättningsmaskin.',
      'Lämna tillbaka den som den är. Rengöringen ingår.',
    ],
    h2Steg: 'Så hyr du en bilningshammare',
    h2Fragor: 'Frågor om att hyra bilningshammare',
    fragor: [
      { q: 'Vad kostar det att hyra en bilningshammare?', a: 'Det beror på maskin och hyrestid. Du får ett pris innan du bokar, och fakturan har inga dolda avgifter. Rengöringen ingår.' },
      { q: 'Vad händer om bilningshammaren går sönder?', a: 'Ring oss direkt. Vi hjälper till med felsökning, reparation eller en ersättningsmaskin, så att projektet inte behöver stanna.' },
      { q: 'Hyr ni ut bilningshammare till privatpersoner?', a: 'Vi är byggda för företag och proffs, men hör av dig så säger vi vad som går.' },
      { q: 'Levererar ni bilningshammaren?', a: 'Ja. Vi levererar till arbetsplatsen i Stockholm med omnejd, eller så hämtar du på Bäckvägen 20 i Sollentuna.' },
    ],
  },
  {
    slug: 'hyra-stoftavskiljare',
    kort: 'Stoftavskiljare',
    lank: 'Hyra stoftavskiljare',
    lankRad: 'Stoftavskiljare till bygget.',
    h1: 'Hyra stoftavskiljare i Sollentuna',
    title: 'Hyra stoftavskiljare i Sollentuna | Proffsmaskiner Sverige AB',
    beskrivning: 'Hyr stoftavskiljare hos Proffsmaskiner i Sollentuna, ihop med såg eller fräs om du vill. Servad före varje uthyrning, leverans i Stockholm med omnejd.',
    kategori: 'Bygg',
    ingress: 'Proffsmaskiner Sverige AB hyr ut stoftavskiljare till bygget. Hämta den på Bäckvägen 20 i Sollentuna, eller få den levererad till arbetsplatsen i Stockholm med omnejd.',
    h2: 'Stoftavskiljare, såg och fräs från samma ställe',
    stycken: [
      'Stoftavskiljarna står bland byggmaskinerna hos oss, ihop med sågar och fräsar. Hyr dem samtidigt, så har du ett ställe att ringa.',
      'Luftrenare hyr vi också ut. Säg vad som ska göras när du ringer, så säger vi vad jobbet kräver.',
      'Varje stoftavskiljare är kontrollerad och servad innan den lämnar oss, och rengöringen ingår när du lämnar tillbaka den.',
      'Vi är även återförsäljare. Vill du köpa i stället för att hyra, säg det.',
    ],
    h2Steg: 'Så hyr du en stoftavskiljare',
    h2Fragor: 'Frågor om att hyra stoftavskiljare',
    fragor: [
      { q: 'Vad kostar det att hyra en stoftavskiljare?', a: 'Det beror på maskin och hyrestid. Du får ett pris innan du bokar, och fakturan har inga dolda avgifter.' },
      { q: 'Kan jag hyra stoftavskiljaren ihop med en såg eller fräs?', a: 'Ja. Sågar, fräsar och stoftavskiljare hyr du på samma ställe.' },
      { q: 'Hyr ni ut luftrenare också?', a: 'Ja. Luftrenare finns bland rivningsmaskinerna.' },
      { q: 'Levererar ni stoftavskiljaren?', a: 'Ja, till arbetsplatsen i Stockholm med omnejd. Du kan också hämta den på Bäckvägen 20 i Sollentuna.' },
    ],
  },
];

export const maskinsida = (slug) => MASKINSIDOR.find((m) => m.slug === slug);
