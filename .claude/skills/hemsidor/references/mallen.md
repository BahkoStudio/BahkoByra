# Mallen: design och fallgropar

Läs bara när något i själva mallen (`web/app/(demo)/_mall/`) ska ändras eller felsökas. För en ny demo behövs den inte.
En ändring här slår igenom på alla demos och på kundsajter: Mathias ska ha sagt ja, och kontrollen körs på swedcro och minst en demo till.

## Utdött — byggs aldrig mer

Allt nedan är borttaget ur mallen. Hittar du det i en äldre demo är den demon
inte omklädd än (se läget Omklädnad).

- **Mörk kol-sida** (golvvision-kanon 2026-09-06 och alla kopior av den). Sidan
  är ljus nu.
- **Hero med rubrik, ingress och bevisrad** (första v3-utkastet 2026-09-18).
  Mathias 2026-09-19: "dessa texter är onödiga". Heron bär bara logotyp, ort,
  två tjänster och knapparna.
- **Ordningssiffror i stegen** (01, 02 …). Ratade som AI-slop 2026-08-21 och
  igen 2026-09-19. Stegen är en resa med ikoner.
- **Illustrationsnot under filmen** ("Filmen är en illustration av …").
  Struken av Mathias 2026-09-19.
- ~~Siffer-raden~~ (2026-09-18 "ingen påverkan alls"). **Återinförd som valfritt fält
  `siffror` 2026-11-11** (Rena Rör, Mathias: "ha med detta efter heron, animerat efter
  skroll"): bara kundens EGNA siffror ur deras kanaler, aldrig löftessiffror.
- **Förvandlingen** (före/efter-par + kvadratiskt galleri),
  **klickbara steg**, **sociala rutnätet med platshållare**, **en CSS-fil per
  kund**, **en egen palett av tio variabler per kund**.
- Scroll-koreografin från augusti (fast videolager, GSAP, Lenis) och allt
  under `web/public/cloud/`. Avskaffat 2026-08-21.

## Sidan, uppifrån och ned

Ordningen är fast och ligger i `DemoSida.js`. QA:n kontrollerar den.

| # | Sektion | Vad den är |
|---|---|---|
| — | **Header** | Fast. Mitten: glaspiller med två länkar · **kundens logotyp** · två länkar. Vänster: telefonnumret. Höger: rund accentknapp. Genomskinlig med vit text över filmen, vitt glas med mörk text efter 120 px skroll. Mobil: logotyp, Ring-knapp, Meny. |
| 1 | **Hero** | Helskärmsfilm: **förvandlingen** (före → efter, utan slutkort). Centrerat, som Axel's: **kundens logotyp (= h1)**, **orten** i Bebas Neue, **två tjänster** i kursiv accent ("Måleri & Fasad."), fylld knapp + konturknapp "Ring …". **Inget mer** — ingen ingress, ingen slogan, ingen bevisrad. |
| — | **Tjänstebandet** | Direkt under heron: mörkt band med accentlinjer, tjänsterna i tunga versaler som **rullar åt vänster**, vartannat ord fyllt och vartannat bara kontur. Paus vid hover. |
| 2 | **Tjänster** | Kort med **bild** överst, linjeritningen som liten ikon på bildkanten, rubrik, text, tre punkter, länk till formuläret. Hela kortet klickbart. |
| 2b | **Priser** | *Valfri.* Prislista som kort: namn, stort pris, villkor, vad som ingår, knapp. Ett kort kan vara utvalt (accentram). Bara kundens egna publicerade priser. |
| 3 | **Våra jobb** | **Två band som rullar åt var sitt håll** — första åt vänster, andra åt höger. Paus vid hover. Knapp efter banden. |
| 4 | **Varför oss** | **Mörk sektion.** Vänster: rubrik, fyra punkter i kort, två knappar. Höger (klistrad): **den lugna filmen** — långsam rörelse över kundens bästa foto — **som slutar med kundens logotyp**. Ingen not under. |
| 5 | **Om oss** | Krämvit. Vänster: **logotypen** på vitt kort. Höger: historien i två stycken, tre bevisord (ord, inte räknare), länk. |
| 6 | **Så går det till** | **Resan:** en linje som ritar sig själv medan man skrollar, med en ikon per hållplats och den sista fylld. Lodrät på mobil. **Inga siffror.** Knapp under. *Valfri — utelämna `steg` i data så försvinner den.* |
| 7 | **Omdömen** | Google-stil: betygsbricka (bara verifierat betyg), vita kort med färgad initial, G-märke på Google-omdömen, gula stjärnor. Två knappar. |
| 8 | **Instagram** | Profilrad i Instagram-stil med logotypen i gradientring + följ-knappar, och **tre riktiga inlägg inbäddade** med bildtext, gilla och kommentarer. |
| 9 | **Frågor** | Krämvit. Vänster: rubrik + kort med Ring-knapp (klistrat). Höger: dragspel, en öppen åt gången. |
| 10 | **Kontakt** | **Vårt formulär på vitt kort över en suddig film.** Vänster: rubrik, tre bockar, kontaktrutor. |
| 10b | **Samarbeten** | *Valfri.* Lugn logotypremsa på vit yta, **sist, strax före footern**: eyebrow, tvåtonsrubrik, 3–4 partnerlogotyper i gråskala som får färg vid hover, en rad under varje. Bara belagda samarbeten och officiella logotypfiler (GD Måleri 2026-10-09). |
| 11 | **Footer** | Ljus. **Logotypen stor**, kort text, sociala ikoner, tre kolumner (Sidan, Tjänster, Kontaktuppgifter), org.nr i bottenraden när det är verifierat. |
| — | **Sidflik** | Stående "RING 07x-…" i högerkanten, accentfärg. Dold på mobil, där headern bär Ring-knappen. |
| — | **Popup** | Nere till höger, ovanför Bahko-knappen, efter 14 s. Stängs med kryssruta. |
| — | **Bahko** | Demo-knappen nere till höger + modalen. Smaragd `#10B981` på marin `#0A1628`. **Rörs aldrig** — utom att en kunds egen sida (`kund: true`) inte har dem alls. |

**Uppmaningar:** minst tre knappar till formuläret i innehållet (mallen ger fem:
hero, jobb, varför, steg, omdömen) plus header, tjänstekortens länkar,
frågekortet, popupen och sidfliken. Alla bär **samma verb**.

## Designen — det som gör sidan proffsig

**Typsnitt (samma för alla kunder, ligger i `fonter.js`):**

| Roll | Typsnitt | Var |
|---|---|---|
| Orten i heron (och firmanamnet när logotyp saknas) | **Bebas Neue** 400, versaler, spärrat | Bara heron |
| Rubriker, meny, knappar | **Outfit** 500–800, rubriker 800 med −0,025em | h2, h3, nav, btn |
| Den bärande frasen | **Fraunces kursiv** 600 i accentfärg | `<em>` i varje h2 |
| Brödtext | **Inter** 400–600 | allt annat |

Tvåtonsrubriken är mallens signatur: `rubrik: ['Allt under', 'samma tak']` —
första delen rak och mörk, andra delen kursiv serif i märkets färg. Den
kursiva delen ska vara **poängen**, inte ett utfyllnadsord.

**Färg: vitt, och EN mättad accent ur kundens logotyp.** Ytor som växlar: vit
`#fff` · mjuk `#F5F7FA` · kräm `#F7F4EE`. Text `#0F172A` och `#475569`. Mörkt
bara på tre ställen: Varför-sektionen, kontaktsektionen och heron.

Kunden sätter exakt sex värden i `tema`:

| Fält | Vad | Krav (mät!) |
|---|---|---|
| `mork` | Märkets mörka ton. Slöjan över filmen, Varför, Kontakt | Luminans under 0,06 |
| `accent` | Knappfärgen, rakt ur logotypen | Vit (eller `paAccent`) text ≥ 4,5:1 |
| `accentHover` | Ett steg mörkare | — |
| `accentText` | Accenten som **text på ljus yta** | ≥ 4,5:1 mot kräm `#F7F4EE` — den strängaste ytan |
| `accentLjus` | Accenten som **text på mörk yta** | ≥ 4,5:1 mot `mork` |
| `paAccent` | Textfärg på knappen. `#fff`, eller `#0F172A` om accenten är ljus (gul, lime) | ≥ 4,5:1 |

Är logotypen svartvit: välj en mättad accent ur nischen (gräsgrön, signalorange,
kobolt) — aldrig grått. **Aldrig pastell som knappfärg, aldrig två accenter.**
Swedcro: `#0B132B` · `#D92525` · `#B91C1C` · `#B91C1C` · `#FF8A7E` · `#fff`.

**Typskala:** sex steg som variabler (`--tx-xs` 12 · `--tx-s` 14 · `--tx-m` 16 ·
`--tx-l` 18 · `--tx-xl` 22 · `--tx-2xl` 24 px, och `--tx-siffra` 32 px bara för
betygstalet), plus egna `clamp()` för h1, h2 och ingress. Knapptext minst 16 px. **Brödtext är aldrig under 16 px**; 12 och 14 är för etiketter, noter och
bildtexter. Inga lösa rem-värden — design-loopen räknade till tjugo närliggande
storlekar innan skalan fanns.

**Form:** alla kortytor 18 px radie (kort, frågor, betygsbricka, popup, meny, filmer),
knappar och fält 12 px, formulärkortet 24 px, piller 999. Inga andra radier. Neutrala höjdskuggor,
aldrig färgat glöd runt kort. Knappen får en mjuk skugga i sin egen färg —
det är det enda undantaget. Luft: sektioner `clamp(4,5rem, 9vw, 7,5rem)`.

## Mallens mönster och deras fallgropar

Rör dem inte i en kunds fil. Ändras de, ändras de i `_mall/` — och då körs QA
på **kanon och minst en demo till**.

| Mönster | Så | Fallgrop |
|---|---|---|
| Header-toning | `@property --bahko-hdr-t` (0→1) animerad på `scroll(root)`, `animation-range: 0 120px`. Färg, glas, pillerfärg och loggans filter räknas ur den med `color-mix`/`calc` | Utan stöd för scroll-tidslinjer står värdet på 1 = vit header från start, aldrig en oläslig. **Pillret är MÖRKT glas högst upp** — ljust glas över ljus film gav oläsliga länkar. |
| Hero-entrén | **Alltid, på alla sidor** (Mathias 2026-11-11: "logga och copy ska komma in som en motion transition, på alla framtida hemsidor"). Första försöket (allt tonar upp nedifrån) ratades: "ingen bra motion, gör det vackert och häpnadsväckande". Koreografin i mallen, ca 2 s: logotypen landar stor, ljus och oskarp och faller i fokus (`heroLogga`) · orten reser sig **bokstav för bokstav** bakom en osynlig kant medan spärrningen drar ihop sig (`heroBokstav`, `heroSparr`) · tjänsteraden sveper in **ord för ord** från vänster ur oskärpa (`heroOrd`) · knapparna studsar på plats (`heroStuds`) · länken sist. Andra layouten: rubriken reser sig, den kursiva delen sveper in, bilden öppnas som en ridå. Bara CSS, en gång vid laddning | Vid minskad rörelse står allt på plats direkt. Lägg aldrig entrén på filmen eller slöjan, bara på innehållet. Skärmdumpa heron först efter 2 s. |
| Hero-logotypen | h1 omsluter loggan (`alt` = firmanamnet). Bredden räknas ur `--logo-ar` så en bred och en hög logga får samma optiska höjd, och en liten fil skalas upp | Över filmen: `ljus`-varianten om den finns · annars `topp: 'vit'` → vit siluett · `topp: 'bricka'` → loggan i egna färger med ett mjukt ljussken bakom (ingen platta med kant). Utan logotyp: firmanamnet i Bebas Neue, storleken räknad ur `--h1-tecken`. |
| Tjänstebandet | Samma `rulla`-loop som jobbanden, kopian `aria-hidden` | Konturorden har fyllning i bandets egen färg och `paint-order: stroke fill` — med genomskinlig fyllning syns typsnittets överlappande konturer inne i bokstäverna. |
| Resan | `::after`-linjen skalas 0→1 på `animation-timeline: view()`; `--n` = antal steg | Utan stöd står hela linjen ritad. Ikonerna är mallens egna (sex stycken) — rita inga nya per kund. |
| Band | Spår med två grupper, kopian `aria-hidden` med tomma `alt`, `translateX(-50%)`, band två `animation-direction: reverse` | Vid minskad rörelse: stilla, sidledsskroll, kopian dold. |
| Tjänstekort | Länkens `::before` täcker kortet | Nästla aldrig länkar. Ikonen sticker ut under bilden — `overflow` sitter på den inre bildlådan, inte på bildytan. |
| Mobilmeny, modal | `:target`-lager utanför headern, stängs mot `#stangd` | Aldrig `aria-modal`/`role="dialog"` — utan JS finns ingen fokusfälla att lova. Stäng aldrig mot `#top`, då hoppar sidan. |
| Popup | 14 s fördröjd CSS-animation, kryssruta stänger. Nere till **höger**, ovanför Bahko-knappen | Till vänster täckte den herons primärknapp (design-loopen 2026-09-18). Startar `visibility: hidden` så den är oklickbar före entrén. Vid minskad rörelse visas den **inte alls** — en ruta som dyker upp av sig själv ÄR rörelse. |
| Frågor | `<details name="faq">` | Äldre webbläsare: flera kan stå öppna. Godtagbart. |
| Hero-film | Två `<video>`, liggande och stående, växlade med CSS | `<source media>` fungerar inte för video i Chrome. `svh`, aldrig `vh`. Mobilen har egen slöja uppifrån och ned, eftersom texten går över hela bredden. |
| Instagram | `<iframe …/embed/captioned/>`, `loading="lazy"`, 940 px hög (860 på mobil) | Ingen embed.js. Knappens gradient är mörkare än Instagrams egen så vit text klarar 4,5:1. |
| Länkfärg | `.sida :where(a) { color: inherit }` | Skrivs den `.sida a` slår den ut varje knappklass (uppmätt 1,00:1). Aldrig `!important`. |
| Rutnät | Fasta kolumnsteg (4 → 2 → 1 för tjänster), flex med centrerad sista rad för stegen | `auto-fit` lämnade ensamma kort vid 1100 och 768 px. |
| Kontakt på mobil | Vänsterspalten blir `display: contents`; formuläret läggs direkt efter bockarna, kontaktrutorna sist | Annars låg formuläret en hel skärm under där CTA:n landar. |
| Varför-filmen | `position: sticky` i högerspalten, sektionen har `overflow: clip` | `overflow: hidden` gör sektionen till skrollbehållare och sticky fastnar aldrig — lämnade 390 px tomt mörker under filmen. |
| Slöjan över heron | Tre varianter: dator (vänster→höger), surfplatta 761–1180 px (tätare och längre åt höger), mobil (uppifrån och ned) | Surfplattan föll till 4,2:1 på bevisraden när bara dator och mobil var mätta. QA:n mäter nu 768 och 1100 också. Text över film mäts med texten genomskinlig, inte dold — annars räknas inte brickans eget glas. |
| Formulärfält | Ram `#7C8BA1` (3:1 mot vitt), platshållare `#475569` | Webbläsarens grå platshållare och `#64748B` låg under 4,5:1 på den mjuka fältytan. |
| Fokusring | Dubbel: `outline 3px #0F172A` + `box-shadow 0 0 0 2px #fff`, offset 2 px | En ring i accentfärg gav 2,4:1 över herofilmen. Den dubbla syns mot allt. |
| Knapptext | Minst 16 px överallt, även mobilens Ring-knapp och sidfliken | |
| Motsatt ton | Varje yta i en sektion med motsatt ton sätter `color` explicit | Vitt formulärkort i mörk sektion, mörka kort i ljus — har slagit till tre gånger. |

`color-mix()` svarar `color(srgb 1 1 1)`, inte `rgb(…)`. Ett mätskript som läser det som rgb ser vitt som svart.
