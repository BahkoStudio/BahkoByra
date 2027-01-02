// Grafikmotorn för v2-kedjan (HyperFrames). En reel-fil importerar motorn, lägger sina kort
// och anropar bygg(). Alla tider är ORDANKARE i det klippta klippet, aldrig hårdkodade sekunder.
// Exempel: ../../references/exempel-google-profilen.mjs
//
//   import { skapaMotor } from '<skill>/scripts/hf/motor.mjs';
//   const m = skapaMotor({ ratt: {...} });          // läser klipp2.mp4, k2.json, tyst2.txt, edl2.json
//   const { at, slut } = m;
//   m.hook(['Så', 'får', 'konkurrenten'], ['jobben', 'gratis.'], { em: 'gratis', slut: at('inte') });
//   m.kort('c2', start, slutTid, m.TOPP, m.glas(`...`));
//   m.nyckelord([{ id: 'kw1', text: ['INTE', 'EN KRONA'], s: at('inte'), e: slut('det') }]);
//   m.undertexter({ fran: at('inte'), textfri: [[a, b]] });
//   m.langsamZoom();                                  // Mathias val 2026-09-28: sakta in, sakta ut, hela videon
//   m.bygg('comp');
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SKILL = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const BRAND = process.env.BAHKO_BRAND_DIR || 'C:/Users/mathi/OneDrive/Skrivbord/test/web/public/brand';

export function skapaMotor(o = {}) {
  const FPS = 30;
  const KLIPP = o.klipp ?? 'klipp2.mp4';
  const q = (t) => Math.round(t * FPS) / FPS;
  const f = (t) => q(t).toFixed(4);
  const DUR = Math.floor(parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', KLIPP]).toString()) * FPS) / FPS;
  const EDL = JSON.parse(readFileSync(o.edl ?? 'edl2.json', 'utf8')).segment;
  const SKARV = EDL.slice(1).map((s) => s.ut2);
  const nastaSkarv = (t) => SKARV.find((s) => s > t + 0.001) ?? DUR;

  // Ord ur Whisper på det klippta klippet, fästa mot tystnaderna (Whisper lägger ofta ordstarten i pausen före)
  let W = JSON.parse(readFileSync(o.ord ?? 'k2.json', 'utf8')).words.map((w) => ({ t: w.text, s: w.start, e: w.end }));
  const TYST = readFileSync(o.tyst ?? 'tyst2.txt', 'utf8').trim().split('\n').filter(Boolean).map((r) => r.split(' ').map(Number));
  for (const w of W) for (const [a, b] of TYST) {
    if (a <= w.s + 0.02 && b > w.s && b < w.e) w.s = b;
    if (a > w.s && a < w.e && b >= w.e - 0.02) w.e = a;
  }
  const RATT = o.ratt ?? {};
  W = W.map((w) => ({ ...w, t: RATT[w.t] ?? w.t }));
  if (o.fixaOrd) W = o.fixaOrd(W);
  const norm = (x) => x.toLowerCase().replace(/[.,!?]/g, '');
  const hitta = (ord, { n = 1, efter = 0 } = {}) => { let k = 0; for (const w of W) if (w.s >= efter - 0.001 && norm(w.t) === ord && ++k === n) return w; throw new Error('ankare saknas: ' + ord + ' n=' + n + ' efter=' + efter); };
  const at = (ord, x = {}) => q(hitta(ord, x).s + (x.d ?? 0));
  const slut = (ord, x = {}) => q(hitta(ord, x).e);

  const tl = ['tl.set("#kamera", {scale:1}, 0);'];
  const KORT = [], KW = [], SUB = [];
  let NYCKEL = [];
  const glas = (inner, extra = '', cls = '') => `<div class="glas ${cls}" ${extra}>${inner}</div>`;
  const check = `<span class="bock"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" /></svg></span>`;
  const rad = (id, text) => `<div class="rad" id="${id}">${check}<span>${text}</span></div>`;
  // Filtret nollställs efter intoningen: ett kvarvarande filter gör elementet till backdrop root,
  // och då ser glaskortets backdrop-filter inte videon bakom.
  const KORT_IN = (sel, t, from = '{opacity:0,y:40,scale:0.96,filter:"blur(10px)"}') => {
    tl.push(`tl.fromTo('${sel}', ${from}, {opacity:1,x:0,y:0,scale:1,filter:"blur(0px)",duration:0.45,ease:"power3.out"}, ${f(t)});`);
    tl.push(`tl.set('${sel}', {filter:"none"}, ${f(t + 0.46)});`);
  };
  const KORT_UT = (sel, t) => tl.push(`tl.to('${sel}', {opacity:0,y:-24,filter:"blur(8px)",duration:0.3,ease:"power2.in"}, ${f(t - 0.3)});`);
  const POP = (sel, t) => tl.push(`tl.fromTo('${sel}', {opacity:0,scale:0.6}, {opacity:1,scale:1,duration:0.35,ease:"back.out(1.8)"}, ${f(t)});`);
  const IN = (sel, t, x = 0, y = 18) => tl.push(`tl.fromTo('${sel}', {opacity:0,x:${x},y:${y}}, {opacity:1,x:0,y:0,duration:0.35,ease:"power3.out"}, ${f(t)});`);
  // Ett kort som kommer strax efter en skarv flyttas 0,10 s före skarven: klippet sker mitt i rörelsen
  const inVid = (t) => { const s = SKARV.find((x) => t - x >= -0.001 && t - x < 0.45); return s !== undefined ? s - 0.1 : t; };
  // Toppzonen ovanför huvudet. Kortens underkant ska ligga minst 20 px över hjässan (kontrollera i snapshot).
  const TOPP = 'left:70px;top:150px;width:940px;';
  function kort(id, s, e, stil, html, spar = 3) {
    KORT.push(`<div class="clip korthallare" data-start="${f(s)}" data-duration="${f(e - s)}" data-track-index="${spar}" style="${stil}"><div class="ytter" id="${id}">${html}</div></div>`);
    KORT_IN(`#${id}`, s);
    KORT_UT(`#${id}`, e);
  }
  const markor = (sel, start, kortSlut) => tl.push(`tl.fromTo('${sel}', {opacity:1}, {opacity:0,duration:0.3,ease:"steps(1)",repeat:${Math.max(1, Math.floor((kortSlut - 0.3 - start) / 0.3))},yoyo:true}, ${f(start)});`);
  const rita = (sel, t, d, ease = 'power2.inOut') => tl.push(`(function(){const p=document.querySelector('${sel}');const L=p.getTotalLength?p.getTotalLength():2*Math.PI*p.r.baseVal.value;tl.fromTo(p,{strokeDasharray:L,strokeDashoffset:L},{strokeDashoffset:0,duration:${d.toFixed(3)},ease:"${ease}"},${f(t)});})();`);

  // Hooken: hela raden syns i ruta 0 (den blir omslaget). Liten intryckning, ingen blur.
  // Håll varje rad under ~900 px bred: i v2 klipptes "konkurrenten" i högerkanten när den startade i scale 1,06.
  function hook(rad1, rad2, { em, slut: hookSlut, px = 92 }) {
    let hi = 0;
    const html = [rad1, rad2].filter(Boolean).map((r) => `<div class="hookrad" style="font-size:${px}px">${r.map((w) => `<span class="hw${norm(w) === em ? ' em' : ''}" id="hw${hi++}">${w}</span>`).join(' ')}</div>`).join('');
    KORT.push(`<div class="clip korthallare" data-start="0" data-duration="${f(hookSlut)}" data-track-index="3" style="left:60px;top:300px;width:960px;"><div class="ytter hook" id="hook">${html}</div></div>`);
    tl.push(`tl.fromTo('#hook', {scale:1.04}, {scale:1,duration:0.45,ease:"power3.out"}, 0);`);
    KORT_UT('#hook', hookSlut);
    tl.push(`tl.to('.skugga-hook', {opacity:0,duration:0.4,ease:"power2.inOut"}, ${f(hookSlut - 0.1)});`);
  }

  // Nyckelord: stora ord med smaragdlinje där undertexten står. Undertexten tiger under dem.
  function nyckelord(lista) {
    NYCKEL = lista;
    for (const k of lista) {
      KW.push(`<div class="clip korthallare" data-start="${f(k.s)}" data-duration="${f(k.e - k.s)}" data-track-index="6" style="left:0;top:1330px;width:1080px;"><div class="ytter nyckel" id="${k.id}"><div class="kwtext"${k.px ? ` style="font-size:${k.px}px"` : ''}>${k.text.map((t, i) => `<span class="kwo${i === k.text.length - 1 ? ' em' : ''}" id="${k.id}o${i}">${t}</span>`).join(' ')}</div><div class="kwlinje" id="${k.id}l"></div></div></div>`);
      k.text.forEach((_, i) => tl.push(`tl.fromTo('#${k.id}o${i}', {opacity:0,y:30,filter:"blur(10px)"}, {opacity:1,y:0,filter:"blur(0px)",duration:0.3,ease:"power3.out"}, ${f(k.s + i * 0.2)});`));
      tl.push(`tl.fromTo('#${k.id}l', {scaleX:0}, {scaleX:1,duration:0.45,ease:"power3.out"}, ${f(k.s + 0.22)});`);
      tl.push(`tl.to('#${k.id}', {opacity:0,duration:0.16}, ${f(k.e - 0.16)});`);
    }
  }

  // Undertexter: ordet som sägs lyser smaragd. Meningsslut stänger alltid en bit, småord flyttas
  // till nästa rad, bitar under 0,6 s slås ihop, och ingen bit får krocka med ett nyckelord.
  function undertexter({ fran = 0, textfri = [], maxOrd = 4, maxTecken = 22 } = {}) {
    const SMA = ['i', 'på', 'sin', 'en', 'ett', 'att', 'som', 'för', 'och', 'de', 'av', 'till'];
    const iNyckel = (t) => NYCKEL.some((k) => t >= k.s - 0.05 && t < k.e);
    const iTextfri = (t) => textfri.some(([a, b]) => t >= a && t < b);
    let bitar = [], cur = [];
    const stang = () => { if (cur.length) bitar.push(cur); cur = []; };
    for (const w of W) {
      if (w.s < fran) continue;
      if (iNyckel(w.s) || iTextfri(w.s)) { stang(); continue; }
      const len = cur.map((x) => x.t).join(' ').length + 1 + w.t.length;
      if (cur.length && (cur.length >= maxOrd || len > maxTecken)) {
        const sist = cur[cur.length - 1];
        if (cur.length > 1 && SMA.includes(norm(sist.t))) { cur.pop(); stang(); cur.push(sist); } else stang();
      }
      cur.push(w);
      if (/[.!?]$/.test(w.t)) stang(); else if (/,$/.test(w.t) && cur.length >= 2) stang();
    }
    stang();
    const langd = (b) => b[b.length - 1].e - b[0].s;
    const text = (b) => b.map((x) => x.t).join(' ');
    const nara = (a, b) => b[0].s - a[a.length - 1].e < 0.5;
    for (let i = 0; i < bitar.length; i++) {
      if (langd(bitar[i]) >= 0.6) continue;
      const fore = bitar[i - 1], efter = bitar[i + 1];
      if (fore && nara(fore, bitar[i]) && (text(fore) + ' ' + text(bitar[i])).length <= 26 && !/[.!?]$/.test(fore[fore.length - 1].t)) { fore.push(...bitar[i]); bitar.splice(i, 1); i--; }
      else if (efter && nara(bitar[i], efter) && (text(bitar[i]) + ' ' + text(efter)).length <= 26 && !/[.!?]$/.test(bitar[i][bitar[i].length - 1].t)) { bitar[i].push(...efter); bitar.splice(i + 1, 1); i--; }
    }
    const hinder = (t) => Math.min(...[...NYCKEL.map((k) => k.s), ...textfri.map((x) => x[0])].filter((x) => x > t + 0.01), Infinity);
    bitar.forEach((b, i) => {
      const s = q(b[0].s);
      const nasta = bitar[i + 1] ? bitar[i + 1][0].s : DUR;
      const e = q(Math.min(Math.max(b[b.length - 1].e + 0.35, s + 0.6), nasta, hinder(s) - 0.08, DUR));
      const id = `s${i}`;
      SUB.push(`<div class="clip korthallare" data-start="${f(s)}" data-duration="${f(e - s)}" data-track-index="5" style="left:40px;top:1430px;width:1000px;"><div class="ytter undertext" id="${id}">${b.map((w, j) => `<span class="uo" id="${id}w${j}">${w.t}</span>`).join(' ')}</div></div>`);
      tl.push(`tl.fromTo('#${id}', {opacity:0,y:10}, {opacity:1,y:0,duration:0.12,ease:"power2.out"}, ${f(s)});`);
      b.forEach((w, j) => {
        tl.push(`tl.set('#${id}w${j}', {color:"#34D399"}, ${f(Math.max(s, w.s))});`);
        if (b[j + 1]) tl.push(`tl.set('#${id}w${j}', {color:"#ffffff"}, ${f(b[j + 1].s)});`);
      });
    });
  }

  // Mathias val 2026-09-28: kameran glider hela tiden, sakta in mot ansiktet och sakta ut.
  // Inga hårda zoomsteg per klipp. Tak 1,15: källan har bara ~720p verklig skärpa.
  // origo = punkten som står still, satt vid ansiktet så att huvudet aldrig går in under korten.
  function langsamZoom({ max = 1.1, period = 7, origo = '525px 780px' } = {}) {
    if (max > 1.15) throw new Error('zoom över 1,15 blir vaxig');
    ORIGO = origo;
    const n = Math.max(2, Math.round(DUR / period));
    const d = DUR / n;
    for (let i = 0; i < n; i++) {
      const [a, b] = i % 2 === 0 ? [1, max] : [max, 1];
      tl.push(`tl.fromTo('#kamera', {scale:${a}}, {scale:${b},duration:${(d - 0.001).toFixed(3)},ease:"sine.inOut",immediateRender:${i === 0}}, ${(i * d).toFixed(4)});`);
    }
  }
  let ORIGO = '525px 780px';

  function bygg(ut = 'comp', { rotId = 'bahko-reel', rost = true } = {}) {
    const css = readFileSync(join(SKILL, 'assets', 'hf-stil.css'), 'utf8');
    const html = `<!doctype html>
<html lang="sv"><head><meta charset="utf-8" />
<style>${css}</style></head>
<body>
<div id="root" data-composition-id="${rotId}" data-start="0" data-duration="${f(DUR)}" data-fps="${FPS}" data-width="1080" data-height="1920">
  <div id="kamera" style="--kamera-origo:${ORIGO}"><video id="bg-video" src="${KLIPP}" muted playsinline data-start="0" data-duration="${f(DUR)}" data-track-index="1"></video></div>
  ${rost ? `<audio id="rost" src="${KLIPP}" data-start="0" data-duration="${f(DUR)}" data-track-index="10" data-volume="1"></audio>` : ''}
  <div class="skugga-topp"></div>
  <div class="skugga-hook"></div>
  <div class="skugga-botten"></div>
  ${KORT.join('\n  ')}
  ${KW.join('\n  ')}
  ${SUB.join('\n  ')}
  <script src="gsap.min.js"></script>
  <script>
  (function () {
    const tl = window.gsap.timeline({ paused: true });
    ${tl.join('\n    ')}
    window.__timelines["${rotId}"] = tl;
  })();
  </script>
</div>
</body></html>`;
    mkdirSync(join(ut, 'fonts'), { recursive: true });
    let nr = 0;
    const sida = html.replace(/<div class="clip korthallare" /g, () => `<div class="clip korthallare" id="h${nr++}" `);
    writeFileSync(join(ut, 'index.html'), sida);
    // Villkorslös kopiering: en gammal video i mappen får aldrig renderas av misstag
    copyFileSync(KLIPP, join(ut, KLIPP));
    copyFileSync(join(SKILL, 'assets', 'Outfit[wght].ttf'), join(ut, 'fonts', 'Outfit.ttf'));
    copyFileSync(join(SKILL, 'assets', 'gsap.min.js'), join(ut, 'gsap.min.js'));
    for (const fil of ['mark.svg', 'logo-dark.svg']) copyFileSync(join(BRAND, fil), join(ut, fil));
    const synlig = sida.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
    console.log('siffror i synlig text (bara sådant han säger får stå):', [...new Set(synlig.match(/[#]?\d+[\d,]*/g) || [])].join(' '));
    console.log(`DUR ${DUR}, kort ${KORT.length}, nyckelord ${KW.length}, undertexter ${SUB.length}, tidslinjerader ${tl.length}`);
  }

  return { DUR, FPS, W, EDL, SKARV, nastaSkarv, q, f, at, slut, hitta, norm, tl, glas, check, rad, KORT, KORT_IN, KORT_UT, POP, IN, inVid, TOPP, kort, markor, rita, hook, nyckelord, undertexter, langsamZoom, bygg };
}
