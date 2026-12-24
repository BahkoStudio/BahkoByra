# Rena Rör i Väst AB: hemsidan på renaror.se

Kontaktperson: Claudio Congiu. Bakgrund och verifierade uppgifter: `1-byran/intern-tillvaxt/leads/renaror.md`.

- **Källa:** `web/app/(demo)/renaror/` (startsidan, sex tjänstesidor, BRF, sju ortssidor). Redigera alltid där.
- **Bygge för domänen:** `extern/renaror/` (kopierar ur `web/`, samma upplägg som `extern/bromma`). Testbyggt 2026-12-21: 15 sidor, canonical på `https://www.renaror.se`, sitemap och robots.
- **Gammal sajt:** WordPress hos One.com (cPanel). Domän och DNS i One.coms kontrollpanel.

## Bytet: GJORT, live 2026-12-21 (Claudio: "lägg upp sidan")

Domänen svarar från Vercel (kontrollerat 2026-12-24). Stegen 1 till 3 är klara. Om allt i steg 4 är gjort är inte kontrollerat.

1. **Vercel (Mathias): klart.** Projekt `renaror` på repot BahkoByra, Root Directory `extern/renaror`, framework Next.js. Lägg till domänerna `www.renaror.se` och `renaror.se` (den utan www skickas vidare till www).
2. **Web3Forms: klart 2026-12-22.** Formuläret "Rena Rör" i Bahkos Pro-konto, mottagare kontakt@renaror.se (verifierad), låst till renaror.se och www. Nyckeln byts in av `extern/renaror/kopiera.mjs`, bara på domänen. Demon på bahkobyra.se/renaror/ har kvar demonyckeln.
3. **DNS i One.com: klart.** Bara webbposterna ändras, till de värden Vercel visar för domänen. **MX och övriga mejlposter rörs inte** (kontakt@renaror.se).
4. **Efter bytet:** kolla startsidan, en tjänstesida, en gammal adress (`/prislista/`) och skicka ett testformulär. Lägg till sajten i Search Console och skicka in `sitemap.xml`.

## Gamla adresser

Samma slug som förut: avloppsspolning, rorinspektion, stamspolning, avloppsjour, byta-avlopp.
301 i `extern/renaror/next.config.mjs`: rensa-avloppsbrunn → avloppsbrunn, stopp-i-avlopp och stopp-i-toaletten → avloppsspolning, prislista → #priser, kontakta-oss → #kontakt, vanliga-avloppsproblem och spolbilar → startsidan.

## Öppna frågor till Claudio

Prislistan (2 250 / 3 500 / 4 750 kr, 995 kr per lägenhet), 12 eller 14 år, loggans originalfil, egen kalender för "Föreslå en tid" (går nu till bahkostudio@gmail.com), öppettiderna på Google-profilen (jour dygnet runt).

## Google Företagsprofil

Två profiler på samma adress 2026-12-21: en verifierad (behålls, har omdömena) och en inaktiverad dubblett (tas bort av ägarkontot).

## Granskning 2026-12-21 (mot renaror.se, alla 13 sidor hämtade samma dag)

Stämmer med hans egen sajt: priserna (2 250 / 3 500 / 4 750 kr, 995 kr per lägenhet), telefon, adress, mejl, teamet, orterna, 3 400+ kunder, 8 000+ jobb. **14 år** står på hans startsida; prislistan och kontaktsidan säger 12 och är de som är gamla. Google: 4,7 (läst samma dag).

Rättat: "Föreslå en tid" går till kontakt@renaror.se (gick till bahkostudio@gmail.com), bilduppladdning i formuläret (`BildUpload.js`, upp till 5 bilder), ikon från hans gamla sajt, delningsbild, öppettider och bild i schemat, "byggdamm" → "byggavfall" (hans eget ord).

Kvar:
- **Formuläret är inte provskickat.** Web3Forms nekar anrop från den här datorns testwebbläsare, även från den gamla versionen av sidan. Skicka ett prov från en telefon, en gång utan bild och en gång med.
- Google-profilen säger "Stänger kl. 17". Ska vara öppet dygnet runt.
- Loggan är svårläst i headern i liten storlek. Be om originalfilen.
