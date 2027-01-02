# Ramstilen, den enklare reelen

Fyra kommandon, ingen Higgsfield-kostnad, cirka tjugo minuter. Mathias ram nertill med huvudet över kanten, rubrik och färdiga block. Används när Mathias ber om den, när filmen är stående, eller när det ska gå fort.

`R` = `scripts/reel.py`. Arbetsmapp: `C:/Users/mathi/reels/<namn>/`. Kör med `PYTHONUTF8=1`. `klipp`, `bygg` och `klar` tar en till sex minuter: kör dem med tidsgränsen 600000 ms, ett i taget.
Skripten är provade: läs inte deras kod, felmeddelandena säger vad som ska rättas.

## 1. Vad säger han?

```
python R start <raw.mp4> <mapp> --ledtrad "namn och ovanliga ord, t.ex. ur manuset"
```

Skriver ut numrerade fraser med tider. "liknar" = troligen en omtagning. "(eller: …)" = osäkert hört.
Titta på `utsnitt.jpg`: huvudet ska vara i mitten av den gröna rutan. Skriv `<mapp>/klipp.json`:

```json
{"stil": "ram", "behall": ["2-3", "7", "14-20", [61.2, 64.9]]}
```

- **stil**: `ram` (standard, regel 8) eller `helbild` (han fyller bilden, bara rubrik och undertext).
- **behall**: fraser i den ordning de ska komma, eller `[från, till]` i sekunder när en fras ska delas. `python R ord <mapp> 60 66` visar orden med tider.
- Osäker på vad han säger? `python R hor <mapp> 9 10.7 36 38` lyssnar om, flera ställen i samma körning. Gör det en gång, före `klipp`. Är det fortfarande oklart: ta det som stämmer med meningen och säg det till Mathias.
- Behåll allt han säger. Bort ska bara omtagningar (behåll den sista hela), felsägningar, prat till någon annan och tystnad. Pauser sköter skriptet.
- Valfritt: `utsnitt` [x, y, bredd, höjd], `tempo` (1.12), `"farg": false` om filmen redan är färgad.

## 2. Klipp

```
python R klipp <mapp>
```

Skriver ut det han säger i den klippta filmen, med nya tider. **Läs det som en tittare.** Är en mening trasig, eller sägs något två gånger, rätta `klipp.json` och kör igen. Rader med KOLLA är ställen att läsa extra noga, inte alltid fel. Frilägger huvudet i bakgrunden under tiden, så skriv planen direkt.

## 3. Plan och bygge

Skriv `<mapp>/reel.json` efter [planen.md](planen.md). En del per tanke, en rubrik och ett block per del, och varje rad tänds på ordet han säger.

- Skriv det han säger, kortare. Hitta aldrig på siffror, omdömen eller kunder. Säger han ett tal ska det stå rätt.
- Inga tankstreck. Nämner han garantin ska villkoren med (regel 4).
- Första rubriken är hooken och omslaget: den ska gå att förstå på en sekund utan ljud.
- Sista delen är uppmaningen (`kommentera-cta`), om inte REGLER säger annat.

```
python R bygg <mapp>
```

Stoppar med en förklaring om ett ord inte finns eller något inte får plats. Titta på `prov.jpg` och `ruta0.jpg`: läsbart i mobilstorlek, inget utanför kanten, inget över ansiktet, rätt stavat i rubriker och undertext. Rätta felhörda ord med `ratt` eller `byt`.

**Visa Mathias planen före rendering** (delarna med rubriker, längden och `prov.jpg`) och vänta på ja. Har han redan bett om en färdig film: visa planen i ett kort meddelande och fortsätt.

## 4. Färdig film och granskning

```
python R klar <mapp> --musik <låt>
```

Musik: `C:/Users/mathi/video-factory/content-os/bank/musik/bb/` (läs `KALLA.md`), en låt som passar känslan och inte användes i förra reelen. Ny låt kostar krediter: fråga först.

Skriptet mäter ljud, längd, tomma bilder, blinkningar och stillastående film, och lägger ark i `granskning/`. Tre rundor (två under provet i januari), och varje runda ska du **titta på bilderna**:

1. `skarvar.jpg`: inget hopp mitt i en rörelse, inget halvt ord, ingen blinkning.
2. `hatt-skarvar.jpg` (två bilder före och två efter varje klipp) och `hatt-1` till `hatt-3`: kanten på hatten är hel, inget flimmer, ingen bit av bakgrunden med. En liten skugga i en enda bild syns inte i rörelse: skriv upp den, rendera inte om för den.
3. `byten.jpg` och `hela.jpg`: ingen tom bild vid bytena, rätt rad tänds, allt går att läsa.

Hittar du något: samla allt från alla arken, rätta `klipp.json` eller `reel.json` en gång, kör om från det steget och titta igen. Säg ärligt vad som inte gick att rätta. Du kan inte höra: be Mathias lyssna i mobilen.

## Gamla sättet

Glaskort i helbild och maskot hela videon: `C:/Users/mathi/Code/skill-loop/old/bahko-reel-2026-12-26/`.
