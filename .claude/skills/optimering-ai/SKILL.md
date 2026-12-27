---
name: optimering-ai
description: Använd när ett företag ska nämnas och citeras av ChatGPT, Google AI Mode, Perplexity, Gemini, Claude och Grok, enligt AI SEO SOP — grunderna (AI-crawlers öppna, rå HTML, AI-kanal i GA4, "Hur hörde du talas om oss?", Businesses in ChatGPT), baslinje i AI-svar, rätt frågor att sikta på, källorna AI citerar, sidor AI letar efter, omnämnanden på andra sajter, omdömen och kataloger, ärlig månadsrapport. Trigga på "optimering ai", "ai seo", "AI-sökning", "synas i ChatGPT", "synas i AI-svar", "GEO", "AEO", "AI Mode", "Perplexity", "rekommenderas av AI", "AI-baslinje", "AI-rapport". Sajtens allmänna SEO ligger i optimering-general, Google-profilen och kartan i optimering-local.
argument-hint: [kund eller sajt, och vad som ska göras, t.ex. "bromma baslinje"]
---

# Optimering AI: bli nämnd och citerad i AI-svar

SEO-arbetet är delat i tre skills:

| Skill | Äger | SOP uppdateras |
|---|---|---|
| **optimering-general** | Sajten: mätning, indexering, pengasidor, innehåll, länkar, quick win, trafiktapp, rapporten | Måndagar |
| **optimering-ai** (den här) | AI-svar: grunderna för AI-crawlers, baslinje i ChatGPT, AI Mode och Perplexity, källorna AI citerar, sidor och omnämnanden | Onsdagar |
| **optimering-local** | Google Företagsprofil, heatmap, kartan, citeringar, Cowork- och Grokbot-uppdrag, ortssidor | Fredagar |

Den här skillen har två delar:

- **Del A, AI SEO SOP** (version 2026-11-25). Arbetsordningen från kursen.
- **Del B, Våra noteringar.** Bahkos egna regler, evidens och lärdomar. Det är vår "My Notes" och den överlever alla SOP-uppdateringar.

**När en ny SOP-version kommer:** de nya stegen ersätter Del A helt. Del B behålls. Visa Mathias vad som ändrades. Står något i nya SOP:en som krockar med Del B (lag, Googles riktlinjer, våra fasta regler), behåll Del B-regeln och säg till.

Evidenstabell och källor: [reference.md](../optimering-general/reference.md) i optimering-general.

## Grundregler (gäller alltid, före SOP:en)

1. **White hat, utan undantag.** Inga påhittade utmärkelser, inga sockpuppets, inga falska omdömen.
2. **Ange evidensgrad.** Dokumenterat, Sannolikt, Rapporterat, Spekulation, Fel. AI-mätning är svag: säg det.
3. **Sälj att bli rekommenderad, inte trafik.** AI-sökning är liten för trafik och större för beslut.
4. **Där Del B säger något annat än Del A gäller Del B.**
5. **All text som en kund eller besökare ska läsa** (sidor, title och meta, Google-profilen, rapporter, mejl) skrivs efter [skriv-som-en-manniska.md](../design-loop/references/skriv-som-en-manniska.md). Läs avsnitt 1, 2 och rätt format i 4 innan du skriver, och gå igenom checklistan i 7 innan du lämnar över. Sökorden, sidans delar och vad som får påstås styrs av den här skillen.

---

# Del A: AI SEO SOP

Mål: få ett företag nämnt och citerat av ChatGPT, Google AI Mode, Perplexity, Gemini, Claude och Grok.

Var ärlig mot kunden. AI-sökning är liten för trafik och större för beslut. Mätningen är svag. Sälj att bli rekommenderad, inte ett trafiklöfte.

## Vad det ger

En daterad baslinje över var kunden syns i AI-svar, en lista med sidor att bygga, en lista med sajter att komma in på, och de första rättningarna gjorda.

Det Mathias ber om:

- **En audit:** grunderna kollade, baslinjen tagen, målen valda och de citerade källorna kartlagda, utan att något ändras.
- **Jobbet gjort:** crawlerspärrar borta, AI-kanalen och "Hur hörde du talas om oss?" uppsatta, sidor byggda, listningar rättade, pitchar skrivna.
- **Månadsrapporten** från Steg 8.

## Till dig som kör det här

Stegen nedan är skrivna till dig. Mathias är den du jobbar åt.

1. **Ombedd om en audit:** kör Steg 1 till 4, ändra ingenting, och lämna det som står under "Det kunden får".
2. **Ombedd att göra något:** gör det. Rätta spärrarna, sätt upp kanalen och formulärfältet, kör baslinjen, bygg sidorna, skriv pitcharna. Lämna aldrig tillbaka en lista med instruktioner för jobb du kan göra själv.
3. **Ombedd att "göra AI-SEO:n" för en kund utan mer:** audit först, visa vad du hittade, gör sedan Steg 1, 5, 6 och 7 i den ordningen.
4. **Kommer du inte in på sajten, i GA4 eller i kundens listningar?** Förbered varje ändring så att den tar en inklistring: sidan eller fältet och den nya texten. Säg exakt vilken åtkomst som skulle låta dig göra det själv. **Bahko:** det blir ett Grokbot-uppdrag längst ner i svaret.
5. **Innan du publicerar** något på sajten eller offentligt, skickar en pitch eller lägger pengar: visa listan en gång och vänta på ett ja. Gör sedan allt.
6. **Efter varje ändring:** säg vad du ändrade, var och när, så att det går att ångra.

## Det här behövs först

- Sajten, och åtkomst till den
- Search Console och GA4
- Kundens tjänster och deras riktiga "pengaord"
- Säljsamtal, supportärenden eller kundfrågor om de finns

## Steg 1: Grunderna först

Hoppa över det här och inget annat fungerar.

1. Öppna `doman.se/robots.txt`. Leta efter spärrar mot GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot och Bingbot. Ta bort varje spärr kunden inte valt med flit.
2. Kolla CDN och brandvägg för sig. Cloudflare kan spärra AI-bottar utan att röra robots.txt, och gör det enligt rapporter som standard på många planer. När en sajt flyttar till ett CDN: släpp igenom verifierade bottar innan botskyddet slås på. Google säger att Googlebot inte klarar en CAPTCHA och att sidor då börjar falla ur sökresultaten. Släpp igenom Google-Agent på samma sätt.
3. Kolla att innehållet finns i rå HTML. Crawlerna bakom ChatGPT, Claude och Perplexity kör inte JavaScript. Öppna sidkällan och sök efter en fras ur en flik, ett dragspel eller en sektion längre ner. Finns den inte där ser de den inte. Title, beskrivning, canonical och robots-taggen ska också finnas i serverns svar. Viktigast på Framer, Wix och andra JavaScript-tunga sidbyggare.
4. Skapa en egen AI-kanal i GA4 med en egen regel som listar AI-sajterna, inte bara GA4:s inbyggda kanal för AI-assistenter. Den inbyggda missar enligt rapporter mindre AI-verktyg och en del ChatGPT-trafik, som hamnar i Direct eller Unassigned. Klick från Googles AI Mode räknas som Organic Search i GA4, inte som AI.
5. Lägg till **"Hur hörde du talas om oss?"** i förfrågningsformuläret. Det är den viktigaste punkten på hela sidan.
6. Kolla att GA4:s nyckelhändelser går iväg.
7. Gör anspråk på företaget i ChatGPT (Businesses in ChatGPT, i Business Hub, beta) där det är öppet. Verifiering med sms eller samtal till huvudnumret, eller via DNS. Det visar hur ofta ChatGPT nämner företaget, klick till sajten och ämnena i samtal som citerar sajten. Anspråket hjälper enligt rapporter ChatGPT att få fakta rätt, men ger inte rekommendationer i sig. För att redigera profilen kan OpenAI be om legitimation och ansiktsskanning. Fyll i varje fält, plats och öppettider, och minst tre foton. Koden från sms eller samtal, legitimationen och ansiktsskanningen gör kunden. Förbered allt annat.

## Steg 2: Ta baslinjen

Börja med den lätta baslinjen. Den ryms i gratisplaner och blir klar på en eller två dagar utan att slå i dagsgränserna.

1. Ta 10 frågor som en riktig köpare skulle ställa, i hela meningar. Spara en längre lista på 20 till 30 till senare.
2. Kör varje fråga 3 gånger i inkognito i ChatGPT, Google AI Mode och Perplexity. Det blir 90 körningar. Använd varje assistent i normalläget, det en köpare använder, inte ett tänk- eller resonemangsläge.
3. Kör frågorna och logga svaren själv.
4. Slår du i en dagsgräns: stanna och fortsätt i morgon. En assistent om dagen går bra.
5. Logga för varje fråga: varumärkena som nämns, källorna som citeras, typ av källa och hur kunden beskrivs.
6. Logga luckorna: nämnd men inte citerad, konkurrent nämnd men inte vi, ämnet ägs av någon annan.
7. Anteckna andelen körningar som nämner kunden, inte ett enskilt svar. Datera och spara. Upprepa varje månad med samma frågor.
8. Sök kundens varumärkesnamn på Google på en dator. Där kunskapspanelen brukade vara visar Google enligt rapporter nu en AI-sammanfattning för många varumärken. Logga vad den säger om kunden och vad den har fel om. Den byggs av sajten, företagsprofilen, omdömen och omnämnanden på andra sajter.
9. Skriv överst i baslinjen: "Lätt baslinje: 10 frågor, 3 körningar var, ChatGPT, Google AI Mode och Perplexity, <datum>." Säg samma sak när resultatet lämnas över, och säg vad den fulla baslinjen skulle tillföra.

Full baslinje, för en betalande kund eller när den lätta är klar: 20 till 30 frågor, 5 till 10 körningar var, och lägg till Gemini, Claude och Grok. Sprid ut den över en vecka.

## Steg 3: Välj rätt mål

1. Fråga ägaren, via Mathias, vad de tror att köparna frågar. Skriv ner det innan något verktyg öppnas.
2. Gräv fram riktiga frågor ur säljsamtal, supportärenden, chatt, Reddit, Search Console och "Andra frågar också".
3. Fråga för varje ämne: kan en assistent svara helt utan ett klick?
   - Ja: sikta på att bli nämnd.
   - Nej (verktyg, kalkylatorer, "nära mig", köp): sikta på klicket.
4. Gruppera frågorna efter avsikt. Välj de 10 viktigaste.

Obs: Googles interna AI-sökningar (fan-out) syns inte i Search Console. Använd Perplexitys synliga följdfrågor för att se vad AI letar efter.

## Steg 4: Baklängesbygg svaret

För varje viktig fråga:

1. Öppna varje citerad källa. Klassa den: topplista, jämförelse, recension, Reddit, YouTube, katalog, startsida, forum.
2. Den vanligaste typen är den tillgång som ska byggas.
3. Gör en lista över citerade sidor där kunden skulle kunna läggas till.
4. Gör en lista över innehåll kunden måste publicera.

## Steg 5: Bygg sidorna AI letar efter

1. Kör kundens huvudfråga i Perplexity. Notera följdfrågor som återkommer, som "[varumärke] pris", "[varumärke] omdömen", "alternativ till [konkurrent]".
2. Bygg de sidorna först. Sidor nära köpbeslutet före informationsinlägg.
3. På sidor av typen "X eller Y": lägg jämförelsen i första H2.
4. Sätt priser på sidan. Bygg prisguider ("[tjänst] pris i [ort]": vad som ingår, vad som ändrar priset).
5. Lägg till detaljerna: vem det passar och vem det inte passar, material, specifikationer, begränsningar, certifieringar.

Varje sida får: ett kort svar på första skärmen, sektioner som går att förstå var för sig, en tanke per mening, riktiga namngivna produkter och platser, en synlig FAQ, en författare med riktiga meriter, källor för faktapåståenden och inget fyllnadsmaterial.

Gör Om oss-sidan utförlig: historia, människorna, vad företaget gör och för vem. Rapporterat: på en stor sajt citerades Om oss-sidan fem gånger oftare än startsidan i AI Overviews och AI Mode.

## Steg 6: Bli nämnd på andra sajter

1. Gå igenom listan från Steg 4. Att komma in på sidor AI redan citerar fungerar enligt rapporter utan länkar.
2. Skriv pitcharna till tredjepartslistor, press och poddar.
3. Ranka inte din egen "bästa X"-lista med dig själv som etta. Data tyder på att Google citerar sådana ungefär hälften så ofta, och ofta tar bort ditt varumärke ur svaret.
4. Använd riktiga, identifierade konton på Reddit och forum. Inga sockpuppets, inga falska omdömen, ingen automatisering.
5. Publicera YouTube-videor. Skriv manuset så att sökordet sägs högt, och lägg till kapitel.

## Steg 7: Omdömen och kataloger

1. Omdömen: ungefär 80 % på Google, 20 % på de få andra sajter AI citerar för branschen. Siffrorna är en tumregel.
2. Yelp spelar enligt rapporter roll för ChatGPT.
3. Skriv omdömesfrågan så att den nämner jobbet och resultatet: "Vill du berätta vad vi hjälpte dig med och hur det blev?"
4. Rätta felaktiga listningar. AI upprepar gamla priser och gamla beskrivningar.
5. Använd en enkel mening, "X gör Y för Z", identiskt överallt.
6. Skriv inläggen i Google-profilen som jobbrapporter: jobbet, orten, materialet, vad som var svårt. Rapporterat: citeras i Googles AI-svar och i ChatGPT inom en vecka, där erbjudanden och slogans inte gjorde det.

## Steg 8: Rapportera ärligt

1. Rapportera trenden för AI-trafik i GA4 och vet att den räknar för lågt.
2. Är kunden anspråkstagen i ChatGPT:s Business Hub: rapportera omnämnanden och klick varje månad. Det är OpenAI:s egna data. Ett omnämnande räknas där bara när ChatGPT länkar sajten eller visar platsen, inte varje gång företaget nämns. Läs det som länkade omnämnanden, och använd baslinjen från Steg 2 för hur ofta kunden nämns.
3. Rapportera frågeuppföljningen från Steg 2, och riktningen snarare än exakta siffror.
4. Rapportera vad folk svarar på "Hur hörde du talas om oss?". Det är siffran som räknas.
5. Search Console har nu rapporter för generativ AI. Lägg till dem i kundrapporten.
6. Kör sajten Microsoft Clarity: öppna Agent Activity. Den visar vilka AI-agenter som besöker sajten och om de når kontakt- och bokningsformulären.
7. AI-rankingverktyg är opålitliga. Deras API-svar kan skilja sig från appen.
8. Lägg in kundens sajt i Bing Webmaster Tools (importera från Search Console). Rapporten AI Performance är gratis och visar citeringar i Copilot och Bings AI-svar: vilka sidor och exakt vilka frågor. Tjänstesidor som aldrig syns där är de som ska rättas.

## Fortfarande obevisat

- Schema för AI-citeringar: källorna är oense. Lägg in det av vanliga SEO-skäl, lova inga AI-resultat.
- `llms.txt`: låg prioritet, billigt, obevisat.

## Håll dig borta från

Falska pressmeddelanden om påhittade utmärkelser, knep med LinkedIn-hashtaggar och direktindexerare, egenskrivna Wikipedia-artiklar. De kan fungera en dag och sedan försvinna, och de kan bränna en riktig kunds namn.

## Det kunden får

Den daterade baslinjen, med besked om den är lätt eller full, de 10 viktigaste frågorna, sidorna som byggs, sajterna vi försöker komma in på, och vad som redan är rättat, med datum för varje rättning.

## Klart betyder

- Crawlerna bekräftat öppna
- "Hur hörde du talas om oss?" live
- Baslinjen sparad med datum
- Första sidan byggd eller första placeringen begärd
- Varje ändring gjord, eller förberedd för en inklistring, med datum

## SOP:ens ändringslogg

- 2026-11-01: Första versionen.
- 2026-11-02: SOP:en ska hållas som en skill och uppdateras från varje inlägg.
- 2026-11-04: Steg 2 kör varje fråga 5 till 10 gånger och rapporterar andelen körningar, och kollar Googles AI-sammanfattning för varumärket. Steg 7 får profilinlägg som jobbrapporter.
- 2026-11-11: Steg 1 får rå HTML-kollen och anspråk i ChatGPT:s Business Hub. Steg 5 får en utförlig Om oss-sida. Steg 8 får Business Hub och Clarity Agent Activity.
- 2026-11-18: Steg 2 börjar med en lätt baslinje (10 frågor, 3 körningar, 3 assistenter, normalläge), och säger det i resultatet. Steg 1 får Cloudflares standardspärr, verifierade bottar vid CDN-flytt och vad OpenAI kräver för att redigera en ChatGPT-profil. Steg 8 läser Business Hub som länkade omnämnanden och får Bing Webmaster Tools AI Performance.

---

# Del B: Våra noteringar

## Onsdagsrutinen (Mathias 2026-11-27)

1. Varje onsdag 08:00 kommer en påminnelse (molnschemat "Onsdagspåminnelse: ny AI SEO SOP", https://claude.ai/code/routines/trig_01QAjmhMa2iS1btBrEaYvZr7). Mathias hämtar veckans SOP i kursen och klistrar in den.
2. Är versionen ny: uppdatera Del A, behåll Del B, visa vad som ändrats. Är den samma: säg det och gå direkt till punkt 3.
3. Kör det nya för Proffsmaskiner, GD Måleri, Bromma, Kakel 0413 och bahkobyra.se: gör det som går på sajterna (en pull request, merge först på Mathias "merga").
4. Det vi inte når härifrån (GA4, ChatGPT, AI Mode, Perplexity, Business Hub, kataloger) blir **ett Grokbot-uppdrag längst ner i svaret**, färdigt att klistra in. Grokbot är webbläsaragenten inloggad som bahkostudio@gmail.com.

## Kunderna

Samma fem som i optimering-local (tabellen "Kunder vi kör SOP:en på"): Proffsmaskiner, GD Måleri, Bromma Trädgårdsservice, Kakel 0413 och bahkobyra.se.

## Där vi avviker från SOP:en

| SOP:en säger | Vi gör | Varför |
|---|---|---|
| Kör baslinjen själv (Steg 2.3) | **Grokbot kör den.** Vi har ingen webbläsare med ChatGPT, AI Mode eller Perplexity härifrån, och svaren ska vara utloggade | Åtkomst |
| En författare med riktiga meriter på varje sida (Steg 5) | Bara riktiga personer med kundens ja: ägarens namn och det ägaren själv sagt. Aldrig ett påhittat namn, foto eller merit | Googles vägledning 6 oktober 2026, och kundens samtycke |
| Priser på sidan (Steg 5.4) | Priser bara från ägaren. Saknas de: förklara vad som styr priset och sälj in det kostnadsfria besöket | Vi hittar aldrig på priser |
| Mening "X gör Y för Z" identiskt överallt (Steg 7.5) | Samma mening som `hero.ingress` på sajten och enradsbeskrivningen i Citeringsbladet | En källa för meningen |

## Läget 2026-11-27

- **Crawlerna är öppna** på alla fem sajterna: robots.txt spärrar ingen AI-bot, och GPTBot, OAI-SearchBot, ClaudeBot och PerplexityBot får svar 200 på startsidan. Brommas robots.txt tillåter dem uttryckligen.
- **Rå HTML:** title, beskrivning och canonical ligger i head på alla fem (rättat på proffsmaskiner.se och kakel0413.se 2026-11-18). FAQ-svaren ligger i HTML:en, och sedan #372 visas de öppna.
- **"Hur hörde du talas om oss?"** finns inte i något formulär. Demomallen (🔒) behöver ett valfritt fält.
- **GA4:** egen AI-kanal saknas överallt. Nyckelhändelser: se baslinjerna i optimering-local.

## Maskinerna måste se innehållet

GPTBot, ClaudeBot, PerplexityBot och Bytespider kör inte JavaScript (Dokumenterat, Vercel/MERJ). Undantaget är Google/Gemini. Under ca 800 ord i rå HTML är ett problem. Kontrollskriptet finns i optimering-general, Del B.

## Vad Google själva säger om AI-sökning

**AI Overviews och AI Mode är Google Search, inte en separat motor.** Samma index, crawling, ranking och kvalitetssystem, med AI ovanpå (Dokumenterat, Googles optimeringsguide). AEO och GEO är branschetiketter, inga Google-system. Två verkliga begrepp: **retrieval** (svaret grundas i sidor ur indexet, oindexerat finns inte) och **query fan-out** (modellen skickar flera relaterade frågor, därför slår ett väl täckt ämne på en stark sida tio tunna sidor).

## Vad som ändrats i skillen

- 2026-11-27: skillen skapad med AI SEO SOP version 2026-11-25 som Del A. Del B: onsdagsrutinen, var vi avviker, läget på våra fem sajter, AI-noteringarna från optimering-general.
