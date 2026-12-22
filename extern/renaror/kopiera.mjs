// Hämtar Rena Rörs sajt från web/ före varje bygge, samma upplägg som extern/bromma och extern/gdmaleri.
// Ingen egen kopia av sidorna i repot. Redigera alltid i web/app/(demo)/renaror/.
//
// Sökvägarna skrivs om till renaror.se genom att BAS i _rr.js blir tom: /renaror/<slug>/ blir /<slug>/.
// Tjänstesidorna avloppsspolning, rorinspektion, stamspolning, avloppsjour och byta-avlopp har samma
// slug som på den gamla WordPress-sajten. Mediasökvägen /renaror/media/ behålls.
import { cpSync, rmSync, mkdirSync, readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HAR = path.dirname(fileURLToPath(import.meta.url));
const WEB = path.join(HAR, '..', '..', 'web');
const KALLA = path.join(WEB, 'app/(demo)/renaror');
const GRUPP = path.join(HAR, 'app/(rr)');
// Den gamla sajten svarar på www.renaror.se, så samma värd behålls som kanonisk.
export const DOMAN = 'https://www.renaror.se';

for (const mal of ['app/_mall', 'app/gdmaleri', 'app/(rr)', 'typsnitt', 'komponenter', 'formular.js', 'public']) rmSync(path.join(HAR, mal), { recursive: true, force: true });

// Samma inbördes läge som i web/app/(demo)/, så att importerna fungerar orörda.
cpSync(path.join(WEB, 'app/(demo)/_mall'), path.join(HAR, 'app/_mall'), { recursive: true });
mkdirSync(path.join(HAR, 'app/gdmaleri'), { recursive: true });
cpSync(path.join(WEB, 'app/(demo)/gdmaleri/_gd.js'), path.join(HAR, 'app/gdmaleri/_gd.js'));
cpSync(path.join(WEB, 'app/typsnitt'), path.join(HAR, 'typsnitt'), { recursive: true });
cpSync(path.join(WEB, 'app/komponenter'), path.join(HAR, 'komponenter'), { recursive: true });
cpSync(path.join(WEB, 'app/formular.js'), path.join(HAR, 'formular.js'));
cpSync(path.join(WEB, 'public/renaror'), path.join(HAR, 'public/renaror'), { recursive: true });

// Varje byte måste träffa exakt en gång, annars har källan ändrats och bygget ska faila med flit.
const BYTEN = {
  '_rr.js': [
    ["export const BAS = '/renaror';", "export const BAS = '';"],
    ['export const metadataBas = { robots: { index: false, follow: false } };', 'export const metadataBas = {};'],
    // Claudios formulär "Rena Rör" i Web3Forms (kontakt@renaror.se, verifierad 2026-12-22). Bara på domänen:
    // nyckeln har Restrict to Domains renaror.se + www, så på bahkobyra.se/renaror/ skulle formuläret nekas.
    ["fran: 'Rena Rör hemsida' };", "fran: 'Rena Rör hemsida', nyckel: '7c61efd3-5159-44d8-a1ad-b75cc5b44491' };"],
    // Cookielänken bara på domänen, där mätningen finns (extern/renaror/app/Matning.js, 2026-12-21).
    ["lankar: [{ href: href('integritet'), txt: 'Integritet' }],", "lankar: [{ href: href('integritet'), txt: 'Integritet' }, { href: '#cookieval', txt: 'Cookieinställningar' }],"],
  ],
  'page.js': [['...metadataBas,', `alternates: { canonical: '${DOMAN}/' },`]],
  'integritet/page.js': [
    ['...metadataBas,', `alternates: { canonical: '${DOMAN}/integritet/' },`],
    // Formuläret går till Claudio på domänen, men till Bahko Byrå i demon.
    ["Förfrågan tas emot av\n          Bahko Byrå, som sköter hemsidan åt oss och lämnar den vidare till oss.", "Förfrågan går\n          direkt till vår e-post. Bahko Byrå, som sköter hemsidan åt oss, har hand om kontot hos\n          Web3Forms och kan se förfrågningarna där."],
    ['Uppdaterad 21 december 2026.', 'Uppdaterad 22 december 2026.'],
    // Mätningen finns bara på domänen (app/Matning.js): där beskriver sidan den, i demon inte.
    ["och lämna pris. Vi säljer inget vidare och skickar inga nyhetsbrev. Sidan mäter inte dina\n          besök och sätter inga egna cookies.", "och lämna pris. Vi säljer inget vidare och skickar inga nyhetsbrev. Statistik från Google\n          Analytics används bara om du säger ja."],
    ["        <h2 style={stil.h2}>Cookies och kartan</h2>\n        <p style={stil.p}>\n          Sidan använder ingen besöksstatistik och sätter inga egna cookies. Kartan på startsidan\n          hämtas från Google Maps. När den visas får Google din IP-adress och kan sätta egna cookies\n          enligt sin policy.\n        </p>\n\n", "        <h2 style={stil.h2}>Cookies, statistik och kartan</h2>\n        <p style={stil.p}>\n          Sidan använder Google Analytics för att se hur många som besöker den och vilka sidor som\n          leder till förfrågningar. Det sätter cookies och laddas bara om du har tryckt Okej i rutan\n          som visas vid första besöket. Du kan ändra dig när som helst via länken{' '}\n          <a style={stil.a} href=\"#cookieval\">Cookieinställningar</a> i sidfoten. Ditt val sparas i din\n          webbläsare.\n        </p>\n        <p style={stil.p}>\n          Kartan på startsidan hämtas från Google Maps. När den visas får Google din IP-adress och kan\n          sätta egna cookies enligt sin policy.\n        </p>\n\n"],
  ],
  '[sida]/page.js': [['...metadataBas };', `alternates: { canonical: \`${DOMAN}/\${slug}/\` } };`]],
};
const kopiera = (rel) => {
  // Radbrytningar som LF: BYTEN har flerradiga strängar, och Windows-utcheckningar har CRLF.
  let txt = readFileSync(path.join(KALLA, rel), 'utf8').replace(/\r\n/g, '\n');
  for (const [fran, till] of BYTEN[rel] || []) {
    if (txt.split(fran).length !== 2) throw new Error(`${rel}: hittar inte exakt en "${fran}"`);
    txt = txt.split(fran).join(till);
  }
  mkdirSync(path.dirname(path.join(GRUPP, rel)), { recursive: true });
  writeFileSync(path.join(GRUPP, rel), txt);
};
const filer = readdirSync(KALLA, { recursive: true }).map((f) => f.split(path.sep).join('/')).filter((f) => statSync(path.join(KALLA, f)).isFile());
for (const f of filer) kopiera(f);
for (const rel of Object.keys(BYTEN)) if (!filer.includes(rel)) throw new Error(`${rel} saknas i källan`);

const allt = filer.map((f) => readFileSync(path.join(GRUPP, f), 'utf8')).join('\n');
if (allt.includes('index: false')) throw new Error('noindex kvar i en sida');
if (/['"`]\/renaror\/(?!media\b)/.test(allt)) throw new Error('en länk till /renaror/ finns kvar');
console.log('kopierade mallen, renaror-sidorna (', filer.join(' '), ') och public/renaror');
