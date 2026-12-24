# Skills-översikt

Vilka skills som finns, var de bor och när de används. Kontrollerad mot disken 2026-12-24.
Aktuell lista: `ls ~/.claude/skills` (globala) och `ls .claude/skills` (repots). Hittar du en skill som
saknas här: lägg till en rad.

## Var de bor

- **Repots skills** ligger i `.claude/skills/` och fungerar även i molnsessioner.
- **Globala skills** ligger i `~/.claude/skills/` på Mathias dator och når inte molnet.
- **Samma skill på båda ställena är två skilda kopior.** En ändring i den ena ändrar inte den andra.
  Jämför alltid fil för fil innan du kopierar, åt rätt håll. Läget på morgonen 2026-12-24: `hemsidor` var nyast i
  repot, medan `optimering-general`, `optimering-local`, `optimering-ai`, `bahko-reel` och `ig-karusell`
  var nyast globalt.
- **De åtta `higgsfield-*`** i repot är länkar till `.agents/skills/`. På Windows blir de små textfiler.
  Kör aldrig `git add -A`, då kan länkarna skrivas över.
- Repot är publikt: läs igenom en global skill efter kunduppgifter innan den läggs in här.
- Flytta aldrig en skill-mapp för att "samla" den. Claude Code letar bara på de två ställena ovan.

## I repot

Alla utom `instagram-engine` finns också globalt.

| Skill | När |
|---|---|
| `hemsidor` | Bygga kunddemo eller kundhemsida på mallen v3. Har återbruksläge (0 credits) |
| `video-to-website` | Göra en video till en scroll-sajt |
| `design-loop` | Granska och förbättra en sida mot ribban: en byggare och tre kritiker |
| `optimering-general` | SEO för en sajt: audit, pengasidor, interna länkar, quick win, trafiktapp |
| `optimering-local` | Google Företagsprofil, heatmap, kartan, citeringar, Cowork-uppdrag |
| `optimering-ai` | Synas i ChatGPT, AI Mode, Perplexity |
| `rapport` | Konkurrensanalys, kundrapport, lead-profil |
| `bahko-reel` | Göra en färdig reel av Mathias råfilm |
| `ig-karusell` | Instagram-karusell i Bahkos stil |
| `instagram-engine` | Den gamla veckomotorn för Instagram. `REGLER.md` vinner (se `CLAUDE.md`) |
| `famous-reel-editor` | Reel i grön glasstil med delad ram |
| `motion-design` | Animera loggan, reklamfilm |
| `higgsfield-*` (åtta) | Bild, video, ljud, produktfoto, sajter och miniatyrer via Higgsfield. 💰 |
| `excalidraw-diagram` · `grill-me` | Rita diagram · stress-testa en plan |
| `skill` · `rensa` | Bygga och granska skills · spara läget före `/clear` |
| `demo-recopy` · `scroll-cinematic` | **Avvecklade 2026-08-21**, pekar på `hemsidor` |

## Bara globalt (Mathias dator)

| Skill | När |
|---|---|
| `animeringsloop` `copyloop` `kundloop` `kvalitetsloop` `strukturloop` | Genvägar till `design-loop` med en viss inriktning |
| `manusloop` | Långa manus för Beast of Ages |
| `youtube-roast` · `bahkobyra-roast` | Rådet för Beast of Ages · rådet för byrån. `roast-room` skickar bara vidare till dem |
| `yt-package` `yt-chapters` `yt-edit` `yt-retention` | Titel och miniatyr, kapitel, klipplista, tittarkurva på YouTube |
| `reel` · `video-script` · `video-edit` | Reelmanus · kort manus med hooks · klippa en råfilm |
| `kallaway-karusell` | Mörk karusell med rörligt omslag |
| `bahko-reklamfilm` · `product-launch-video` · `general-video` · `talking-head-recut` | Reklamfilm och annan video |
| `hyperframes` och `hyperframes-*` · `media-use` | Motorn som renderar video, och media till den |
| `higgsfield-faceless-video` | Berättad video utan ansikte. 💰 |
| `ecome-hemsida` | Sida för en enda produkt |
| `kolla-over` · `os-audit` | Bred granskning med fem perspektiv · kontrollera att systemet är aktuellt |
| `watch` · `rtf` | Titta på en video · ord för ord med tidsstämplar |
