// Friläggning: var är personen i varje bildruta? Samma modell som `hyperframes remove-background` (u2net_human_seg,
// 320x320), men på grafikkortet (DirectML). Skriver bara masken, hatt.py gör utklippet.
//   node maska.mjs film.mp4 mask.gray [dml|cpu] [ffmpeg-filter först, t.ex. fps=1/4]
import { spawn } from 'node:child_process';
import { createWriteStream, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join } from 'node:path';
const [film, ut, enhet = 'dml', filter] = process.argv.slice(2);
const HF = join(homedir(), '.cache/hyperframes'), MODELL = join(HF, 'background-removal/models/u2net_human_seg.onnx');
const paket = existsSync(join(HF, 'optional')) && readdirSync(join(HF, 'optional')).filter((n) => n.startsWith('onnxruntime-node@')).sort().pop();
if (!paket || !existsSync(MODELL)) { console.error('Modellen saknas. Hämta den en gång: npx hyperframes remove-background <en bild> -o prov.png'); process.exit(2); }
const ort = createRequire(join(HF, 'optional', paket, 'node_modules/x.js'))('onnxruntime-node');
const N = 320, P = N * N, M = [0.485, 0.456, 0.406], S = [0.229, 0.224, 0.225];
const skapa = (e) => ort.InferenceSession.create(MODELL, { executionProviders: [e], graphOptimizationLevel: 'all', ...(e === 'dml' ? { enableMemPattern: false, executionMode: 'sequential' } : {}) });
let namn = enhet, ses;
try { ses = await skapa(enhet); } catch (e) { console.error(`${enhet} gick inte (${e.message}), kör på processorn`); namn = 'cpu'; ses = await skapa('cpu'); }
const ff = spawn('ffmpeg', ['-v', 'error', ...(process.env.FF_IN?.split(' ') ?? []), '-i', film, '-vf', `${filter ? filter + ',' : ''}scale=${N}:${N}:flags=lanczos`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { stdio: ['ignore', 'pipe', 'inherit'] });
const w = createWriteStream(ut), x = new Float32Array(3 * P), t0 = Date.now(), inn = ses.inputNames[0], utn = ses.outputNames[0];
// Behåll bara det som hänger ihop med kroppen längst ner i bilden (plus en pixels kant).
const nadd = new Uint8Array(P), ko = new Int32Array(P);
function bara(m) {
  nadd.fill(0); let start = -1;
  for (let i = P - N; i < P; i++) if (m[i] > 100 && (start < 0 || Math.abs(i - P + N / 2) < Math.abs(start - P + N / 2))) start = i;
  if (start < 0) return;
  let a = 0, b = 0; ko[b++] = start; nadd[start] = 1;
  while (a < b) {
    const i = ko[a++], x = i % N;
    for (const j of [x ? i - 1 : -1, x < N - 1 ? i + 1 : -1, i - N, i + N]) if (j >= 0 && j < P && !nadd[j] && m[j] > 100) { nadd[j] = 1; ko[b++] = j; }
  }
  for (let i = 0; i < P; i++) if (!nadd[i]) {
    const x = i % N; let nara = false;
    for (let dy = -N; dy <= N && !nara; dy += N) for (let dx = -1; dx <= 1; dx++) if (x + dx >= 0 && x + dx < N && nadd[i + dy + dx]) { nara = true; break; }
    if (!nara) m[i] = 0;
  }
}
let rest = Buffer.alloc(0), n = 0;
for await (const bit of ff.stdout) {
  rest = rest.length ? Buffer.concat([rest, bit]) : bit;
  while (rest.length >= 3 * P) {
    const b = rest.subarray(0, 3 * P); rest = rest.subarray(3 * P);
    let mx = 1; for (let i = 0; i < b.length; i++) if (b[i] > mx) mx = b[i];
    for (let c = 0; c < 3; c++) for (let i = 0; i < P; i++) x[c * P + i] = (b[i * 3 + c] / mx - M[c]) / S[c];
    const d = (await ses.run({ [inn]: new ort.Tensor('float32', x, [1, 3, N, N]) }))[utn].data;
    let lo = Infinity, hi = -Infinity; for (let i = 0; i < P; i++) { if (d[i] < lo) lo = d[i]; if (d[i] > hi) hi = d[i]; }
    const m = Buffer.allocUnsafe(P); for (let i = 0; i < P; i++) m[i] = Math.round((d[i] - lo) / (hi - lo || 1) * 255);
    bara(m);
    if (!w.write(m)) await new Promise((r) => w.once('drain', r));
    n++;
  }
}
await new Promise((r) => w.end(r));
console.log(`${n} bilder på ${((Date.now() - t0) / 1000).toFixed(1)} s (${namn}, ${(n / (Date.now() - t0) * 1000).toFixed(1)} per sekund)`);
process.exit(n ? 0 : 1);
