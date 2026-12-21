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
    // Cookielänken bara på domänen, där mätningen finns (extern/renaror/app/Matning.js, 2026-12-21).
    ["lankar: [{ href: href('integritet'), txt: 'Integritet' }],", "lankar: [{ href: href('integritet'), txt: 'Integritet' }, { href: '#cookieval', txt: 'Cookieinställningar' }],"],
  ],
  'page.js': [['...metadataBas,', `alternates: { canonical: '${DOMAN}/' },`]],
  'integritet/page.js': [['...metadataBas,', `alternates: { canonical: '${DOMAN}/integritet/' },`]],
  '[sida]/page.js': [['...metadataBas };', `alternates: { canonical: \`${DOMAN}/\${slug}/\` } };`]],
};
const kopiera = (rel) => {
  let txt = readFileSync(path.join(KALLA, rel), 'utf8');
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
