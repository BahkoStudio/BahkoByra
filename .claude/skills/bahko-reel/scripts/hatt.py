# Utklippet av huvudet som sticker upp över ramen. Mask (maska.mjs) + filmen -> webm med alfa, bara de översta raderna.
#   python hatt.py mask.gray ram.mp4 ut.webm skarvar.json [ramkant_rad]
# 1) Den gröna hattens form läses ur bilden (övre konvexa höljet) och jämnas över tid, så att kanten inte flimrar.
# 2) Allt ovanför hattkanten bort, allt mellan kanten och brättet helt täckt. Utan hatt hoppas det över av sig självt.
# 3) Tunna rester bort. Median över 5 bilder, aldrig över ett klipp.
# Filmen delas i bitar som räknas samtidigt; varje bit läser några bilder extra i kanterna så att inget syns i skarven.
import json, os, subprocess, sys, tempfile, warnings
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image
warnings.simplefilter('ignore')
W, H, N, LAS, TOPP, EXTRA = 1080, 1060, 320, 640, 240, 5   # LAS = rader som läses för hattens form, TOPP = rader som skrivs
yy = np.arange(TOPP, dtype=np.float32)[:, None]; k5 = np.ones(5, np.float32) / 5

def alfa(m):   # masken i full storlek, de översta LAS raderna
    return np.array(Image.fromarray(m).resize((W, LAS), Image.BICUBIC, box=(0, 0, N, LAS * N / H)))

def holje(xs, ys):
    h = []
    for x, y in zip(xs, ys):
        while len(h) >= 2 and (x - h[-2][0]) * (h[-1][1] - h[-2][1]) - (y - h[-2][1]) * (h[-1][0] - h[-2][0]) >= 0: h.pop()
        h.append((x, y))
    return np.array(h, np.float32)

def jamna(X):
    n = len(X); P = np.pad(X, ((2, 2), (0, 0)), mode='edge'); m = np.nanmedian(np.stack([P[k:k + n] for k in range(5)]), 0)
    P = np.pad(m, ((1, 1), (0, 0)), mode='edge'); return np.nanmean(np.stack([P[k:k + n] for k in range(3)]), 0)

def smal(a):   # rester smalare än 5 px bort (stolskanter, lampor)
    P = np.pad(a, ((0, 0), (2, 2)), mode='edge'); e = np.min(np.stack([P[:, j:j + W] for j in range(5)]), 0)
    P = np.pad(e, ((0, 0), (2, 2)), mode='edge'); return np.minimum(a, np.max(np.stack([P[:, j:j + W] for j in range(5)]), 0))

def bit(arg):
    mask, film, ut, i0, i1, n, klipp = arg
    M = np.memmap(mask, np.uint8, 'r').reshape(-1, N, N); a0, a1 = max(0, i0 - EXTRA), min(n, i1 + EXTRA); L = a1 - a0
    SEG = np.searchsorted(klipp, np.arange(a0, a1), side='right') if klipp else np.zeros(L, int)
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', f'{max(0, a0 / 30 - 0.001):.4f}', '-i', film, '-frames:v', str(L), '-vf', f'crop={W}:{LAS}:0:0', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    T, B = np.full((L, W), np.nan, np.float32), np.full((L, W), np.nan, np.float32); A, C = [], []
    for i in range(L):
        b_ = p.stdout.read(W * LAS * 3)
        if len(b_) < W * LAS * 3: raise RuntimeError(f'filmen är kortare än masken vid bild {a0 + i}')
        f = np.frombuffer(b_, np.uint8).reshape(LAS, W, 3); a = alfa(np.array(M[a0 + i])); A.append(a[:TOPP]); C.append(f[:TOPP].copy())
        r, g, b = (f[..., k].astype(np.int16) for k in range(3)); gr = (a > 140) & (g > r + 20) & (g > b + 5); kol = np.where(gr.any(0))[0]
        if len(kol) < 60: continue
        h = holje(kol, gr.argmax(0)[kol]); x0, x1 = int(h[0, 0]), int(h[-1, 0]); xs = np.arange(x0, x1 + 1)
        T[i, x0:x1 + 1] = np.interp(xs, h[:, 0], h[:, 1]); B[i, x0:x1 + 1] = np.interp(xs, kol, LAS - 1 - gr[::-1].argmax(0)[kol])
    p.stdout.close(); p.wait(); hatt = float(np.mean(~np.isnan(T).all(1)))
    if hatt > 0.6:
        Ts, Bs = (np.concatenate([jamna(X[SEG == z]) for z in np.unique(SEG)]) for X in (T, B))   # aldrig över ett klipp
        for i in range(L):
            inne = ~np.isnan(Ts[i])
            if inne.sum() <= 60: continue
            t, b = (np.convolve(np.pad(np.where(inne, X[i], 0), 2, mode='edge'), k5, 'valid') for X in (Ts, Bs)); linje = t - 4
            over = np.clip((yy - linje) / 3 + 1, 0, 1); over[:, ~inne] = 1
            A[i] = np.where((yy >= linje + 2) & (yy <= b) & inne, 255, A[i] * over).astype(np.uint8)
    A = np.stack([smal(a) for a in A]); topp = []
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{TOPP}', '-r', '30', '-i', '-', '-c:v', 'ffv1', '-pix_fmt', 'bgra', ut], stdin=subprocess.PIPE)
    for i in range(i0 - a0, i1 - a0):
        idx = [j for j in range(max(0, i - 2), min(L, i + 3)) if SEG[j] == SEG[i]]
        a = np.median(A[idx], 0).astype(np.uint8); rad = np.where((a > 128).sum(1) > 20)[0]; topp.append(int(rad[0]) if len(rad) else TOPP)
        enc.stdin.write(np.dstack([C[i][..., ::-1], a]).tobytes())
    enc.stdin.close(); enc.wait(); return hatt, topp

if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    mask, film, dst, skarvar = sys.argv[1:5]; KANT = int(sys.argv[5]) if len(sys.argv) > 5 else 182
    n = os.path.getsize(mask) // (N * N); klipp = sorted(c['bild'] for c in json.load(open(skarvar)))
    antal = max(1, min(6, (os.cpu_count() or 4) // 2, n // 40)); g = [round(n * k / antal) for k in range(antal + 1)]
    with tempfile.TemporaryDirectory() as tmp:
        jobb = [(mask, film, os.path.join(tmp, f'{k}.mkv'), g[k], g[k + 1], n, klipp) for k in range(antal)]
        with ProcessPoolExecutor(antal) as ex: svar = list(ex.map(bit, jobb))
        lista = os.path.join(tmp, 'l.txt'); open(lista, 'w').write(''.join(f"file '{j[2]}'\n" for j in jobb).replace('\\', '/'))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lista, '-c:v', 'libvpx-vp9', '-pix_fmt', 'yuva420p', '-crf', '20', '-b:v', '0',
                        '-auto-alt-ref', '0', '-row-mt', '1', '-tile-columns', '2', '-cpu-used', '4', '-r', '30', dst], check=True)
    topp = np.array([t for _, u in svar for t in u]); hatt = np.mean([h for h, _ in svar]) > 0.6; under = np.where(topp > KANT)[0]
    print(f'utklipp: {n} bilder, {"grön hatt hittad" if hatt else "ingen hatt"}, huvudet når {KANT - int(np.median(topp))} px över ramkanten')
    if np.median(topp) > KANT - 15: print('  FEL huvudet sticker inte upp: ta ett utsnitt högre upp ("ram" i klipp.json)'); sys.exit(1)
    if len(under): print(f'  OBS {len(under)} bilder når inte över kanten, första vid {under[0] / 30:.2f} s: titta på hatt-arket')
