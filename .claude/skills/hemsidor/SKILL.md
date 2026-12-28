---
name: hemsidor
description: Bygger kundhemsidor och demoförslag för Bahko Byrå på demomallen v3 (ljus design, delad mall i web/app/(demo)/_mall/) — server-renderad Next.js-route med noll egen klient-JS. Enda spåret. Trigger på "bygg hemsidan för [kund]", "kunddemo", "ny lead", "nytt förslag till [lead]", "demo enligt mallen", "gör om demon", "klä om demon till nya designen", "byt copy på demon", "ny lead samma nisch". INTE för bahkobyra.se själv (marknadssajten bor i (sajt)/), inte för reels (bahko-reel) och inte för enstaka bild eller video (higgsfield-generate).
argument-hint: [företag + nisch/ort, eller Instagram-länk, t.ex. "https://www.instagram.com/swedcromaleri"]
disable-model-invocation: true
---

# Hemsidor: demo och kundsida på demomallen

En delad mall, en datafil per kund. Du fyller i `web/app/(demo)/<kund>/page.js` och lägger media i `web/public/<kund>/media/`. Ingen egen CSS, inget eget skript. Utseendet ändras aldrig i en kunds fil.

**Läs bara det här.** Skripten, `DemoSida.js`, swedcro och andra demos behöver inte läsas: `references/sida.js` har alla fält du behöver, och kontrollen säger till om något är fel. Tillval, bara vid behov:

| Fil | När |
|---|---|
| `references/falt.md` | Ett fält utöver sidmallen: priser, siffror, samarbeten, Instagram utan koder, karta, annan layout |
| `references/kund.md` | Förslaget blir kundens riktiga sida, egna tjänstesidor, omdömen som hämtas automatiskt |
| `references/mallen.md` | Något i själva mallen ska ändras eller felsökas. Kräver Mathias ja |

`$S` är den här skillens mapp (hela sökvägen). Kommandona i steg 2 och 3 körs från repots rot. Python heter `python` på den här datorn.

## Sanningsregeln

Den avgör om förslaget går att skicka.

- **VERIFIERAT-blocket** överst i `page.js`: allt som får påstås, med källa och datum, och vad som inte är verifierat. Allt annat är förbjudet på sidan: antal jobb, årtal, priser, garantier, ledtider, betyg.
- **Omdömen:** bara riktiga, ordagrant eller kortat utan ändrad mening, med källa. `google: true` bara om det står på Google. `betyg` bara när både tal och antal är verifierade. Hade omdömet inga stjärnor i källan: `stjarnor: false`. Finns inga riktiga: exempelkorten i sidmallen (`exempel: true`), utan betyg.
- **Instagram:** bara firmans egna inlägg. Aldrig påhittade gilla-siffror eller kommentarer. Facebook bara om sidan är verifierad.
- **Bilder:** varje bild används en gång på sidan. Lånade och genererade märks i `jobb.not`. Filmerna får ingen not på sidan, det skrivs i FLAGGOR och i leadfilen.
- **Löften i firmans namn** är också påståenden. Hembesök, gratis, svarstid och arbetsgång: skriv bara det som står i deras kanaler. Arbetsgången får vara vanlig och försiktig, men den listas i leadfilen så att firman kan godkänna den. Lägg inga åsikter i ägarens mun.
- **Kontakt:** bara verifierade uppgifter. Orten i Mathias uppdrag räknas som verifierad och ska stå på sidan. Saknas telefon, ta bort `tel`.
- **Logotyp:** hitta aldrig på en. Saknas den: `ordmarke`, och säg det i leveransen.
- Demon är `noindex` och visas inte offentligt. Länken går bara till kunden.

## 1. Kolla firman

Gissa aldrig bransch från namnet. Läs hemsidan, sedan Instagram, och gör alltid en sökning (en räcker) i bolagsregistret (allabolag, merinfo), även när uppdraget redan har uppgifter. Ort och bransch ska stämma, inte bara namnet: tre gånger har det varit fel bolag. En skärmbild från Mathias räknas som källa. Går det inte att verifiera: fråga. Norska firmor: `sprak: 'nb'`, brreg.no och proff.no.

Instagram utan inloggning, med firmans egna bilder och texter:

```bash
python $S/scripts/insta.py <konto>            # eller inläggskoderna, om du redan har dem
```

Kör det alltid, innan bilderna väljs: där finns ofta foton som saknas på hemsidan. Titta på `.tmp/insta-ark.jpg` och välj tre inlägg som visar arbete, inte en logotyp eller hälsning. Bilderna i `.tmp/insta/` får användas på sidan.

**Vilken sorts jobb är det?**
- **Ny demo:** följ stegen nedan.
- **Samma bransch finns redan:** låna bilder ur `web/public/*/media/` och märk dem i `jobb.not`.
- **Gammal mörk demo ska kläs om:** behåll VERIFIERAT, texter, frågor, omdömen och herofilmen. Gör ny Varför-film och kontaktfilm med `media.py`. Flytta orden i siffer-raden till `om.bevis`. Ta bort den gamla css-filen och oanvända bilder. Kostar inget.

## 2. Bilder

Behövs: en bild per tjänst (3 till 4), 10 till 14 jobbilder i två rader, ett 3D-märke per tjänst och logotypen. Firmans egna foton först, sedan lån, sist genererat. Sedan 2026-11-11 har tjänsterna alltid 3D-märken.

```bash
python $S/scripts/bilder.py ark <mapp>                 # alla foton på ett ark: titta en gång, välj allt
python $S/scripts/bilder.py gor lista.txt <från> <till>  # beskär, döper om, rätt storlek
python $S/scripts/bilder.py logo logo.png <till> <kund>  # beskär, skalar upp, gör ljus variant till filmen
```

`lista.txt` har en rad per bild: `foto-01.jpg tjanst-altan 0.5,0.4` (vad som ska vara i mitten, kan utelämnas), `foto-07.jpg jobb-kok`, `pensel.png marke-malning`. Är märkena redan webp i 240x240 kopierar du dem.

**Så väljer du:**
- Tjänstekortet visar ett färdigt, städat jobb, med motivet stort i bild, och det som texten bredvid säger. Lovar texten en ny altan ska fotot visa en ny altan.
- Varför-filmen visar ett annat jobb än korten.
- Kontaktfilmen görs av ett eget foto med ett lugnt, tydligt motiv, inte av herofilmen.
- Titta i originalstorlek efter andra firmors namn, telefonnummer, registreringsskyltar och ansikten. Sudda dem med `sudda=x1,y1,x2,y2` sist på raden i listan och skriv det i leadfilen.

Titta på `.tmp/logo-prov.png` **innan du gör filmerna**, logotypen ligger i dem. En liten logotyp med rena färger ritas om automatiskt. **Använd den omritade överallt.** Lite vågiga kanter syns inte i verklig storlek. Bara om en del eller färg saknas, eller om originalet har toningar (guld, metall): kör igen med ordet `rak` sist. Rita inte om den för hand, be Mathias om originalfilen. Går namnet inte att läsa i den ljusa varianten: `topp: 'bricka'` utan `ljus`. Detaljrika 3D-logotyper ska alltid ha `'bricka'`.

**Generera det som saknas** (Mathias 2026-12-25: Nano Banana 3 för bild, Muse Video 2 för film). En hel demo kostar cirka 12 krediter. Över 100 krediter: säg priset och vänta på ja.

```bash
bash $S/scripts/generera.sh bild marke.txt marke.png          # 3D-märke, 0,5 krediter
bash $S/scripts/generera.sh stor fore.txt fore.png            # före-bilden, 0,75
bash $S/scripts/generera.sh stor efter.txt efter.png fore.png # efter-bilden, ur före-bilden
bash $S/scripts/generera.sh film film.txt fore.png efter.png hero-ra.mp4  # 8 krediter
```

- **Märke:** "Glossy 3D diorama icon, a single object on a round low pedestal in deep navy with a thin gold rim, soft studio light, plain pure white background, centred, square. Object: <föremål ur yrket>. Palette: <accent>, <neutral>, deep navy, small gold accents. No text, no letters, no numbers, no logos, no people." Samma prompt till alla, bara föremålet byts.
- **Före:** beskriv det slitna läget och avsluta med "documentary contractor photography, natural muted colors, no HDR, no people, no text, no logos".
- **Efter:** beskriv det färdiga och "Keep the geometry, position and perspective IDENTICAL to the reference, nothing added or removed anywhere else". Jämför de två bilderna noga innan filmen görs.
- **Film:** beskriv arbetet steg för steg och avsluta med "NO glowing lines, NO light effects, no crossfade, no morphing, locked camera." Det ska se ut som arbete, inte som en uttoning. Muse låser inte första och sista rutan: jämför dem med bilderna.

## 3. Film

Alla fyra filmerna och deras stillbilder i ett steg, cirka en minut, gratis. Kör den i bakgrunden och skriv sidan under tiden.

```bash
python $S/scripts/media.py --ut web/public/<kund>/media --logo <hel logotyp.png> --hero hero-ra.mp4 \
  --varfor <ljusaste, gladaste fotot> --kontakt <annat foto, lugnt motiv> --mobil-x 0.5
```

- **Hero:** förvandlingen, utan logotyp på slutet. `--mobil-x` är var mobilens beskärning ligger (0 vänster, 1 höger).
- **Varför:** lugn inzoomning som slutar med logotypen. `--kort "<mork>"` om logotypen är ljus.
- Titta på `.tmp/media-ark.jpg` en gång: rätt motiv i mobilen, logotypen på slutet.

## 4. Färgerna

Sex värden i `tema`, tagna ur logotypen. Kontrollen mäter dem.

| Fält | Krav |
|---|---|
| `mork` | Mycket mörk ton av märkets färg (ljusstyrka under 0,06) |
| `accent` | Knappen. Texten på den (`paAccent`, vit eller `#0F172A`) minst 4,5:1 |
| `accentHover` | Lite mörkare |
| `accentText` | Accenten som text: minst 4,5:1 mot `#F7F4EE` |
| `accentLjus` | Accenten på mörkt: minst 4,5:1 mot `mork` |

Svartvit logotyp: en mättad färg ur yrket. Aldrig pastell, aldrig två accenter.

## 5. Texterna och sidan

Kopiera `$S/references/sida.js` till `web/app/(demo)/<kund>/page.js` och fyll i allt.

**Läs först** [skriv-som-en-manniska.md](../design-loop/references/skriv-som-en-manniska.md): avsnitt 1, 2 och "Kundens hemsida" i 4. All text på sidan, i leadfilens meddelande och till kunden skrivs så.

- **Börja med den bärande idén:** en mening som är sann för firman, skiljer den från andra och syns i Varför-filmen. Den blir `varfor.lead`. En sida utan idé har underkänts med "hela copyn är värdelös".
- **Heron har ingen text** utöver logotyp, ort och två tjänster med ett ord var.
- **En handling på hela sidan**, samma verb överallt. Välj det lättaste steget som firman själv erbjuder: hembesök före mätning, offert och köp. Skriver de inget om hembesök blir det "Begär offert".
- **En Varför-punkt avstår försäljning** ("Räcker det att måla om sockeln säger vi det").
- **Om oss** är deras historia med deras ord. `om.bevis` är tre ord, aldrig räknare.
- Bildtexter säger vad som gjordes, 2 till 4 ord. `alt` beskriver bilden.
- Inga rubriker som passar vilken firma som helst. Aldrig "Läs mer" eller "Skicka" på en knapp. Personligt varumärke: jag-form.
- Formuläret sköter mallen. Skriv inget `formAction` och inget `mailto`. Testa det aldrig med ett riktigt inskick.

## 6. Kontrollera

**Läs igenom alla texter mot VERIFIERAT och checklistan i stilguiden (avsnitt 7) först**, så att kontrollen bara behövs en gång. Kör den i bakgrunden och skriv leadfilen (steg 7) under tiden.

```bash
cd web && node $S/scripts/kolla.mjs <kund> <ja|nej|sajt> ["förbjudna|ord"]
```

`ja` = verifierat betyg, `nej` = exempelomdömen, `sajt` = riktiga omdömen utan betyg. Skriptet bygger, startar sajten, mäter i dator och mobil och stänger allt, på en till två minuter. Rensa inte `.next` före.

Rätta alla fel på en gång och kör igen. Ändras något efter en grön kontroll körs den en gång till. Titta sedan på de två arken i `.tmp/<kund>/qa/` (i repots rot), `desktop-ark.jpg` och `mobil-ark.jpg`. Öppna en enskild bild bara om något ser fel ut. Fråga dig: går namnet och orten att läsa över filmen, är bilderna rätt beskurna, stämmer varje text med sin bild?

## 7. Leverera

1. Leadfilen: kopiera `$S/references/leadfil.md` till `1-byran/intern-tillvaxt/leads/<kund>.md` och fyll i. Skriv inga namn på privatpersoner ur register som inte säkert är rätt. Lägg en rad i `demolankar.md` i samma mapp.
2. Gren från färsk `origin/main`. Lägg bara till kundens egna filer, aldrig `git add -A`. Samla flera demos i en pull request.
3. **Fråga Mathias innan du pushar. Slå bara ihop när han skriver "merga".** Kolla efteråt via Vercel eller GitHub, aldrig genom att ladda bahkobyra.se om och om igen.
4. Ersätter demon en länk som redan skickats: säg det. Omdirigeringen ligger i en låst fil.
5. Säg i leveransen vad som saknas eller är osäkert: logotyp, namn, exempelomdömen, lånade och genererade bilder, kontroller som inte gick att köra. Avsluta med ett meddelande till kunden på högst två meningar.

Ändrar Mathias arbetssättet skrivs det in här samma dag, både i `~/.claude/skills/hemsidor/` och i repots kopia.
