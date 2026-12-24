# Bromma Trädgårdsservice — hemsida

| | |
|---|---|
| Live-URL | https://brommatradgardsservice.se |
| Källkod (i detta repo) | Sajten (v3, vinter): `web/app/(demo)/bromma/` + `web/public/bromma/`, byggs för domänen av `extern/bromma/` (`kopiera.mjs`). Gamla statiska sajten: `bahkobyra/cloud/brommatradgardsservice/` (orörd, även taggen `bromma-gammal-design-2026-11-08`) |
| Kund sedan | (se `seo-geo-aeo.md` / rapporter för historik) |
| Vercel-projekt | `bromma`, Root Directory `extern/bromma`, Framework Next.js (sedan domänbytet 2026-11-09). Gamla projektet `brommatradgardsservice.se`, Root Directory `bahkobyra/cloud/brommatradgardsservice`, finns kvar som reserv |
| Status | 🔒 **Rör aldrig utan Mathias uttryckliga ja** — se `docs/heligt.md` |

Redigera alltid i `web/app/(demo)/bromma/`. Hur bygget för domänen fungerar står i `extern/README.md`,
avsnittet om bromma — läs det innan något som rör hemsidan ändras. Den gamla statiska sajten
beskrivs i `bahkobyra/cloud/brommatradgardsservice/README.md`.

## Sidor
Se `struktur.md` i den här mappen för fullständig sidlista.

## Kontakt/ägare
Jens (se `produktionsrutin.md` i den här mappen för samarbetsrutinen).

## Domänbytet till v3 (Mathias "Byt domän" 2026-11-09): GJORT 2026-11-09

Domänen visar v3 från projektet `bromma` (kontrollerat 2026-12-24: domänen svarar som Next.js-sajt).
Koden ligger i `extern/bromma/`. Så gjordes bytet i Vercel-dashboarden (Root Directory ändras aldrig från kod):

1. Nytt projekt `bromma`: repo `BahkoStudio/BahkoByra`, gren `main`, Root Directory `extern/bromma`,
   "Include files outside the root directory" PÅ, Framework Next.js, Build `npm run build`, Install `npm install`.
2. Kontrollera `*.vercel.app`-adressen: startsidan, `/snorojning/`, `/robots.txt`, `/sitemap.xml`, formuläret.
3. Flytta domänerna `brommatradgardsservice.se` (primär) och `www.brommatradgardsservice.se` (308 till apex)
   från projektet `brommatradgardsservice.se` till `bromma`. DNS hos Loopia ändras inte, och MX rörs aldrig.
4. Tillbaka till gamla sajten: flytta domänerna tillbaka till `brommatradgardsservice.se`.

Kvar efter bytet: 301:a `bahkobyra.se/bromma/*` till domänen i 🔒 `web/next.config.mjs` (egen PR, kräver
Mathias ja). Regeln finns inte där 2026-12-24. Tills dess har demon kvar noindex. Sitemapen skulle också
lämnas in igen i Search Console, om det är gjort är inte kontrollerat.

Mätning (Mathias 2026-11-09): GA4 G-1EKF0NFE5M finns kvar på domänen via `extern/bromma/app/Matning.js`,
med samma samtyckesbanner och text som den gamla sajten. Ingen mätkod och inga kakor före Acceptera, valet
sparas i `bts-consent` (samma nyckel som förut). Samma händelsenamn: `ring_klick` (plats), `reservvag_mejl`,
`reservvag_sms`, `offert_oppnad` (första fokus i formuläret), `offert_skickad` / `offert_reservlage`
(utfallet av Web3Forms-anropet, med tjanst och kundtyp), `google_profil_klick`, `omdome_lamna_klick`.
Demon på bahkobyra.se/bromma har ingen GA4.
