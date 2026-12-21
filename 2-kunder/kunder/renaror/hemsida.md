# Rena Rör i Väst AB: hemsidan på renaror.se

Kontaktperson: Claudio Congiu. Bakgrund och verifierade uppgifter: `1-byran/intern-tillvaxt/leads/renaror.md`.

- **Källa:** `web/app/(demo)/renaror/` (startsidan, sex tjänstesidor, BRF, sju ortssidor). Redigera alltid där.
- **Bygge för domänen:** `extern/renaror/` (kopierar ur `web/`, samma upplägg som `extern/bromma`). Testbyggt 2026-12-21: 15 sidor, canonical på `https://www.renaror.se`, sitemap och robots.
- **Gammal sajt:** WordPress hos One.com (cPanel). Domän och DNS i One.coms kontrollpanel.

## Kvar innan bytet (2026-12-21, Claudio: "lägg upp sidan")

1. **Vercel (Mathias):** nytt projekt `renaror` på repot BahkoByra, Root Directory `extern/renaror`, framework Next.js. Lägg till domänerna `www.renaror.se` och `renaror.se` (den utan www skickas vidare till www).
2. **Web3Forms (Claudio):** han skapar en nyckel på web3forms.com med kontakt@renaror.se och bekräftar mejlet. Nyckeln läggs i `formular.nyckel` i `_rr.js`. Tills dess går förfrågningarna till Mathias.
3. **DNS i One.com:** bara webbposterna ändras, till de värden Vercel visar för domänen. **MX och övriga mejlposter rörs inte** (kontakt@renaror.se).
4. **Efter bytet:** kolla startsidan, en tjänstesida, en gammal adress (`/prislista/`) och skicka ett testformulär. Lägg till sajten i Search Console och skicka in `sitemap.xml`.

## Gamla adresser

Samma slug som förut: avloppsspolning, rorinspektion, stamspolning, avloppsjour, byta-avlopp.
301 i `extern/renaror/next.config.mjs`: rensa-avloppsbrunn → avloppsbrunn, stopp-i-avlopp och stopp-i-toaletten → avloppsspolning, prislista → #priser, kontakta-oss → #kontakt, vanliga-avloppsproblem och spolbilar → startsidan.

## Öppna frågor till Claudio

Prislistan (2 250 / 3 500 / 4 750 kr, 995 kr per lägenhet), 12 eller 14 år, loggans originalfil, egen kalender för "Föreslå en tid" (går nu till bahkostudio@gmail.com), öppettiderna på Google-profilen (jour dygnet runt).

## Google Företagsprofil

Två profiler på samma adress 2026-12-21: en verifierad (behålls, har omdömena) och en inaktiverad dubblett (tas bort av ägarkontot).
