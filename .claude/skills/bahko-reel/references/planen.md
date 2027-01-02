# Planen, reel.json

```json
{
  "delar": [
    {"rubrik": "Offerten som *kunden väljer*", "block": "offert",
     "data": {"titel": "OFFERT", "rader": [{"text": "Din offert", "belopp": "📄", "t": "@start"}, {"text": "Så skriver du den", "belopp": "✍️", "t": "@skriver"}],
              "summa": {"text": "Kunden väljer", "belopp": "Dig", "t": "@välja"}}},
    {"rubrik": "3 saker på *offerten*", "start": "@tre saker", "block": "siffror-i-rutor", "data": {"antal": 3, "tand": "@saker"}},
    {"rubrik": "Steg 2: skriv vad som *ingår*", "start": "@steg två", "block": "numrerad-lista",
     "data": {"rader": [{"ikon": "✅", "text": "Det här ingår", "t": "@ingår"}, {"ikon": "❌", "text": "Det här ingår inte", "t": "@inte"}, {"ikon": "💰", "text": "Priset rakt", "t": "@priset"}]}},
    {"rubrik": "Kommentera *DEMO*", "start": "@vill du", "block": "kommentera-cta", "data": {"rad": "Hjälp med din hemsida"}}
  ],
  "ratt": {"offetten": "offerten"},
  "byt": [[12.74, "före"], [13.36, ""]],
  "vandning": "@steg två"
}
```

**Tider** skrivs som orden han säger, så som de står i utskriften från `klipp`: `"@priset"`, `"@tre saker"` (flera ord i rad), `"@nummer#2"` (andra gången i delen), `"@e-mail*"` (början av ett ord), `"@priset+0.4"`, `"@start"`, `"@slut"`. Orden söks bara inom delen. Siffror och räkneord är samma sak (3 = tre).

**Delar**
- `start` behövs på alla utom den första. En del slutar där nästa börjar, minst 0,9 s.
- `rubrik`: högst cirka 28 tecken, det gröna mellan stjärnor. `rubriker: [["@ord", "ny *rubrik*"]]` byter rubrik mitt i delen.
- Något nytt ska hända minst var femte sekund. Säger bygget "står stilla": tänd en rad till, byt rubrik eller dela delen.
- Gör ett block till två delar om det behövs, men samma lista ska stå kvar så länge han går igenom den.

**Övrigt**
- `ratt`: felhört ord mot rätt ord, överallt. `byt`: ett ord vid en viss tid, tom text tar bort det. Rätta först, hänvisa sedan till det rättade ordet.
- `gron`: extra ord som ska vara gröna i undertexten. Orden mellan stjärnor blir gröna av sig själva.
- `vandning`: där lösningen börjar. Musiken öppnar sig där.
- `hookljud`: tre korta ljud, läggs av sig självt om det utelämnas.
- I `helbild`: bara `rubrik` (`|` ger ny rad) och `kommentera-cta`.

Rubriken och blocket under ska säga samma sak: byts rubriken till en ny fråga ska blocket också bytas.

**Blocken**, `t` är när något tänds eller landar. Tabellen är hela beskrivningen: läs inte blockens kod, `bygg` säger till om något inte får plats.

| Block | Passar när han | data |
|---|---|---|
| `numrerad-lista` | räknar upp saker | `rader: [{ikon, text, t}]` 2 till 5, text högst 22 tecken. Alla syns från början. `lapp: {ikon, text, t}` |
| `rutnat-firmor` | nämner namn eller ställen, 3 till 6 | `firmor: [{kort: "1", namn, t, gron, lapp}]`, kommer en i taget. `markera: {index, t, text}` |
| `siffror-i-rutor` | säger hur många det blir | `antal` 2 till 5, `tand` |
| `offert` | pratar om offert eller pris | `titel`, `rader: [{text, belopp, t}]` 2 till 3, `summa: {text, belopp, t}` |
| `fore-efter` | jämför två lägen | `fore: {etikett, rader: []}`, `efter: {etikett, rader: [], t}` |
| `svaret-landar` | ger ett oväntat svar | `fraga`, `svar: {text, t}` |
| `hook-tvartemot` | säger sluta med något | `fel`, `stryk` (tiden), `ratt: {text, t}` |
| `pratbubbla` | citerar en kund eller en tanke | `avsandare`, `text`, `skrivStart` |
| `meddelande` | visar en chatt | `rubrik`, `bubblor: [{fran: "du" eller "kund", text, t}]`, `stampel: {text, t}` |
| `webblasare` | pratar om hemsidan | `adress`, `rubrik`, `under`, `rader: [{ikon, text, t}]` 2 till 4, `markera` |
| `tal-som-tickar` | säger ett stort, sant tal | `overst`, `tal`, `enhet`, `raknaStart`, `under: {text, t}` |
| `kommentera-cta` | ber dem kommentera, sist | `rad` (vad de får hjälp med). DEMO, skrivtid och slutkort sköts av sig självt |

Tecken: vanliga emojier fungerar. Belopp står bara med om han säger dem.
