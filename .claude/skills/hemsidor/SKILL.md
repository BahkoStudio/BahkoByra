---
name: hemsidor
description: Bygger kundhemsidor och demoförslag för Bahko Byrå på demomallen v3 (ljus design, delad mall i web/app/(demo)/_mall/) — server-renderad Next.js-route med noll egen klient-JS. Enda spåret. Trigger på "bygg hemsidan för [kund]", "kunddemo", "ny lead", "nytt förslag till [lead]", "demo enligt mallen", "gör om demon", "klä om demon till nya designen", "byt copy på demon", "ny lead samma nisch". INTE för bahkobyra.se själv (marknadssajten bor i (sajt)/), inte för reels (bahko-reel) och inte för enstaka bild eller video (higgsfield-generate).
argument-hint: [företag + nisch/ort, eller Instagram-länk, t.ex. "https://www.instagram.com/swedcromaleri"]
disable-model-invocation: true
---

# Hemsidor — kunddemo på demomallen v3

En väg, inga alternativ: **en delad mall, och en datafil per kund.**

- Mallen: `web/app/(demo)/_mall/` — `DemoSida.js` (serverkomponent),
  `mall.module.css` (all design), `fonter.js` (de fyra typsnitten).
  Understrecket gör mappen osynlig för routern.
- Kunden: `web/app/(demo)/<kund>/page.js` exporterar `metadata` och skickar ett
  `data`-objekt till `<DemoSida />`. **Ingen egen CSS-fil per kund.**
- **Kanon — KOPIERA DENNA:** `web/app/(demo)/swedcro/page.js` (2026-09-18).
- Noll egen klient-JS. Meny och modal på `:target`, popup på kryssruta, frågor
  på `<details name>`, rörelse på scroll-driven CSS. Inget script kan krascha,
  för det finns inget script.

**Designen bestämdes av Mathias 2026-09-18** utifrån två referenssajter
(P.N Byggentreprenad och Axel's Landscaping), **och justerades 2026-09-19**:
heron blev logotyp + ort + två tjänster (som Axel's), tjänstebandet kom
tillbaka, filmerna bytte plats, illustrationsnoten under filmen ströks och
stegen blev en resa utan siffror. En ändring av designen görs i
mallen och slår igenom på alla demos samtidigt — ändra aldrig utseendet i en
enskild kunds fil.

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

## Tjänsternas ikoner: runda 3D-märken (alltid, sedan 2026-11-11)

Mathias 2026-11-11: "tjänsternas ikoner ska vara som bahkobyra.se tjänster, spara detta alltid
på skillen". Varje tjänstekort får fältet `marke` (en bildfil): ett runt 3D-märke på vit rundel som
sticker upp över bildkanten och lyfts och vrids lite vid hover, som "Våra tjänster" på bahkobyra.se.
Linjeritningen (`ritning`) är reserv för äldre demos.

- Generera med **GPT Image 2.5** (`hf.mjs bild --modell sunburst --format 1:1 --upplosning 1k`),
  ett märke per tjänst, samma stilprompt för alla: "Glossy 3D diorama icon, a single object on a
  round low pedestal in deep navy with a thin gold rim, soft studio light, warm off-white background,
  centred, square. Palette: <kundens accent>, <kundens neutrala>, deep navy, small gold accents. No
  text, no letters, no numbers, no logos, no people." + ett föremål ur nischen (munstycke, rörkamera,
  pensel, gräsklippare …). Ca 0,02 USD styck.
- Skala till 240×240 webp (`marke-<tjänst>.webp`). Titta på alla tillsammans: samma piedestal,
  samma ljus, inga bokstäver.
- Bilder generellt: **GPT Image 2.5**, inte Qwen (Mathias 2026-11-11). Film: alltid Wan 3.0 Prime.

## Lägen — skiljer sig bara i mediakostnad

| Läge | När | Kostnad |
|---|---|---|
| **Omklädnad** | En äldre demo (mörk kol-design) ska till v3 | **0** — se nedan |
| **Återbruk / lån** | Nischen finns redan i `web/public/*/media/` | 0 |
| **Nybygge** | Inget i nischen finns | **~0,50–1 USD** — se Media |

**Sedan 2026-09-23 genereras allt via Higgsfields API** (`tools/hf-api/hf.mjs`),
betalt per generering i dollar. Abonnemangskrediterna är slut och Mathias köper
inte större plan — `higgsfield`-CLI:t används inte längre för demos. Sikta på
under 1 USD per demo; över 3 USD frågas.

### Omklädnad: gammal demo → v3, utan kostnad

1. Läs den gamla `page.js`. **VERIFIERAT-blocket, kontaktuppgifterna, copyn,
   frågorna och omdömena följer med oförändrade** — de är redan granskade.
2. Gamla hero-filmen (före/efter, genererad) **är kvar som hero-film**, som
   den är, med sina postrar. Inget slutkort på den — logotypen står redan i
   heron.
3. Varför-filmen: långsam rörelse över kundens bästa egna foto (recept nedan),
   sex sekunder, **med logokortet på slutet**.
4. Kontaktfilmen: samma lugna klipp, nedskalat och lätt suddat.
5. Tjänstebilder och jobbband: kundens egna foton först, sedan demons gamla
   galleri- och socialbilder. **Räcker de inte till två band om minst fem
   bilder vardera: låna ur biblioteket och märk det i `jobb.not`** (se
   Sanningsregeln). Generera inte.
6. Ta bort den gamla `<kund>.module.css` och mediafiler som inte längre används.
7. Siffer-radens innehåll kastas inte: de verifierade orden flyttar till
   `hero.bevis` och `om.bevis` — som ord, utan räknare.

## Sanningsregeln — avgör om förslaget går att skicka

- **VERIFIERAT-block** i `page.js` toppkommentar: allt som får påstås, källa
  och datum, och en rad om vad som INTE är verifierat (ledtider, antal,
  garantier, priser). Allt utanför blocket är förbjudet.
- **Aldrig fabricerad historik åt en riktig kund.** Inga projektantal, inga
  årtal, inga betyg som inte står i deras egna kanaler eller i registret.
- **Omdömen:** riktiga först — Google-profilen, sedan kundens egen sajt
  (Offerta, Reco räknas). Ordagrant eller kortat utan ändrad innebörd, källan i
  `kalla`. `google: true` bara på omdömen som faktiskt står på Google.
  **`betyg` sätts bara när värde och antal är verifierade.** Saknas riktiga:
  exempelkort med `exempel: true` — mallen ger dem **tomma stjärnor** och
  taggen "Exempel", och `not` säger "Exempel — byts mot era riktiga omdömen".
  Aldrig ett samlat betyg i exempelläge. Riktiga omdömen utan Google-betyg
  (bara från kundens sajt): inget `betyg`, inga `exempel`, och QA körs med
  betyg-läget `sajt` (Projektkompassen 2026-09-25). **Har omdömet inga
  stjärnor i källan** (ett citat på sajten): `stjarnor: false` på omdömet, så
  ritar mallen inga. Fem fyllda stjärnor vore ett påhittat betyg.
- **Instagram:** bara kundens egna, riktiga inlägg. Går inga koder att få fram:
  `kort`-läget med deras egna bilder i Instagram-ram — **utan gilla-siffror och
  utan påhittade kommentarer.** Facebook-knappen bara med verifierad sida.
- **Varje bildfil används exakt en gång** och ligger i en enda sektion.
  `md5sum` på mappen före leverans: antal unika hashar = antal filer.
- **Lånade och genererade bilder märks en gång, under jobbanden:** `jobb.not`
  ("Illustrationsbilder — byts mot era egna projektfoton"). Är bilderna
  kundens egna säger noten det. **Filmerna får ingen not på sidan** (Mathias
  2026-09-19) — att förvandlingen är en illustration står i `page.js`
  FLAGGOR, i leadfilen och sägs i leveransen till Mathias.
- **Kontaktuppgifter:** bara verifierade. Saknas telefon: utelämna `tel` —
  mallen byter då själv Ring-knapparna mot Instagram och formuläret. Aldrig ett
  gissat nummer.

### Formuläret (Web3Forms, sedan 2026-09-22)

Mallen sköter det. `DemoSida` renderar `DemoFormular` (`web/app/komponenter/DemoFormular.js`),
som postar till Web3Forms med demonyckeln i `web/app/formular.js`. **Skriv inget `formAction`
och inget `mailto` i demons data.** Fältet är borttaget.

- Förfrågan landar hos **mathias@bahkobyra.se** med firmans namn i ämnesraden.
- Kvittensen visas **på plats i sidan**. Besökaren lämnar aldrig förslaget. En omdirigering till
  bahkobyra.se avslöjar att det inte är firmans egen sajt.
- Ämnesraden "<namn>: ny förfrågan från förslaget" och avsändaren "Bahko-förslag" gäller bara demonyckeln.
  En kund har `formular` med egen nyckel (se nedan), och `kund: true`.
- Går anropet inte igenom visas ett fel. Kvittensen påstår aldrig att något skickats.
- Autosvar är **av** på demonyckeln. Ett autosvar signerat Bahko Byrå i en sida som utger sig för
  att vara kundens skulle avslöja upplägget.
- Skriv **ingen** not om att knappen öppnar e-postprogrammet. Den stämmer inte längre.
- Web3Forms tar bara emot från en webbläsare, aldrig från en server. Därför är formuläret en
  klientkomponent. Automatiska testinskick blockeras av deras botskydd: testa i en riktig
  webbläsare, inte med qa-skriptet.

**Vid leverans till kund:** kunden skapar en egen nyckel på web3forms.com med sin egen
mejladress. Lägg den i datafältet `formular.nyckel` (med kundens egen `amne` och `fran`, inga
Bahko-namn), slå på autosvar i deras röst i Web3Forms-panelen, klart. Ta bort meningen i
`modal.text` om att formuläret inte landar i inkorgen. Testa genom att fånga anropet i
Playwright (`page.route('https://api.web3forms.com/**')`), aldrig genom ett riktigt inskick.
Förebild: GD Måleri 2026-10-08.
Förfrågningarna går då direkt till kunden och aldrig via oss. **Blir förslaget kundens sida:** sätt
`kund: true` på varje route, ta bort `modal` ur data, skriv om metadata, `formNot` och kvittenser utan
förslag/prototyp/Bahko, inga tilltal till firman ("ni"/"er" riktat till ägaren) och inga ägarnamn i egna
texter (ordagranna omdömen får vara kvar). Kontrollera renderad text på varje route med curl (GD Måleri 2026-10-09). Bakgrunden står i
`docs/formular-web3forms.md`.
- **Demos med riktiga kontaktuppgifter visas inte publikt** (Mathias). De är
  `robots: noindex` och länkas bara i DM till kunden.
- Firmanamnet är en uppgift. Läst ur ett Instagram-handle: säg det och be
  Mathias bekräfta stavningen. **Namnfällor** har slagit till tre gånger
  (alltfix.se var en städfirma, A.D. Valora AB var ett annat bolag) — ett
  registerträff på namnet räcker inte, orten och nischen ska stämma.

## Steg 1 — Verifiera nischen

Gissa aldrig bransch från firmanamnet. Ordning: kundens hemsida → Instagram →
bolagsregister (allabolag/merinfo via WebSearch, `r.jina.ai` när sidan
blockerar). Profilnamn och bio i en skärmbild Mathias klistrar in räknas som
verifiering. Går nischen inte att verifiera: säg det och fråga.

**Norska leads byggs på norska** (`sprak: 'nb'` i data — mallens egna texter
finns översatta) och verifieras mot brreg.no/proff.no.

**Instagram-koderna hämtas utan inloggning:**

```sh
curl -sL -A "Mozilla/5.0" "https://www.instagram.com/<handle>/embed/" -o ig.html
grep -o '\\"shortcode\\":\\"[A-Za-z0-9_-]*\\"' ig.html | sort -u
```

Välj tre inlägg som visar **arbete** (inte en logotyp eller en helgdagshälsning)
— öppna `https://www.instagram.com/p/<kod>/embed/captioned/` och titta. Mallen
bäddar in dem med `<iframe>`; ingen embed.js, så noll-JS-regeln håller.

## Steg 2 — Media

**Trappan, i kostnadsordning:** kundens egna foton (sajtens galleri, Instagram)
→ demons gamla bilder → lån ur `web/public/*/media/` (`md5sum` mot dubbletter)
→ generering.

Varje demo behöver: hero-film (förvandlingen) liggande + stående, två postrar,
Varför-film (lugn, med logokort) + poster, kontaktfilm + poster, en bild per
tjänst (4:3), **10–14 jobbilder (4:3, 960×720) till två band**, logotypen —
och en ljus variant av den om den är mörk och flerfärgad.

### Var pengarna läggs (och inte)

Den enda filmen som **måste** genereras är förvandlingen, som är hero-film.
**720p räcker**: skala upp lokalt med `scale=1920:-2:flags=lanczos`, slöjan
över heron döljer skillnaden. Varför-filmen, kontaktfilmen och slutkortet byggs
lokalt med ffmpeg utan kostnad. Stående mobilversion av heron: rama om samma klipp
till 9:16.

**Modeller (Mathias 2026-09-23: inte Seedance 2.5 — billigare och minst lika
bra).** `node tools/hf-api/hf.mjs modeller` visar listan med priser, och
`node tools/hf-api/hf.mjs test` kontrollerar nyckeln gratis. Priserna nedan är
uppmätta med API:ts prisuppslag 2026-09-23, med dåvarande rabatt.

| Behov | Modell i verktyget | Pris |
|---|---|---|
| Förvandlingsfilm A → B (start + slutbild) | `kling` (Kling 3.0 Standard, ljud av) — förstahand | 0,23 USD per 5 s (debiterat 2026-09-25) |
| … om Kling tappar geometrin | `wan` (Wan 3.0, 720p eller 1080p) | 0,50 USD / 1,00 USD per 5 s |
| A-bilden (ny bild) | `qwen` (Qwen Image 3, 2k) | 0,075 USD (1k: 0,04 USD) |
| B-bilden (redigera A) | `qwen` med `--ref A` — alternativ `grok` | 0,075 USD |
| Bild med text/skylt | `ideogram` | 0,03 USD |

Ljud på Kling höjer priset med hälften, så det står av. Seedance 2.5 och
Seedance 2.0 används inte längre, och **inga testkörningar med Seedance**
(Mathias 2026-09-23: "för dyr").
Nano Banana finns inte i API:t. **Valet av `kling` och `qwen` gäller tills
jämförelsetestet i `tools/hf-api/README.md` har körts** — resultatet skrivs in
här.

Förvandlingen är kedjan **A → B**: A = slitet utgångsläge
(`"documentary contractor photography, natural muted colors, no HDR, no
people, no text, no logos"`), B = samma bild färdig (`--image <A>`, "Keep the
geometry, position and perspective IDENTICAL to the reference, nothing added
or removed anywhere else"). **Granska B mot A punkt för punkt** innan klippet
körs — en insmugen detalj kostade en hel omgenerering. Kedjan:

```sh
node tools/hf-api/hf.mjs bild --modell qwen --prompt-fil p-A.txt --format 16:9 --ut A.png
node tools/hf-api/hf.mjs bild --modell qwen --prompt-fil p-B.txt --ref A.png --format 16:9 --ut B.png
node tools/hf-api/hf.mjs film --modell kling --start A.png --slut B.png --sek 5 \
  --prompt-fil p-film.txt --ut forvandling.mp4
```

Filmprompten beskriver det fysiska arbetet steg för steg och slutar med
`NO glowing lines, NO light effects, no crossfade, no morphing, locked camera.`
Ljud är av som standard (`--ljud pa` slår på). Verktyget skriver ut **priset
före varje körning**; `node tools/hf-api/hf.mjs pris film …` räknar utan att
köra. Nyckeln ligger som `HF_CREDENTIALS=nyckel-id:hemlighet` i
`tools/hf-api/.env.local` (Git-ignorerad) — **aldrig i repot, aldrig i chatten**
(repot är publikt). Misslyckade körningar debiteras inte.
Förvandlingen ska se ut som **arbete**, aldrig som en uttoning. Granska med
bildrutor (`select` + `tile`) innan den används. Verktyget laddar ner direkt — API:ts
filer raderas efter sju dagar.

### Recepten (ffmpeg, gratis)

**Logokortet på slutet av Varför-filmen** — Mathias krav: loggan kommer upp
i slutet, och det är i Varför-sektionen den gör det (inte i heron). Vit bakgrund för mörka logotyper, `mork`-färgen för ljusa.

```sh
ffmpeg -y -f lavfi -i "color=c=white:s=1280x720:d=2.2:r=24" -loop 1 -framerate 24 -t 2.2 -i logo.png \
  -filter_complex "[1]scale=900:-1,format=rgba,fade=t=in:st=0.25:d=0.6:alpha=1[l];[0][l]overlay=(W-w)/2:(H-h)/2:format=auto:shortest=1,format=yuv420p[v]" \
  -map "[v]" -an -c:v libx264 -crf 20 slutkort.mp4
ffmpeg -y -i forvandling-720.mp4 -i slutkort.mp4 -filter_complex \
  "[0:v]fps=24,scale=1280:720,format=yuv420p,settb=1/24[a];[1:v]fps=24,format=yuv420p,settb=1/24[b];[a][b]xfade=transition=fade:duration=0.6:offset=<klipplängd − 0.6>[v]" \
  -map "[v]" -an -c:v libx264 -crf 26 -movflags +faststart video-varfor-forvandling.mp4
```

`-loop 1 -framerate 24 -t` på logotypen är nödvändigt — utan dem blir kortet
vitt och tomt (hände 2026-09-18). `settb=1/24` på båda ingångarna, annars
vägrar `xfade` ("timebase do not match"). Loggan ska fylla **~70 % av
bredden** — 43 % såg ut som ett misstag. **Titta på sista bildrutan.**

**Den lugna filmen ur ett eget foto** (långsam inzoomning) — till Varför och,
suddad, till kontaktsektionen. Välj kundens ljusaste, gladaste bild — blå
himmel slår grå puts. Till Varför används de första sex sekunderna (bara
inzoomningen) följt av logokortet; ping-pong-versionen är till kontaktfilmen.

```sh
ffmpeg -y -loop 1 -i foto.jpg -vf "crop=<16:9-ruta>,scale=7680:-2:flags=lanczos,zoompan=z='1+0.08*on/216':x='(iw-iw/zoom)*0.6':y='(ih-ih/zoom)*0.25':d=216:s=1920x1080:fps=24" \
  -frames:v 216 -an -c:v libx264 -crf 20 in.mp4
ffmpeg -y -i in.mp4 -filter_complex "[0]split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]" \
  -map "[v]" -an -c:v libx264 -crf 29 -preset slow -movflags +faststart video-hero.mp4
```

Uppskalningen till 7680 före `zoompan` tar bort darret. Stående: samma sak med
`crop` till 9:16 runt motivet och `s=720x1280`. Håll liggande under ~3 MB.
Finns inget eget foto som håller: ett 720p-klipp uppskalat med
`scale=1920:-2:flags=lanczos` duger under slöjan.

**Kontaktfilmen:** hero-filmen igen, nedskalad och **lätt** suddad:
`-vf "scale=960:540,boxblur=3:1" -crf 30` (~250 KB). Mallen lägger 4 px
CSS-oskärpa ovanpå och en slöja som bara är tät bakom texten till vänster.
Motivet ska gå att känna igen som en film i en stillbild — en närbild av en
slät vägg blev en platt grå toning och underkändes av design-loopen 2026-09-18.

**Postrar** är alltid den färdiga filens bildruta 0:
`ffmpeg -i fil.mp4 -frames:v 1 -update 1 -q:v 3 poster.jpg`.

## Steg 3 — Copyn

**Bärande idé först.** EN mening som är (a) sann för kunden, (b) särskiljande i
nischen och (c) det filmen i Varför visar. Den står som `varfor.lead` och ekar
i `hero.ingress`. En sida som följer varje formregel men saknar idé har ratats
med "hela copyn är värdelös".

- **Heron har ingen copy.** Logotypen, `hero.ort` (en ort eller ett område,
  som firman själv skriver det — utelämnas om ingen är verifierad) och
  `hero.tjanster`: firmans **två** viktigaste tjänster, ett ord var
  (`['Måleri', 'Fasad']`). Mallen sätter "&" emellan och punkt efter. Bärande
  idén bor i Varför-sektionens rubrik och ingress, inte här.
- **Tjänstebandet** (`tejp`): åtta korta ord, tjänster och gärna orter, ett
  eller två ord var. Utelämnas fältet tar mallen tjänsternas namn och punkter.
- **Ärlighet som positionering.** Minst en mening som avstår försäljning
  ("Räcker det att måla om sockeln säger vi det"). Den bor i Varför-punkterna.
- **EN handling per sida.** `cta.txt` (lång), `cta.kort` (header, sidflik utan
  telefon), `cta.lank` (kortlänkar) — samma verb i alla tre. Nischens lägsta
  åtagande: hembesök < mätning < offert < köp.
- **Varför-punkterna** är `{ rubrik, text }`: tre–fyra ord i rubriken, en
  mening i texten, allt inom VERIFIERAT.
- **Om oss** är deras historia med deras ord. Två stycken. `om.bevis` är tre
  **ord** ("15+ år", "F-skatt", "24 timmar") med en förklarande rad — aldrig
  räknare, aldrig påhittat.
- **Jobbandens bildtexter** (`txt`) säger vad som gjordes, 2–4 ord. `alt`
  beskriver bilden. Skriv aldrig "håll muspekaren över" — mobilen har ingen.
- Rytm: brödtext i människoton med varierad meningslängd. Kolon hellre än
  tankstreck. Knapptext = handling, aldrig "Läs mer" eller "Skicka".
- Svenska, du-tilltal, inga klyschor. Personligt varumärke → jag-form.

### Tjänstesidor (undersidor per tjänst)

En tjänstesida är en egen route under kunden (`<kund>/<tjanst>/page.js`) med samma mall
och ett eget `data`-objekt. Det gemensamma (tema, logotyp, kontakt, formulär, Varför, Om
oss, steg, länklistor) ligger i en datafil i kundmappen, t.ex. `gdmaleri/_gd.js`
(understrecket = ingen route). Varje sida: egen titel och beskrivning, JSON-LD `Service`
med `provider` = huvudsidans entitet (`@id`), inget betygsschema, `noindex` som
huvudsidan. Tjänstekorten = deltjänsterna (korta texter, punkterna bär innehållet),
omdömen som handlar om just den tjänsten (fasta, inte `levande`), egen FAQ, belagda
projekt med ort och yta. Huvudsidans kort länkar dit (`lank`), footerns Tjänster-kolumn
(`footer.tjanster`) och mobilmenyn (`nav.extra`) också. QA:n kör per route.
Förebild: GD Måleri 2026-10-08 (efter marlonshantverksgrupp.se).

## Steg 4 — Datafilen

Kopiera `swedcro/page.js` och byt innehållet. Fälten:

| Fält | Innehåll |
|---|---|
| `namn`, `sprak` | Firmanamnet. `sprak: 'nb'` för norska |
| `kund` | Valfritt. `kund: true` = sidan är **kundens egen, inte ett förslag** (GD Måleri 2026-10-09, första kunden på mallen): ingen demo-knapp, ingen Bahko-modal (`modal` behövs inte i data), ingen "Förslag byggt av Bahko Byrå" i footerns bottenrad (bara © och org.nr), popupen tar demo-knappens plats. Kräver `formular` med kundens egen nyckel (annars går förfrågningarna till demonyckeln med "förslaget" i ämnet). Sök igenom all renderad text på varje route efter förslag/prototyp/Bahko/demo före leverans — mallen tar bara bort sina egna rader, kundens data (metadata, `modal`, `formNot`, kvittenser) städas för hand. Utan fältet renderas allt exakt som förut (pixeljämfört på swedcro). |
| `layout` | Valfritt. `'styrelse'` = mallens **andra sidstruktur** (GD Måleri BRF 2026-10-09, Mathias: "två olika strukturer för BRF och vanliga demon", efter alviksmaleri.se:s BRF-sida fast lugnare): **1** ljus delad hero utan film (`hero.eyebrow?`, `hero.h1: ['rak', 'kursiv poäng']` = text-h1 i Outfit, `hero.ingress`, `hero.knapp { href, txt }` + Ring-knappen, `hero.bevis[]` tre etiketter, `hero.bild { src, w, h, alt }` stillbild 4:3, valfritt `hero.lager { src, w, h, alt }` litet kort över bildens hörn, t.ex. Reco-kortet) · **2** `steg` som **numrerad lodrät process** (siffror är beställda här, 5 steg) med rubriken klistrad till vänster · **3** `tjanster.kort[]` som **rader**, bild/text omväxlande, `tjanster.not` under (illustrationsbilder märks här, jobbanden finns inte) · **4** `varfor` som **ljust** block på kräm, punkter i vita kort, ingen film · **5** omdömen (samma komponent; valfritt `omdomen.recoBetyg { varde, antal, href }` = verifierat Reco-betyg som bricka utan Googles G) · **6** frågor · **7** bokning + kontakt (`kontaktSektion.kundtypVald: 'BRF'` = förbockat val) · footer. Inget `tejp`, `jobb`, `om`, `instagram`. Headern är vit från start. Utan fältet renderas allt exakt som förut (pixeljämfört på swedcro och gdmaleri 2026-10-09). QA: sjunde argumentet `styrelse` |
| `tema` | De sex färgerna (se Designen) |
| `logo` | `{ src, w, h, alt, topp, ljus }` — `ljus` är en ljus variant för heron (valfri). `topp: 'fri'` (kräver `ljus`) = ingen bricka/rundel i headern: ljusa varianten över filmen, egna färger efter skroll (GD Måleri 2026-10-08). Eller utelämna `logo` och sätt `ordmarke: 'Namn'` |
| `kontakt` | `tel`, `telHref`, `epost`, `adress`, `oppet`, `ig`, `igHandle`, `fb`, `orgnr` — bara verifierade, resten utelämnas |
| `cta` | `txt`, `kort`, `lank` |
| `nav` | `vanster` och `hoger`, två länkar var (logotypen hamnar emellan) · valfritt `extra: [{ href, txt }]` = fler länkar bara i mobilmenyn, t.ex. tjänstesidor som inte ryms i pillret (GD Måleri 2026-10-08) |
| `hero` | `ort`, `tjanster: ['Ett', 'Två']`, `video`, `videoMobil`, `poster`, `posterMobil` — och `h1` (rader) bara när logotyp saknas |
| `tejp` | Åtta korta ord till bandet under heron (valfri) |
| `tjanster` | `eyebrow`, `rubrik`, `lead`, `kort[]`: `id`, `namn`, `bild`, `alt`, `text`, `punkter`, valfri `video` (tyst 4:3-film i stället för bilden; `bild` blir poster, `alt` aria-label; laddas via LatFilm, GD Måleri 2026-12-11), **`marke`** (runt 3D-märke, se Tjänsternas ikoner; ALLTID på nya demos), `ritning` (JSX-paths, viewBox 200×120, bara reserv), valfri `lank: { href, txt }` = kortet leder till tjänstens egen sida i stället för formuläret (texten säger vart, t.ex. "Allt om fasaden", aldrig "Läs mer") · valfritt `kolumner: 3` = tre kort i rad, 3 → 3 → 1 (för en undersida med tre kort; utan fältet 4 → 2 → 1) · valfritt `lattKort: true` = kortrubriker i `accentText` vikt 600 och punkter grå vikt 400 (GD Måleri 2026-10-08, kundens önskemål) |
| `priser` | Valfritt (Rena Rör 2026-11-11, Mathias: "gör det"): `{ eyebrow, rubrik, lead, kort: [{ namn, pris, villkor?, ingar[], ingarEj?[], utvald?, etikett? }], not? }` = **prislista som kort** i egen sektion `#priser` direkt efter tjänsterna (2 → två kolumner, 3 → tre, 4+ → fyra; en kolumn under 900 px). `utvald: true` = accentram, fylld knapp och `etikett` som piller. `ingarEj` = grå rader med streck. **Bara priser kunden själv publicerat** (källa och datum i VERIFIERAT, och säg om moms/ROT som kunden gör). Knappen bär `cta.lank`. Utan fältet renderas sidan exakt som förut (QA grön på swedcro och stahlgrensvvs). Lägg gärna `#priser` i `nav.vanster` |
| `siffror` | Valfritt (Rena Rör 2026-11-11): `[{ tal, efter?, text }]` = mörk rad direkt efter tjänstebandet där talen **räknas upp från noll på 1,8 s och glider upp på plats när raden skrollas in** (`_mall/Raknare.js`, liten klientkomponent med IntersectionObserver, Mathias: "siffrorna ska gå uppåt som en rörelse"; en scroll-bunden CSS-räknare stannade på fel siffra och ratades; utan JavaScript eller vid minskad rörelse står slutsiffran direkt, skärmläsare får slutsiffran). Bara kundens egna siffror med källa i VERIFIERAT |
| `omdomen.lappar` | Valfritt (Rena Rör 2026-11-11, Mathias: "klisterlappar som går som ett band"): `true` = omdömena som **klisterlappar** i fyra pappersfärger, lätt snedställda med en tejpbit, i ett band som rullar åt vänster (paus vid hover, stilla med sidledsskroll vid minskad rörelse). Samma `lista[]` som korten |
| `hero.lank` | Valfritt (Rena Rör 2026-11-11): `{ href, txt }` = en stillsam understruken länk under heroknapparna, t.ex. "Se prislistan" |
| `jobb` | rubrikfält + `rad1[]`, `rad2[]`: `src`, `alt`, `txt` · `not` · `tid` (varvtid, ~10 s per bild) · valfritt `utvalda: [{ src, w, h, alt, etikett?, txt, lank?, video? }]` = upp till tre stående bilder (3:4) med bildtext ovanför banden (`video` = tyst 3:4-film som spelas i stället för bilden, `src` blir posterbild, `alt` blir aria-label; laddas först nära skärmen via LatFilm, GD Måleri 2026-12-10), t.ex. en **före/efter-bild** först (GD Måleri 2026-10-09). Före/efter: två egna foton av samma yta, perspektivjusterade mot varandra (OpenCV, passpunkter i fönsterhörn), vänster halva före och höger halva efter, små etiketter inbrända, webp; alt-texten och `not` säger att bilden är sammansatt |
| `varfor` | rubrikfält + `punkter[]`, `video`, `poster`, `videoAlt` |
| `om` | `eyebrow`, `rubrik`, `kortRad` (orten under logotypen), `stycken[]`, `bevis[]` · valfri `bild: { src, w, h, alt, rundad? }` visar en bild (t.ex. ett Reco-märke) i stället för logotypen på Om-kortet; `rundad: true` = bilden ÄR ett kort (Recos hela märkeskort): hela bilden upp till 440 px, 18 px radie och kortskugga, ingen beskärning · valfritt `utanKort: true` = märket står fritt utan det vita kortet (GD Måleri 2026-10-08: `reco-kort.png` med `rundad` + `utanKort`, ingen `kortRad`) |
| `steg` | rubrikfält + `lista[]`: `namn`, `text`, valfri `ikon` (`kontakt`, `besok`, `offert`, `arbete`, `plan`, `klart`). **Utelämna för att ta bort sektionen** |
| `omdomen` | rubrikfält + `betyg` (bara verifierat), `lista[]`, `not`, `lank` · `betyg` är `{ varde: '5,0', text }` (som swedcro) eller, sedan GD Måleri 2026-10-09, `{ varde: 4.8, antal: 18, text?, href }` = talet formateras ur siffran, stjärnorna avrundas, brickan **länkar till Google-profilen** (maps.google.com/?cid=…) och knappen "Läs alla på Google" kommer av sig själv — som Bromma Trädgårdsservices G-fält. Källan är Googles recensionssida (klistrad av Mathias eller Places-API), antalet inkluderar negativa omdömen · valfritt `recoBetyg: { varde: 4.9, antal: 45, href }` = verifierat Reco-betyg som bricka med ordet Reco i stället för Googles G (GD Måleri BRF 2026-10-09); finns både `betyg` och `recoBetyg` står brickorna **sida vid sida** · valfritt `googleLista[]` = Google-kort (samma kortform: färgad initial, G-märke, `stjarnor: false` när betyget per omdöme inte står i källan) som **egen rad före Reco-widgeten** när `reco` är satt (GD Måleri 2026-10-09; utan `reco` läggs Google-korten i `lista[]`) · valfritt `levande: { google: { placeId \| sok + cid, nyckelEnv?, cacheSek? }, reco: { urlEnv }, max? }` = levande omdömen hämtade på servern (se Levande flöden) · valfritt `reco: { betyg, antal, trovardighet, lank, not }` = **Reco-widget** (GD Måleri 2026-10-09): CSS-karusell (scroll-snap, `::scroll-button`-pilar i nya Chromium, annars svep) med kort ur `lista[]` som då kräver `betyg`, `datum` (ÅÅÅÅ-MM-DD) och `lank` (reco.se/r/<id>) per omdöme, plus statistikrad Omdömen totalt / Snittbetyg / Trovärdighet och Recos logga som länk. Siffrorna ur Recos egen widget eller reco.se, med datum i VERIFIERAT. Fungerar också med `levande` (utan nycklar i miljön visas `lista[]` i widgeten, högst `levande.max`). Kör QA med betyg `ja` (siffrorna är ett verifierat betyg; `sajt` underkänner dem) |
| `instagram` | rubrikfält + `bio`, och `koder[]` **eller** `kort[]`. Utelämna helt om kontot saknas · valfritt `levande: { env, antal? }` = de senaste inläggen ur ett Behold-flöde eller en IG-token i env (se Levande flöden) |
| `fragor` | rubrikfält + `kort` (rubrik, text), `lista[]` (q, a) — 6–8 frågor, pengar och risk först. `a` får vara JSX med en källänk (t.ex. Skatteverket); mallen stryker under länken |
| `kontaktSektion` | `eyebrow`, `rubrik`, `lead`, `checkar` (tre), `video`, `poster`, `formRubrik`, `placeholder`, `formNot` · valfritt `kundtyp: ['Privatperson', 'Företag', 'BRF']` = obligatoriskt val som knappar överst i formuläret, skickas som fältet `kundtyp` · valfritt `kundtypVald: 'BRF'` = det valet förbockat från start (BRF-sidan 2026-10-09) · valfritt `formNotBock: true` = bock framför `formNot` (t.ex. "Vi återkommer inom 24 timmar") · valfritt `epostNamn: 'email'` = e-postfältets namn (Web3Forms autosvar går bara till fältet `email`; utan fältet heter det `epost`) (GD Måleri 2026-10-08) · valfritt `meddelandeEtikett: 'Kort om bolaget'` = egen etikett på fritextfältet när mallens "Kort om jobbet" inte passar nischen (Vantooro 2026-10-09) |
| `bokning` | Valfritt: `{ url, txt, not?, ringUrl?, ringTxt?, kortTxt?, inbaddad? }` = vanliga länkar till kundens bokningssida (t.ex. Cal.com) i ny flik: konturknapp + textlänk + rad under kontaktbockarna (på mobil efter formuläret), och `kortTxt` som pillänk i frågekortet. Ingen klient-JS, aldrig en API-nyckel. Formuläret förblir huvudvägen (GD Måleri 2026-10-08) · valfritt `inbaddad: { eyebrow, rubrik, lead, titel, src? }` = **kalendern inbäddad** som `<iframe loading="lazy">` i egen sektion `#boka` mellan Frågor och Kontakt (rubrikfält + ram + `ringTxt`-länken under); knappen i kontaktsektionen utgår och `kortTxt` pekar på `#boka`. Ingen embed.js. `src` utelämnad = `url` + `?embed=true&theme=light`. **Cal.com:** `/embed`-routen är tom utan embed.js (sidan står `visibility: hidden`), `?embed=true` på vanliga bokningssidan fungerar; `theme=light` annars mörk kalender hos besökare med mörkt läge; inga X-Frame-Options. Höjden är fast (880 px dator, 1 680 under 840 px, 1 420 under 560 px) så kalendern och formulärsteget ryms utan egen skroll. **Klicka inte på tider i test** — Cal reserverar tiden i några minuter (GD Måleri 2026-10-08) |
| `formular` | Valfritt, bara när kunden har en egen Web3Forms-nyckel: `{ nyckel, amne, fran, kvittens: [rubrik, text] }`. `{falt}` i `amne` byts mot fältets värde (`'Ny förfrågan – {kundtyp}'`). `amne: null` / `fran: null` = inga `subject`/`from_name` i anropet, så gäller kundens inställningar i Web3Forms-panelen (GD Måleri: panelen har `{field:kundtyp}` i ämnet). Utan fältet: demonyckeln, ämnesraden "<namn>: ny förfrågan från förslaget" och avsändaren "Bahko-förslag" |
| `samarbeten` | Valfritt: `{ eyebrow, rubrik, lead?, lista: [{ namn, text, href, bilder: [{ src, w, h, alt, hojd? }] }] }` = logotypremsa **sist på sidan, efter kontakt, före footern**, i båda layouterna (GD Måleri 2026-10-09: Reco, Flügger, Trygg-Hansa). Valfritt `band: true` = **rullande band** i stället för korten (GD Måleri 2026-10-09 kväll, som kundens eget band på gdmaleri.se): rubriken ovanför, märkena i färg rullar åt vänster med samma `rulla`-loop som tjänstebandet, paus vid hover, toning i kanterna, kopian `aria-hidden` med tomma `alt`, stilla och sidledsskroll vid minskad rörelse, noll klient-JS. Varje post i `lista[]` är ett märke (`href` valfri: utan länk blir det en `span`; `text` blir `title`), `hojd` = optisk höjd (ordmärken ~40–54, runda brickor ~72). Minst 7–8 märken så gruppen är bredare än 1440 px. Varje post är en länk i ny flik (`target="_blank" rel="noopener"`) med en eller flera bilder (Reco: årsbrickorna 2024–2026 + "3 år i rad") och en rad under; `hojd` = optisk höjd i px (ordmärken ~36–46, runda brickor ~68). Gråskala → färg vid hover, färg hela tiden utan hover. **Bara belagda samarbeten** (källa i VERIFIERAT) och **officiella logotypfiler** (partnerns egen sajt eller presssida, SVG; hitta aldrig på en logotyp — saknas fil: ordmärket i text och flagga). Mobil: 2 kolumner, en post med flera bilder spänner båda. QA tar `samarbeten` som sista sektion |
| `popup`, `footer`, `modal` | `rubrik` + `text` · `text` (`modal` utelämnas när `kund: true`) (+ valfritt `tjanster: [{ href, txt }]` = footerns Tjänster-kolumn länkar dit i stället för till korten · valfritt `bild: { src, srcMobil?, alt }` = **foto som bakgrund i footern** (GD Måleri 2026-10-09: Stockholms siluett i skymning): `object-fit: cover` i samma höjd som förut, slöja av `mork` på 78 %, ljus text `#CBD5E1`, rubriker vita, ikoner i `accentLjus`, `logo.ljus` i stället för logotypen; `srcMobil` = stående beskärning runt motivet under 760 px. Bara fria foton (Unsplash/Pexels-licens, fotograf + länk i leadfilen och i datafilen) eller en genererad bild, aldrig en nätbild med okänd upphovsrätt. Mät kontrasten på riktiga pixlar (texten genomskinlig, bakgrunden samplad under varje textruta) — QA:n mäter mot `mork` och ser inte fotot. Utan fältet är footern exakt som förut, pixeljämfört på swedcro) · `rubrik` + `text` |

"Rubrikfält" = `eyebrow`, `rubrik: ['rak del', 'kursiv del']`, `lead`.

### Levande flöden (valfritt, GD Måleri 2026-10-08)

`_mall/levande.js` hämtar Google-omdömen (Places API (New), högst 5, Googles
relevansordning), Reco-omdömen (API-URL från Reco) och Instagram-inlägg (Behold
JSON-flöde eller IG-token) **på servern** med `revalidate` 6 h. Noll klient-JS.
Nycklar och flödes-URL:er bara som miljövariabler i Vercel (`GOOGLE_PLACES_KEY`,
kundens egna t.ex. `GDMALERI_RECO_URL`, `GDMALERI_IG_FLODE`) — **aldrig i repot**.
Saknas nyckeln eller svarar källan inte ritas det statiska innehållet exakt som
förut, och sidan förblir helt statisk. Google-korten får författarens bild, namn
med profillänk och textattributionen "Google Maps" (Googles krav), och G-märket
bara där. `cid` jämförs mot profilens `googleMapsUri` så att fel firma aldrig
visas. Ingen JSON-LD av detta (svartlistan). Testa mot en lokal fejkserver
(`GOOGLE_PLACES_BAS=http://localhost:…/v1` och http-URL:er i env) före leverans.
Vad kunden behöver och vad det kostar: `1-byran/intern-tillvaxt/leads/gdmaleri.md`.

**Linjeritningarna** lever kvar som ikoner: enkla `<path>` i 200×120, nischens
eget språk (husgavel, panel, tapetvåd). Håll dem grova — de visas i 60 px.

## Logotypen

**Kundens egen logotyp** — i headerns mitt, på Om oss-kortet, i
Instagram-ringen, i footern och på filmens slutkort. Det är det första de
tittar efter. Hämta den ur deras egna kanaler (sajtens header, `og:image`,
profilbilden), eller fråga Mathias.

- **Frilägg den.** Nyckla bort bakgrundsplattan så filen har alfa. Halo efter
  nycklingen tas bort med erosion. Är originalet litet: skala upp och be om
  vektorfilen. Är loggans egen fil avklippt (R. Olssons slogan): beskär bort
  det trasiga och flagga det.
- **`topp` styr hur den syns över filmen**, innan headern blivit vit:
  `'vit'` = vit siluett som tonar till egna färger vid skroll (mörka
  logotyper med tydlig form) · `'bricka'` = liten vit bricka bakom
  (flerfärgade, detaljrika eller redan ljusa märken som blir en klump som
  siluett) · utelämnat = som den är (ljusa logotyper). **Titta på siluetten
  i 1x** — går firmanamnet inte att läsa är det `'bricka'`. Tredimensionella,
  flerfärgade märken med text i (Swedcro) blir nästan alltid en klump; de är
  `'bricka'` från början.
- **Hitta aldrig på en logotyp.** Går den inte att få fram: `ordmarke`, och
  flagga i leveransen att logotypen saknas. Slutkortet får då ordmärket satt
  med ffmpeg `drawtext` i Outfit.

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

## Steg 5 — Verifiering (obligatorisk före merge)

**Mät, tro inte.**

1. `cd web && rm -rf .next && npx next build`. (`readlink EINVAL` på
   `.next` = rensa mappen och bygg om. Aldrig två byggen samtidigt.)
2. `npx next start -p <port>` och kör QA-skriptet, som bor i skillens mapp:

   ```sh
   cp .claude/skills/hemsidor/qa.mjs web/qa.mjs && cd web
   node qa.mjs <route> <port> "<början på firmanamnet>" "<förra leadets namn|lorem>" <betyg ja|nej|sajt> <inbaddat|kort|ingen> [standard|styrelse]
   ```

   Sjunde argumentet `styrelse` kör kontrollerna för den andra layouten (ljus hero
   med text-h1, header vit från start, numrerad process, rader, ljust Därför-block,
   tryckytor ≥ 44 px på hela sidan, helsidesbild `*-hela.png`).

   **Ta bort `web/qa.mjs` före commit.** Skriptet kontrollerar på 1440 och
   390 px: sektionsordning, exakt en h1 i Bebas Neue som ryms på raden, att
   siffer-raden är borta, att heron är ren (logotyp, ort, två tjänster, två
   knappar, centrerad), tjänstebandet åt vänster, resan utan siffror, ingen
   not under filmen, headerns toning, logotypen mitt i pillret, kontrast över
   filmen i fem bildrutor (ort, tjänsterad, header, kontaktrubrik; stor text
   kräver 3:1),
   **kontrast på all övrig text**, minst tre formulärknappar + popup + sidflik,
   tjänstekortens bilder, att banden rör sig åt var sitt håll, mörk
   Varför-sektion, filmens längd och ljusa slutbild, logotypen i Om oss och
   footer, omdömesreglerna, Instagram-inbäddningarna (HTTP 200), frågorna,
   formuläret, att all media laddar och att ingen bild står i två sektioner,
   versalrader, sidledsskroll, tryckytor ≥ 44 px, minskad rörelse.
3. **`color-mix()` svarar `color(srgb 1 1 1)`**, inte `rgb(…)`. Ett
   mätskript som läser det som rgb ser vitt som svart — det gav ett falskt
   underkänt 2026-09-18 och en onödigt mörk slöja. Skriptet hanterar det;
   egna mätningar måste också.
4. **Titta på bilderna** i `.tmp/<route>/qa/`: hero, varje sektion, footer, i
   båda bredderna — och `*-varfor-slutbild.png`, där logotypen ska synas.
5. `md5sum web/public/<kund>/media/*` — unika hashar = antal filer. Och ingen
   fil i mappen som sidan inte använder.
6. Färgerna i `tema` mätta mot kraven i tabellen ovan.

## Steg 6 — Leverans

- Leadfilen `1-byran/intern-tillvaxt/leads/<kund>.md` (vad som är verifierat, flaggor, DM-utkast)
  och en rad i `1-byran/intern-tillvaxt/leads/demolankar.md`.
- Gren från färsk `origin/main` (`git fetch` först). Lägg bara till demons
  egna sökvägar — **aldrig `git add -A`** (junctions i `.claude/skills/`, och
  Brommas filer hör inte hit). Commit-meddelanden med citattecken skrivs till
  fil: `git commit -F`, `gh pr create --body-file`.
- **Ingen merge utan att Mathias skriver "merga".** Batcha flera demos i EN
  pull request — varje push och merge kostar deploys, och taket delas med
  kundsajterna.
- Efter merge: kontrollera deployen via Vercel (`list_deployments`) eller
  `gh api repos/BahkoStudio/BahkoByra/commits/<sha>/status`. **Polla aldrig
  bahkobyra.se** — hela domänen 403:ar från Mathias IP.
- Ersätter demon en redan skickad länk under `/cloud/<kund>/`: redirect i
  `next.config.mjs` (mönstret finns — sök på shabifix). Filen är helig.
- Flagga i leveransen: saknad logotyp, obekräftat firmanamn, exempelomdömen,
  lånade eller genererade bilder, och varje kontroll du inte kunde köra.
- Varje leverans följs av en färdig mejl-/DM-text på högst två meningar.
- **Ändras arbetssättet ska det in i den här filen**, och den globala kopian
  `~/.claude/skills/hemsidor/` synkas (SKILL.md + qa.mjs) — en skill som bara
  låg i repot var en gång osynlig och kostade ett helt demobygge.

## Varför skillen finns

En lead ska kunna få ett förslag samma dag, byggt på sanningen om just den
kunden, som ser ut som något ett stort bolag har betalt för. Mallen är färdig
— det enda nya är kunden.
