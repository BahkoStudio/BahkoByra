# Beast of Ages: reglerna

YouTube-kanal. **Inte** en Bahko Byrå-kund: eget projekt, egen publik, egna regler.
Kanal-ID `UCWxSYqJuIrRX92qZTEm2XwA`. Engelskspråkig publik, svenskt konto.
**Manus, titlar och miniatyrtext skrivs på engelska.** Samtal om arbetet förs på svenska.

**Regelstopp (Mathias ja 2026-12-02, efter YouTube-rådets dom):** inga fler ändringar i den
här filen förrän tre videor har en rad för dag 28 i `publicering/uppfoljning.md`, tidigast
omkring 2027-01-08. Fram till dess publiceras och mäts det.

*Omskriven 2026-12-02 på Mathias ord ("gör om alla regler och struktur … minst 100 000
visningar per video"). Förra versionen ligger i `reference/arkiv/youtube-2026-11-27.md`.
**Den här filen vinner över allt annat:** kvistarnas README:er, skills, minnen och förslag.*

---

## 1. Målet och vad det kräver

**Målet är 100 000 visningar per video** (Mathias 2026-12-02). Det är ribban varje video
mäts mot. Ingen regel kan garantera den, och i dag är kanalen långt därifrån: en ny video
har 168 visningar i median vid dag 28 (vidIQ 2026-11-07).

**Vad vi vet om vägen dit.** Den enda nya video som kommit nära, valparna, visades 566 132
gånger som miniatyr och fick 87 123 visningar. Visade miniatyrer gånger klick förklarar
bara en del: 566 132 × 6,8 % är ungefär 38 500. Över hälften av visningarna kom alltså från
ytor där miniatyren inte räknas, och vilka de är vet vi inte förrän trafikkällorna är lästa.

| Video | Visad miniatyr | Klick | Tittad andel | Visningar |
|---|---|---|---|---|
| Dire wolf-valparna (maj) | 566 132 | 6,8 % | 34,4 % | 87 123 |
| Moa 15 facts | 40 362 | 4,8 % | 30,0 % | 7 894 |
| Dodo 15 facts | 27 731 | 4,4 % | 26,1 % | 6 139 |
| Own a Dodo | 9 117 | 2,6 % | 37,6 % | 1 343 |
| Mastodonten | 2 217 | 5,0 % | 33,9 % | 541 |
| Pungvargen | 2 230 | 3,1 % | 33,2 % | 284 |

*Studio, sedan publicering, läst 2026-12-02 (`strategi/tittarkurvor.md`).*

**Det tabellen säger.** Tittad andel är nästan lika i alla sex (26–38 %). Det som skiljer
87 000 från 284 är hur många gånger YouTube visade videon: 566 000 mot 2 000. Valparna kom
mitt i en nyhetsvåg, med riktiga foton av levande djur på miniatyren, och höll 6,8 % klick
över en halv miljon visningar. **Flaskhalsen är troligen efterfrågan och klick, inte
hantverket i mitten av videon.** Det är en hypotes tills trafikkällorna för de sex videorna
är lästa. Reglerna nedan är ordnade efter den.

**Trappan börjar på 100 000** (Mathias 2026-12-02: ingen trappa dit, en trappa därifrån).

| Steg | Ribba | Betyder |
|---|---|---|
| 1 | En video över 100 000 | Målet nått en gång |
| 2 | Tre videor i rad över 100 000 | Det är en formel, inte en lyckträff |
| 3 | En video över 250 000 | |
| 4 | En video över 500 000 | |
| 5 | En video över 1 000 000 | |

Allt under 100 000 är under målet. Talet 5 000 i avsnitt 4 är inget delmål: det är bara
gränsen för när en form är värd att göra en gång till.

---

## 2. Hårda regler (ändras aldrig utan Mathias ord)

1. **Inga påhittade fakta.** Påhittad bitkraft, hastighet, livslängd, temperatur,
   populationssiffra eller datum är oacceptabelt. Varje påstående finns i videons faktabank
   i `research/` med källa. Osäker: skriv om meningen så den inte behöver siffran.
2. **Det påhittade sägs som påhittat**, i öppningen och i beskrivningen (ett utsläpp, en
   klocka, ett slut).
3. **Publiken är vuxna män**, 84 % män, största gruppen 65+ (Studio 2026-08-24), mest USA,
   hälften på TV. Enkelt språk som går att följa med örat. Ett djur har ingen avsikt.
4. **Bara kärnämnet:** de-extinction och istidens djur. Inga vardagsfrågor, inga andra
   djurämnen. De gav 64–611 visningar och lär YouTube fel publik.
5. **Inga listor.** "15 Facts"-serien är avslutad (Mathias 2026-11-27). I alla fem mätta
   listvideor föll kurvan 5–25 enheter i ögonblicket videon sa "here are fifteen facts".
6. **Kopiera aldrig** en annans titel eller miniatyr (`reference/modellering-vs-kopiering.md`).
7. **Tidskritiska fakta slås upp live** innan paketet låses (datum, mål, "ingen har ännu").
8. **Max tre rundor manusloop.** Sedan redovisas läget och Mathias avgör.
9. **GitHub och YouTube:** inget pushas, publiceras, raderas eller ändras på kanalen utan
   Mathias ord. Videor och spellistor raderas aldrig, de görs privata.

---

## 3. Kedjan: sju steg, i den här ordningen

    Våg → Jämförelse → Paket → Grind → Manus → Video → Mätning
                                                          └→ tillbaka till Våg

### Steg 1. Vågen (finns det efterfrågan just nu?)

En video görs bara om minst ETT av de här finns:

- **En levande nyhet** om ett av våra djur (Colossal, ett fynd, en studie), högst fyra
  veckor gammal. Nyhetsankaret A0 ska vara minst 7 av 10.
- **En utliggare** hos en jämförbar kanal (under 150 000 prenumeranter, engelsk långform):
  minst fem gånger kanalens vanliga, **äldre än en vecka**, och den drar fortfarande
  visningar per timme.

Tre varningar: lita inte på pyttekanaler där 2 000 visningar blir "tio gånger", kolla att
gilla per visning inte ligger långt under en halv procent (då kan trafiken vara köpt), och
kolla format och genre innan något plockas. Titta också utanför nischen: ett format som
vinner hos grannen, flyttat till vårt djur.

Verktyg: `vidiq_outliers`, `vidiq_youtube_search`, WebSearch. Rutin: `ideer/README.md`.

### Steg 2. Jämförelsen (vad ger vinnaren som floppen inte ger?)

Sök utliggarens exakta titel. Hitta samma idé med väldigt olika resultat, helst hos samma
kanal. Läs båda manusen sida vid sida och skriv ner skillnaden i paketet. **Alltid i par:**
en flopp som läses ensam ser bra ut. Kommentarer räknas inte som bevis.
Metod och vår första jämförelse: `reference/jamforelsen-samma-titel.md`.

### Steg 3. Paketet (skrivs före manuset)

Tio titlar, tre miniatyrer, beskrivning, fäst kommentar på högst två meningar, CTA.

**Titeln**
- Högst 60 tecken. Det viktigaste ordet (djuret eller platsen) bland de första 40, för
  mobilen klipper där.
- En fråga eller ett påstående som säger emot något man trodde. Inget fackord.
- Får bara lova vad manusets första 30 sekunder börjar betala.
- Körs genom `yt-package` (längd och ordkrockar). Verktygets poäng är grov och avgör inget.

**Miniatyrerna** (tre, alltid, i Test & Compare)
- **Riktiga foton av riktiga djur när de finns.** Kanalens enda video över 50 000 hade tre
  foton av de levande valparna. AI-bild används när inget foto finns, och då säger vi det.
- Minst en med texten i **översta tredjedelen** (TV visar bara övre halvan).
- Högst fyra ord, helst tre. Texten upprepar inga ord ur titeln. En sann siffra slår ett adjektiv.
- Djuret får aldrig skära genom texten.
- Godkända stilar: **lager** (svart bakgrund, huvudet framför kanten på vit och röd text),
  **svartvit med lysande ögon** (ett rött ord, röd pil mot en liten sak), **ljus scen**
  (djuret gör något omöjligt i vår värld, gul och vit text). Ingen streckgubbe.
- Bilder görs med GPT Image 2.5 (`hf.mjs --modell sunburst`), en i taget, och granskas för
  stavning och för att djuret ser rätt ut. Rutin: `paket/README.md`.

**CTA** pekar alltid på en video i samma serie (samma djur eller samma format), och
där den populäraste (Mathias 2026-12-04). Hämtas med `vidiq_channel_videos`, gissas aldrig.
Ingen prenumerationsrad, varken i manuset eller i CTA:n.

### Steg 4. Grinden (fem frågor, alla ska vara gröna eller gula)

1. Har vi redan en video om samma sak?
2. Har någon annan nyligen gjort exakt den här?
3. Har **en eller två** jämförbara kanaler lyckats med formen? Det är beviset. Tre eller
   fler inom sex månader är en full våg: stopp.
4. Är vår titel och miniatyr våra egna, inte förlagans?
5. Är djuret känt, och betalar manuset det titeln lovar?

Loggas i `ideer/klarerade-ideer.md`.

### Steg 5. Manuset

Skrivs ur faktabanken, 1 800–2 000 ord (golvet är hårt; taket får passeras när materialet
bär). Före första ordet skrivs **ryggraden**: en mening om vilken berättelse videon är.
Varje fakta ska föra den framåt, annars stryks det.

**Första minuten (mätt, se `strategi/tittarkurvor.md`)**

| Tid | Regel | Varför |
|---|---|---|
| 0:00–0:10 | Första meningen är en scen: ett namn, ett datum, en plats. Starkaste bilden först | Alla sex videor tappar 20–30 enheter på 20 sekunder; en svag första mening gör det värre |
| Före 0:20 | **Löftet:** vad tittaren får veta sist | Valparnas löfte kom efter 0:14 och betalades med en svag första punkt: där gick 9 400 |
| 0:20–1:30 | **Stanna i scenen.** Högst en källa åt gången, aldrig tre studier i rad | Own a Dodo tappade 15 enheter på en minut när scenen byttes mot tre studier |
| Aldrig | Säg inte att videon är en lista, och hänvisa inte till tidigare videor | Se hård regel 5 |

**Riktmärken:** minst 60 % kvar vid 0:45 och minst 50 % vid 1:30. (Bäst hittills: Own a Dodo
61 % vid 0:45, mastodonten 54 % vid 1:30. Båda kurvorna bygger på under 1 400 visningar, så
talen är riktmärken och inga gränser.)

**Resten**
- **Stege:** en gåta tittaren äger, ett utlovat antal steg, "anta att det gick, då kommer
  nästa vägg", och något som planteras tidigt och betalas sent. När formen bär det: en
  **motor** med klocka och vinnare (varje del får en tid, en resultatrad och en krok).
- **Förnya löftet** runt 8:00.
- **Individ:** ett djur med namn och ett öde, helst i tittarens värld (USA, i dag).
  Tittaren får gärna rollen själv ("You're Romulus").
- **Slutet:** starkaste meningen sist, direkt före CTA:n. **Ingen sammanfattning:**
  valparnas sammanfattning tappade 4 300 tittare innan CTA:n kom.
- **Ingen prenumerationsrad någonstans i manuset** (Mathias 2026-12-04), inte i mitten
  och inte i slutet. Slutet skickar tittaren vidare till en populär video i samma serie.

Granskas med `/manusloop` (krok, klarhet, hantverk, fakta). Manusregler och listan över
alla manus: `manus/README.md`.

### Steg 6. Videon

- Mathias läser in rösten. Claude kan bygga bilden: scenbilder, rörelse, kartor, årtal,
  resultattavla, musik, färdig fil (`produktion/README.md`).
- **De första tio sekunderna ska röra sig**: starkaste bilden i bild från ruta ett, ingen
  logga, ingen titelskylt.
- Kapitel kontrolleras med `yt-chapters` så att de visas.
- Kryssa i AI-innehåll när bilderna är AI.

### Steg 7. Publicering och mätning

- **Nya videor är spontana** (Mathias 2026-12-02): inga fasta dagar och ingen utlovad takt,
  varken i reglerna eller i kanalbeskrivningen. Går tiden att välja är lördag 17:00 och
  onsdag 19:00 svensk tid de tider publiken är vaken (Studio 2026-11-07).
- **Serien:** varje video läggs i en spellista. Skräckvargen i Yellowstone är avsnitt ett i
  ramen *Could [animal] Survive One Winter in [place]?* och öppnar spellistan
  **Could They Survive Today?** Den läggs också i *De-Extinct: Bringing Back the Dire Wolf*.
- Tre miniatyrer i Test & Compare från start. Checklistan: `publicering/README.md`.

| När | Vad som läses | Vad som görs |
|---|---|---|
| Dag 2 | Visad miniatyr och klick | Bara läsa. Miniatyren byts aldrig medan Test & Compare pågår. Först när testet är avslutat, och klicket är under 4 % efter 1 000 visade miniatyrer, byts den |
| Dag 5–9 | Klick och första 30 sekunderna mot våra fem senaste | Lågt klick, normal tittartid: ny titel ELLER ny miniatyr, en sak i taget, tre dagar emellan (`publicering/ompaketering.md`) |
| Dag 7 | Tittarkurvan ur Studio, läst med `yt-retention` bredvid en annan video. Dessutom trafikkällor, nya mot återkommande tittare och klick på slutskärmen | Skriv var folk gick och vad som sades, och var tittarna kom ifrån, i `strategi/tittarkurvor.md` |
| Dag 28 | Visningar (median, aldrig snitt), klick, tittad andel | Dom mot målet 100 000 i avsnitt 1. Loggas i `publicering/uppfoljning.md` |

---

## 4. Testa eller dubbla ner

- En video över **5 000 vid dag 28** är inget mål (målet är 100 000), men formen är värd
  ett försök till. Gör **en** till i samma form och mät.
- Slår uppföljaren originalet: fortsätt tills det planar ut. Slår den inte: ett försök
  till, sedan tillbaka till att testa.
- **Högst tre videor i en form som inte nått 5 000.** Två i rad under formens baslinje
  vid dag 28, och formen pausas. Så avslutades "15 Facts".
- En uppföljare får normalt färre visningar än originalet. Det är ingen flopp i sig.
- Dire wolf som djur är inte stoppat. Det som tog slut var nyhetsvågen; en ny video
  behöver ett levande nyhetsankare och en ny form.

Bakgrund: `reference/testa-vs-dubbla-ner.md`.

---

## 5. Vem gör vad

| Uppgift | Verktyg |
|---|---|
| Hitta utliggare, läsa manus, kanalens siffror | vidIQ (ungefär 30 krediter per video) |
| Titel mot miniatyrtext | skillen `yt-package` |
| Tittarkurvan | skillen `yt-retention` |
| Kapitel | skillen `yt-chapters` |
| Granska manus | `/manusloop`, högst tre rundor |
| Döma ett beslut | `/youtube-roast` |
| Bilder och film | `hf.mjs`: GPT Image 2.5 för bild, Wan 3.0 Prime för film |
| Klick i YouTube Studio | Cowork, efter en skriven instruktion |

De fyra `yt-`skillsen är en låst, granskad kopia (2026-12-02). Den här filen vinner över dem.

---

## 6. Kvistarna

    strategi/ → ideer/ → research/ → paket/ → manus/ → produktion/ → publicering/
                                                                        └→ tillbaka till strategi/

| Kvist | Mapp | Viktigaste filen |
|---|---|---|
| Strategi och siffror | `strategi/` | `tittarkurvor.md`, `kanalen.md`, `konkurrenter.md` |
| Idéer och Grinden | `ideer/` | `README.md` (Remixloopen), `klarerade-ideer.md` |
| Faktabank per video | `research/` | `README.md`, `research-mall.md` |
| Paketet | `paket/` | `README.md` |
| Manus | `manus/` | `README.md` (regler och alla manus med status) |
| Produktion | `produktion/` | `README.md` |
| Publicering och uppföljning | `publicering/` | `README.md`, `ko.md`, `ompaketering.md`, `uppfoljning.md` |
| Källdokument | `reference/` | `jamforelsen-samma-titel.md`, `modell-era-swap.md`, `thumbnail-reglerna.md` |
| Skills och verktyg | `skills.md` | |
| Konvertering och tratt | `konvertering.md` | |

**En fil per video:** paketet överst, manuset under, i `manus/`.

---

## 7. Vad som ändrades 2026-12-02

- **Målet är 100 000 per video, och trappan börjar där** (100 000, tre i rad, 250 000,
  500 000, 1 000 000). Ingen trappa upp till målet.
- Reglerna är ordnade som en kedja i sju steg i stället för som historik.
- Nytt steg 1: ingen video utan en levande våg.
- Titelregeln (60 tecken, viktigaste ordet bland de första 40) är ny.
- "Riktiga foton när de finns" är ny, liksom mätpunkterna dag 2 och dag 7.
- Första minutens regler och riktmärkena 60 % vid 0:45 och 50 % vid 1:30 bygger på sex tittarkurvor.
- Efter YouTube-rådets dom samma dag (`OneDrive/2 Beast of Ages/YouTube-rådet/2026-12-02-regler/`):
  räkningen rättad (visade miniatyrer gånger klick förklarar bara en del av visningarna),
  flaskhalsen kallas hypotes, miniatyren byts aldrig under ett pågående test, dag 7 läser
  också trafikkällor, och filen har regelstopp.
- På Mathias ord samma dag, efter regelstoppet: nya videor är spontana (inga fasta dagar),
  och skräckvargen i Yellowstone öppnar serien *Could They Survive Today?*
- Borttaget ur filen: historiken om 464 000-videon, konkurrentresonemangen, de gamla manusen
  från 2025 och rättelserna av äldre regler. Allt står kvar i arkivkopian.
