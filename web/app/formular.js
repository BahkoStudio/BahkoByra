/* Formulären på bahkobyra.se och i demosidorna skickas med Web3Forms.

   NYCKELN är avsiktligt publik. Web3Forms är byggt så: nyckeln säger bara vilken
   inkorg svaret ska till, den ger ingen åtkomst till något. Byt den aldrig mot en
   "hemlig" variabel, då slutar formuläret fungera i en statisk sida.

   Är NYCKEL tom faller varje formulär tillbaka på mailto, precis som förut. Inget
   går sönder innan nyckeln är ifylld, och ingen besökare möter ett dött formulär.

   Ny kund: ge kunden en egen nyckel (web3forms.com, deras egen mejladress) och skicka
   in den som `nyckel` i formProps, så landar förfrågningarna hos dem i stället för hos oss. */

/* Våra egna formulär på bahkobyra.se. Ett formulär per sida i Web3Forms dashboard,
   alla till mathias@bahkobyra.se, alla med autosvar påslaget i Mathias röst.
   Tomma tills nycklarna är inklistrade: då faller formuläret tillbaka på mailto. */
// Bytt 2026-12-21: robotar hade sparat den gamla nyckeln (23a421cc…) och postade skräp direkt till
// Web3Forms. Nya formuläret heter "Bahko Byrå: Kontakt 2" i dashboarden, med Restrict to Domains satt
// till bahkobyra.se. Det gamla formuläret tas bort när den här nyckeln är live och provskickad.
export const NYCKEL_KONTAKT = '3e5cf502-72bd-4144-bdf1-b9616ff31891';
export const NYCKEL_GRANSKNING = 'e298adde-586d-4396-bd9a-354eb29be0f6';
export const NYCKEL_GUIDE = '46c81217-6498-4880-a329-602e6884c017';

/** Bakåtkompatibelt namn, används av formProps nedan. */
export const NYCKEL = NYCKEL_KONTAKT;

/* Nyckeln för hemsideförslagen. Alla förslag delar den och landar hos oss, med
   firmans namn i ämnesraden. Blir ett förslag en skarp sajt får kunden en egen
   nyckel och byter ut den på sin sida. Autosvar är AV på den här i dashboarden:
   ett förslag ser ut som kundens egen sajt, och ett autosvar signerat Bahko Byrå
   avslöjar upplägget. (Skapad av Mathias 2026-09-22, mottagare mathias@bahkobyra.se.) */
export const DEMO_NYCKEL = '38db5da0-8af0-4b31-bcdc-a840e84e5764';

const URL = 'https://api.web3forms.com/submit';
export const TACK = 'https://www.bahkobyra.se/tack/';

/** Attribut till <form>. Web3Forms när nyckel finns, annars mailto som förut. */
export function formProps({ mailto, nyckel = NYCKEL }) {
  if (!nyckel) return { action: mailto, method: 'post', encType: 'text/plain' };
  return { action: URL, method: 'POST' };
}

/** Dolda fält som Web3Forms behöver. Renderar ingenting i mailto-läget. */
export function DoldaFalt({ amne, fran, tack = TACK, nyckel = NYCKEL }) {
  if (!nyckel) return null;
  return (
    <>
      <input type="hidden" name="access_key" value={nyckel} />
      <input type="hidden" name="subject" value={amne} />
      <input type="hidden" name="from_name" value={fran} />
      <input type="hidden" name="redirect" value={tack} />
      {/* Honungsfälla mot skräppost. Robotar fyller i den, människor ser den inte. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" style={{ display: 'none' }} />
    </>
  );
}

/* Bokningslänken (Cal.com, 15 minuter) som den som passar får efter demoformuläret
   på /demo, /kontakt och /forslag. Satt upp av Cowork 2026-12-16 på bahkostudio@gmail.com: 15 min,
   Google Meet, minst 48 timmar fram. Tom sträng = kvittensen säger att Mathias ringer upp. */
export const BOKNING = 'https://cal.com/bahkobyra/demo';
