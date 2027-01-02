// Exempel: "3 miljoner mot 15 miljoner" (2027-01-01), 46 sekunder. Samma diagram genom hela filmen. Låna bitar härifrån, skriv aldrig av texten.
export const SCENER = [['L',0,59],['F',59,78,1,1],['F',78,139,1.12,1.12],['B',139,279],['F',279,341,1,1.05],['B',341,405],['F',405,446,1.12,1.12],['B',446,580],['F',580,647,1,1.07],['B',647,800],['F',800,848,1.12,1.12],['B',848,907],['F',907,933,1,1],['B',933,1062],['F',1062,1083,1,1],['F',1083,1114,1.12,1.12],['F',1114,1165,1,1.07],['B',1165,1250],['F',1250,1273,1,1],['F',1273,1305,1.12,1.12],['L',1305,1379]];
export const ORD = [[0, "Vad"], [20, "skiljer"], [33, "en"], [40, "lokal"], [59, "firma"], [78, "som"], [87, "drar in"], [103, "*3 miljoner*"], [129, "kronor"], [139, "per år,"], [176, "från en"], [187, "som"], [190, "drar in"], [201, "*15 miljoner*"], [241, "kronor"], [253, "per år?"], [279, "Killen"], [295, "med"], [299, "3 miljoner"], [316, "kronor"], [326, "har"], [332, "byggt"], [341, "firman"], [361, "runt"], [382, "*sig själv,*"], [405, "nu"], [414, "sitter han"], [428, "*fast,*"], [446, "allt"], [461, "hänger på"], [475, "honom,"], [490, "tar han"], [505, "en vecka"], [519, "ledigt"], [538, "*rasar allt.*"], [580, "Firman"], [600, "med"], [605, "*15 miljoner*"], [635, "kronor"], [647, "per år"], [672, "klarar sig"], [691, "utan"], [701, "*honom.*"], [721, "Någon"], [735, "annan"], [748, "sköter"], [760, "allt"], [768, "pappersarbete."], [800, "Hans"], [810, "gubbar"], [825, "gör"], [832, "jobbet"], [848, "lika"], [862, "bra"], [875, "*varje gång.*"], [907, "Oavsett"], [925, "om man"], [933, "är på"], [940, "bygget"], [959, "eller"], [970, "ligger på"], [985, "stranden"], [994, "i"], [998, "*Thailand,*"], [1019, "rullar"], [1025, "företaget"], [1046, "på."], [1062, "Fråga"], [1073, "dig själv"], [1083, "*en sak.*"], [1114, "Vad"], [1121, "händer"], [1130, "med"], [1137, "din"], [1145, "firma"], [1156, "om du"], [1165, "är *borta*"], [1182, "en månad?"], [1217, "Vill du"], [1227, "ha en"], [1236, "firma"], [1244, "som"], [1250, "klarar sig"], [1273, "*utan dig?*"], [1305, "Kommentera"], [1323, "*DEMO*"], [1337, "så"], [1342, "kommer"], [1349, "jag"], [1357, "hjälpa"], [1369, "dig."]];
// [bild, effekt, nivå i dB]. Effekter: svep, svep-kort, duns, klick, pop, klang, fel, tangenter, linje
export const LJUD = [
  [0, "duns", -19], [3, "svep-kort", -20], [9, "svep-kort", -21], [13, "klick", -20], [20, "klick", -18], [30, "pop", -17], [59, "svep-kort", -17], [78, "svep-kort", -20],
  [139, "svep", -16], [142, "duns", -16], [168, "klick", -22], [200, "linje", -18], [216, "pop", -17], [241, "duns", -13], [242, "pop", -16], [279, "svep-kort", -18],
  [341, "svep", -17], [342, "pop", -17], [347, "klick", -18], [356, "klick", -18], [365, "klick", -18], [374, "klick", -18], [382, "pop", -19], [405, "svep-kort", -18],
  [446, "duns", -14], [454, "svep", -17], [462, "klick", -22], [493, "svep-kort", -18], [509, "klick", -18], [536, "klick", -17], [539, "klick", -17], [542, "klick", -17],
  [545, "klick", -17], [541, "fel", -15], [551, "duns", -11], [580, "svep-kort", -18], [647, "svep", -13], [672, "duns", -17], [675, "klang", -19], [697, "svep-kort", -20],
  [717, "svep-kort", -17], [737, "pop", -15], [770, "pop", -13], [800, "svep-kort", -18], [848, "svep-kort", -19], [851, "pop", -14], [863, "pop", -14], [876, "pop", -14],
  [907, "svep-kort", -18], [933, "svep", -17], [936, "pop", -17], [940, "klick", -19], [962, "svep", -16], [984, "klick", -20], [996, "pop", -16], [1016, "svep-kort", -20],
  [1030, "klick", -21], [1034, "klick", -21], [1038, "klick", -21], [1042, "klick", -21], [1040, "klang", -20], [1062, "svep-kort", -18], [1083, "svep-kort", -21], [1165, "svep", -17],
  [1174, "svep-kort", -20], [1182, "klick", -18], [1187, "fel", -16], [1214, "svep", -14], [1237, "klang", -17], [1250, "svep-kort", -18], [1305, "svep", -15], [1306, "duns", -18],
  [1317, "tangenter", -22], [1327, "klick", -16], [1331, "pop", -15], [1335, "klang", -15],
];
export default ({ N, T, set, to, ft, inn, rubrik, kryp, skak, marke, rita, ik, kr, pop, hook: hookBlock, cta: ctaBlock, js }) => {
const tl = { push: (...r) => r.forEach(js) };
/* 1. HOOK, ljus: två lokala firmor, en fråga */
const hook = hookBlock({ rad1: 'Vad skiljer en firma på', rad2: '3 miljoner från en på 15?', v: { ikon: 'bil', stort: '3', litet: 'miljoner per år' }, h: { ikon: 'bil', antal: 3, stort: '15', litet: 'miljoner per år' } });

/* 2. SKILLNADEN, mörk: två staplar i rätt skala, 3 mot 15 */
const BAS_ = 1090, ENH = 38;
const skill = `<div class="scen" id="skill"><div class="matt"></div><div class="mask"><div class="varld" id="sv">
 <div class="stap" id="s3" style="left:190px;top:${BAS_ - 3 * ENH}px;height:${3 * ENH}px"></div><div class="stl" id="l3" style="left:115px;top:${BAS_ - 3 * ENH - 84}px">3 miljoner</div>
 <div class="plats15" id="p15" style="left:590px;top:${BAS_ - 15 * ENH}px;height:${15 * ENH}px"><span>?</span></div>
 <div class="stap gr" id="s15" style="left:590px;top:${BAS_ - 15 * ENH}px;height:${15 * ENH}px"></div><div class="stl" id="l15" style="left:515px;top:${BAS_ - 15 * ENH - 84}px">15 miljoner</div><div class="golv" id="golv" style="top:${BAS_}px"></div>
 <div class="gg5" id="g5" style="left:590px;top:${BAS_ - 380}px">5<em>gånger</em></div>${rubrik('sa', 'Vad är *skillnaden?*', 262, 139)}</div></div></div>`;
ft('#s3', { scaleY: 0 }, { scaleY: 1 }, 139, .5, 'power3.out'); inn('#l3', 141); inn('#p15', 168, { y: 0, d: .3 }); set('#p15 span', { opacity: 0 }, 199);
ft('#s15', { scaleY: 0 }, { scaleY: 1 }, 197, 1.15, 'power2.inOut'); inn('#l15', 215); pop('#g5', 242);
tl.push(`kam('#sv',540,700,1,540,700,${T(139)},0);`); kryp('#sv', 540, 700, 1.02, 540, 700, 139, 203); tl.push(`kam('#sv',528,800,1.13,540,822,${T(203)},.95);`); kryp('#sv', 528, 800, 1.17, 540, 822, 231.5, 279);

/* 3. FIRMORNA: samma diagram genom hela filmen. Vänster: allt hänger på honom. Höger: allt hänger på firman */
const X = [165, 415, 665, 915], DX = 1200, NAMN = ['Telefon', 'Offerter', 'Papper', 'Jobb'], IKO = ['lur', 'off', 'pap', 'ham'];
const tra = (x) => `M540 572 C540 690 ${x} 650 ${x} 784`, tra2 = (x) => `M${x + DX - .1} 714 L${x + DX + .1} 806`, LUT = [7, 11, -9, -12], FALL = [90, 66, 94, 76], INAT = [46, 14, -14, -46];
const nod = (p, i, dx, y) => `<div class="nod" id="${p}${i}" style="left:${X[i] + dx - 85}px;top:${y}px"><div class="nt" id="${p}t${i}">${ik(IKO[i], 88)}</div><div class="nn" id="${p}n${i}"><b>${NAMN[i]}</b></div></div>`;
const NX = 1897, HX = 1530, HR = 210, PY = 470;
const firm = `<div class="scen" id="firm"><div class="matt"></div><div class="mask"><div class="varld" id="fv">
 <svg class="lin" viewBox="0 0 2400 1500" width="2400" height="1500">${X.map((x, i) => `<path class="tr" id="l${i}" pathLength="1" d="${tra(x)}"/><path class="gro" id="sn${i}" pathLength="1" d="${tra2(x)}"/>`).join('')}
  ${X.map((_, i) => `<circle class="pkt" id="p${i}" r="10" cx="0" cy="0"/><circle class="pkt" id="q${i}" r="10" cx="0" cy="0"/>`).join('')}</svg>
 <div class="tom" id="t1" style="left:464px;top:424px"></div><div class="kund" id="h1" style="left:464px;top:424px">${ik('per', 88, 1.6)}</div><div class="kt" id="m3" style="left:640px;top:436px">3 miljoner<br>per år</div><div class="kt" id="m4" style="left:${DX + 640}px;top:436px">15 miljoner<br>per år</div><div class="bricka" id="du1" style="left:640px;top:464px">Du</div>
 <div class="bricka" id="v1" style="left:640px;top:464px">Ledig 1 vecka</div><div class="bricka" id="v2" style="left:640px;top:464px">Borta 1 månad</div>
 ${X.map((_, i) => nod('a', i, 0, 780)).join('')}
 <div class="balk" id="bk" style="left:${DX + 80}px;top:636px">${ik('hus', 54, 2)}Firman<u id="gl"></u></div><div class="kund" id="h2" style="left:${DX + 464}px;top:424px">${ik('per', 88, 1.6)}</div>
 ${X.map((_, i) => nod('b', i, DX, 800)).join('')}
 <div class="pers" id="nb" style="left:${X[2] + DX + 24}px;top:762px"><i class="pe">${ik('per', 56, 2)}</i><i class="bo" id="nbb">${ik('bock', 56, 3)}</i></div>${[0, 1, 3].map((i) => `<div class="pers pa" id="ok${i}" style="left:${X[i] + DX + 24}px;top:762px"><i>${ik('bock', 56, 3)}</i></div>`).join('')}
 ${[0, 1, 2].map((i) => `<div class="koll" id="c${i}" style="left:${X[3] + DX - 117 + i * 82}px;top:1060px">${ik('bock', 48, 3)}</div>`).join('')}
 <div class="plats" id="pb" style="left:${HX - 190}px;top:${PY - 56}px">${ik('hjalm', 112, 1.5)}</div><div class="pn" id="pbn" style="left:${HX - 284}px;top:544px"><b>Bygget</b></div>
 <div class="plats" id="pt" style="left:${HX + 2 * HR + 78}px;top:${PY - 56}px">${ik('palm', 112, 1.5)}</div><div class="pn" id="ptn" style="left:${HX + 2 * HR - 85}px;top:544px"><b>Thailand</b></div><div class="pn" id="dun" style="left:${HX + 2 * HR - 85}px;top:544px"><b>Du</b></div>
 <svg class="lin" id="fs" viewBox="0 0 ${2 * HR} 140" width="${2 * HR}" height="140" style="left:${HX}px;top:${PY - 120}px"><path class="flyg" id="fl" style="stroke-dasharray:none" d="M0 120 Q${HR} 56 ${2 * HR} 120"/></svg>
 <div class="kund l" id="hf" style="left:${HX - 62}px;top:${PY - 62}px">${ik('per', 72, 1.7)}</div>
 ${kr('r1', rubrik('ra', 'Allt byggt *runt honom*', 262, 344), 341, 405)}${kr('r2', rubrik('rb', 'Allt *hänger på honom*', 262, 446), 446, 492)}${kr('r3', rubrik('rc', 'Han tar *ledigt*', 262, 492), 491, 538)}
 ${kr('r12', `<div class="stamp" style="left:540px;right:auto;margin:0;transform:translateX(-50%);top:236px;font-size:104px;padding:6px 32px 16px;border-radius:16px"><span>Allt rasar</span></div>`, 647, 676)}${kr('r5', rubrik('re', 'Klarar sig *utan honom*', 262, 648, 'left:1240px'), 647, 722)}${kr('r10', rubrik('rj', 'Någon annan *fixar pappren*', 501, 725, 'left:1397px;font-size:55px'), 724, 800)}${kr('r11', rubrik('rk', 'Lika bra *varje gång*', 508, 848, 'left:1425px;font-size:60px'), 848, 907)}
 ${kr('r6', rubrik('rf', 'Oavsett *var han är*', 262, 935, 'left:1240px'), 933, 1018)}${kr('r7', rubrik('rg', 'Företaget *rullar på*', 262, 1019, 'left:1240px'), 1018, 1062)}
 ${kr('r8', rubrik('rh', 'Och om *du är borta?*', 262, 1166), 1165, 1250)}${kr('r9', rubrik('ri', 'Vill du ha *det så här?*', 262, 1221, 'left:1240px'), 1214, 1250)}
 </div></div>${kr('r0', `<div class="stamp" id="ras" style="top:236px;font-size:104px;padding:6px 32px 16px;border-radius:16px"><span id="rat">Allt rasar</span></div>`, 538, 580)}</div>`;
const av = (sel) => set(sel, { opacity: 0 }, 0);
['#t1', '#v1', '#du1', '#dun', '#hf', '#fl'].forEach(av); X.forEach((_, i) => { av(`#p${i}`); av(`#q${i}`); av(`#sn${i}`); });
/* 341: firman byggs runt honom */
pop('#h1', 341, .16); inn('#m3', 343, { y: 0, x: 24 }); X.forEach((_, i) => { rita(`#l${i}`, 343 + i * 9, .36); ft(`#a${i}`, { opacity: 0, y: 46, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)' }, 347 + i * 9, .26); });
tl.push(`kam('#fv',540,640,.84,540,640,${T(341)},0);`, `kam('#fv',540,640,1,540,640,${T(342)},.95);`); kryp('#fv', 540, 640, 1.045, 540, 640, 370.5, 405); to('#h1', { scale: 1.14 }, 382, .16, 'power2.out'); to('#h1', { scale: 1 }, 390, .3);
/* 446: allt hänger på honom */
tl.push(`kam('#fv',540,560,1.06,540,560,${T(446)},0);`, `kam('#fv',540,700,1,540,700,${T(450)},.95);`); set('#m3', { opacity: 0 }, 440);
X.forEach((_, i) => { const r = i % 2 ? 2.6 : -2.6; to(`#a${i}`, { rotation: r }, 458, .4, 'sine.inOut'); to(`#a${i}`, { rotation: -r * .7 }, 470.5, .5, 'sine.inOut'); to(`#a${i}`, { rotation: 0 }, 486, .4, 'sine.inOut'); });
/* 491: han tar ledigt, 538: trådarna går av */
to('#h1', { x: 420, opacity: 0, filter: 'blur(6px)' }, 493, .5, 'power2.in'); set('#t1', { opacity: 1 }, 497); inn('#v1', 509, { y: 0, x: 24 }); kryp('#fv', 540, 700, 1.02, 540, 700, 491, 536);
X.forEach((_, i) => { set(`#l${i}`, { stroke: '#ef4444' }, 512); to(`#l${i}`, { strokeDashoffset: .78 }, 536 + i * 3, .16, 'power2.out'); set(`#at${i}`, { className: 'nt fel' }, 536 + i * 3); to(`#a${i}`, { y: FALL[i], x: INAT[i], rotation: LUT[i] }, 537 + i * 3, .3, 'power3.in'); to(`#a${i}`, { y: FALL[i] + 14, rotation: LUT[i] * 1.35 }, 547 + i * 3, 1.05, 'sine.out'); set(`#an${i} b`, { backgroundColor: '#c40d0d', color: '#fff' }, 536 + i * 3); });
marke('#ras', '#rat', 540); skak(538); kryp('#fv', 540, 700, 1.03, 540, 700, 560, 580);
/* 647: i sidled till den andra firman */
to('#t1,#v1', { opacity: .35 }, 600, .01); tl.push(`kam('#fv',540,800,1,540,700,${T(636)},0);`, `kam('#fv',1740,700,1,540,700,${T(640)},1);`);
X.forEach((_, i) => { set(`#sn${i}`, { opacity: 1, strokeDashoffset: 0, stroke: 'rgba(255,255,255,.3)', filter: 'none' }, 640); set(`#sn${i}`, { stroke: '#34d399', filter: 'drop-shadow(0 0 9px rgba(16,185,129,.95))' }, 674 + i * 3); set(`#bt${i}`, { className: 'nt pa' }, 675 + i * 3); });
set('#bk', { className: 'balk pa' }, 672); to('#m4', { opacity: 0 }, 694, .14, 'none'); to('#h2', { x: 440, opacity: 0, filter: 'blur(6px)' }, 696, .5, 'power2.in');
/* 721: någon annan sköter pappren */
tl.push(`kam('#fv',${NX},700,1.3,540,523,${T(716)},.85);`); kryp('#fv', NX, 700, 1.35, 540, 523, 741.5, 800); pop('#nb', 737); set('#nb .pe', { opacity: 0 }, 770); set('#nbb', { opacity: 0 }, 0); set('#nbb', { opacity: 1 }, 770); set('#nb', { className: 'pers pa' }, 770); to('#nb', { scale: 1.18 }, 769, .1, 'power2.out'); to('#nb', { scale: 1 }, 773, .25);
/* 845: lika bra varje gång */
tl.push(`kam('#fv',1925,700,1.17,540,523,${T(848)},0);`, `kam('#fv',1925,700,1.27,540,523,${T(849)},.8);`); kryp('#fv', 1925, 700, 1.295, 540, 523, 873, 907); [0, 1, 3].forEach((i) => set(`#ok${i}`, { opacity: 0 }, 0)); [851, 863, 876].forEach((b, i) => pop(`#c${i}`, b, .16));
/* 907: bygget, Thailand, firman rullar på */
tl.push(`kam('#fv',1930,700,1.27,540,600,${T(925)},0);`, `kam('#fv',1740,700,1,540,700,${T(926)},.75);`);  set('#ok0,#ok1,#ok3,#nb', { opacity: 1 }, 1158); inn('#pb', 934, { y: 18 }); pop('#hf', 937); inn('#pbn', 941, { y: 0, x: -14 });
set('#fl', { opacity: 1 }, 962); ft('#fs', { clipPath: `inset(-20px ${2 * HR + 20}px -20px -20px)` }, { clipPath: 'inset(-20px 0px -20px -20px)' }, 962, .9, 'sine.inOut'); to('#hf', { x: 2 * HR }, 962, .9, 'sine.inOut'); to('#hf', { y: -32 }, 962, .45, 'sine.out'); to('#hf', { y: 0 }, 975.5, .45, 'sine.in'); to('#pb,#pbn', { opacity: .3 }, 968, .3, 'none'); inn('#pt', 982, { y: 18 }); inn('#ptn', 996, { y: 0, x: -14 }); to('#fl', { opacity: .25 }, 992, .3, 'none');
X.forEach((_, i) => { [[p => `#p${i}`, 1018], [p => `#q${i}`, 1036]].forEach(([f, b]) => tl.push(`punkt('${f()}','#sn${i}',${T(b + i * 4)},.42);`)); to(`#bt${i}`, { scale: 1.09 }, 1030 + i * 4, .12, 'power2.out'); to(`#bt${i}`, { scale: 1 }, 1034 + i * 4, .3); });
ft('#gl', { x: -300 }, { x: 960 }, 1016, .9, 'power1.inOut'); kryp('#fv', 1740, 700, 1.04, 540, 700, 1010, 1062);
/* 1182: och om du är borta? sedan över till firman som klarar sig */
set('#h1', { x: 0, opacity: 1, filter: 'blur(0px)' }, 1157); set('#t1,#v1', { opacity: 0 }, 1157); set('#du1', { opacity: 1 }, 1157); X.forEach((_, i) => { set(`#a${i}`, { x: 0, y: 0, rotation: 0 }, 1157); set(`#at${i}`, { className: 'nt' }, 1157); set(`#an${i} b`, { backgroundColor: '#f6f7f6', color: '#060807' }, 1157); set(`#l${i}`, { strokeDashoffset: 0, stroke: 'rgba(255,255,255,.55)' }, 1157); });
tl.push(`kam('#fv',540,640,.94,540,640,${T(1165)},0);`, `kam('#fv',540,700,1,540,700,${T(1165.5)},.7);`); to('#du1', { x: 420, opacity: 0, filter: 'blur(6px)' }, 1174, .34, 'power2.in'); to('#h1', { x: 420, opacity: 0, filter: 'blur(6px)' }, 1174, .34, 'power2.in'); set('#t1', { opacity: 1 }, 1177); inn('#v2', 1182, { y: 0, x: 24 }); kryp('#fv', 540, 700, 1.03, 540, 700, 1187, 1213);
X.forEach((_, i) => { set(`#l${i}`, { stroke: '#ef4444' }, 1186 + i * 3); set(`#at${i}`, { className: 'nt fel' }, 1186 + i * 3); to(`#a${i}`, { rotation: LUT[i] * .5 }, 1186 + i * 3, .35, 'power2.out'); });
set('#hf', { x: 2 * HR, y: 0 }, 1158); set('#ptn,#pb,#pbn,#fl,#c0,#c1,#c2', { opacity: 0 }, 1158); set('#dun', { opacity: 1 }, 1158); tl.push(`kam('#fv',1740,700,1,540,700,${T(1214)},.85);`); kryp('#fv', 1740, 700, 1.02, 540, 700, 1239.5, 1250); X.forEach((_, i) => tl.push(`punkt('#p${i}','#sn${i}',${T(1234 + i * 2)},.42);`));

/* 4. UPPMANINGEN, ljus */
const cta = ctaBlock({ start: 1305, skriv: 1317, skicka: 1331 });
const PLATS = { hook: [[0, 59]], skill: [[139, 279]], firm: [[341, 405], [446, 580], [647, 800], [848, 907], [933, 1062], [1165, 1250]], cta: [[1305, N + 5]] };
return { html: hook + skill + firm + cta, plats: PLATS, varldar: ['sv', 'fv'] };
};
