#!/usr/bin/env node
/**
 * Skriver app/sitemap-lastmod.json: sökväg → senaste commit-datum (ISO, UTC) för
 * sidans egna källfiler (listan i app/sitemap-sidor.js). sitemap.js läser filen,
 * så lastmod visar när sidans innehåll senast ändrades, inte när Vercel byggde.
 *
 * Varför en incheckad fil: Vercels bygge klonar med kort historik, så git log
 * fungerar inte pålitligt där. Därför körs skriptet lokalt och resultatet checkas in.
 *
 * Kör från web/ EFTER att innehållsändringen är committad (osparade ändringar syns inte):
 *   node scripts/sitemap-lastmod.mjs
 * och committa sedan app/sitemap-lastmod.json.
 *
 * Samma körning skriver också extern/<kund>/app/sitemap-lastmod.json för kundsajterna
 * gdmaleri.se, brommatradgardsservice.se och renaror.se (se KUNDSAJTER längst ner).
 * Committa de tre filerna också. Deras sitemap.js läser filen och faller tillbaka på
 * sitt fasta datum för en sida som saknas.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { allaSidor } from '../app/sitemap-sidor.js';

const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const git = (...args) => execFileSync('git', args, { cwd: WEB, encoding: 'utf8' }).trim();

if (git('rev-parse', '--is-shallow-repository') === 'true') {
  console.error('Klonen har kort historik (shallow). Kör `git fetch --unshallow` först.');
  process.exit(1);
}

const ut = {};
for (const { stig, kallor } of allaSidor()) {
  // -- och :(literal) så att (sajt) och [slug] inte tolkas som mönster
  const datum = git('log', '-1', '--format=%cI', '--', ...kallor.map((k) => `:(literal)${k}`));
  if (!datum) {
    console.warn(`Ingen historik för ${stig} (${kallor.join(', ')}), hoppar över. Committa sidan och kör igen.`);
    continue;
  }
  ut[stig] = new Date(datum).toISOString().replace(/\.000Z$/, 'Z');
}

const fil = path.join(WEB, 'app/sitemap-lastmod.json');
writeFileSync(fil, JSON.stringify(ut, null, 2) + '\n');
console.log(`Skrev ${Object.keys(ut).length} datum till ${path.relative(WEB, fil)}`);

/* ── Kundsajterna i extern/ ───────────────────────────────────────────────────────────────
   Nyckeln är sökvägen på kundens domän ('/' = startsidan, annars '/<slug>/'), samma som i
   extern/<kund>/app/sitemap.js. Källorna är sidans egna filer i web/app/(demo)/<kund>/.
   Delad data (_gd.js, _br.js, _rr.js) räknas bara till startsidan, och mallen inte alls,
   annars får alla sidor samma datum så fort en delad rad ändras.
   Går något fel för en kund skrivs ingen fil för den kunden: den gamla ligger kvar. */
const iso = (datum) => new Date(datum).toISOString().replace(/\.000Z$/, 'Z');
const senast = (...kallor) => git('log', '-1', '--format=%cI', '--', ...kallor.map((k) => `:(literal)${k}`));
// Senaste commit som ändrade raderna a till b i filen (git följer raderna bakåt i historiken).
const senastRader = (fil, a, b) => git('log', '-1', '--format=%cI', '-s', `-L${a},${b}:${fil}`);
const undermappar = (mapp) => readdirSync(path.join(WEB, mapp), { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(path.join(WEB, mapp, d.name, 'page.js'))).map((d) => d.name);

// En mapp per sida: startsidan = page.js + delad data, undersidan = sin egen mapp.
function mappSidor(mapp, delad, slugs = {}) {
  const ut = { '/': senast(`${mapp}/page.js`, `${mapp}/${delad}`) };
  for (const m of undermappar(mapp)) ut[`/${slugs[m] || m}/`] = senast(`${mapp}/${m}`);
  return ut;
}

// renaror: alla undersidor utom integritet ligger i EN fil, [sida]/page.js. Varje sida har egna block
// där ("  <slug>: {" i SIDOR och GUIDSIDOR, "  "<slug>": [" i VARFOR), så datumet tas ur blockens rader.
// Ortssidorna byggs ur en gemensam mall (ORTSIDOR). Ingen ort har ett eget block i dag (kollat 2026-12-28),
// så en ändring i mallen ger nytt datum på alla ortssidor, även om texten bara ändrats för en ort.
async function renarorSidor() {
  const mapp = 'app/(demo)/renaror';
  const fil = `${mapp}/[sida]/page.js`;
  const { TJANSTER, GUIDER, ORTER } = await import('../app/(demo)/renaror/_rr.js');
  const rader = readFileSync(path.join(WEB, fil), 'utf8').split(/\r?\n/);
  // Blocken på översta nivån i objekten: börjar på en rad med två mellanslags indrag, slutar på nästa "  }," / "  ],".
  const block = (start) => {
    const ut = [];
    rader.forEach((rad, i) => {
      if (!start.test(rad)) return;
      const slut = rader.findIndex((r, j) => j > i && /^(  [}\]],?|[}\]]\)*;)$/.test(r));
      if (slut > i) ut.push([i + 1, slut + 1]);
    });
    return ut;
  };
  const nyast = (omraden) => omraden.map(([a, b]) => senastRader(fil, a, b)).filter(Boolean).sort((x, y) => new Date(x) - new Date(y)).pop();
  const ortmall = block(/^const ORTSIDOR = /);
  const ut = { '/': senast(`${mapp}/page.js`, `${mapp}/_rr.js`), '/integritet/': senast(`${mapp}/integritet`) };
  const orter = new Set(ORTER.map((o) => o.slug));
  for (const slug of [...TJANSTER.map((t) => t.slug), 'brf', ...GUIDER.map((g) => g.slug), ...orter]) {
    const egna = block(new RegExp(`^  ['"]?${slug}['"]?: [{\\[]$`));
    const omraden = orter.has(slug) ? [...ortmall, ...egna] : egna;
    // Hittas inga block (filen har fått annan form) hoppas sidan över och sitemapen använder sitt fasta datum.
    if (omraden.length) ut[`/${slug}/`] = nyast(omraden);
  }
  return ut;
}

const KUNDSAJTER = {
  // demo-mapp → slug på gdmaleri.se: samma tre byten som SLUGS i extern/gdmaleri/kopiera.mjs.
  gdmaleri: () => mappSidor('app/(demo)/gdmaleri', '_gd.js', { fasad: 'fasad-malning', tak: 'takmalning', 'invandig-malning': 'malning-invandigt' }),
  bromma: () => mappSidor('app/(demo)/bromma', '_br.js'),
  renaror: renarorSidor,
};

for (const [kund, sidor] of Object.entries(KUNDSAJTER)) {
  try {
    const klar = {};
    for (const [stig, datum] of Object.entries(await sidor())) {
      if (datum) klar[stig] = iso(datum);
      else console.warn(`${kund}: ingen historik för ${stig}, hoppar över.`);
    }
    if (!Object.keys(klar).length) throw new Error('inga datum hittades');
    const ut = path.join(WEB, '..', 'extern', kund, 'app/sitemap-lastmod.json');
    writeFileSync(ut, JSON.stringify(klar, null, 2) + '\n');
    console.log(`Skrev ${Object.keys(klar).length} datum till ${path.relative(WEB, ut)}`);
  } catch (fel) {
    console.error(`${kund}: skrev ingen fil (${fel.message}). Den gamla filen ligger kvar.`);
    process.exitCode = 1;
  }
}
