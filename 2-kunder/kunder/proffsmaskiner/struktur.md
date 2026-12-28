# Proffsmaskiner — struktur på proffsmaskiner.se

En sida (one-pager) med ankare, ur `web/app/(demo)/proffsmaskiner/page.js` 2026-10-28.

| Sökväg | Källa | Sida |
|---|---|---|
| `/` | `proffsmaskiner/page.js` | Startsida: hero (tom tomt blir etablerad arbetsplats), maskinkategorier, därför Proffsmaskiner, vanliga frågor, kontakt och formulär |

Egen robots.txt och sitemap.xml på kunddomänen kommer ur `web/middleware.js`.

301 på kunddomänen (middleware, `enkelsida: true`): alla gamla WordPress-adresser utan
filändelse → `/`. Kända gamla adresser enligt gamla sajtens sitemap 2026-10-28:
`/om-oss/`, `/hyra-snoskoter/`, `/kontakt/`, `/maskiner/`.

På bahkobyra.se: `/proffsmaskiner/` finns kvar med noindex (så demolänken i Peters inkorg
fortsätter fungera), utan demorutan när sidan serveras på kunddomänen.

## Maskinsidorna (byggda 2026-12-28, INTE publicerade)

Fyra sidor på grenen `seo/proffsmaskiner-maskinsidor`. De går live först när Mathias säger ja och grenen mergas.

| Sökväg | Källa | Sida |
|---|---|---|
| `/hyra-golvsag/` | `proffsmaskiner/kund/hyra-golvsag/page.js` | Hyra golvsåg i Sollentuna |
| `/hyra-karnborr/` | `proffsmaskiner/kund/hyra-karnborr/page.js` | Hyra kärnborr i Sollentuna |
| `/hyra-bilningshammare/` | `proffsmaskiner/kund/hyra-bilningshammare/page.js` | Hyra bilningshammare i Sollentuna |
| `/hyra-stoftavskiljare/` | `proffsmaskiner/kund/hyra-stoftavskiljare/page.js` | Hyra stoftavskiljare i Sollentuna |

Texterna står i `proffsmaskiner/maskiner.js`, mallen i `proffsmaskiner/Maskinsida.js`. Sidorna finns bara på
kunddomänen: `web/middleware.js` (🔒) har dem i `kundsidor` och i sitemapen (`sidor`). Startsidan länkar dit under
tjänstekorten och i sidfoten, bara på kunddomänen.

Vid publicering: sätt `lastmod` i `web/middleware.js` till publiceringsdagen, och skriv raden i `seo-logg.md`.
Allt på sidorna kommer från startsidan och Peters mejl 2026-11-11. Modeller, priser och leveranstid saknas tills
Peter svarat.
