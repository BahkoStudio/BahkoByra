# Kvist: Publicering & uppföljning

Uppladdningen, mätningen efteråt och beslutet om nästa video. Reglerna står i
`../youtube.md` och vinner om något här säger annat.

## Checklista vid uppladdning

Bocka av allt innan videon blir offentlig.

- [ ] **Titeln** är den valda ur paketet överst i manusfilen (`../manus/`).
- [ ] **Miniatyren** är granskad (stavning, rätt djur, texten i översta tredjedelen).
      Filen ligger i OneDrive, `2 Beast of Ages/Paket/Miniatyrer/<video>/`.
- [ ] **Beskrivningen** är videons egen. Kanalens standardbeskrivning har tidigare följt
      med av sig själv (honungsbin-videon fick en gammal safaritext om lejon, elefanter och
      tigrar). Läs igenom hela fältet.
- [ ] **Kapitel** med riktiga tidskoder ur klippningen (`../produktion/README.md`). Moa-videons
      kapitel stod alla på 00:00, då fungerar de inte.
- [ ] **Taggar** som beskriver djuret och ämnet, inte bara "Beast of Ages". Inga taggar om
      djur som inte är med i videon.
- [ ] **Slutskärm** med mallen "en video + en spellista + prenumerera": videon är exakt den
      CTA:n i ljudet säger, spellistan är videons egen serie (`../youtube.md`, steg 7). För
      skräckvargen i Yellowstone: *De-Extinct: Bringing Back the Dire Wolf* tills
      *Could They Survive Today?* har två avsnitt.
- [ ] **Spellistor:** videon ligger i sin serie, och i djurets lista om en sådan finns.
- [ ] **Fäst kommentar**, högst två meningar, ur paketet.
- [ ] **CTA-videon i ljudet finns och är offentlig** (kontrollera i Studio samma dag, eller
      med `vidiq_channel_videos({ videoFormat: 'long', popular: false })`). Saknas den:
      slutskärmen pekar på senaste videon i samma serie tills den finns.
- [ ] **Rutan "Altered or synthetic content"** är ikryssad. Våra miniatyrer och klipp är
      AI-bilder av djur och platser som kan tas för verkliga; att hoppa över rutan kan ge
      straff (`../reference/youtube-ordlista.md`).
- [ ] **Tre miniatyrer, alltid:** Studio → Information → Testa och jämför → ladda upp 1, 2, 3.
      YouTube utser vinnaren på **tittartidsandel, inte klick**, så döm inte testet på CTR.
- [ ] **Mid-rolls PÅ**, manuellt placerade i bryggorna mellan delarna, aldrig mitt i en
      scen och aldrig före 2:00; automatiska placeringar bort; annonsikonen grön före
      publicering. (Valparna tappade 1 951 tittare i ett enda ögonblick vid 6:47, troligen
      en reklampaus, `../strategi/tittarkurvor.md`.)
- [ ] **Tackrutan** sista 5 sekunderna visar medlemmarnas namn (`../produktion/README.md`).
- [ ] **Rör inte miniatyrerna** medan Test & Compare pågår (`../youtube.md`, steg 7).

## Dag 1–2 efter publicering (15 minuter)

- [ ] Claude hämtar kommentarerna en gång med `vidiq_video_comments` (5 credits) och skriver
      engelska svarsutkast med källa; Mathias klistrar in i Studio → Kommentarer → filtret
      "Jag har inte svarat" och hjärtar de tre bästa. Mall: "Good question. [One-sentence
      answer with the source's name.]"
- [ ] Community-inlägg med **ett extra fakta** ur faktabanken (paketets rad F,
      `../paket/README.md`), offentligt.
- [ ] **Script & Sources** som medlemsinlägg (`../strategi/medlemsstrategi-cowork.md`).
- [ ] Fäst kommentar och slutskärm kontrollerade; slutskärmen på de fem dire wolf-videorna
      byts till den nya videon när den handlar om skräckvargen (`studio-plan-v2.md`, A4).

## Uppföljning

Siffrorna läses i Studio (Innehåll → videon → Statistik), aldrig ur minnet, och skrivs in i
`uppfoljning.md` (en rad per video). **Mätpunkterna och gränserna står i `../youtube.md`,
steg 7**, och bara där. Kort:

| När | Vad som läses |
|---|---|
| **Dag 2** | Visade miniatyrer och klick. Bara läsa; miniatyren byts aldrig under ett pågående test |
| **Dag 5–9** | Klick och första 30 sekunderna mot våra fem senaste. Ny titel ELLER ny miniatyr, en sak i taget (`ompaketering.md`) |
| **Dag 7** | Tittarkurvan (exporten "Behållande av tittarintresse", läst med `yt-retention` bredvid en annan video), trafikkällor, nya mot återkommande tittare, klick på slutskärmen. Skrivs i `../strategi/tittarkurvor.md` |
| **Dag 28** | Domen: visningar mot målet 100 000, klick, tittad andel. Median, aldrig snitt |

## Beslutet: testa eller dubbla ner

Reglerna står i `../youtube.md`, avsnitt 4. Målet är 100 000 per video. En form som ger över
5 000 vid dag 28 får ett försök till; två i rad under formens baslinje, och formen pausas.
Källdokumentet: `../reference/testa-vs-dubbla-ner.md`.

*Äldre ribbor (3 000–5 000 med 40 %-krav, 7–10 % klick, 45 % tittad andel, Mall E och dess
stoppregel) togs bort härifrån 2026-12-02. De står kvar i `../reference/arkiv/youtube-2026-11-27.md`.*

Beslutet skrivs in och nästa idé väljs i `../ideer/`.

## Filer i kvisten

| Fil | Vad |
|---|---|
| `studio-playbook.md` | Inställningarna i YouTube Studio och checklistan per video, byggd på kanalens egen statistik |
| `studio-plan-v2.md` | Det som är kvar i Studio, sök och att behålla tittarna |
| `ko.md` | Inspelningskön och CTA-mål per rad |
| `ompaketering.md` | Ny titel eller miniatyr på videor med lågt klick: rutin, kö, journal |
| `uppfoljning.md` | En rad per publicerad video: 48 h, dag 7, dag 28, beslut |
| `veckoplan.md` | Äldre veckorytm (två videor i veckan). Vilar: nya videor är spontana sedan 2026-12-02 |
