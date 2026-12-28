// Kontrollen av en demo på mallen. Körs av kolla.mjs, som bygger, startar servern och städar. Från web/:
//   node <skillen>/scripts/qa.mjs <route> <port> "<början på h1>" "<förbjudet regex>" <betyg: ja|nej|sajt> <instagram: inbaddat|kort|ingen> [standard|styrelse]
// betyg: ja = verifierat betyg · nej = exempelomdömen · sajt = riktiga omdömen från kundens sajt, utan betyg
// Alla skärmstorlekar mäts samtidigt. Varje väntan har en tidsgräns, så att kontrollen aldrig hänger.
import { AsyncLocalStorage } from 'node:async_hooks';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

// Playwright och sharp bor i web/node_modules, därför hämtas de därifrån.
const kravs = createRequire(path.join(process.cwd(), 'package.json'));
const { chromium, devices } = kravs('playwright');
const sharp = kravs('sharp');

const [route, port, h1start, forbjudet, betyg = 'nej', instagram = 'inbaddat', layout = 'standard'] = process.argv.slice(2);
const st = layout === 'styrelse';
const BAS = `http://localhost:${port}`;
const SIDA = `${BAS}/${route}/`;
const UT = `../.tmp/${route}/qa`;
fs.mkdirSync(UT, { recursive: true });

const fel = [];
// Varje del skriver i sin egen lista, så att raderna inte blandas när allt körs samtidigt.
const del = new AsyncLocalStorage();
const rader = [];
const skriv = (t) => (del.getStore() || rader).push(t);
let antalOk = 0;
const ok = (v, t) => (v ? (antalOk++, skriv('  OK   ' + t)) : (fel.push(t), skriv('  FEL  ' + t)));
const vakt = setTimeout(() => { console.log('Kontrollen tog över 4 minuter och avbröts. Kör den igen.'); process.exit(2); }, 240000);
const lum = (r, g, b) => { const c = [r, g, b].map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const kontrast = (fg, bg) => { const a = lum(...fg), b = lum(...bg); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
const tal = (s) => (s.match(/[\d.]+/g) || []).map(Number);
// color-mix() ger svar som "color(srgb 1 1 1)" (0–1), inte rgb(255 …). Läses det som rgb blir vitt svart.
const farg = (s) => (/^color\(srgb/.test(s) ? tal(s.replace('srgb', '')).slice(0, 3).map((v) => Math.round(v * 255)) : tal(s).slice(0, 3));
const medel = async (bild, ruta) => {
  // stats() räknar alltid på originalet, därför skärs rutan ut till en egen bild först.
  const bit = ruta ? await sharp(bild).extract(ruta).png().toBuffer() : bild;
  const { channels } = await sharp(bit).stats();
  return channels.slice(0, 3).map((c) => c.mean);
};

// Text över film eller bild går inte att räkna ur CSS. Göm texterna, ta EN bild per tidpunkt i filmen och
// räkna varje text mot medelfärgen bakom den. Sämsta värdet gäller. Elementets egen bakgrund räknas med.
async function overFilm(page, texter, tider) {
  const lista = [];
  for (const [sel, etikett] of texter) {
    const el = page.locator(sel).first();
    if (!(await el.count()) || !(await el.isVisible())) continue;
    if (!lista.length) await el.scrollIntoViewIfNeeded();
    const m = await el.evaluate((e) => { const c = getComputedStyle(e); const st = parseFloat(c.fontSize); return { farg: c.color, grans: st >= 24 || (st >= 18.66 && +c.fontWeight >= 700) ? 3 : 4.5 }; });
    lista.push({ el, etikett, fg: farg(m.farg), grans: m.grans, samst: 99 });
  }
  if (!lista.length) return;
  await page.waitForTimeout(250);
  for (const x of lista) await x.el.evaluate((e) => [e, ...e.querySelectorAll('*')].forEach((b) => { b.style.setProperty('color', 'transparent', 'important'); b.style.setProperty('text-shadow', 'none', 'important'); }));
  await page.waitForTimeout(350); // färgen kan ha en övergång
  for (const t of tider) {
    await page.evaluate((t) => Promise.all([...document.querySelectorAll('video')].filter((v) => v.offsetParent && v.readyState > 0).map((v) => new Promise((r) => {
      v.pause(); const till = Math.min(t, (v.duration || 1) - 0.1); if (Math.abs(v.currentTime - till) < 0.01) return r();
      v.addEventListener('seeked', () => requestAnimationFrame(() => requestAnimationFrame(r)), { once: true }); v.currentTime = till; setTimeout(r, 1500);
    }))), t);
    const bild = await page.screenshot(); const mt = await sharp(bild).metadata(); const k = mt.width / page.viewportSize().width;
    for (const x of lista) {
      const b = await x.el.boundingBox();
      const left = Math.max(0, Math.round(b.x * k)), top = Math.max(0, Math.round(b.y * k));
      const width = Math.min(mt.width - left, Math.round(b.width * k)), height = Math.min(mt.height - top, Math.round(b.height * k));
      if (width < 1 || height < 1) { x.utanfor = true; continue; }
      x.samst = Math.min(x.samst, kontrast(x.fg, await medel(bild, { left, top, width, height })));
    }
  }
  for (const x of lista) {
    await x.el.evaluate((e) => [e, ...e.querySelectorAll('*')].forEach((b) => { b.style.removeProperty('color'); b.style.removeProperty('text-shadow'); }));
    ok(!x.utanfor && x.samst >= x.grans, `${x.etikett} över film: ${x.utanfor ? 'gick inte att mäta' : `sämst ${x.samst.toFixed(2)}:1`} (krav ${x.grans}:1)`);
  }
  await page.waitForTimeout(350);
}

// Grafikkortet ritar filmerna fortare. Samma mätvärden som utan (prövat 2026-12-25).
const browser = await chromium.launch({ args: ['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist'] });

async function vy([namn, vp, dev]) {
  skriv(`\n== ${route} ${namn} ==`);
  const ctx = await browser.newContext({ ...dev, viewport: vp });
  const page = await ctx.newPage(); page.setDefaultTimeout(20000);
  page.on('pageerror', (e) => fel.push(`pageerror ${namn}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error' && !/net::ERR_|instagram|fbcdn|Permissions policy|Content Security Policy/i.test(m.text())) fel.push(`console ${namn}: ${m.text()}`); });
  await page.goto(SIDA, { waitUntil: 'load' });
  await page.waitForTimeout(1500);
  // Hero-entrén och popupen ska inte störa mätningarna.
  await page.addStyleTag({ content: '[class*="hero"] *{animation:none !important} aside[class*="popup"]{display:none !important}' });

  // --- grund ---
  const html = await page.content();
  ok(!new RegExp(forbjudet, 'i').test(html), 'inga spår av andra leads eller mallrester');
  ok(!/undefined|NaN|\[object/.test(await page.locator('body').innerText()), 'inga tomma datafält i texten (undefined/NaN)');
  ok((await page.locator('h1').count()) === 1, 'exakt en h1');
  // h1 är logotypen (alt = firmanamnet) eller, utan logotyp, firmanamnet i text.
  const h1Namn = await page.locator('h1').evaluate((e) => (e.querySelector('img')?.alt || e.innerText).replace(/\s+/g, ' ').trim());
  ok(h1Namn.toLowerCase().startsWith(h1start.toLowerCase()), `h1 = firmanamnet (${h1Namn})`);
  const ordning = await page.evaluate(() => [...document.querySelectorAll('main > section')].map((s) => s.id));
  const alla = st ? ['top', 'process', 'tjanster', 'varfor', 'omdomen', 'fragor', 'boka', 'kontakt', 'samarbeten'] : ['top', 'tjanster', 'priser', 'jobb', 'varfor', 'om', 'process', 'omdomen', 'instagram', 'fragor', 'boka', 'kontakt', 'samarbeten']; // priser: valfri prislista efter tjänsterna (Rena Rör 2026-11-11) · samarbeten: valfri logotypremsa SIST (GD Måleri 2026-10-09)
  const kravs = st ? ['top', 'process', 'tjanster', 'varfor', 'omdomen', 'fragor', 'kontakt'] : ['top', 'tjanster', 'jobb', 'varfor', 'om', 'omdomen', 'fragor', 'kontakt'];
  const alla2 = ordning.indexOf('priser') >= 0 && ordning.indexOf('priser') < ordning.indexOf('tjanster') ? alla.filter((id) => id !== 'priser').flatMap((id) => (id === 'tjanster' ? ['priser', 'tjanster'] : [id])) : alla; // priserForst (Rena Rör 2026-11-11)
  const vantad = alla2.filter((id) => ordning.includes(id));
  ok(JSON.stringify(ordning) === JSON.stringify(vantad) && kravs.every((id) => ordning.includes(id)), `sektionsordning (${ordning.join(' ')})`);
  ok((await page.locator('[class*="stat"]').count()) === 0, 'ingen siffer-rad (utdöd)');

  // --- header: genomskinlig högst upp, vit efter skroll, logotypen mitt i pillret ---
  const hdr = page.locator('header').first();
  const a0 = tal(await hdr.evaluate((e) => getComputedStyle(e).backgroundColor))[3] ?? 1;
  await page.evaluate(() => window.scrollTo(0, 400)); await page.waitForTimeout(400);
  const a1 = tal(await hdr.evaluate((e) => getComputedStyle(e).backgroundColor))[3] ?? 1;
  const hdrFarg = farg(await hdr.evaluate((e) => getComputedStyle(e).color));
  // Styrelse-layouten har ljus hero utan film: headern är vit med mörk text redan vid 0.
  if (st) ok(a0 >= 0.8, `header vit från start över den ljusa heron (alfa ${a0})`);
  else ok(a0 === 0, `header genomskinlig vid 0 (alfa ${a0})`);
  ok(a1 >= 0.8 && kontrast(hdrFarg, [255, 255, 255]) >= 7, `header vit med mörk text efter skroll (alfa ${a1})`);
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(400);
  if (namn === 'desktop') {
    const pos = await page.locator('nav[class*="hdrPiller"] > *').evaluateAll((els) => els.map((e) => (/hdrLogo/.test(e.className) ? 'LOGO' : 'a')));
    const i = pos.indexOf('LOGO');
    ok(i > 0 && i < pos.length - 1 && Math.abs(i - (pos.length - 1 - i)) <= 1, `logotypen mitt bland länkarna (${pos.join(' ')})`);
    const mitt = await page.locator('nav[class*="hdrPiller"]').evaluate((e) => { const r = e.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - innerWidth / 2); });
    ok(mitt <= 24, `pillret centrerat (${Math.round(mitt)} px från mitten)`);
  }

  // --- hero ---
  const vids = await page.locator('section[id="top"] video').evaluateAll((els) => els.filter((e) => getComputedStyle(e).display !== 'none').length);
  if (st) {
    // Styrelse: ingen film, text-h1 i Outfit som ryms, ingress, två knappar, bevisrad, en stillbild (+ ett lager).
    ok(vids === 0, 'ingen film i heron (styrelse-layout)');
    const h = await page.locator('section[id="top"]').evaluate((e) => { const h1 = e.querySelector('h1'); return ({
      h1font: getComputedStyle(h1).fontFamily, h1spill: h1.scrollWidth - h1.clientWidth, em: !!h1.querySelector('em'),
      bilder: e.querySelectorAll('img').length, knappar: e.querySelectorAll('a[class*="btn"]').length, bevis: e.querySelectorAll('ul li').length, stycken: e.querySelectorAll('p').length,
    }); });
    ok(/outfit|rubrik/i.test(h.h1font) && h.em, `h1 i Outfit med kursiv poäng (${h.h1font.split(',')[0]})`);
    ok(h.h1spill <= 1, `h1 ryms på raden (spill ${h.h1spill} px)`);
    ok(h.bilder >= 1 && h.bilder <= 2 && h.knappar === 2 && h.bevis >= 3 && h.stycken >= 2, `heron: ${h.bilder} bild(er), ${h.knappar} knappar, ${h.bevis} bevis, ${h.stycken} textrader`);
    if (namn === 'mobil') {
      const b = await page.locator('section[id="top"] a[class*="btn"]').last().evaluate((el) => el.getBoundingClientRect().bottom);
      ok(b <= 844, `hero-knapparna inom första skärmen (${Math.round(b)})`);
    }
  } else {
  // Delad hero (hero.foreEfter, Söderholms 2026-10-12): kundens egen före/efter-bild bredvid texten i stället för film.
  const delad = await page.locator('section[id="top"] [class*="heroForeEfter"] img').count();
  if (delad) ok(vids === 0 && (await page.locator('section[id="top"] [class*="heroForeEfter"] img').first().isVisible()), `delad hero: egen före/efter-bild synlig, ingen film (${vids})`);
  else ok(vids === 1, `en synlig hero-film (${vids})`);
  // Orten är satt bokstav för bokstav, så ett långt namn kan brytas mitt i ordet på mobilen
  const brott = await page.evaluate(() => { const p = document.querySelector('p[class*="heroOrt"]'); if (!p) return ''; let f = null; for (const n of p.childNodes) { if (n.nodeType === 3) { if (/\s/.test(n.data)) f = null; continue; } if (f && Math.abs(n.offsetTop - f.offsetTop) > 4) return p.textContent; f = n; } return ''; });
  ok(!brott, brott ? `orten "${brott}" bryts mitt i ordet: korta hero.ort` : 'orten bryts inte mitt i ordet');
  // Heron bär bara logotyp, ort, två tjänster och knapparna (Mathias 2026-09-19). Ingen ingress, ingen bevisrad.
  const hero = await page.locator('section[id="top"]').evaluate((e) => ({
    logo: !!e.querySelector('h1 img'), h1font: getComputedStyle(e.querySelector('h1')).fontFamily, h1bredd: Math.round((e.querySelector('h1 img') || e.querySelector('h1')).getBoundingClientRect().width), h1plats: innerWidth - 32, h1spill: e.querySelector('h1 img') ? 0 : e.querySelector('h1').scrollWidth - e.querySelector('h1').clientWidth,
    tjanster: e.querySelector('[class*="heroTjanster"]')?.innerText || '', stycken: e.querySelectorAll('p').length, listor: e.querySelectorAll('ul').length,
    knappar: e.querySelectorAll('a[class*="btn"]').length, mitt: (() => { const r = e.querySelector('h1').getBoundingClientRect(), k = e.querySelector('[class*="heroIn"]').getBoundingClientRect(); const m = e.querySelector('[class*="heroForeEfter"]') ? k.left + k.width / 2 : innerWidth / 2; return Math.abs(r.left + r.width / 2 - m); })(),
  }));
  ok(hero.logo || /bebas|^"?hero\b/i.test(hero.h1font), hero.logo ? 'heron bär logotypen' : 'heron bär firmanamnet i Bebas Neue (ingen logotypfil)');
  ok(hero.h1bredd <= hero.h1plats && hero.h1spill <= 1, `h1 ryms (${hero.h1bredd} px av ${hero.h1plats})`);
  ok(/^\S.* & .*\S\.$/.test(hero.tjanster.trim()), `två tjänster i heron (${hero.tjanster.trim()})`);
  ok(hero.stycken <= 2 && hero.listor === 0 && hero.knappar === 2, `heron är ren: ${hero.stycken} textrader, ${hero.listor} listor, ${hero.knappar} knappar`);
  ok(hero.mitt <= 12, `heron centrerad (${Math.round(hero.mitt)} px från mitten${delad ? ' av textkolumnen' : ''})`);
  const tider = [0, 3, 6, 9, 12];
  await overFilm(page, [
    ...(hero.logo ? [] : [['h1', 'h1']]), ['p[class*="heroOrt"]', 'ort'], ['p[class*="heroTjanster"]', 'tjänsterad'],
    [namn === 'desktop' ? 'nav[class*="hdrPiller"] a:not([class*="hdrLogo"])' : 'a[class*="mobilNavKnapp"] span', 'header'],
    ...(namn === 'desktop' ? [['a[class*="hdrTel"] span', 'headertelefon']] : []),
  ], tider);
  await page.evaluate(() => document.querySelectorAll('video').forEach((v) => { v.currentTime = 0; v.play().catch(() => {}); }));
  if (namn === 'mobil') {
    const b = await page.locator('section[id="top"] a[class*="btn"]').last().evaluate((el) => el.getBoundingClientRect().bottom);
    ok(b <= 844, `hero-knapparna inom första skärmen (${Math.round(b)})`);
  }
  }

  // --- kontrast, hela sidan: varje synlig textnod mot närmaste täckande bakgrund ---
  const svaga = await page.evaluate((overFilmSel) => {
    const L = (c) => { const v = c.map((x) => x / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    const rgb = (s) => { const n = (s.match(/[\d.]+/g) || []).map(Number); return /^color\(srgb/.test(s) ? [n[0] * 255, n[1] * 255, n[2] * 255, n[3] ?? 1] : n; };
    const ut = [];
    for (const el of document.querySelectorAll('main *, footer *, header *')) {
      if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1)) continue;
      const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
      if (cs.visibility === 'hidden' || cs.display === 'none' || r.width < 2 || el.closest('[aria-hidden="true"]')) continue;
      if (el.closest(overFilmSel)) continue; // över film: mäts separat
      if (parseFloat(cs.webkitTextStrokeWidth) > 0) continue; // konturord i tjänstebandet: konturen bär ordet, fyllningen är bandets färg
      let e = el, bg = null, grad = false;
      while (e) { const b = getComputedStyle(e); if (/gradient/.test(b.backgroundImage)) { grad = true; break; } const c = rgb(b.backgroundColor); if (c.length && (c[3] ?? 1) > 0.95) { bg = c; break; } e = e.parentElement; }
      if (grad) continue; // gradientknappar mäts för hand i skillen
      bg = bg || [255, 255, 255];
      const fg = rgb(cs.color); const a = L(fg), b = L(bg); const k = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      const stor = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && +cs.fontWeight >= 700);
      if (k < (stor ? 3 : 4.5)) ut.push(`${k.toFixed(2)} "${el.textContent.trim().slice(0, 30)}"`);
    }
    return [...new Set(ut)];
  }, st ? '#kontakt > div > div > div:first-child' : '#top, #kontakt > div > div > div:first-child, header'); // styrelse: heron och headern är ljusa ytor och mäts här
  ok(svaga.length === 0, `all text >= 4,5:1${svaga.length ? ' — ' + svaga.slice(0, 6).join(' | ') : ''}`);
  await overFilm(page, [['#kontakt h2', 'kontaktrubrik'], ['#kontakt p[class*="sekLead"]', 'kontaktingress']], [0, 2, 4]);

  // --- fokusringen: dubbel (mörk yttre + vit kärna) så den syns mot både film och vitt ---
  if (namn === 'desktop') {
    await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(300);
    await page.locator('section[id="top"] a[class*="btn"]').first().focus();
    await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Tab'); await page.waitForTimeout(500);
    const ring = await page.evaluate(() => { const e = document.activeElement; const cs = getComputedStyle(e); return { stil: cs.outlineStyle, bredd: parseFloat(cs.outlineWidth), farg: cs.outlineColor, skugga: cs.boxShadow }; });
    ok(ring.stil === 'solid' && ring.bredd >= 2 && /rgb\(15, 23, 42\)/.test(ring.farg) && /255, 255, 255/.test(ring.skugga), `fokusring dubbel mörk/vit (${ring.farg} + ${ring.skugga.slice(0, 30)})`);
  }

  // --- uppmaningar: minst tre + popup + sidflik ---
  const cta = await page.locator('main a[href="#kontakt"][class*="btn"]').count();
  ok(cta >= 3, `minst tre knappar till formuläret i innehållet (${cta})`);
  ok((await page.locator('[data-popup="av"]').count()) === 1 ? (await page.locator('aside[class*="popup"]').count()) === 0 : (await page.locator('aside[class*="popup"]').count()) === 1, 'popup finns (eller avstängd med popup: false)');
  const flik = page.locator('a[class*="sidflik"]');
  if (namn === 'desktop') {
    const f = await flik.evaluate((e) => ({ skrift: getComputedStyle(e).writingMode, hoger: Math.round(innerWidth - e.getBoundingClientRect().right), synlig: getComputedStyle(e).display !== 'none' }));
    ok(f.synlig && f.skrift === 'vertical-rl' && f.hoger <= 1, `sidflik stående i högerkanten (${f.skrift}, ${f.hoger} px)`);
  } else {
    ok(!(await flik.isVisible()), 'sidflik dold på mobil');
    ok(await page.locator('header a[class*="hdrRing"], header a[class*="mobilNavKnapp"]').first().isVisible(), 'mobilheadern bär kontaktvägen');
    const sma = await page.locator('header a').evaluateAll((els) => els.filter((e) => e.offsetParent && e.getBoundingClientRect().height < 44).map((e) => e.textContent.trim()));
    ok(sma.length === 0, `tryckytor i headern >= 44 px${sma.length ? ': ' + sma.join(', ') : ''}`);
    if (st) {
      // Styrelse: varje synlig länk, knapp och fråga på hela sidan är minst 44 px hög.
      const smaAlla = await page.locator('main a, main button, main summary, footer a, main label[class]').evaluateAll((els) => els.filter((e) => e.offsetParent && e.getBoundingClientRect().width > 0 && e.getBoundingClientRect().height < 44).map((e) => e.textContent.trim().slice(0, 30)));
      ok(smaAlla.length === 0, `tryckytor på hela sidan >= 44 px${smaAlla.length ? ': ' + smaAlla.join(', ') : ''}`);
    }
  }

  // --- tjänstebandet under heron: rullar åt vänster (styrelse: finns inte) ---
  const tejp = page.locator('div[class*="tejp"] [class*="tejpSpar"]');
  if (st) ok((await tejp.count()) === 0, 'inget tjänsteband (styrelse-layout)');
  else {
  ok((await tejp.count()) === 1 && (await page.evaluate(() => document.querySelector('main > section')?.nextElementSibling?.className || '')).includes('tejp'), 'tjänstebandet ligger direkt under heron');
  await page.evaluate(() => window.scrollTo({ top: document.querySelector('div[class*="tejp"]').offsetTop - 300, behavior: 'instant' })); await page.waitForTimeout(300);
  const t0 = await tejp.evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).m41); await page.waitForTimeout(800);
  const t1 = await tejp.evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).m41);
  ok(t1 < t0, `tjänstebandet rullar åt vänster (${(t1 - t0).toFixed(1)} px)`);
  ok((await page.locator('div[class*="tejp"] [class*="tejpGrupp"]:first-child span').count()) >= 6, 'minst sex ord i tjänstebandet');
  }

  // --- så går det till: resan, utan ordningssiffror ---
  if (st) {
    // Styrelse: numrerad lodrät process (siffrorna är beställda av Mathias 2026-10-09 för den här layouten).
    const pr = await page.locator('#process').evaluate((e) => ({ steg: e.querySelectorAll('ol > li').length, nr: e.querySelectorAll('ol > li [class*="stNr"]').length, h3: e.querySelectorAll('ol > li h3').length }));
    ok(pr.steg >= 3 && pr.nr === pr.steg && pr.h3 === pr.steg, `processen: ${pr.steg} numrerade steg med rubrik`);
  } else if (await page.locator('#process').count()) {
    const resa = await page.locator('#process').evaluate((e) => ({
      steg: e.querySelectorAll('li').length, ikoner: e.querySelectorAll('li svg').length,
      siffror: /\b0?[1-9]\b/.test([...e.querySelectorAll('li')].map((li) => li.innerText).join(' ').replace(/\d+ (timmar|dygn|arbetsdag|kr|%)/g, '')),
      raknare: [...e.querySelectorAll('li')].some((li) => !['none', 'normal', '""'].includes(getComputedStyle(li, '::before').content)),
    }));
    ok(resa.steg >= 3 && resa.ikoner === resa.steg, `resan: ${resa.steg} hållplatser med ikon`);
    ok(!resa.raknare, 'inga ordningssiffror (01, 02 …) i stegen');
  }
  ok((await page.locator('#varfor [class*="varforNot"]').count()) === 0, 'ingen illustrationsnot under Varför-filmen (Mathias 2026-09-19)');

  // --- tjänster: kort med bild ---
  const tj = await page.locator('#tjanster article').evaluateAll((els) => els.map((e) => ({ bild: !!e.querySelector('img, video[poster]'), lank: !!e.querySelector('a[href="#kontakt"], a[href^="/"]') })));
  ok(tj.length >= 3 && tj.every((x) => x.bild && x.lank), `tjänstekort med bild och länk (${tj.length})`);

  if (st) {
    // Styrelse: tjänsterna är rader med bild och text omväxlande; inga jobbband; Därför-blocket är ljust utan film.
    const rader = await page.locator('#tjanster article').evaluateAll((els) => els.map((e) => { const b = e.querySelector('img').getBoundingClientRect(); const t = e.querySelector('h3').getBoundingClientRect(); return b.left < t.left ? 'bild-text' : 'text-bild'; }));
    ok(rader.length >= 3 && (namn === 'mobil' || rader.every((r, i) => r === (i % 2 ? 'text-bild' : 'bild-text'))), `tjänster som rader${namn === 'mobil' ? ' (staplade)' : ', omväxlande'} (${rader.join(' · ')})`);
    ok((await page.locator('#jobb, #om, #instagram').count()) === 0, 'inga jobbband, inget Om oss, ingen Instagram (styrelse-layout)');
    const vf = await page.locator('#varfor').evaluate((e) => getComputedStyle(e).backgroundColor);
    ok(lum(...tal(vf).slice(0, 3)) > 0.5 && (await page.locator('#varfor video').count()) === 0, `Därför-blocket är ljust och utan film (${vf})`);
    ok((await page.locator('#varfor li').count()) >= 3, 'minst tre punkter i Därför-blocket');
  } else {
  // --- jobb: två band åt var sitt håll ---
  await page.locator('#jobb').scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
  const xs = async () => page.locator('#jobb [class*="bandSpar"]').evaluateAll((els) => els.map((e) => new DOMMatrix(getComputedStyle(e).transform).m41));
  const x0 = await xs(); await page.waitForTimeout(900); const x1 = await xs();
  ok(x0.length === 2, `två band (${x0.length})`);
  ok(x1[0] < x0[0] && x1[1] > x0[1], `första bandet åt vänster, andra åt höger (${(x1[0] - x0[0]).toFixed(1)}, ${(x1[1] - x0[1]).toFixed(1)})`);

  // --- varför: mörk sektion, film som slutar med logotypen ---
  const vf = await page.locator('#varfor').evaluate((e) => getComputedStyle(e).backgroundColor);
  ok(lum(...tal(vf).slice(0, 3)) < 0.06, `Varför-sektionen är mörk (${vf})`);
  const film = page.locator('#varfor video');
  await film.scrollIntoViewIfNeeded();
  const langd = await film.evaluate(async (v) => { if (!(v.duration > 0)) { v.preload = 'auto'; v.load(); await new Promise((r) => { v.addEventListener('loadedmetadata', r, { once: true }); setTimeout(r, 10000); }); } return v.duration || 0; });
  ok(langd >= 5, `Varför-filmen ${langd.toFixed(1)} s`);
  // Vänta på att bildrutan faktiskt är framme (seeked + data), inte en fast tid: utan hero-film laddas Varför-filmen kallt på mobil.
  // Ligger ljusstyrkan mitt emellan är det en ruta ur själva filmen: då har bilden inte hunnit fram, försök igen.
  let slutLum = 0;
  for (let i = 0; i < 4; i++) {
    await film.evaluate((v, bak) => new Promise((r) => { v.pause(); const klar = () => (v.readyState >= 2 ? r() : v.addEventListener('loadeddata', r, { once: true })); v.addEventListener('seeked', klar, { once: true }); v.currentTime = v.duration - bak; setTimeout(r, 8000); }), 0.15 + i * 0.05);
    await page.waitForTimeout(500 + i * 500);
    await film.screenshot({ path: `${UT}/${namn}-varfor-slutbild.png` }); // TITTA: logotypen ska synas här
    // Logokortet är enfärgat: vitt för mörka logotyper, märkets mörka ton för ljusa.
    slutLum = lum(...await medel(`${UT}/${namn}-varfor-slutbild.png`));
    if (slutLum > 0.35 || slutLum < 0.08) break;
  }
  await film.evaluate((v) => { v.currentTime = 2; }); // så att sektionsbilden visar motivet och inte logokortet
  ok(slutLum > 0.35 || slutLum < 0.08, `filmen slutar på ett logokort (luminans ${slutLum.toFixed(2)}) — titta på bilden också`);

  // --- om oss och footer bär logotypen ---
  ok((await page.locator('#om [class*="omKort"] img, #om [class*="omOrd"]').count()) === 1, 'logotypen i Om oss');
  }
  ok((await page.locator('footer [class*="ftrLogo"] img, footer [class*="ftrOrd"]').count()) === 1, 'logotypen i footern');

  // --- omdömen ---
  const omd = await page.locator('#omdomen').innerText();
  const exempel = await page.locator('#omdomen [class*="exempelTagg"]').count();
  const tomma = await page.locator('#omdomen [class*="stjarnorTomma"]').count();
  ok(exempel === tomma, `exempelomdömen har tomma stjärnor (${exempel}/${tomma})`);
  if (betyg === 'ja') ok((await page.locator('#omdomen [class*="betyg"]').count()) >= 1, 'betygsbrickan visas (verifierat betyg)');
  else {
    ok((await page.locator('#omdomen [class*="betygTal"]').count()) === 0 && !/\d[,.]\d\s*(av|\/)\s*5|\d+\s+(recensioner|omdömen|omtaler)/i.test(omd), 'inget påhittat betyg eller antal');
    if (betyg === 'sajt') ok(exempel === 0, 'riktiga omdömen från kundens sajt, inga exempelkort');
    else ok(exempel >= 1, 'overifierade omdömen märkta Exempel');
  }

  // --- instagram ---
  if (instagram === 'inbaddat') {
    const src = await page.locator('#instagram iframe').evaluateAll((els) => els.map((e) => e.src));
    ok(src.length >= 3 && src.every((u) => /^https:\/\/www\.instagram\.com\/(p|reel)\/[\w-]+\/embed/.test(u)), `Instagram: ${src.length} riktiga inlägg inbäddade`);
    await Promise.all(src.map(async (u) => { const r = await page.request.get(u); ok(r.status() === 200, `instagram svarar ${r.status()}: ${u.split('/')[4]}`); }));
  } else if (instagram === 'kort') {
    ok((await page.locator('#instagram a[class*="igInlagg"] img').count()) >= 3, 'Instagram: egna bilder i IG-ram');
    ok(!/\d+\s*(gilla|likes|kommentarer)/i.test(await page.locator('#instagram').innerText()), 'inga påhittade gilla-siffror');
  } else ok((await page.locator('#instagram').count()) === 0, 'ingen Instagram-sektion');

  // --- bokningskalendern (valfri, data: bokning.inbaddad): iframe utan embed-JS ---
  if (await page.locator('#boka').count()) {
    const ifr = await page.locator('#boka iframe').evaluateAll((els) => els.map((e) => ({ src: e.src, titel: e.title, lat: e.getAttribute('loading'), h: e.getBoundingClientRect().height })));
    ok(ifr.length === 1 && /^https:\/\//.test(ifr[0].src) && ifr[0].titel && ifr[0].lat === 'lazy' && ifr[0].h >= 500, `bokning: en inbäddad kalender med title och loading=lazy (${ifr[0]?.src}, ${Math.round(ifr[0]?.h)} px)`);
    ok(!(await page.locator('script[src*="cal.com"], script[src*="embed.js"]').count()), 'bokning: ingen embed-JS');
    const r = await page.request.get(ifr[0].src); const xfo = r.headers()['x-frame-options'] || ''; const csp = r.headers()['content-security-policy'] || '';
    ok(r.status() === 200 && !xfo && !/frame-ancestors/.test(csp), `bokning: kalendern svarar ${r.status()} och får ramas in`);
  }

  // --- frågor och formulär ---
  const faq = await page.locator('#fragor details').evaluateAll((els) => els.map((e) => e.getAttribute('name')));
  ok(faq.length >= 5 && new Set(faq).size === 1 && faq[0], `frågor: ${faq.length} st, ett öppet åt gången`);
  // Formuläret postar via DemoFormular till Web3Forms (klientkomponent, ingen action i DOM:en).
  // Inget testinskick skickas: Web3Forms botskydd nekar automatiserade webblasare. Testa for hand.
  const form = await page.locator('#kontakt form').evaluate((f) => ({
    action: f.getAttribute('action'),
    kravs: f.querySelectorAll('[required]').length,
    honung: !!f.querySelector('input[name="botcheck"]'),
  }));
  ok(!form.action && form.honung && form.kravs >= 2, 'formuläret går via Web3Forms, honungsfälla finns, namn och telefon krävs');
  ok((await page.locator('#kontakt video').count()) === 1, 'suddig film bakom formuläret');

  // --- media: allt laddar, och ingen bild används i två sektioner ---
  await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, 0); });
  const media = await page.evaluate(() => [...document.querySelectorAll('img, source, video')].flatMap((e) => [e.currentSrc || e.src || e.getAttribute('src'), e.poster]).filter(Boolean));
  await Promise.all([...new Set(media)].map(async (u) => { const r = await page.request.get(u.startsWith('http') ? u : BAS + u); if (r.status() !== 200) fel.push(`media ${u} -> ${r.status()}`); }));
  ok(true, `${new Set(media).size} mediafiler kontrollerade`);
  const dubbla = await page.evaluate(() => {
    const fil = (img) => decodeURIComponent((img.currentSrc || img.src).match(/url=([^&]+)/)?.[1] || img.src);
    const per = {}; for (const img of document.querySelectorAll('main section img')) { const f = fil(img); if (/logo/i.test(f)) continue; (per[f] ||= new Set()).add(img.closest('section').id); }
    return Object.entries(per).filter(([, s]) => s.size > 1).map(([f, s]) => `${f} i ${[...s].join('+')}`);
  });
  ok(dubbla.length === 0, `varje bild i en enda sektion${dubbla.length ? ': ' + dubbla.join(' | ') : ''}`);

  // --- typografi och layout ---
  const versal = await page.evaluate(() => [...document.querySelectorAll('main *, footer *')].filter((e) => getComputedStyle(e).textTransform === 'uppercase' && e.children.length === 0 && !e.closest('h1')).map((e) => e.textContent.trim()).filter((t) => t.length > 35));
  ok(versal.length === 0, `inga versalrader > 35 tecken${versal.length ? ': ' + versal.join(' | ') : ''}`);
  ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= vp.width, 'ingen sidledsskroll');

  // --- helsidesbilder att titta på ---
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(400);
  await page.screenshot({ path: `${UT}/${namn}-hero.png` });
  if (st) { // hela sidan, för granskning med ögonen: skrollstyrda entréer stängs av, annars står allt utanför rutan osynligt
    await page.addStyleTag({ content: '*,*::before,*::after{animation:none !important}' });
    await page.screenshot({ path: `${UT}/${namn}-hela.png`, fullPage: true });
  }
  for (const id of ['tjanster', 'priser', 'jobb', 'varfor', 'om', 'process', 'omdomen', 'instagram', 'fragor', 'boka', 'kontakt', 'samarbeten']) {
    if (!(await page.locator(`#${id}`).count())) continue;
    await page.locator(`#${id}`).evaluate((e) => window.scrollTo(0, e.offsetTop - 90)); await page.waitForTimeout(500);
    if (id === 'varfor') await page.locator('#varfor video').evaluate((v) => { v.pause(); v.currentTime = 2; }).then(() => page.waitForTimeout(400)).catch(() => {});
    if (id === 'instagram' && namn === 'mobil') { await instaMobil(vp); continue; }
    await page.screenshot({ path: `${UT}/${namn}-${id}.png` });
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await page.waitForTimeout(400);
  await page.screenshot({ path: `${UT}/${namn}-footer.png` });
  await ctx.close();
  await ark(namn);
}

// Inbäddade inlägg ritas i fel storlek på skärmbilder med hög skärpa (felet finns inte på en riktig telefon): ta den bilden i vanlig skärpa.
async function instaMobil(vp) {
  const ctx = await browser.newContext({ viewport: vp }); const page = await ctx.newPage(); page.setDefaultTimeout(20000);
  await page.goto(SIDA, { waitUntil: 'load' });
  await page.locator('#instagram').evaluate((e) => window.scrollTo(0, e.offsetTop + 160)); await page.waitForTimeout(3000);
  await page.screenshot({ path: `${UT}/mobil-instagram.png` }); await ctx.close();
}

// Alla sektioner på en enda bild, så att hela sidan går att granska på en gång.
async function ark(namn) {
  const filer = ['hero', 'tjanster', 'priser', 'jobb', 'varfor', 'varfor-slutbild', 'om', 'process', 'omdomen', 'instagram', 'fragor', 'boka', 'kontakt', 'samarbeten', 'footer'].map((x) => `${UT}/${namn}-${x}.png`).filter((f) => fs.existsSync(f));
  const [B, H, kol] = namn === 'desktop' ? [800, 500, 3] : [330, 714, 6];
  const bitar = await Promise.all(filer.map(async (f, i) => ({ input: await sharp(f).resize(B - 8, H - 8, { fit: 'contain', background: '#444' }).toBuffer(), left: (i % kol) * B + 4, top: Math.floor(i / kol) * H + 4 })));
  await sharp({ create: { width: B * kol, height: H * Math.ceil(filer.length / kol), channels: 3, background: '#444' } }).composite(bitar).jpeg({ quality: 86 }).toFile(`${UT}/${namn}-ark.jpg`);
}

// --- mellanbredder: heron över filmen på surfplatta (768 gav 4,2:1 i design-loopen 2026-09-18) ---
async function mellan([namn, vp]) {
  skriv(`\n== ${route} ${namn} (hero) ==`);
  const ctx = await browser.newContext({ viewport: vp });
  const page = await ctx.newPage(); page.setDefaultTimeout(20000);
  await page.goto(SIDA, { waitUntil: 'load' }); await page.waitForTimeout(1200);
  await page.addStyleTag({ content: '[class*="hero"] *{animation:none !important} aside[class*="popup"]{display:none !important}' });
  const tider = [0, 3, 6, 9, 12, 15];
  await overFilm(page, [['p[class*="heroOrt"]', 'ort'], ['p[class*="heroTjanster"]', 'tjänsterad']], tider);
  ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= vp.width, `${namn}: ingen sidledsskroll`);
  await ctx.close();
}

// --- minskad rörelse: banden står still och går att dra i sidled (styrelse: inga band, popupen får inte visas) ---
async function stilla() {
 if (st) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage(); page.setDefaultTimeout(20000);
  await page.goto(SIDA, { waitUntil: 'load' });
  const pop = await page.locator('aside[class*="popup"]').evaluate((e) => getComputedStyle(e).display);
  const linje = await page.locator('#process ol').evaluate((e) => getComputedStyle(e, '::after').animationName);
  ok(pop === 'none' && linje === 'none', `minskad rörelse: popupen dold, processlinjen stilla (${pop}, ${linje})`);
  await ctx.close();
} else {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage(); page.setDefaultTimeout(20000);
  await page.goto(SIDA, { waitUntil: 'load' });
  const b = await page.locator('#jobb [class*="bandSpar"]').first().evaluate((e) => getComputedStyle(e).animationName);
  const kopia = await page.locator('#jobb [class*="bandKopia"]').first().evaluate((e) => getComputedStyle(e).display);
  ok(b === 'none' && kopia === 'none', `minskad rörelse: banden stilla, kopian dold (${b}, ${kopia})`);
  await ctx.close();
 }
}

// --- resten av appen lever ---
async function resten() {
  const ctx = await browser.newContext(); const page = await ctx.newPage(); page.setDefaultTimeout(20000);
  for (const s of ['/', '/om-oss/', '/swedcro/']) { const r = await page.request.get(BAS + s); if (r.status() !== 200) fel.push(`sajt ${s} -> ${r.status()}`); }
  ok(true, 'marknadssajten och kanon-demon svarar 200');
  await ctx.close();
}

// --- mediamappen: inga dubbletter, inget oanvänt, inget som saknas ---
async function mapp() {
  const kund = route.split('/')[0], m = `public/${kund}/media`, app = `app/(demo)/${kund}`;
  if (!fs.existsSync(m) || !fs.existsSync(app)) return;
  const kod = fs.readdirSync(app, { recursive: true }).filter((f) => /\.jsx?$/.test(f)).map((f) => fs.readFileSync(`${app}/${f}`, 'utf8')).join('\n');
  const filer = fs.readdirSync(m).filter((f) => fs.statSync(`${m}/${f}`).isFile());
  const sett = {};
  for (const f of filer) (sett[createHash('md5').update(fs.readFileSync(`${m}/${f}`)).digest('hex')] ||= []).push(f);
  const lika = Object.values(sett).filter((x) => x.length > 1).map((x) => x.join(' = '));
  ok(!lika.length, `${filer.length} mediafiler, alla olika${lika.length ? ': ' + lika.join(' | ') : ''}`);
  const over = filer.filter((f) => !kod.includes(f));
  ok(!over.length, `ingen oanvänd fil i mediamappen${over.length ? ': ' + over.join(', ') : ''}`);
}

// Högst tre webbläsarsidor samtidigt, så att datorn hinner rita filmerna.
const jobb = [() => vy(['desktop', { width: 1440, height: 900 }, {}]), () => vy(['mobil', { width: 390, height: 844 }, devices['iPhone 13']]),
  ...(st ? [] : [['768', { width: 768, height: 1024 }], ['1100', { width: 1100, height: 800 }]]).map((x) => () => mellan(x)), stilla, resten, mapp];
const svar = jobb.map(() => []);
let nasta = 0;
await Promise.all([0, 1, 2].map(async () => {
  while (nasta < jobb.length) {
    const n = nasta++;
    await del.run(svar[n], async () => { try { await jobb[n](); } catch (e) { ok(false, `avbröts: ${e.message.split('\n')[0]}`); } });
  }
}));
clearTimeout(vakt);
await browser.close();
// Bara felen och en summering skrivs ut. Alla rader ligger i rapport.txt.
fs.writeFileSync(`${UT}/rapport.txt`, [...rader, ...svar.flat()].join('\n'));
if (fel.length) { console.log(`${route}: ${fel.length} fel (${antalOk} OK)`); fel.forEach((f) => console.log(' - ' + f)); }
else console.log(`${route}: allt grönt (${antalOk} kontroller)`);
console.log(`Titta på ${path.resolve(UT)}/desktop-ark.jpg och mobil-ark.jpg. Varje sektion finns i full storlek bredvid.`);
process.exit(fel.length ? 1 : 0);
