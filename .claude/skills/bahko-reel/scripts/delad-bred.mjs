// DELAD BILD, BRED — som delad-bild, men ramen visar en BRED film (ram.mp4, 1080x1060 ur en
// 1100x1080-beskärning) så att händer och armar syns, och han sticker upp över ramens kant.
// Mathias 2026-12-16: "Jag ska vara utanför ramen ... händer och armar ... utan glitch."
//
// Filmen och utklippet ligger i SAMMA sidkoordinater (en .db-sida på 1080x1920 i båda lagren),
// så att huvudet ovanför ramen alltid sitter exakt i linje med kroppen i ramen, även när zoomen
// rör sig (zoom-blocket skalar båda med samma origo).
//
// Parametrar
//   start, slut   när den syns (hårt klipp in och ut)
//   film          bred film (1080 x 1060)
//   utklipp       samma film utan bakgrund (webm med alfa)
//   filmStart     sekund i filmen vid start
//   x, y, bredd   filmens ruta i sidkoordinater (default: 1040 bred, 20 px ut på var sida om ramen,
//                 överkant 190 px ovanför ramens överkant, så huvudet når ut över kanten)
//   namn          för zoom-blocket
//   utHojd        hur många av filmens 1060 rader utklippet innehåller
export default function deladBred(s, { start, slut, film, utklipp, filmStart = 0, x = 20, y = 1065 + 4 - 190, bredd = 1040, namn = 'delad', forladd = 0, utHojd = 240 }) {
  // forladd: filmen startar så många sekunder före ramen (dold), så att första bilden redan är avkodad när ramen visas
  const vs = Math.max(0, start - forladd), fs = filmStart - (start - vs);
  const hojd = Math.round(bredd * 1060 / 1080);
  s.css.set('delad-bred', `
.dbb-ram { position: absolute; left: var(--ram-x); top: var(--ram-y); width: var(--ram-w); height: var(--ram-h); border-radius: calc(62px * var(--rund));
  border: 4px solid var(--ram-kant); overflow: hidden; background: #000; opacity: 0;
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--accent) calc(12% * var(--glod)), transparent), 0 0 calc(40px * var(--glod)) color-mix(in srgb, var(--accent) calc(18% * var(--glod)), transparent), 0 18px 50px rgba(0,0,0,.4); }
.dbb-sida { position: absolute; left: calc(-1 * var(--ram-x) - 4px); top: calc(-1 * var(--ram-y) - 4px); width: 1080px; height: 1920px; }
.dbb-film { position: absolute; object-fit: cover; }
.dbb-ut { position: absolute; left: 0; top: 0; width: 1080px; height: calc(var(--ram-y) + 1px); overflow: hidden; opacity: 0; }   /* 2026-12-18: +1 px, inte +6: utklippet får inte synas utanför ramens rundade hörn */
.dbb-ut .dbb-sida { left: 0; top: 0; }`);
  const id = s.id('dbb');
  const lang = (s.q(slut) - s.q(vs)).toFixed(4);
  const box = `left:${x}px;top:${y}px;width:${bredd}px;height:${hojd}px`;
  const boxUt = `left:${x}px;top:${y}px;width:${bredd}px;height:${(bredd * utHojd / 1080).toFixed(2)}px`;   // utklippet har bara filmens översta rader (hatt.py)
  const video = (vid, src, extra = '', box_ = box) => `<video id="${vid}" class="dbb-film" src="${s.media(src)}" muted playsinline data-start="${s.f(vs)}" data-media-start="${fs.toFixed(4)}" data-duration="${lang}" data-track-index="1" style="${box_}"${extra}></video>`;
  s.html.push(`<div class="dbb-ram" id="${id}" style="z-index:2"><div class="dbb-sida zoom-${namn}" data-layout-allow-overflow>${video(`${id}v`, film)}</div></div>`);
  if (utklipp) s.html.push(`<div class="dbb-ut" id="${id}u" style="z-index:4" data-layout-allow-occlusion><div class="dbb-sida zoom-${namn}" data-layout-allow-overflow>${video(`${id}uv`, utklipp, ' data-layout-allow-occlusion', boxUt)}</div></div>`);
  for (const sel of [`#${id}`, ...(utklipp ? [`#${id}u`] : [])]) { s.anim.set(sel, { opacity: 1 }, start); s.anim.set(sel, { opacity: 0 }, slut); }
  return id;
}
