// Bygger reelen ur reel.json (planen) och det `reel.py klipp` lämnat. Körs av `reel.py bygg`.
// Stilen är Mathias förebild 2026-12-19: ram nedtill med huvudet över kanten, en rubrik och ett block per del,
// undertext ett ord i taget, långsam zoom. Alla tider hängs på ord han säger. Formatet: references/planen.md.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import deladBred from './delad-bred.mjs';
const HAR = process.argv[2].replace(/\\/g, '/'), ML = process.env.MOTION_LIBRARY || 'file:///C:/Users/mathi/video-factory/motion-library';
const { skapaScen } = await import(`${ML}/lib/bas.mjs`);
const NAMN = ['rubrik', 'zoom', 'undertext', 'numrerad-lista', 'meddelande', 'webblasare', 'pratbubbla', 'siffror-i-rutor', 'offert', 'fore-efter',
  'kommentera-cta', 'hook-ljud', 'slutkort', 'svaret-landar', 'hook-tvartemot', 'rutnat-firmor', 'tal-som-tickar'];
const B = Object.fromEntries(await Promise.all(NAMN.map(async (n) => [n, (await import(`${ML}/blocks/${n}.mjs`)).default])));
const las = (f) => JSON.parse(readFileSync(join(HAR, f), 'utf8').replace(/^\uFEFF/, ''));
const plan = las('reel.json'), info = las('klipp-info.json'), RAM = info.stil !== 'helbild';
const fel = [], obs = [], rq = (x) => Math.round(x * 30) / 30;

// ---- orden
const SIFFRA = ['noll', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva', 'tolv'];
const ren = (t) => t.toLowerCase().replace(/[.,!?:;"”“]+$/g, '').replace(/^["”“.]+/g, '');
const ord = [];
for (const [s, e, t0] of las('ord.json')) {
  const t = t0.trim(), f = ord.at(-1);
  if (/^-\p{L}/u.test(t) && f) { f.t += t; f.r = ren(f.t); f.e = e; continue; }   // "Google" + "-profil" är ett ord
  if (!/[\p{L}\d]/u.test(t)) continue;
  ord.push({ s, e, t, r: ren(t) });
}
for (const [tid, text] of plan.byt ?? []) {   // Whisper hörde fel på ett visst ställe; tom text = ta bort ordet
  const o = ord.reduce((a, b) => (Math.abs(b.s - tid) < Math.abs(a.s - tid) ? b : a)); o.t = text; o.r = ren(text);
}
for (const o of ord) if ((plan.ratt ?? {})[o.r] !== undefined) { o.t = plan.ratt[o.r]; o.r = ren(o.t); }
for (let i = ord.length - 1; i >= 0; i--) if (!ord[i].r) { if (i) ord[i - 1].e = ord[i].e; ord.splice(i, 1); }
const lika = (o, w) => (w.endsWith('*') ? o.r.startsWith(w.slice(0, -1)) : o.r === w || SIFFRA[+o.r] === w || o.r === SIFFRA[+w]);
// "@nummer", "@ditt nummer", "@nummer#2" (andra gången), "@nummer+0.4", "@start", "@slut"
function tid(v, del, vad) {
  if (typeof v !== 'string' || v[0] !== '@') return v;
  const m = v.match(/^@(.+?)(?:#(\d+))?([+-][\d.]+)?$/), plus = +(m[3] ?? 0);
  if (m[1] === 'start') return del.start + plus; if (m[1] === 'slut') return del.slut + plus;
  const w = m[1].toLowerCase().split(' '); let k;
  for (const ordlika of [lika, (o, x) => lika(o, x) || (x.length > 3 && o.r.startsWith(x))]) for (let i = (k = 0); i < ord.length; i++) if (ord[i].s >= del.start - 0.12 && ord[i].s < del.slut && w.every((x, j) => ord[i + j] && ordlika(ord[i + j], x)) && ++k === +(m[2] ?? 1)) return ord[i].s + plus;
  fel.push(`${vad}: hittar inte "${m[1]}" mellan ${del.start.toFixed(2)} och ${del.slut === Infinity ? 'slutet' : del.slut.toFixed(2)}. Där säger han: ${ord.filter((o) => o.s >= del.start - 0.1 && o.s < Math.min(del.slut, del.start + 25)).map((o) => o.r).join(' ')}`);
  return del.start;
}

// ---- scenen
const s = skapaScen();
// Rena byten: hårt byte ut, in från bildrutan före, så att det aldrig blir en tom ruta. I början syns allt direkt.
const push0 = s.tl.push.bind(s.tl);
s.tl.push = (...rader) => push0(...rader.map((r) => {
  r = r.replace("{display:'inline'}", "{display:'inline',visibility:'visible'}");
  const m = r.match(/^(tl\.fromTo\(.+, \{opacity:0[^}]*\}, \{opacity:1)([^}]*)(\}, )([\d.]+)(\);)$/);
  if (!m) return r;
  if (+m[4] < 0.02) return `${m[1].replace('{opacity:0', '{opacity:1')}${m[2]}${m[3]}0${m[5]}`;
  return `${m[1]}${m[2]}${m[3]}${Math.max(0, +m[4] - 1 / 30).toFixed(4)}${m[5]}`;
}));
const lager0 = s.lager; s.lager = (a, b, ...rest) => lager0(rq(a), rq(b), ...rest);
const ut0 = s.anim.ut; s.anim.ut = (sel, t, o = {}) => ut0(sel, t, { ...o, d: 0.001 });

const delar = plan.delar ?? [], harCta = delar.some((d) => d.block === 'kommentera-cta');
const SLUT = +(info.langd - 0.03).toFixed(2), L = harCta ? SLUT + 3 : +info.langd.toFixed(2);
if (!RAM) for (const d of delar) if (d.block && d.block !== 'kommentera-cta') fel.push(`"${d.rubrik}": stilen helbild har inga block, bara rubrik. Listor görs i stilen ram`);
// helbild: filmen skjuts ner så att rubriken och undertexten får plats ovanför huvudet, med ett mörkt fält upptill
const rader = Math.max(1, ...delar.map((d) => (d.rubrik ?? '').split('|').length)), behov = 480 + (rader - 1) * 84;
const Y = RAM ? 0 : Math.min(460, Math.max(0, behov - info.huvud_topp)), topp = RAM ? 0 : info.huvud_topp + Y;
s.css.set('mall', `:root { --ut-delad: ${RAM ? 868 : Math.round(topp - 62)}px; } .md-fonster { height: 380px !important; min-height: 0 !important; }
  .kc-dufar { top: 498px !important; height: 200px !important; } .fe-kort.fore svg, .fe-kort.fore .fe-rad i { display: none !important; }
  .tt-kort { height: 400px !important; } .tt-under { top: 285px !important; }
  [id^="nl"]:has(> .nl-rad:nth-child(4)) { transform: scale(.8); transform-origin: 540px 241px; }
  [id^="nl"]:has(> .nl-rad:nth-child(5)) { transform: scale(.68); transform-origin: 540px 241px; }
  .wb-topp { padding: 20px 36px !important; } .wb-kropp { padding: 14px 30px 20px !important; min-height: 0 !important; }
  .wb-rad { height: 64px !important; margin-top: 10px !important; }
  .wb-kropp:has(> .wb-rad:nth-child(4)) > .wb-rad { height: 52px !important; margin-top: 7px !important; } .wb-kropp:has(> .wb-rad:nth-child(4)) { padding-top: 8px !important; padding-bottom: 10px !important; }
  .ut-ord, .sk-ord, .sk-ruta, .sk-under { left: 140px !important; width: 800px !important; }
  .dbb-ut { height: calc(var(--ram-y) + 7px) !important; clip-path: inset(0 66px 0 66px); }
  .pb-text .ch { display: inline !important; visibility: hidden; } .pb-markor { opacity: 0; }
  .hel-film { position:absolute; left:0; top:${Y}px; width:1080px; height:1920px; object-fit:cover; }
  .hel-ton { position:absolute; left:0; top:0; width:1080px; height:${Y + 330}px; background:linear-gradient(#0b0d10 0, ${Y ? `#0b0d10 ${Y + 8}px, ` : ''}rgba(11,13,16,.8) ${Y + 110}px, rgba(11,13,16,0) ${Y + 330}px); }`);
if (RAM) {
  deladBred(s, { start: 0, slut: SLUT, film: `${HAR}/film.mp4`, utklipp: `${HAR}/utklipp.webm`, y: info.ram_y, namn: 'delad' });
  B.zoom(s, { mal: 'delad', start: 0, slut: SLUT, max: 1.06, period: 7, origo: '560px 1200px' });
} else {
  s.html.push(`<div style="position:absolute;inset:0;z-index:1;overflow:hidden"><div class="zoom-hel" style="position:absolute;inset:0"><video id="helv" class="hel-film" src="${s.media(`${HAR}/film.mp4`)}" muted playsinline data-start="0" data-media-start="0" data-duration="${s.q(harCta ? SLUT : L).toFixed(4)}" data-track-index="1"></video></div></div><div class="hel-ton" style="z-index:2"></div>`);
  B.zoom(s, { mal: 'hel', start: 0, slut: SLUT, max: 1.08, period: 7, origo: `540px ${Math.round(topp + 260)}px` });
}

// ---- delarna: start på ett ord, slut där nästa börjar. Ligger ett klipp nära läggs bytet i samma bildruta.
const skarvar = las('skarvar.json').map((k) => k.bild / 30);
const D = (x, max = 0.36) => { const n = skarvar.reduce((b, k) => (Math.abs(k - x) < Math.abs(b - x) ? k : b), Infinity); return rq(Math.abs(n - x) <= max ? n : x); };
let fran = 0;
const P = delar.map((d, i) => {
  const ra = i === 0 ? 0 : tid(d.start ?? '', { start: fran + 0.05, slut: Infinity }, `del ${i + 1} start`);
  if (i && typeof ra !== 'number') fel.push(`del ${i + 1} saknar start, t.ex. "@tre saker"`);
  fran = Number(ra) || 0; return { ...d, ra: fran, start: i ? D(fran) : 0 };
});
const stopp = () => { if (fel.length) { console.error('BYGGET STOPPADES\n- ' + [...new Set(fel)].join('\n- ')); process.exit(1); } };
const T1 = plan.vandning ? tid(plan.vandning, { start: 0, slut: Infinity }, 'vandning') : (P[1]?.start ?? 1);
stopp();   // stämmer inte en start blir allt efter den fel: visa bara det
P.forEach((d, i) => { d.slut = P[i + 1]?.start ?? SLUT; if (d.slut - d.start < 0.9) fel.push(`del ${i + 1} "${d.rubrik}" är bara ${(d.slut - d.start).toFixed(2)} s, slå ihop den`); });
const los = (v, d, vad) => (Array.isArray(v) ? v.map((x) => los(x, d, vad)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, los(x, d, vad)])) : tid(v, d, vad));
const synlig = [], gronTider = [];
const samla = (v) => (typeof v === 'string' ? synlig.push(v) : v && typeof v === 'object' && Object.values(v).forEach(samla));
const tider = (v, ut = []) => { if (Array.isArray(v)) v.forEach((x) => tider(x, ut)); else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) (['t', 'tand', 'stryk', 'skrivStart', 'skicka', 'markera', 'raknaStart', 'in'].includes(k) && [].concat(x).every((y) => typeof y === 'number') ? ut.push(...[].concat(x)) : tider(x, ut)); return ut; };
const tabell = [];
P.forEach((d, i) => {
  const vad = `del ${i + 1}`, rub = [[d.start, d.rubrik], ...(d.rubriker ?? []).map(([t, x]) => [D(tid(t, d, `${vad} rubrik`)), x])];
  rub.forEach(([t, text], k) => {
    if (!text) return; samla(text);
    const slut = rub[k + 1]?.[0] ?? d.slut, rad = RAM ? [text.replace('|', ' ')] : text.split('|');
    rad.forEach((x, r) => B.rubrik(s, { start: t, slut, text: x, storlek: s.passa(x.replace(/\*/g, ''), 900, RAM ? 62 : 80), ...(RAM ? {} : { y: Math.round(topp - 62 - 84 * (rad.length - r) - 8) }) }));
    gronTider.push([t, slut, (text.match(/\*([^*]+)\*/g) ?? []).join(' ').toLowerCase().replace(/[*.,!?:]/g, '').split(' ')]);
  });
  let hand = rub.map(([t]) => t);
  if (d.block) {
    if (!B[d.block]) { fel.push(`${vad}: blocket "${d.block}" finns inte. Välj: ${NAMN.slice(3).filter((n) => !['slutkort', 'hook-ljud'].includes(n)).join(', ')}`); return; }
    samla(d.data); const x = los(structuredClone(d.data ?? {}), d, vad);
    if (d.block === 'siffror-i-rutor') x.in ??= Array.from({ length: x.antal ?? 3 }, (_, k) => d.start + 0.12 * k);
    if (d.block === 'pratbubbla') x.skrivStart ??= d.start;
    if (d.block === 'kommentera-cta') {
      const k = ord.find((o) => o.s >= d.start - 0.1 && lika(o, 'kommentera')); x.ord ??= 'DEMO'; x.skrivStart ??= k ? k.s : d.start + 0.3; x.skicka ??= Math.min(x.skrivStart + 0.6, SLUT - 0.3);
      if (x.rad) x.dufar = { t: d.start + 0.35, rader: [{ text: x.rad, t: d.start + 0.5 }] }; x.slutkort = { start: SLUT - 0.1, slut: L, under: x.under ?? 'så hjälper jag dig' };
    }
    for (const t of tider(x)) if (t > d.slut + 0.05) fel.push(`${vad}: något tänds vid ${t.toFixed(2)}, efter att delen slutat (${d.slut.toFixed(2)})`);
    if ((x.rader?.length ?? 0) > 5) fel.push(`${vad}: högst fem rader`);
    if (RAM) B[d.block](s, { ...x, start: d.start, slut: d.slut }); else B.slutkort(s, { ...x.slutkort, ord: x.ord });   // helbild har bara slutkortet
    hand.push(...tider(x));
  }
  hand = [...new Set([...hand.filter((t) => t >= d.start && t <= d.slut), d.slut])].sort((a, b) => a - b);
  let storst = 0, vid = 0; hand.forEach((t, k) => { if (k && t - hand[k - 1] > storst) { storst = t - hand[k - 1]; vid = hand[k - 1]; } });
  if (RAM && storst > 5) obs.push(`${vad} står stilla i ${storst.toFixed(1)} s från ${vid.toFixed(2)}: tänd en rad till eller byt rubrik (rubriker)`);
  tabell.push(`${String(i + 1).padStart(3)}  ${d.start.toFixed(2).padStart(6)}-${d.slut.toFixed(2).padStart(6)}  ${(d.block ?? 'bara rubrik').padEnd(16)} ${d.rubrik ?? ''}`);
});
const lj = (plan.hookljud ? plan.hookljud.map((t) => tid(t, { start: 0, slut: Infinity }, 'hookljud')) : [0, P[1]?.start, P.at(-1)?.start]).filter((x) => x !== undefined);
B['hook-ljud'](s, { tider: [...new Set(lj)] });

// ---- undertexten: ett ord i taget, aldrig två samtidigt, minst 5 bildrutor per ord, blinkar inte mitt i en mening
const slutF = Math.round((SLUT - (harCta ? 0.12 : 0)) * 30), extra = new Set((plan.gron ?? []).map((x) => x.toLowerCase())), ut = [], st = [];
ord.forEach((o, i) => { st[i] = Math.max(Math.round(o.s * 30), i ? st[i - 1] + 5 : 0); });
ord.forEach((o, i) => {
  if (st[i] >= slutF) return; const nasta = st[i + 1] ?? Infinity;
  let e = Math.min(nasta, Math.max(st[i] + 5, Math.round(Math.max(o.e, o.s + 0.9) * 30)), slutF); if (nasta - e < 9) e = Math.min(nasta, slutF);
  const text = SIFFRA[+o.r] ?? o.t.replace(/[,!?:;"]/g, '').replace(/\.+$/, '');
  if (e > st[i]) ut.push({ text, s: st[i] / 30, e: e / 30, gron: extra.has(o.r) || gronTider.some(([a, b, w]) => o.s >= a - 0.1 && o.s < b && w.includes(o.r) && o.r.length > 2) });
});
B.undertext(s, { ord: ut, hel: [] });

// ---- kontroller
const sagt = new Set(ord.flatMap((o) => [...(o.r.match(/\d+/g) ?? []), String(SIFFRA.indexOf(o.r))]));
for (const x of synlig) {
  if (x[0] === '@') continue;
  for (const n of x.match(/\d+/g) ?? []) if (!sagt.has(n)) obs.push(`siffran ${n} i "${x}" säger han inte: får bara stå där om den är sann och belagd (nummer på en punkt är okej)`);
  if (/[–—]/.test(x)) fel.push(`tankstreck i "${x}"`);
}
stopp();
if (process.argv[3] === 'kolla') process.exit(0);
s.bygg(join(HAR, 'comp'), { id: 'reel', langd: L, ...(RAM ? {} : { ram: false }) });
writeFileSync(join(HAR, 'bygg-info.json'), JSON.stringify({ langd: L, slut: SLUT, delar: P.map((d) => ({ start: d.start, slut: d.slut, rubrik: d.rubrik })), T1, T4: harCta ? P.at(-1).start : SLUT - 2, cta: harCta, ram: RAM }));
console.log(tabell.join('\n')); for (const o of obs) console.log('OBS ' + o);
