# Kartan i detalj

Flyttad hit ur `CLAUDE.md` 2026-12-24 för att den filen laddas varje session. Här står det som bara
behövs ibland: hela trädet med förklaringar, vad som ligger utanför repot och OneDrive-mapparna.
Reglerna, låsen och Vercel-tabellen står i `CLAUDE.md` och `docs/heligt.md`.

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

## Grenarna

```
1-byran/ .................. README.md = kvistarna
├── hemsidor/ ............. tjänsten + produktionschecklistan (koden bor i web/)
├── seo/ .................. local_seo_delivery.md = månadstjänstens leverans · seo-logg.md
├── content/ .............. byråns EGET content: ig/ dm/ email/ cold-call/ reels/ guider/ apps-script/
│                            + skriv-som-en-manniska.md. ⚠ Inte samma sak som bahkobyra/ (kundernas sajtkod)
└── intern-tillvaxt/ ...... ⭐ sales_methodology.md, cadence, ringmanus, LinkedIn, lead-berikning
    └── leads/ ............ en fil per lead + demolankar.md (index över ALLA demosajter)

2-kunder/ ................. ⭐ README.md = kundresan i fem steg
├── onboarding-avtal/ ..... SOP.md + mallar/ (välkomstmejl, materiallista, uppstartsmöte, avtal)
├── leverans-support/ ..... SOP.md: kanaler, ärenden, månadens fasta arbete
├── rapporter/ ............ SOP.md: vilken rapport, vilken dag, vad den innehåller
├── retention-upsell/ ..... SOP.md: kontrollpunkter, stegen, varningssignaler
└── kunder/ ............... ⭐ EN MAPP PER KUND: hemsida.md · struktur.md · drive.md · seo-geo-aeo.md
    │                        (+ seo-logg.md hos de flesta, inlagg/ mallar/ bevis/ hos Bromma)
    └── _mall/README.md ... facit när en ny kund tillkommer
    ⚠ Kundfilerna PEKAR på sajtkoden i web/, bahkobyra/cloud/ och extern/. De flyttar den aldrig.

3-beast-of-ages/ .......... README.md = kvistkartan · youtube.md = läs först
├── strategi/ ............. kanalen, konkurrenter, utliggare, panelens beslut + vidIQ-rutinen
├── ideer/ ................ idébanken · modelleringsguide.md = reglerna + GRINDEN
├── research/ ............. en faktabank per video innan manus (research-mall.md)
├── manus/ ................ en fil per video: paketet överst, manuset under · README = listan
├── paket/ ................ titel, miniatyr, beskrivning, CTA · thumbnails/ utanför git
├── produktion/ ........... röst, bild, musik, klipp
├── publicering/ .......... checklistan vid uppladdning + uppföljning 48 h / 7 / 28 dagar
├── reference/ ............ källdokumenten bakom reglerna, med bevisbilder
├── skills.md ............. vilka skills och verktyg gren 3 använder, och när
└── konvertering.md ....... väntar på beslut, läs varningen

4-ekonomi-admin/ .......... fakturering.md · kostnader.md · manadsavslut.md
                             Bara rutiner. Belopp, avtal, bank: OneDrive/1 Bahko Byrå/Kunder/<kund>/Avtal/ + Notion
```

## Motorrummet

```
web/ ...................... 🔒 Vercel-projektet bahko-byra bygger HÄRIFRÅN
├── app/
│   ├── (sajt)/ ........... marknadssajten www.bahkobyra.se: startsidan, tjänster, case, nischsidor,
│   │                        /demo, maskotens 404 ([...saknas] → not-found.js)
│   ├── (demo)/ ........... 🔒⭐ ALLA kunddemos — mallen v3 i _mall/DemoSida.js, en mapp per kund
│   ├── komponenter/ ...... ⚠⚡ delat, går även till kundsajterna: Maskot.js (gesterna), MaskotScen.js (ögat), Portfolj.js,
│   │                        StickyBokning.js, Rorelse.js (avslöjningarna), DemoFormular.js, DemoFragor.js
│   └── data.js ........... priser, garantitext, vanliga frågor
├── public/
│   ├── cloud/ ............ 🔒 de statiska demoerna (gamla mönstret) — varje mapp = en länk i någons inkorg
│   │   └── os-4337c997e7/  ⭐ KOMMANDOCENTRALEN (Bahko OS), samma grenar i menyn
│   ├── crm-f2822a6f3a/ ... ⭐ DASHBOARDEN + atagande.json (åtagandena med datum)
│   ├── brand/ ............ brand.json = enda sanningen om varumärket · maskot/ = figurens lager
│   ├── css/ + js/ ........ 🔒 style.css och main.js FRYSTA (delas med cloud/bygg)
│   └── <kund>/ ........... media till Next-demoserna, samma mappnamn som i (demo)/
├── middleware.js ......... 🔒 kunddomänerna kakel0413.se och proffsmaskiner.se
├── next.config.mjs ....... 🔒 host-rewrites: styr vad .se och .cloud visar
└── vercel.json ........... 🔒
extern/ ................... egna Vercel-projekt (extern/README.md)
│                            gdmaleri/ bromma/ renaror/ = 🔒 KUNDSAJTER · hg/ rolssons/ = demos på egna adresser
│                            Ingen egen kopia: kopiera.mjs hämtar mall + sida + media ur web/ vid bygget
bahkobyra/ ................ den GAMLA webbroten (brand, css, img, index.html) — nya filer bor i web/public/
└── cloud/ ................ ⚠ se LASMIG.md: smamaleri/ 🔒, brommatradgardsservice/ 🔒 (gamla sajten), maykaskitchen/ ⚡
.claude/skills/ ........... repots skills, se docs/skills-oversikt.md
.agents/skills/ ........... riktigt innehåll för higgsfield-skillsen
.github/workflows/ ........ ⚡ deploy.yml synkar Mayka's Kitchen till MaykaKitchen-repot
tools/ .................... node tools/<skript>.js · kör `ls tools/` för aktuell lista
├── assets/ ............... 💰 build_mascot.py genererar ALLT varumärkesmaterial
├── gd-rapport/ ........... Google-siffrorna till GD Måleris rapport (gren 2, rapporter)
├── hf-api/ ............... 💰 Higgsfield via API
└── demo/ ................. sidtoppar.cjs, skärmbilder av sidtopparna till portföljen
docs/
├── karta.md .............. du är här
├── bahko_os.md ........... kommandocentralen: moduler, data, rutiner
├── daglig_rutin.md ....... dagens rutin
├── operativa-regler.md ... detaljlagret bakom CLAUDE.md
├── heligt.md ............. 🔒-listan med motiveringar
├── formular-web3forms.md . formulären
├── skills-oversikt.md .... skillsen
├── design/ ............... bar.md = ribban som design-loop dömer mot (+ fler ribbor, design-system.md)
└── superpowers/ .......... revisionens planer och specar
reference/ ................ levande källdokument (3 PDF: säljmetodiken + lokal SEO) — inte skräp
```

**Teckenförklaring:** 🔒 heligt, kräver Mathias ja · ⚡ går live vid push till main · 💰 kostar pengar
eller credits när det körs · ⭐ här bor det viktiga, börja leta här · ⚠ känd fälla.

## Utanför repot

**OneDrive speglar grenarna** (sedan 2026-10-14, ångra-logg i `OneDrive/audits/flytt-os-2026-10-14.csv`):

- `1 Bahko Byrå/`: Hemsidor, SEO, Content (här ligger `bahkobyra-instagram/` med REGLER.md), Intern
  tillväxt (Leads, Sälj, Notion-CRM), Kunder (`<företag>/Avtal/`, `Rapporter/`, `Material/`), Ekonomi
  och admin (Fakturor, Kvitton, Kostnader) och Byrårådet.
- `2 Beast of Ages/`: Regler och guider (Kanalregler.md, Manusregler.md), Videor (en mapp per video),
  Strategi, Idéer, Research, Manus, Paket, Produktion, Publicering, Tittarkurvor, YouTube-rådet och
  Arkiv, plus `Musik och ljud/`.
- `3 Privat/` är privat.

Texten för varje kvist bor i repot, OneDrive har filer som inte hör hemma i git. Undantag: regelfilerna
för Instagram och Beast of Ages, som har sin källa i OneDrive (tabellen "Regelkällor" i `CLAUDE.md`).

**Ligger inte i repot:**

| Vad | Var |
|---|---|
| De globala skillsen | `~/.claude/skills/`, se `docs/skills-oversikt.md` |
| Minnena | `~/.claude/projects/…/memory/` |
| Granskningar av systemet | `OneDrive/audits/` |
| Betalda genereringar | `OneDrive/Dokument/Backups/higgsfield-genererat/` |
| Google Drive | mappen `BahkoByrå` under Min enhet (**G:** på Mathias dator, tidigare H:): contentleveranser, karuseller, Bromma-material |

**Andra egna projekt och äldre material i OneDrive** (inget av dem byggs av någon Vercel; flyttas ett
nytt eget projekt in i repot får det en egen numrerad gren, som `3-beast-of-ages/`):

| Mapp (`OneDrive/`) | Vad |
|---|---|
| `1 Bahko Byrå/Kunskap/rtf-skill/` | YouTube-verktyg (aug 2026): tidsstämplar varje ord i en video och rankar ögonblicken som förtjänar en grafik. README + SKILL.md i mappen; `rtf-claude-design/` bredvid är en körning av det |
| `1 Bahko Byrå/Content/Avatar-bilder/` + `1 Bahko Byrå/Anteckningar och prompter/Prompter 2025/` | Avatarbilder och de gamla prompterna (avatar, sälj) från 2025; youtube-prompten ligger i `2 Beast of Ages/Strategi/` |
| `1 Bahko Byrå/Arkiv 2025/` + `1 Bahko Byrå/Kunder/Bodens (2025)/` + `Shirdell (2025)/` | Äldre kund- och BahkoStudio-material från 2024–2025, före rebranden |
| `3 Privat/Personlig utveckling/` | Utbildningsmaterial (Proctor, Napoleon Hill), inget projekt |

Beast of Ages äldre manus från 2025 och kortformat-djurvideorna (`Short Djur`) raderade Mathias medvetet 2026-10-14.
