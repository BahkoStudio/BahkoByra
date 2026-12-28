# När förslaget blir kundens riktiga sida

Läs bara när Mathias säger att firman har blivit kund, när en tjänst ska få en egen sida eller när omdömen och inlägg ska hämtas automatiskt.
Kundsajter är heliga: inget ändras utan Mathias ja i samma samtal.

## Formuläret och sidan

**Vid leverans till kund:** kunden skapar en egen nyckel på web3forms.com med sin egen
mejladress. Lägg den i datafältet `formular.nyckel` (med kundens egen `amne` och `fran`, inga
Bahko-namn), slå på autosvar i deras röst i Web3Forms-panelen, klart. Ta bort meningen i
`modal.text` om att formuläret inte landar i inkorgen. Testa genom att fånga anropet i
Playwright (`page.route('https://api.web3forms.com/**')`), aldrig genom ett riktigt inskick.
Förebild: GD Måleri 2026-10-08.
Förfrågningarna går då direkt till kunden och aldrig via oss. **Blir förslaget kundens sida:** sätt
`kund: true` på varje route, ta bort `modal` ur data, skriv om metadata, `formNot` och kvittenser utan
förslag/prototyp/Bahko, inga tilltal till firman ("ni"/"er" riktat till ägaren) och inga ägarnamn i egna
texter (ordagranna omdömen får vara kvar). Kontrollera renderad text på varje route med curl (GD Måleri 2026-10-09). Bakgrunden står i
`docs/formular-web3forms.md`.

## Tjänstesidor (undersidor per tjänst)

En tjänstesida är en egen route under kunden (`<kund>/<tjanst>/page.js`) med samma mall
och ett eget `data`-objekt. Det gemensamma (tema, logotyp, kontakt, formulär, Varför, Om
oss, steg, länklistor) ligger i en datafil i kundmappen, t.ex. `gdmaleri/_gd.js`
(understrecket = ingen route). Varje sida: egen titel och beskrivning, JSON-LD `Service`
med `provider` = huvudsidans entitet (`@id`), inget betygsschema, `noindex` som
huvudsidan. Tjänstekorten = deltjänsterna (korta texter, punkterna bär innehållet),
omdömen som handlar om just den tjänsten (fasta, inte `levande`), egen FAQ, belagda
projekt med ort och yta. Huvudsidans kort länkar dit (`lank`), footerns Tjänster-kolumn
(`footer.tjanster`) och mobilmenyn (`nav.extra`) också. QA:n kör per route.
Förebild: GD Måleri 2026-10-08 (efter marlonshantverksgrupp.se).

## Levande flöden (valfritt, GD Måleri 2026-10-08)

`_mall/levande.js` hämtar Google-omdömen (Places API (New), högst 5, Googles
relevansordning), Reco-omdömen (API-URL från Reco) och Instagram-inlägg (Behold
JSON-flöde eller IG-token) **på servern** med `revalidate` 6 h. Noll klient-JS.
Nycklar och flödes-URL:er bara som miljövariabler i Vercel (`GOOGLE_PLACES_KEY`,
kundens egna t.ex. `GDMALERI_RECO_URL`, `GDMALERI_IG_FLODE`) — **aldrig i repot**.
Saknas nyckeln eller svarar källan inte ritas det statiska innehållet exakt som
förut, och sidan förblir helt statisk. Google-korten får författarens bild, namn
med profillänk och textattributionen "Google Maps" (Googles krav), och G-märket
bara där. `cid` jämförs mot profilens `googleMapsUri` så att fel firma aldrig
visas. Ingen JSON-LD av detta (svartlistan). Testa mot en lokal fejkserver
(`GOOGLE_PLACES_BAS=http://localhost:…/v1` och http-URL:er i env) före leverans.
Vad kunden behöver och vad det kostar: `1-byran/intern-tillvaxt/leads/gdmaleri.md`.
