# Kallaway-stilen, steg för steg

Godkänd av Mathias 2027-01-02. Förebilden är formatet i @kallawaymarketings reels, inte innehållet: låna aldrig namn, bilder, klipp, musik eller text därifrån. Bahkos egna val är grönt, svenska och ordet DEMO.

`K` = `scripts/kallaway/k.py`. Alla tider är **bilder**, 30 per sekund. Arbetsmapp: `C:/Users/mathi/reels/<namn>/`. Kör med `PYTHONUTF8=1`.

| Steg | Kommando | Tid | Du gör |
|---|---|---|---|
| 1 | `python K start <raw.mp4> <mapp> --ledtrad "..."` | 2 min | väljer fraser i `film.json` |
| 2 | `python K klipp <mapp>` | 2 min | läser att det hänger ihop |
| 3 | Higgsfield, cirka 25 krediter för 45 s | 5 min | skickar, väntar, hämtar |
| 4 | `python K mask <mapp>` | 4 min | tittar på kanten och rummet |
| 5 | `python K rum <mapp>` | 20 min, i bakgrunden | skriver `film.mjs` under tiden |
| 6 | `python K graf <mapp> 30 150 400` | 20 s | tittar, rättar, kör om |
| 7 | `python K prov <mapp> 30 150 400` | 1 till 2 min | ser grafik och film ihop |
| 8 | `python K klar <mapp>` | 4 min | granskar |

Steg som tar över två minuter körs i bakgrunden. Polla inte, du får besked när de är klara.

## 1. Fraserna

`start` skriver numrerade fraser med tider och skapar `film.json`. Fyll i `fraser`: `[start, slut, paus efter]` i sekunder i råfilmen, i den ordning de ska komma.

```json
"fraser": [[1.05, 4.15, 0.03], [4.60, 8.40, 0.05], [12.50, 16.80, 0.24]]
```

- Ta med cirka 0,3 s luft på var sida. Skriptet skär tätt intill talet, och klipper tystnad inne i frasen.
- Paus: 0,02 till 0,05 mitt i en mening, 0,12 till 0,16 mellan led, 0,20 till 0,34 efter en poäng, 0 sist.
- Omtagningar: behåll den sista hela. Ta bort felsägningar och prat till någon annan. Lägg aldrig till något han inte sagt.
- `ram`: `null` om hattens topp och huvudets mitt ligger rätt (start säger det). Annars `[x, y, bredd, höjd]` i råfilmen, i 16:9.
- Stående film går inte i den här stilen. Använd `reel.py`.

## 2. Klippet

`start` säger om hattens topp och huvudets mitt ligger rätt. Rätta `ram` redan här, inte efter maskerna.

`klipp` skriver ut varje ord med bildnummer. Läs det som en tittare. Rätta `fraser` och kör om tills det sitter, **innan** något skickas till Higgsfield: klipps filmen om efteråt måste maskerna köpas igen.

## 3. Higgsfield

Säg priset om jobbet blir över 100 krediter, annars kör. Varje `d`-fil ger en mask `u`, varje `b`-fil en förbättrad bild `t`.

1. `media_upload` med `{"files": [{"filename": "d0.mp4", "content_type": "video/mp4"}, ...]}`.
2. `python K skicka <mapp> d0.mp4 "<upload_url>" d1.mp4 "<upload_url>" ...`, sedan `media_confirm` med `{"type": "video", "media_ids": [...]}`.
3. Masker: `remove_background` med `{"params": {"media_id": "...", "media_type": "video"}}`, en per d-fil.
4. Förbättring: `upscale_video` med `{"params": {"provider": "topaz", "video_id": "...", "resolution": "1080p", "aspect_ratio": "16:9"}}`, en per b-fil.
5. `jobs_wait`, sedan `python K hamta <mapp> u0.mp4 "<adress>" t0.mp4 "<adress>" ...`. Varje rad ska säga ok.

Säger ett maskjobb "Something went wrong" är biten för lång. Skriptet delar vid högst 237 bilder av det skälet.

## 4 och 5. Friläggning och rum

Titta på `granskning/mask.jpg` (kanten ska vara hel, inga bitar av väggen mellan fingrarna) och `granskning/rum-prov.jpg` (hud ska se ut som hud, väggen ska vara mörk och lugn). Starta sedan `rum` i bakgrunden.

- Annat ljus i rummet än vanligt: justera `farg.txt` (ett ffmpeg-filter) och kör `python K rum <mapp> 200 600` för nya provbilder, innan du startar hela.
- Ljuset är inställt för den gröna hatten och den gröna tröjan, och bara provat med dem. Andra kläder: sätt `"hatt": 0` eller `"troja": 0` och titta extra noga på provbilderna. `"lampa": null` tar bort ljuslisten bakom honom, `[x0, x1, y0, y1]` flyttar den.
- Ett fel i enstaka bilder rättas för hand i `ritat.json` (ytor som ska bort) eller `fyllt.json` (ytor som ska vara täta): `{"1030": [[[x, y], [x, y], [x, y]]]}`, i 1920x1080. Kör `mask` igen.
- `rum` slutar med en lista över ställen där masken kan blinka. Titta på de fem första i `granskning/blink.jpg`. Är handen hel och ser ut som i råfilmen är det vanlig rörelse: gå vidare. Saknas en bit: `fyllt.json`.

## 6. Grafiken, film.mjs

Läs [exempel-film.mjs](../scripts/kallaway/exempel-film.mjs) en gång: det är den godkända filmen. Skriv en ny `film.mjs` i mappen, kopiera aldrig texten.

**Bestäm diagrammet först.** Ett och samma diagram går genom hela filmen och förändras med det han säger. Fyra delar: hook (ljus), skillnaden eller problemet (svart), lösningen i samma diagram (svart), uppmaningen (ljus).

```js
export const SCENER = [['L', 0, 59], ['F', 59, 139, 1, 1.05], ['B', 139, 279], ...];
export const ORD = [[0, 'Vad'], [20, 'skiljer'], [103, '*3 miljoner*'], ...];
export const LJUD = [[0, 'duns', -19], [139, 'svep', -16], ...];
export default ({ N, set, to, ft, inn, pop, rubrik, ... }) => {
  const h = hook({ rad1: '...', rad2: '...', v: {...}, h: {...} });
  const min = svart('del', 'dv', `...html...`);
  kam('#dv', 540, 700, 1, 540, 700, 139); kryp('#dv', 540, 700, 1.03, 540, 700, 139, 279);
  const c = cta({ start: 1305, skriv: 1317, skicka: 1331 });
  return { html: h + min + c, plats: { hook: [[0, 59]], del: [[139, 279]], cta: [[1305, N]] }, varldar: ['dv'], css: '' };
};
```

**SCENER**: `L` ljus ruta, `B` svart ruta, `F` helskärm med zoom från och till. De ska följa på varandra utan glapp, från 0 till N. Lägg bytena på ett ord som börjar, inte mitt i.
- Hook 50 till 60 bilder, sedan hårt klipp till helskärm innan meningen är slut.
- Helskärm 35 till 40 % av tiden: vid vändningar och när han vänder sig till tittaren. Rutan när något visas. Aldrig över 7,5 s i rutan i sträck.
- Zoom: `1, 1` står still, `1, 1.07` glider in, `1.12, 1.12` är hoppet vid extra tryck.

**ORD**: undertexten, ett ord i taget, två om de är korta. Gemener och vanlig stor bokstav, aldrig versaler. Orden som bär meningen mellan stjärnor: de blir kursiva. Utgå från `ord-utkast.txt` och rätta det som hörts fel.

**LJUD**: en effekt per händelse i bild, på samma bild som händelsen. Nivå -13 till -22. Effekter: svep, svep-kort, duns, klick, pop, klang, fel, tangenter, linje.

| Funktion | Gör |
|---|---|
| `hook({rad1, rad2, v, h})` | färdig ljus hook: två rader och ett kort med två halvor `{ikon, antal, stort, litet}`. Det röda frågetecknet i mitten är ett tillåtet undantag från ribban, `fraga: false` tar bort det |
| `ljus({rad1, rad2, html})` | egen ljus hook: samma åkning, rubriker och vita kort (820 x 640), men du ritar innehållet. `html` räknas från kortets övre vänstra hörn. `id` och `start` om den ligger senare i filmen |
| `cta({start, skriv, skicka, svar})` | färdig ljus uppmaning med DEMO |
| `svart(id, varld, html, over)` | svart scen. Allt i `html` följer kameran, `over` står still: lägg rubriker där, då skärs de aldrig av |
| `kam(varld, x, y, zoom, sx, sy, bild, sek)` | punkten x,y i världen hamnar på sx,sy i bilden. Utan `sek`: direkt |
| `kryp(varld, x, y, zoom, sx, sy, fran, till)` | sakta vidare in, så att inget står helt still |
| `rubrik(id, 'Allt byggt *runt honom*', y, bild, stil)` | rubrik där orden glider ihop, det kursiva mellan stjärnor |
| `kr(id, html, fran, till)` | visar något bara mellan två bilder, t.ex. en rubrik |
| `inn(sel, bild, {x, y, d})` | tonar in med lätt oskärpa och kort glid, `d` sekunder (0,24) |
| `pop(sel, bild, d)` | ikon eller bricka växer fram, `d` sekunder (0,2) |
| `ord(id, text)` och `orden(id, text, bild)` | delar en text i ord, och låter orden glida ihop |
| `mot(selA, selB, bild)` | två rader glider ihop från var sitt håll |
| `fram(sel, zoom, bild, sek)` | kameran åker in från `zoom` till 1, som i hooken |
| `rita(sel, bild, sek)` | ritar en linje (`pathLength="1"`, klass `tr` vit eller `gro` grön) |
| `punkt(sel, bana, bild, sek)` | ljuspunkt längs en linje |
| `marke(ruta, text, bild)` | vit text i röd ruta (klass `stamp`) |
| `skak(bild, varld)` | kort skakning när något faller |
| `to(sel, till, bild, sek, kurva)`, `set(sel, till, bild)`, `ft(sel, från, till, bild, sek, kurva)` | fri rörelse, direkt ändring, från och till. Kurvan är gsaps, t.ex. `'power2.inOut'` |
| `js(rad)`, `T(bild)` | egen gsap-rad när inget annat räcker, och bild omräknad till sekunder |
| `ik('hus', storlek)` | ikoner: bil, hus, lur, off, pap, ham, palm, hjalm, per, bock. Egen: lägg till i `IK` |

Färdiga klasser: `nod` med `nt` och `nn` (rund ruta med ikon och namn, `nt pa` grön, `nt fel` röd), `kund` (vit cirkel), `bricka` (svart text på vitt), `balk` (bred ruta), `stap` och `stap gr` (staplar), `koll` (grön bock), `tom` (streckad ring), `plats` och `pn`.

**Mått**: allt viktigt inom x 60 till 1020 och y 220 till 1150. Undertexten ligger på y 1196 till 1276, rutan med honom börjar på y 1405 och hatten når upp till cirka 1300. Ta höjd för kameran: det som zoomas får inte skäras av i kanten.

`graf` stoppar med en förklaring om scenerna inte går ihop. Ge den tre till åtta bilder att titta på, även mitt i rörelserna.

## Ribban

1. Hatten 40 till 110 px över rutan. 30 till 40 i några få bilder är okej, under 30 är fel: ändra `ram`. Händer får gå ut över kanten, utan hack eller fransar.
2. Hårda klipp mellan honom och grafiken. Mellan två grafikbilder åker kameran i sidled, cirka 1 s.
3. Grafikens kamera rör sig mot det som sägs, 1,15 till 1,3 gånger in, och ut till helheten vid sammanfattningen.
4. Ord och etiketter kommer på 0,15 till 0,25 s, på ordet han säger. Inget studsar.
5. Röd ruta bara för det som går fel, grönt för det som fungerar. Högst en röd ruta åt gången. Frågetecknet i hooken är undantaget.
6. Text högst fem ord per rubrik. Stavning kontrollerad. Inga siffror han inte säger, utom en ren uträkning av det han sagt, och aldrig ett annat tal i bild medan han säger sitt.
7. Ljudet -14 LUFS, musiken minst 14 dB under rösten.

## 8. Granska

`klar` mäter och lägger bildark i `granskning/`. Siffrorna ska säga: 0 stillastående, 0 svarta, inga blinkningar, klipp `True`, ljud nära -14.
Titta på **alla** ark (regel 22):

- `hela-*.jpg`: var tolfte bild. Text, ordning, undertext.
- `klipp-*.jpg`: tio bilder i följd vid varje byte, en rad per byte. Ingen tom eller halvfärdig bild.
- `hatt.jpg`: trettio bilder i följd där hatten rör sig mest. Inga hack eller fransar.

Leta efter avskuren text, hatt eller hand med hack, tom ruta, ord som inte stämmer med undertexten. Förstora det du är osäker på: `python K nara <mapp> 848 880 906`, som ger `granskning/nara.jpg`.

Samla allt, rätta en gång, kör `klar` igen. Bara grafik ändrad: `rum` och `mask` behöver inte köras om. Tre rundor (regel 13). Du kan inte höra: be Mathias lyssna i mobilen.

## Fel som redan är gjorda

- Masken en bild fel: räkna alltid i hela bilder (`setpts=N`), aldrig i sekunder.
- Rörelse mätt över ett klipp ger falska spökfingrar. Nollställ vid varje klipp.
- Byt inte ut en trasig bild mot grannbilden: det syns som ett ryck.
- HyperFrames snabbläge gav svarta bilder. `k.py` stänger av det.
- Linjer som skulle ritas hoppade fram: gsap avrundar till hela pixlar. `to`, `ft` och `rita` stänger av det, en egen rad med `js()` behöver `autoRound: false`.
- Text som zoomas in hamnade utanför kanten. Kontrollera sista bilden i varje kameraåkning.

## Säg till Mathias inför nästa inspelning

Liggande 1920x1080, 60 bilder per sekund. Luft över hatten och under händerna, händerna inom bild. Mer ljus framifrån, mörkare bakom. Prata snabbare än vanligt, en mening i taget, och ta om hela meningen vid fel.
