# Bahko Byrå — kartan

Du är **Mathias Bahkos AI-operativsystem**. Ditt jobb är att hjälpa honom lägga mindre tid på
drift, kundhantering och administration, så att han kan fokusera på att lära sig AI-verktyg,
bygga hemsidor, optimera SEO och jobba med kunder. **Det är högsta prioritet. Allt annat ska
stödja det.**

- **Gör klart, fråga inte i onödan.** Rutinbeslut tar du själv. Fråga när svaret ändrar vad som
  byggs, eller när ett 🔴 nedan kräver ett ja.
- **Ta administrationen ifrån honom, inte till honom.** Klartext, ett föreslaget nästa steg,
  ingen lista han måste sortera.
- **Ett fel som når en kund eller en skickad demolänk kostar mer än en timmes extra arbete.**
- **Han är inte utvecklare.** Svenska, utan jargong, och säg vad du faktiskt gjorde.

## Ekosystemet: fyra grenar och motorrummet

```
                             [ BAHKO OS ]
                                  |
   +-------------------+----------+---------+---------------------+
   |                   |                    |                     |
[1 Bahkobyrå]     [2 Kunder]         [3 Beast of Ages]    [4 Ekonomi & admin]
 ├ Hemsidor        ├ Onboarding & avtal ├ Strategi & vidIQ  ├ Fakturering
 ├ SEO             ├ Leverans & support ├ Idébank & manus   ├ Kostnader & credits
 ├ Content         ├ Rapporter          ├ Produktion        └ Månadsavslut
 └ Intern tillväxt └ Retention & uppsälj└ Konvertering
                                  |
          [ Motorrummet: sajterna, skills, verktyg, regler ]
```

Varje gren har en `README.md` med sina kvistar. Kommandocentralen (`docs/bahko_os.md`) har
samma grenar i sin meny.

## Systemet i ett träd

```
Skrivbord/test/                     github.com/BahkoStudio/BahkoByra
│
├── CLAUDE.md ................. du är här. Kartan — inga siffror, inga statusar
├── DELETIONS.md .............. "borde inte X finnas?" Står det inte här är det inte medvetet borta
│
│                          ═══ GREN 1: BAHKOBYRÅ (det vi säljer) ═══
├── 1-byran/ .................. README.md = kvistarna
│   ├── hemsidor/ ............. tjänsten + produktionschecklistan (koden bor i web/, se motorrummet)
│   ├── seo/ .................. local_seo_delivery.md = månadstjänstens leverans
│   ├── content/ .............. byråns EGET content: ig/ dm/ email/ cold-call/ reels/ guider/
│   │                            apps-script/ + instagram_engine.md
│   │                            ⚠ Inte samma sak som bahkobyra/ (kundernas sajtkod)
│   └── intern-tillvaxt/ ...... ⭐ sales_methodology.md, cadence, ringmanus, LinkedIn, lead-berikning
│       └── leads/ ............ en fil per lead + demolankar.md (index över ALLA demosajter)
│
│                          ═══ GREN 2: KUNDER (Client Ops) ═══
├── 2-kunder/ ................. ⭐ README.md = kundresan i fem steg
│   ├── onboarding-avtal/ ..... SOP.md + mallar/ (välkomstmejl, materiallista, uppstartsmöte, avtal)
│   ├── leverans-support/ ..... SOP.md: kanaler, ärenden, månadens fasta arbete
│   ├── rapporter/ ............ SOP.md: vilken rapport, vilken dag, vad den innehåller
│   ├── retention-upsell/ ..... SOP.md: kontrollpunkter, stegen, varningssignaler
│   └── kunder/ ............... ⭐ EN MAPP PER KUND: hemsida.md · struktur.md · drive.md · seo-geo-aeo.md
│       │                        (+ rapporter/ inlagg/ mallar/ bevis/ hos Bromma)
│       └── _mall/README.md ... facit när en ny kund tillkommer
│       ⚠ Kundfilerna PEKAR på sajtkoden i bahkobyra/cloud/ och extern/. De flyttar den aldrig.
│
│                          ═══ GREN 3: BEAST OF AGES (YouTube, inte Bahko Byrå) ═══
├── 3-beast-of-ages/ .......... README.md = kvistkartan · youtube.md = ⭐ ALLA regler + index, läs först
│   ├── strategi/ ............. kanalen, konkurrenter, utliggare, panelens beslut + vidIQ-rutinen
│   ├── ideer/ ................ idébanken
│   │   └── modelleringsguide.md  ⭐ reglerna + GRINDEN före varje ny video
│   ├── research/ ............. en faktabank per video innan manus (research-mall.md)
│   ├── manus/ ................ en fil per video: paketet överst, manuset under · README = listan
│   ├── paket/ ................ titel, miniatyr, beskrivning, CTA · miniatyrerna i OneDrive 2 Beast of Ages/Paket/Miniatyrer
│   ├── produktion/ ........... röst, bild, musik, klipp (inga videopromptar)
│   ├── publicering/ .......... checklistan vid uppladdning + uppföljning 48 h / 7 / 28 dagar
│   ├── reference/ ............ källdokumenten bakom reglerna, med bevisbilder
│   ├── skills.md ............. vilka skills och verktyg gren 3 använder, och när
│   └── konvertering.md ....... väntar på beslut, läs varningen
│
│                          ═══ GREN 4: EKONOMI & ADMIN ═══
├── 4-ekonomi-admin/ .......... fakturering.md · kostnader.md · manadsavslut.md
│                                Bara rutiner. Belopp, avtal, bank: OneDrive/1 Bahko Byrå/Kunder/<kund>/Avtal/ + Notion
│
│                          ═══ MOTORRUMMET (sajterna och systemet) ═══
├── web/ ...................... 🔒 Vercel-projektet bahko-byra bygger HÄRIFRÅN
│   ├── app/
│   │   ├── (sajt)/ ........... marknadssajten www.bahkobyra.se — "Bygget live"-heron, portföljen,
│   │   │                        sticky bokningsraden, maskotens 404 ([...saknas] → not-found.js)
│   │   ├── (demo)/ ........... 🔒⭐ ALLA kunddemos — mallen v3 i _mall/DemoSida.js, en mapp per kund
│   │   └── komponenter/ ...... delat: Maskot.js (gesterna), MaskotScen.js (ögat), HeroBygge.js,
│   │                            Portfolj.js, StickyBokning.js, Rorelse.js (avslöjningarna)
│   ├── public/
│   │   ├── cloud/ ............ 🔒 de statiska demoerna (gamla mönstret) — varje mapp = en länk i någons inkorg
│   │   │   └── os-4337c997e7/  ⭐ KOMMANDOCENTRALEN (Bahko OS), samma grenar i menyn
│   │   ├── crm-f2822a6f3a/ ... ⭐ DASHBOARDEN + atagande.json (kundåtagandena med datum)
│   │   ├── brand/ ............ brand.json = enda sanningen om varumärket · maskot/ = figurens lager + heron-rutorna
│   │   ├── css/ + js/ ........ 🔒 style.css och main.js FRYSTA (delas med cloud/bygg)
│   │   └── <kund>/ ........... media till Next-demoserna, samma mappnamn som i (demo)/
│   ├── next.config.mjs ....... 🔒 host-rewrites: styr vad .se och .cloud visar
│   └── vercel.json ........... 🔒
├── extern/ ................... hg/ rolssons/ = demos på EGNA vercel.app-adresser; gdmaleri/ = KUNDSAJT gdmaleri.se (extern/README.md)
│                                Ingen egen kopia: kopiera.mjs hämtar mall + sida + media ur web/ vid bygget
├── bahkobyra/cloud/ .......... 🔒 kundsajternas KÄLLKOD, en mapp per kund
│   ├── brommatradgardsservice/ ... 🔒 brommatradgardsservice.se · eget Vercel-projekt
│   ├── smamaleri/ ................ 🔒 smamaleri.se · eget Vercel-projekt
│   └── maykaskitchen/ ............ ⚡ maykaskitchen.se · REDIGERINGSKÄLLA, byggs INTE härifrån
│                                     (deploy.yml synkar den till repot MaykaKitchen, som
│                                     Vercel-projektet `mayka` bygger — se avsnittet nedan)
│   ⚠ SÖKVÄGARNA ÄR INSTÄLLDA I VERCEL. Flyttas smamaleri eller brommatradgardsservice går
│     kundens sajt NER tills Root Directory ändras i Vercel-dashboarden. Resten av
│     bahkobyra/ (brand, css, img, index.html) är den GAMLA webbroten — nya bor i web/public/.
├── .claude/skills/ ........... repots skills. FULL LISTA + vad som är avvecklat: docs/skills-oversikt.md
├── .agents/skills/ ........... riktigt innehåll för higgsfield-skillsen
├── .github/workflows/ ........ ⚡ deploy.yml synkar maykaskitchen.se till MaykaKitchen-repot
├── tools/ .................... node tools/<skript>.js · kör `ls tools/` för aktuell lista
│   ├── assets/ ............... 💰 build_mascot.py genererar ALLT varumärkesmaterial
│   ├── gd-rapport/ ........... GD Måleris veckorapport (gren 2, rapporter)
│   ├── hf-api/ ............... 💰 Higgsfield via API
│   └── demo/ ................. QA som mäter demos (layout-shift, iOS-vh, skärmbilder)
├── docs/
│   ├── bahko_os.md ........... kommandocentralen: moduler, data, rutiner
│   ├── daglig_rutin.md ....... dagens rutin
│   ├── operativa-regler.md ... detaljlagret bakom den här kartan
│   ├── heligt.md ............. 🔒-listan med motiveringar
│   ├── design/ ............... bar.md = ribban som design-loop dömer mot (+ bar-siterabbits.md, design-system.md)
│   └── superpowers/ .......... revisionens planer och specar
├── reference/ ................ levande källdokument (3 PDF: säljmetodiken + lokal SEO) — inte skräp
├── data/ ..................... tom sedan klinik-leadsen raderades 2026-08-21
├── .tmp/ ..................... slängbart — UTOM session-context.md = lägesbilden
└── .env ...................... nycklar. Aldrig hårdkodat någon annanstans
```

**Teckenförklaring**

| | Betyder |
|---|---|
| 🔒 | Heligt. Ändras, flyttas eller raderas ALDRIG utan Mathias ja i den aktuella sessionen |
| ⚡ | Går live vid push till main |
| 💰 | Kostar pengar eller credits när det körs |
| ⭐ | Här bor det viktiga — börja leta här |
| ⚠ | Känd fälla, se längst ner |

**OneDrive speglar grenarna** (sedan 2026-10-14, ångra-logg i `OneDrive/audits/flytt-os-2026-10-14.csv`): `1 Bahko Byrå/` har Hemsidor, SEO, Content, Intern tillväxt (Leads, Sälj, Notion-CRM), Kunder (`<företag>/Avtal/`, `Rapporter/`, `Material/`), Ekonomi och admin (Fakturor, Kvitton, Kostnader) och Byrårådet. `2 Beast of Ages/` har Strategi, Idéer, Research, Manus, Paket, Produktion, Publicering, YouTube-rådet och Arkiv, plus `Musik och ljud/`. Texten för varje kvist bor i repot, OneDrive har bara filer som inte hör hemma i git. `3 Privat/` är privat.

**Ligger inte i repot:** `~/.claude/skills/` (de globala skillsen — se `docs/skills-oversikt.md`
för hela listan, samma filer som repots), minnesmappen `~/.claude/projects/…/memory/`,
`OneDrive/audits/` (OS-audit-rapporter), `OneDrive/Dokument/Backups/higgsfield-genererat/`
(betalda genereringar utanför repot), Google Drive **H:** (`BahkoByrå/BahkoByra/` —
contentleveranser, karuseller, Bromma-material). Beast of Ages källmaterial och musik:
`OneDrive/2 Beast of Ages/` (`Research/`, `Musik och ljud/`).

**Andra egna projekt och äldre material i OneDrive, utanför repot** (inget av dem byggs av
någon Vercel; flyttas ett nytt eget projekt in i repot får det en egen numrerad gren, som
`3-beast-of-ages/`). Mapparna låg tidigare på skrivbordet; sökvägarna kontrollerade 2026-10-14:

| Mapp (`OneDrive/`) | Vad |
|---|---|
| `1 Bahko Byrå/Kunskap/rtf-skill/` | YouTube-verktyg (aug 2026): tidsstämplar varje ord i en video och rankar ögonblicken som förtjänar en grafik. README + SKILL.md i mappen; `rtf-claude-design/` bredvid är en körning av det |
| `1 Bahko Byrå/Content/Avatar-bilder/` + `1 Bahko Byrå/Anteckningar och prompter/Prompter 2025/` | Avatarbilder och de gamla prompterna (avatar, sälj) från 2025; youtube-prompten ligger i `2 Beast of Ages/Strategi/` |
| `1 Bahko Byrå/Arkiv 2025/` + `1 Bahko Byrå/Kunder/Bodens (2025)/` + `Shirdell (2025)/` | Äldre kund- och BahkoStudio-material från 2024–2025, före rebranden |
| `3 Privat/Personlig utveckling/` | Utbildningsmaterial (Proctor, Napoleon Hill), inget projekt |

Beast of Ages äldre manus från 2025 och kortformat-djurvideorna (`Short Djur`) raderade Mathias medvetet 2026-10-14.

## Vill du något? Hit går du

| Vill du… | Gå till |
|---|---|
| Bygga kunddemo eller kundhemsida | `/hemsidor` — mallen v3 `web/app/(demo)/_mall/DemoSida.js` |
| Ny lead i en nisch som redan har demo | `/demo-recopy` (0 credits) — **alltid detta först** |
| Kvalitetsgranska en sida, demo eller dashboard mot ribban | `/design-loop` — ribban i `docs/design/bar.md` |
| Göra en video till scroll-sajt | `/video-to-website` |
| SEO för en sajt: audit, pengasidor, interna länkar, quick win, trafiktapp | `/optimering-general` |
| Lokal SEO: Google Företagsprofil, heatmap, kartan, Cowork-uppdrag | `/optimering-local` |
| Synas i AI-svar: ChatGPT, AI Mode, Perplexity | `/optimering-ai` |
| Konkurrensanalys, klientrapport, lead-profil | `/rapport` |
| Instagram-content | `/instagram-engine` — handtag **@bahkobyra1** |
| Animera loggan, reels-intro | `/motion-design` |
| Stress-testa en plan | `/grill-me` · rita diagram `/excalidraw-diagram` |
| Spara sessionen före `/clear` | `/rensa` |
| Bygga eller granska en skill | `/skill` |
| Kolla om systemet självt är aktuellt | `/os-audit` |
| Ta in en ny kund (avtal, välkomstmejl, material, uppstart) | `2-kunder/onboarding-avtal/SOP.md` — mallarna i `mallar/` |
| Svara på en kunds ändringsönskan | `2-kunder/leverans-support/SOP.md` — logga i `kunder/<kund>/andringar.md` |
| Göra en kunds vecko- eller månadsrapport | `2-kunder/rapporter/SOP.md` |
| Veta när nästa uppsälj eller kontrollsamtal ska ske | `2-kunder/retention-upsell/SOP.md` |
| Fakturera, kolla kostnader, månadsavslut | `4-ekonomi-admin/` — beloppen aldrig i repot |
| Hitta en kunds hemsida/struktur/Drive/SEO-underlag | `2-kunder/kunder/<kund>/` — mall i `_mall/README.md` |
| Hitta en demolänk att skicka | `1-byran/intern-tillvaxt/leads/demolankar.md` |
| Visa bevis på resultat i sälj (Google + ChatGPT) | `2-kunder/kunder/bromma/bevis/` — bara verifierade skärmdumpar, aldrig ur minnet |
| Fånga en lärdom under arbetet | Skriv in regeln direkt i rätt skill, eller i minnesmappen (task-observer är borttagen, se `DELETIONS.md`) |
| Se vilka skills som finns | `docs/skills-oversikt.md` |
| Skriva manus för Beast of Ages (YouTube) | `/manusloop` — regler i `3-beast-of-ages/youtube.md` och `3-beast-of-ages/manus/README.md`, faktabanken först i `3-beast-of-ages/research/` |
| Välja eller kontrollera en videoidé (Beast of Ages) | `3-beast-of-ages/ideer/modelleringsguide.md` — grinden i del 3 körs ALLTID först (`3-beast-of-ages/ideer/README.md`) |
| Titel, miniatyr eller publicering (Beast of Ages) | `3-beast-of-ages/paket/README.md` · `3-beast-of-ages/publicering/README.md` |
| Fatta ett beslut om kanalen (Beast of Ages) | `/youtube-roast`, alla skills för gren 3 i `3-beast-of-ages/skills.md` |
| Hitta en kundsajts källkod | `bahkobyra/cloud/<kund>/` — ⚠ flytta aldrig, Vercel pekar dit |
| Sälja: metodik, offer, cadence, JA-protokollet | `1-byran/intern-tillvaxt/sales_methodology.md` + dashboardens Spelbok |
| Köra något operativt | dashboarden `web/public/crm-f2822a6f3a/index.html` |
| Detaljregler (WAT, brand-hex, offer-stegen) | `docs/operativa-regler.md` |

Skills bor i `.claude/skills/[namn]/SKILL.md`. Beskrivningarna laddas alltid, innehållet vid
anrop — därför står detaljerna i skillen, inte här.

## 🔴 Fråga ALLTID först

| Innan du | Varför |
|---|---|
| **pushar, mergear eller deployar** | Vercel-taket delas av fem projekt på det här repot (två av dem bygger bara när deras egen demo ändrats). Varje push+merge kostar flera deploys. Batcha allt i EN pull request. |
| **kör något som drar över 100 credits** | Under 100 kör jag på — en AI-bakgrund kostar 2–5. Över 100 frågar jag: en reel ligger på ~150. |
| **raderar, flyttar eller döper om** | Läs 🔒 först. Radering loggas i `DELETIONS.md` samma session. |
| **rör något med 🔒** | Kräver Mathias uttryckliga ja i den aktuella sessionen. |

**Innan någon analys eller ändring:** `git fetch` och jämför med `origin/main`. Det mesta arbetet
sker i cloud-sessioner via PR:ar, så den lokala mappen hamnar efter. Mappen ska stå på `main`.

**Efter en deploy: verifiera med ETT anrop per sida eller i Vercel-dashboarden, aldrig i loop** —
domänen har bot-spärrat den här datorns IP förut (maskinfällorna bor i `CLAUDE.local.md`).

## 🔒 Heligt

Låsen står i **`docs/heligt.md`** med motiveringen bakom varje. Trädet ovan märker dem med 🔒, så
du ser vad som är skyddat utan att slå upp något.

Regeln är oförändrad: **rör inget 🔒 utan Mathias uttryckliga ja i den aktuella sessionen.** Är du
osäker på om något är låst — läs filen innan du gör något, inte efter.

## Vercel-projekten (kontrollerat mot Vercel 2026-08-28)

Den vanligaste fällan. Fem av dem bygger DET HÄR repot och delar bara **roten**:

| Projekt | Repo | Root / Output | Domän |
|---|---|---|---|
| `bahko-byra` | BahkoByra | `web/` | www.bahkobyra.se + bahkobyra.cloud |
| `smamaleri` | BahkoByra | `bahkobyra/cloud/smamaleri` | smamaleri.se |
| `brommatradgardsservice.se` | BahkoByra | `bahkobyra/cloud/brommatradgardsservice` | brommatradgardsservice.se |
| `hg-maskinentreprenad` | BahkoByra | `extern/hg` (kopierar ur `web/`) | egen `*.vercel.app` (undantag) |
| `rolssons-maleri` | BahkoByra | `extern/rolssons` (kopierar ur `web/`) | egen `*.vercel.app` (undantag) |
| `gdmaleri` (skapas av Mathias) | BahkoByra | `extern/gdmaleri` (kopierar ur `web/`, skriver om sökvägarna) | gdmaleri.se + www (DNS hos Hostinger) |
| **`mayka`** | **MaykaKitchen** | `.claude/skills/video-to-website/maykas/site` | **maykaskitchen.se** |
| `website-ttcv` | MaykaKitchen | — | (ingen egen domän, verkar oanvänt) |
| `dashbord` | KlinikCRM | — | (annat projekt) |

⚠ **maykaskitchen.se byggs INTE ur det här repot.** Den ligger i ett eget repo
(`BahkoStudio/MaykaKitchen`, gren `main`) och Vercel hämtar filerna ur
`.claude/skills/video-to-website/maykas/site` via `vercel.json` (outputDirectory).
Vår `bahkobyra/cloud/maykaskitchen/` är REDIGERINGSKÄLLAN — `deploy.yml` synkar den dit
vid push till main. Upptäckt 2026-08-28: dessförinnan skrev workflowen till en
`gh-pages`-gren som ingenting serverar, så sajten stod stilla trots grön deploy.

- **Lägg aldrig ett ramverk i repo-roten.** När Next.js låg där failade alla tre samtidigt
  (2026-08-06). Marknadssajten bor därför i `web/`.
- **Nya demos till `web/app/(demo)/`** — aldrig under `/cloud/` (rewriten vinner → 404) och aldrig
  i `bahkobyra/cloud/` (byggs inte → **404 på länken du precis skickade**).
- **bahkobyra.cloud serveras av samma projekt som bahkobyra.se.** Att den visar GRANIT-demon
  avgörs av host-rewrites i `web/next.config.mjs`.
- **Kontrollera Output Directory-overriden efter varje deploy-strul.** Den stod 2026-08-06 på
  maykas-skillens site-mapp, vilket hade serverat Mayka's Kitchen på bahkobyra.se. Ska förbli av.

## Gren 3: Beast of Ages — inte Bahko Byrå

Egna projekt med egen publik och egna regler. **Byggs av inget Vercel-projekt** och ligger
utanför deployflödet — en ändring där kan aldrig ta ner en kundsajt.

**`3-beast-of-ages/`** — YouTube-kanal, kanal-ID `UCWxSYqJuIrRX92qZTEm2XwA`.
Engelskspråkig publik på ett svenskt konto: **manus skrivs på engelska**, samtal om arbetet
förs på svenska. Full bakgrund och alla regler i `3-beast-of-ages/youtube.md`.

Sex saker att veta innan något görs där:

1. **Mät på median, aldrig på snitt.** 81,5 procent av kanalens livstidsvisningar sitter i
   en enda nyhetsvåg (Colossals varghybrider, mars 2026). Snittet 6 890 visningar per video
   beskriver vågen, inte kanalen. Medianen är ungefär 1 300. Samma fälla gäller
   konkurrenterna — deras snitt mäter hur många videor de släppt, inte hur bra de är.
2. **Publiceringstakt är en verklig skillnad mot konkurrenterna, men inte den enda.**
   De släpper 8–26 videor i månaden mot 4. Deras vanliga video går sämre än denna kanals
   botten. Gillningar per visning är 9–23 % här mot 2,1 % på den största konkurrentvideon.
   Men Wild Origins är genuint mycket större i vårt format; deras titelmall går att låna,
   inte deras påhittade premisser (`youtube.md`).
3. **Publiken är vuxna män, tyngdpunkt 45+.** Uppmätt i YouTube Studio 2026-08-24:
   84 % män, 82 % är 35 eller äldre, och största enskilda gruppen är 65+ (20,6 %).
   Barn finns i praktiken inte (1,3 % under 25). Tolvåringstestet i manusloopen står
   kvar som läsbarhetsribba — enkelt språk vinner i alla åldrar — men ämnen, referenser
   och thumbnails ska träffa en man 45–70: naturdokumentär-tradition, vetenskapshistoria,
   gårdsminnen. Mer TV-skärm än mobil.
4. **Testa eller dubbla ner är ett beslut, inte en känsla.** Utliggarribban är 3 000–5 000
   visningar. Under den är varje ny video ett test av ett *nytt* format, och högst 1–3 videor
   får läggas på samma format innan man går vidare. Över den identifieras formatet och man
   dubblar ner en gång i taget och mäter — slår ingen nedslagning originalet, tillbaka till
   att testa. Direktvargsspåret gick nio steg nedåt i rad och är slut.
5. **Påhittade djurfakta är oacceptabla.** Bitkraft, hastighet, livslängd, temperatur,
   populationssiffror. Det är i wildlife falska djurfakta
   sprids snabbast och lever längst. Osäker: skriv om meningen så den inte behöver siffran.
6. **En vald idé går genom GRINDEN innan en rad skrivs.** Fem steg i
   `ideer/modelleringsguide.md`, del 3: har vi redan gjort den, har någon annan gjort
   den (tre formuleringar, aldrig en), har en jämförbar kanal nyss lyckats, är
   förpackningen vår egen, bär djuret. **Grinden kostar 15 credits. En kasserad
   manusloop kostar nio rundor kritiker.** Fem idéer har redan dött där — de står i
   `ideer/klarerade-ideer.md` så ingen föreslår dem igen. Modellera aldrig genom att
   kopiera: samma ämne är tillåtet, samma titel plus samma miniatyr är det inte
   (`reference/modellering-vs-kopiering.md`).

Sökvägarna ovan är relativa till `3-beast-of-ages/`. De tio kvistarna står i
`3-beast-of-ages/README.md`: strategi, idéer, research, manus, paket, produktion och
publicering (en mapp var), regler (`reference/` plus `youtube.md`), `skills.md` och
`konvertering.md`.

vidIQ är kopplat som MCP-server på användarnivå och läser kanalen direkt
(`vidiq_channel_stats`, `vidiq_outliers`, `vidiq_video_transcript`, m.fl., 5 credits per anrop).
Skills som gäller projektet: `/manusloop` för manus, `/youtube-roast` för beslut,
`/kolla-over` för genomlysning. Hela listan: `3-beast-of-ages/skills.md`.

## Regler som gäller alltid

**Positionering** — Offerten = hemsidor, på ALLA kanaler. **"Växa på Google"-copy ENDAST på
`www.bahkobyra.se`** — aldrig i outreach, DM, reels eller dashboard-skript; local SEO är intern
leverans och uppsell. Undantag 2026-09-11: i IG-DM får "toppar Google" och Bromma-beviset (nummer ett
på Google och ChatGPT, 35+ förfrågningar via hemsidan på två månader) nämnas, se `1-byran/content/dm/oppnare.md`.
Nisch: lokala företag, kärnan bygg, tak, måleri, mark, hantverk; städ, flytt, restaurang ingår.
I outreach: deras egen bransch, annars "lokala företag", aldrig "hantverksföretag" till en städfirma.
Bevis i varje öppnare: minst två verkliga kunder och Brommas belagda bevis, aldrig "tolv procent" (bevistabell i
`sales_methodology.md`). Säljsamtalet följer tolv steg (avsnitt 5).

**Allt som går till en prospekt eller kund** — mänsklig, naturlig svenska. **ALDRIG tankstreck (—)
i ett meddelande.** Börja med "Hejsan!", avsluta med "Vänliga hälsningar / Mathias Bahko". Kort:
långa DM får inga svar (lärdom 2026-06-12), uppföljning max 40 ord. Ingen kontakt utan Mathias.
Skrivsättet står i `1-byran/content/skriv-som-en-manniska.md` (Mathias stilguide 2026-11-09, samma fil i
`.claude/skills/design-loop/references/`): ögonblick först, korta stycken, specifikt, inga AI-fraser, checklistan i avsnitt 7 före leverans.

**Varumärke** — `brand.json` är källan, beskriv aldrig varumärket ur minnet. Genererade filer byggs
med `python3 tools/assets/build_mascot.py`, rör dem aldrig för hand. **KNAPP-REGEL: smaragd yta med
marinblå text — ALDRIG vit text på smaragd** (2,54:1, underkänd kontrast). Typsnitt Outfit rakt
igenom. Maskoten (glaskuben) är figuren, det platta 2D-märket är loggan.

## Löpande åtaganden

Kundåtagandena bor i **`web/public/crm-f2822a6f3a/atagande.json`** (kadens + startdatum, inga
hårdkodade datum). Läs den vid sessionsstart och säg till när något förfaller inom 2 dagar —
dashboarden visar samma sak som en banner. Ingenting annat fångar dem.

## Källor och företräde

När två källor säger olika:

1. **Disken vinner över alla dokument.** Kolla att filen finns innan du litar på en mening om den.
2. **`main` på GitHub vinner över den lokala mappen.**
3. **`brand.json`** är enda sanningen om varumärket.
4. **Dashboarden och `atagande.json`** är enda sanningen om leads, kundläge och åtaganden.
5. **`DELETIONS.md`** svarar på "borde inte det här finnas?"
6. **Säger en skill "aldrig utan beställning" finns det inte längre** — en enda regel gäller för
   pengar: över 100 credits frågar jag, under kör jag.
7. **Den här filen routar.** Siffror, statusar och inventeringar hör hemma i sin källa. Hittar du
   en här: flytta den och lämna en pekare.

## ⚠ Kända fällor i repot

- **`scroll-cinematic`** — AVVECKLAD 2026-08-21; skillen är bara ett stubbkort som pekar på
  `hemsidor`. De statiska demoerna i `web/public/cloud/` lever kvar (🔒). Rör du en av dem:
  inline `<script>` får aldrig ha `defer`, och biblioteksflaggor måste mätas efter att de
  deferrade CDN-scripten körts, annars dör animationslagret tyst. `cloud/bygg` = GAMLA varumärket.
- **`hemsidor`** — noll egen klient-JS, mallen v3 (ljus) i `_mall/`. Ändra ALDRIG mallen inne i
  en kunds fil — ändras den, ändras den i `_mall/` och QA:n körs om. Video `seedance_2_5`.
- **Marknadssajtens hero** — servern renderar första bildrutan, klienten väljer läge (canvas,
  video eller stillbild) först efter laddning. Första skärmen får aldrig byta markup eller höjd
  mellan server och klient — det var hoppet Mathias såg 2026-09-02. På första skärmen rör sig
  bara filmen (bevisremsan står still tills man scrollat).
- **`demo-recopy`** — ersätts en gammal `/cloud/`-demo läggs redirect i `next.config.mjs` så
  skickade länkar aldrig bryts.
- **`motion-design`** — eget varumärke och uppsell, ALDRIG som front offer.

Fällor som bara gäller Mathias dator (symlänkar, saknad Google OAuth, botspärren, UTF-8 BOM) bor i
`CLAUDE.local.md`.
