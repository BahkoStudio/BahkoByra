// Bygger sajten, startar den, kontrollerar demon och stänger allt. Körs från web/:
//   node <skillen>/scripts/kolla.mjs <route> <betyg: ja|nej|sajt> ["förbjudna|ord"]
// betyg: ja = verifierat betyg i data · nej = exempelomdömen · sajt = riktiga omdömen utan betyg
// Namnet, Instagram-läget och layouten läses ur page.js. "lorem" och andra kunders mediamappar är alltid förbjudna.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [route, betyg, extra] = process.argv.slice(2);
const fil = `app/(demo)/${route}/page.js`;
if (!route || !['ja', 'nej', 'sajt'].includes(betyg)) { console.log('Så här: node kolla.mjs <route> <ja|nej|sajt> ["förbjudna|ord"]'); process.exit(1); }
if (!fs.existsSync(fil)) { console.log(`Hittar inte ${fil}. Kör från web/.`); process.exit(1); }
const kod = fs.readFileSync(fil, 'utf8');
const layout = /layout:\s*'styrelse'/.test(kod) ? 'styrelse' : 'standard';
const h1 = (layout === 'styrelse' ? kod.match(/h1:\s*\[\s*'([^']+)'/) : kod.match(/\bnamn:\s*(['"])(.+?)\1/))?.at(-1);
const insta = /instagram:\s*\{/.test(kod) ? (/koder:\s*\[/.test(kod) ? 'inbaddat' : 'kort') : 'ingen';
const kund = route.split('/')[0];
const andra = fs.readdirSync('app/(demo)', { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_') && d.name !== kund).map((d) => `/${d.name}/media`);
const forbjudet = ['lorem', ...andra, ...(extra ? [extra] : [])].join('|');

// Förkontroll: ofyllda fält och filer som inte finns, innan bygget
const M = kod.match(/const M = '([^']+)'/)?.[1] ?? '';
const snabb = [];
kod.split('\n').forEach((rad, i) => {
  const r = rad.replace(/(^|\s)\/\/.*$/, '');
  if (/<(Firman|kund|Ort|Tjänst|Ett|Två|En |Vad som|motivet|källa|allt som|till exempel|genererad|Namn)[^>]*>/i.test(r)) snabb.push(`rad ${i + 1}: ofyllt fält: ${rad.trim().slice(0, 90)}`);
  for (const [, f] of r.matchAll(/\$\{M\}(\/[^`]+)`/g)) if (!fs.existsSync(`public${M}${f}`)) snabb.push(`rad ${i + 1}: filen finns inte: public${M}${f}`);
  if (/\b(src|txt|text|alt|q|a|ord|namn|id|lead|rubrik|formRubrik|placeholder|formNot): ''/.test(r)) snabb.push(`rad ${i + 1}: tomt fält: ${rad.trim().slice(0, 90)}`);
});
if (snabb.length) { console.log(`Fyll i det här först (${snabb.length}):\n` + snabb.join('\n')); process.exit(1); }

const t0 = Date.now(), sek = () => `${Math.round((Date.now() - t0) / 1000)} s`;
fs.rmSync('.next/cache/images', { recursive: true, force: true }); // annars visas en gammal bild när en fil bytts ut med samma namn
const b = spawnSync('npx next build', { shell: true, encoding: 'utf8' });
if (b.status) {
  const ut = b.stdout + b.stderr;
  console.log('Bygget gick inte igenom:\n' + ut.split('\n').filter((r) => !/^[├└┌│ ƒ○●]/.test(r)).slice(-40).join('\n'));
  if (/readlink|EINVAL/.test(ut)) console.log('Det här felet beror på en trasig cache: ta bort mappen web/.next och kör igen.');
  process.exit(1);
}
console.log(`Bygget klart (${sek()})`);

const port = await new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(port)], { stdio: 'ignore' });
let kodUt = 1;
try {
  for (let i = 0; ; i++) {
    try { if ((await fetch(`http://localhost:${port}/${route}/`)).ok) break; } catch { /* inte uppe än */ }
    if (i > 60) throw new Error('Sidan svarade inte inom 30 sekunder.');
    await new Promise((r) => setTimeout(r, 500));
  }
  const qa = path.join(path.dirname(fileURLToPath(import.meta.url)), 'qa.mjs');
  kodUt = spawnSync(process.execPath, [qa, route, String(port), h1 || '', forbjudet, betyg, insta, layout], { stdio: 'inherit' }).status ?? 1;
} catch (e) { console.log(e.message); }
server.kill();
console.log(`Klart på ${sek()}`);
process.exit(kodUt);
