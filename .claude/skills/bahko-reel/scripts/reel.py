"""Bahko-reel, från råfilm till färdig film. Fyra steg, allt sparas i arbetsmappen:
    python reel.py start <raw.mp4> <mapp> [--ledtrad "namn och ovanliga ord ur manuset"]
    python reel.py klipp <mapp>            läser klipp.json  -> film.mp4, ord.json, utklipp.webm
    python reel.py bygg  <mapp>            läser reel.json   -> comp/, prov.jpg
    python reel.py klar  <mapp> --musik <fil>                -> FINAL.mp4 och granskning/
    python reel.py ord   <mapp> <fran> <till>                orden i råfilmen med tider, när en fras ska klippas mitt i
    python reel.py hor   <mapp> <fran> <till> [<fran> <till> ...]   lyssnar om på otydliga ställen i råfilmen"""
import argparse, ctypes, difflib, json, os, re, shutil, subprocess, sys, time, types
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
sys.stdout.reconfigure(encoding='utf-8', line_buffering=True)
HAR = Path(__file__).resolve().parent; NODE = shutil.which('node') or 'node'; NPX = shutil.which('npx') or 'npx'
NORM = lambda t: re.sub(r'[^\wåäö]+', '', t.lower())

SIFFROR = dict(zip('1 2 3 4 5 6 7 8 9 10'.split(), 'ett två tre fyra fem sex sju åtta nio tio'.split()))

def vaken():   # datorn får inte somna mitt i ett jobb, gäller bara så länge programmet kör
    if os.name == 'nt': ctypes.windll.kernel32.SetThreadExecutionState(0x80000001)

def kor(cmd, **k): return subprocess.run([str(c) for c in cmd], check=True, **k)
def ut(cmd): return subprocess.run([str(c) for c in cmd], capture_output=True, text=True, encoding='utf-8', errors='replace')
def las(p): return json.loads(Path(p).read_text(encoding='utf-8-sig'))
def skriv(p, d): Path(p).write_text(json.dumps(d, ensure_ascii=False), encoding='utf-8')
def matt(film):
    j = json.loads(ut(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,width,height,r_frame_rate,duration:stream_side_data=rotation:format=duration', '-of', 'json', film]).stdout)
    v = next(s for s in j['streams'] if s['codec_type'] == 'video'); a, b = map(int, v['r_frame_rate'].split('/')); w, h = v['width'], v['height']
    if any(abs(int(x.get('rotation', 0))) in (90, 270) for x in v.get('side_data_list', [])): w, h = h, w
    return dict(w=w, h=h, fps=a / b, langd=float(j['format']['duration']), v=float(v.get('duration', j['format']['duration'])), ljud=float(next((s.get('duration', 0) for s in j['streams'] if s['codec_type'] == 'audio'), 0)))

_modell = None
def horselprov(ljud, ledtrad):   # ljud = numpy 16 kHz -> [[start, slut, ord]]
    global _modell
    if _modell is None:
        sys.modules.setdefault('av', types.ModuleType('av'))   # Smart App Control spärrar PyAV här, ffmpeg läser ljudet i stället
        os.environ.setdefault('HF_HUB_OFFLINE', '1')
        from faster_whisper import WhisperModel
        _modell = WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=min(8, os.cpu_count() or 4))
    seg, _ = _modell.transcribe(ljud, language='sv', word_timestamps=True, vad_filter=False, condition_on_previous_text=False, initial_prompt=ledtrad or None)
    return [[round(w.start, 2), round(w.end, 2), w.word.strip()] for s in seg for w in (s.words or [])]
def ljud16(film):
    return np.frombuffer(kor(['ffmpeg', '-v', 'error', '-i', film, '-vn', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], stdout=subprocess.PIPE).stdout, np.float32)
def tystnader(film, langd):
    for db in (-38, -34, -30, -27):   # ett rum med brus behöver en högre gräns
        t = ut(['ffmpeg', '-hide_banner', '-i', film, '-vn', '-af', f'silencedetect=noise={db}dB:d=0.25', '-f', 'null', '-']).stderr
        s = [max(0, float(x)) for x in re.findall(r'silence_start: ([-\d.]+)', t)]; e = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', t)]
        r = list(zip(s, e + [langd] * (len(s) - len(e))))
        if sum(b - a for a, b in r) > 0.06 * langd: break
    return r

def start(a):
    m = Path(a.mapp); m.mkdir(parents=True, exist_ok=True); raw = Path(a.raw).resolve(); i = matt(raw)
    def tal():
        y = ljud16(raw); return y, horselprov(y, a.ledtrad)
    def bild():
        steg = max(2, i['langd'] / 40); kor([NODE, HAR / 'maska.mjs', raw, m / 'matt.gray', 'dml', f'fps=1/{steg:.3f}'], stdout=subprocess.DEVNULL, env={**os.environ, 'FF_IN': '-skip_frame nokey'})
        M = np.fromfile(m / 'matt.gray', np.uint8).reshape(-1, 320, 320) > 128; topp, mitt = [], []
        for x in M:
            r = np.where(x.sum(1) > 8)[0]
            if len(r): b = x[r[0]:r[0] + 32]; k = np.where(b.any(0))[0]; topp.append(r[0] / 320); mitt.append((k[0] + k[-1]) / 640)
        return np.array(topp), np.array(mitt), steg
    with ThreadPoolExecutor(3) as ex: ft, fb, fs = ex.submit(tal), ex.submit(bild), ex.submit(tystnader, raw, i['langd'])
    (y, ord_), (topp, mitt, steg), tyst = ft.result(), fb.result(), fs.result()
    # fraser = tal mellan pauser på minst 0,35 s, med orden som ligger där
    langa = [(s, e) for s, e in tyst if e - s >= 0.35]; kant = [0.0] + [x for t in langa for x in t] + [i['langd']]
    fraser = [dict(a=round(kant[k], 3), b=round(kant[k + 1], 3), ord=[]) for k in range(0, len(kant), 2) if kant[k + 1] - kant[k] > 0.15]
    for w in ord_:
        c = (w[0] + w[1]) / 2; min(fraser, key=lambda f: 0 if f['a'] <= c <= f['b'] else min(abs(c - f['a']), abs(c - f['b'])))['ord'].append(w)
    for f in fraser:   # ett ord på över 1,3 s, eller få ord på lång tid, döljer ofta en omtagning
        l = f['b'] - f['a']; f['omhord'] = ''
        f['tveksam'] = any(w[1] - w[0] > 1.3 for w in f['ord']) or (l > 1.2 and len(f['ord']) / l < 1.1)
    # de tveksamma bitarna läggs efter varandra med en sekunds tystnad emellan och hörs om i ett svep
    tv, delar, pos = [f for f in fraser if f['tveksam']], [], 0.0
    for f in tv:
        s0 = max(0, f['a'] - .1); d = y[int(s0 * 16000):int((f['b'] + .1) * 16000)]; f['plats'] = (pos, pos + len(d) / 16000, s0); delar += [d, np.zeros(16000, np.float32)]; pos += len(d) / 16000 + 1
    om = horselprov(np.concatenate(delar), a.ledtrad) if tv else []
    for f in tv:
        p0, p1, s0 = f['plats']; nya = [[round(w[0] - p0 + s0, 2), round(w[1] - p0 + s0, 2), w[2]] for w in om if p0 - .3 <= (w[0] + w[1]) / 2 <= p1 + .3]
        if nya and [NORM(w[2]) for w in nya] != [NORM(w[2]) for w in f['ord']]: f['omhord'] = f"   (eller: {' '.join(w[2] for w in nya)})"
    T = [' '.join(w[2] for w in f['ord']) for f in fraser]; N = [[NORM(w[2]) for w in f['ord']] for f in fraser]
    print(f"{raw.name}: {i['w']}x{i['h']}, {i['fps']:.0f} bilder/s, {i['langd']:.1f} s, {len(fraser)} fraser\n")
    for k, f in enumerate(fraser):
        lik = [j + 1 for j in range(k + 1, min(k + 15, len(fraser))) if len(N[k]) > 1 and N[j] and (difflib.SequenceMatcher(None, N[k], N[j]).ratio() > .55 or (len(N[k]) > 1 and N[j][:len(N[k])][:3] == N[k][:3] and len(N[k]) > 2))]
        print(f"{k + 1:3d}  {f['a']:7.2f}-{f['b']:7.2f}  {T[k] or '(ljud utan ord)'}{f['omhord']}" + (f"   <- liknar {', '.join(map(str, lik))}" if lik else ''))
    H, W = i['h'], i['w']; ht, hm = float(np.percentile(topp, 30)) * H, float(np.median(mitt)) * W
    h = min(H, max(.85 * H, ht / .08)); w = h * 1080 / 1060
    if w > W: w = W; h = w * 1060 / 1080
    ram = [int(min(max(0, hm - w / 2), W - w)) // 2 * 2, int(min(max(0, ht - .08 * h), H - h)) // 2 * 2, int(w) // 2 * 2, int(h) // 2 * 2]
    hb = min(W, H * 9 / 16); hel = [int(min(max(0, hm - hb / 2), W - hb)) // 2 * 2, 0, int(hb) // 2 * 2, int(hb * 16 / 9) // 2 * 2]
    skriv(m / 'jobb.json', dict(raw=str(raw), ledtrad=a.ledtrad or '', info=i, fraser=fraser, ord=ord_, ram=ram, hel=hel, huvud_topp=ht, huvud_mitt=hm))
    antal = 12; kor(['ffmpeg', '-v', 'error', '-y', '-skip_frame', 'nokey', '-i', raw, '-vf', f"fps={antal / i['langd']:.5f},drawbox={ram[0]}:{ram[1]}:{ram[2]}:{ram[3]}:0x10b981:6,drawbox={hel[0]}:{hel[1]}:{hel[2]}:{hel[3]}:white:4,scale=420:-2,tile=4x3", '-frames:v', '1', m / 'utsnitt.jpg'])
    if np.ptp(np.percentile(mitt, [10, 90])) * W > .12 * W: print('\nOBS han flyttar sig i sidled: titta på utsnitt.jpg')
    if getattr(a, 'k', False): return
    print(f"\nutsnitt till ramen (grönt) {ram}, till helbild (vitt) {hel}\nTitta på {m / 'utsnitt.jpg'}. Skriv sedan {m / 'klipp.json'}")

def fraslista(v, fraser, langd):
    r = []
    for x in v:
        if isinstance(x, list): r.append((float(x[0]), float(x[1]), False)); continue
        n = [int(k) for k in str(x).split('-')]
        for k in range(n[0], n[-1] + 1):
            if not 1 <= k <= len(fraser): sys.exit(f'klipp.json: fras {k} finns inte')
            f = fraser[k - 1]; r.append((max(0, f['a'] - .12), min(langd, f['b'] + .15), k))
    return r

def klipp(a):
    m = Path(a.mapp); j, k = las(m / 'jobb.json'), las(m / 'klipp.json'); i = j['info']; tempo = k.get('tempo', 1.12); hel = k.get('stil', 'ram') == 'helbild'
    x, y, w, h = k.get('utsnitt') or (j['hel'] if hel else j['ram']); q = lambda t: round(t * i['fps']) / i['fps']
    bitar = []
    for s, e, nr in fraslista(k['behall'], j['fraser'], i['langd']):   # pauser upp till 0,7 s behålls som de är, längre blir 0,45 s (REGLER nr 19)
        if bitar and nr and bitar[-1][2] == nr - 1 and nr > 1:
            glapp = j['fraser'][nr - 1]['a'] - j['fraser'][nr - 2]['b']
            if glapp <= .7: bitar[-1] = (bitar[-1][0], e, nr); continue
            bitar[-1] = (bitar[-1][0], bitar[-1][1] + .05, nr - 1); s -= .13
        bitar.append((s, e, nr))
    seg = [(q(s), q(e)) for s, e, _ in bitar]
    for s, e in seg:
        if e - s < .5: print(f'OBS biten {s:.2f}-{e:.2f} är under en halv sekund (REGLER nr 19)')
    n = len(seg); f, inn = [], []
    for z, (s, e) in enumerate(seg):
        # lika många bilder som ljud i varje bit, annars växer felet i skarvarna för varje klipp
        nb = round((e - s) * i['fps']); inn += ['-ss', f'{s:.4f}', '-t', f'{e - s + .3:.4f}', '-i', j['raw']]
        f.append(f"[{z}:v]setpts=PTS-STARTPTS,fps={i['fps']},tpad=stop_mode=clone:stop_duration=1,trim=end_frame={nb},setpts=PTS-STARTPTS,crop={w}:{h}:{x}:{y}[v{z}];[{z}:a]asetpts=PTS-STARTPTS,aresample=48000,apad=pad_dur=1,atrim=end_sample={round(nb / i['fps'] * 48000)},afade=t=in:d=0.012,afade=t=out:st={e - s - .012:.3f}:d=0.012[a{z}]")
    farg = '' if k.get('farg') is False else (HAR.parent / 'assets/farg-C.txt').read_text().strip() + ','
    f.append(''.join(f'[v{z}][a{z}]' for z in range(n)) + f'concat=n={n}:v=1:a=1[v][a];[v]setpts=PTS/{tempo},fps=30,format=yuv420p,{farg}scale=1080:{1920 if hel else 1060}:flags=lanczos,setsar=1[vu];[a]atempo={tempo},aresample=48000[au]')
    kor(['ffmpeg', '-v', 'error', '-y', *inn, '-filter_complex', ';'.join(f), '-map', '[vu]', '-map', '[au]', '-c:v', 'libx264', '-crf', '15', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', m / 'film.mp4'])
    ny = matt(m / 'film.mp4')
    # skarvarnas exakta bildruta: största skillnaden inom en bild från den uträknade
    G = np.frombuffer(kor(['ffmpeg', '-v', 'error', '-i', m / 'film.mp4', '-vf', 'scale=96:96', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], stdout=subprocess.PIPE).stdout, np.uint8).reshape(-1, 96, 96).astype(np.float32)
    d = np.abs(np.diff(G, axis=0)).mean((1, 2)); sk, t = [], 0
    for s, e in seg[:-1]:
        t += (e - s) / tempo; c = round(t * 30); lo, hi = max(0, c - 2), min(len(d) - 1, c); b = lo + int(np.argmax(d[lo:hi + 1])); sk.append(dict(bild=b + 1, styrka=round(float(d[b]), 1)))
    skriv(m / 'skarvar.json', sk)
    # huvudet friläggs i bakgrunden medan planen skrivs, `bygg` väntar in det
    for x_ in ('utklipp.webm', 'utklipp.txt'): (m / x_).unlink(missing_ok=True)
    nr_ = nytt_jobb(m)
    if not hel: subprocess.Popen([sys.executable, str(Path(__file__).resolve()), 'utklipp', str(m), nr_], stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, creationflags=getattr(subprocess, 'CREATE_NO_WINDOW', 0) | getattr(subprocess, 'CREATE_NEW_PROCESS_GROUP', 0) | getattr(subprocess, 'BELOW_NORMAL_PRIORITY_CLASS', 0))   # lägre förtur: utskriften av orden går före
    o = horselprov(ljud16(m / 'film.mp4'), j['ledtrad']); skriv(m / 'ord.json', o)
    skriv(m / 'klipp-info.json', dict(stil='helbild' if hel else 'ram', langd=ny['v'], ram_y=k.get('ram_y', 894), huvud_topp=round((j['huvud_topp'] - y) * 1920 / h) if hel else 0))
    print(f"film.mp4: {ny['v']:.2f} s, {n} bitar, ljud och bild skiljer {abs(ny['ljud'] - ny['v']):.3f} s\n")
    rad, r0 = [], 0
    for z, w_ in enumerate(o):
        rad.append(w_[2])
        if z + 1 == len(o) or o[z + 1][0] - w_[1] > .3 or re.search(r'[.!?]$', w_[2]) or len(rad) > 14: print(f'{o[r0][0]:7.2f}-{w_[1]:7.2f}  ' + ' '.join(rad)); rad, r0 = [], z + 1
    # kontroller: kapade ord vid skarvarna och omtagningar som följt med
    fore = [NORM(w_[2]) for s, e, _ in bitar for f_ in [j['fraser']] for w_ in sum((g['ord'] for g in f_), []) if s - .05 <= (w_[0] + w_[1]) / 2 <= e + .05]; efter = [NORM(w_[2]) for w_ in o]
    for op, a0, a1, b0, b1 in difflib.SequenceMatcher(None, fore, efter, autojunk=False).get_opcodes():
        if op != 'equal' and a1 - a0 + b1 - b0 > 1 and difflib.SequenceMatcher(None, ''.join(SIFFROR.get(w_, w_) for w_ in fore[a0:a1]), ''.join(SIFFROR.get(w_, w_) for w_ in efter[b0:b1])).ratio() < .6: print(f"  KOLLA vid {o[min(b0, len(o) - 1)][0]:.2f}: i råfilmen \"{' '.join(fore[a0:a1])}\", i klippet \"{' '.join(efter[b0:b1])}\"")
    for z in range(len(efter) - 3):
        g = efter[z:z + 3]
        for q_ in range(z + 3, min(z + 14, len(efter) - 2)):
            if efter[q_:q_ + 3] == g: print(f"  KOLLA omtagning? \"{' '.join(g)}\" sägs två gånger, vid {o[z][0]:.2f} och {o[q_][0]:.2f}"); break
    lp = [f"{(o[z + 1][0] - o[z][1]):.1f} s vid {o[z][1]:.2f}" for z in range(len(o) - 1) if o[z + 1][0] - o[z][1] > .9]
    if lp: print('  KOLLA lång paus: ' + ', '.join(lp))
    print(f"\nskarvar vid {', '.join(f'{c['bild'] / 30:.2f}' for c in sk) or 'inga'}\nSkriv nu {m / 'reel.json'}")

def nytt_jobb(m):
    nr = str(time.time_ns()); (m / 'utklipp.nr').write_text(nr); return nr

def utklipp(a):   # eget nummer och egna filer: klipps filmen om slutar det gamla jobbet utan att röra det nya
    m = Path(a.mapp); t0 = time.time(); nr = a.nr or nytt_jobb(m); svar = 'FEL friläggningen avbröts'; mask, webm = m / f'mask-{nr}.gray', m / f'utklipp-{nr}.webm'
    galler = lambda: (m / 'utklipp.nr').read_text() == nr
    def steg(cmd):
        with open(m / f'utklipp-{nr}.log', 'w+', encoding='utf-8', errors='replace') as logg:
            p = subprocess.Popen([str(c) for c in cmd], stdout=logg, stderr=subprocess.STDOUT)
            while p.poll() is None:
                if not galler(): p.kill(); p.wait(); return None, ''
                time.sleep(.5)
            logg.seek(0); return p.returncode, logg.read()
    try:
        kod, text = steg([NODE, HAR / 'maska.mjs', m / 'film.mp4', mask])
        if kod == 0: kod, text = steg([sys.executable, HAR / 'hatt.py', mask, m / 'film.mp4', webm, m / 'skarvar.json'])
        if kod == 0 and galler(): os.replace(mask, m / 'mask.gray'); os.replace(webm, m / 'utklipp.webm')
        svar = ('FEL ' if kod else '') + text[-1200:].strip()
    finally:
        for x_ in (mask, webm, m / f'utklipp-{nr}.log'):
            for _ in range(20):
                try: x_.unlink(missing_ok=True); break
                except PermissionError: time.sleep(.5)   # ett stoppat program släpper filen först efter en stund
        if galler(): (m / 'utklipp.txt').write_text(f'{svar}\n({time.time() - t0:.0f} s)', encoding='utf-8')

def vanta_utklipp(m):
    t = m / 'utklipp.txt'; sist, stilla = 0, 0
    while not t.exists():   # lever den? masken eller utklippet växer hela tiden
        ny = max((p.stat().st_mtime for p in [*m.glob('mask-*.gray'), *m.glob('utklipp-*.webm')] if p.exists()), default=0)
        sist, stilla = (ny, 0) if ny != sist else (sist, stilla + 1)   # räknar varv, inte klocka: datorn kan ha sovit
        if stilla > 240: print('friläggningen har stannat, kör om den'); utklipp(argparse.Namespace(mapp=m, nr=None)); break
        time.sleep(1)
    u = t.read_text(encoding='utf-8'); print(u + '\n')
    if u.startswith('FEL'): sys.exit(1)

def ark(bilder, kol, fil, text=None):
    w, h = bilder[0].size; r = -(-len(bilder) // kol); S = Image.new('RGB', (kol * w, r * h), 'black'); d = ImageDraw.Draw(S)
    for z, b in enumerate(bilder):
        S.paste(b, (z % kol * w, z // kol * h))
        if text and text[z]: d.rectangle((z % kol * w, z // kol * h, z % kol * w + 8 + 7 * len(text[z]), z // kol * h + 15), fill='black'); d.text((z % kol * w + 4, z // kol * h + 2), text[z], fill='yellow')
    S.save(fil, quality=88)

def bygg(a):
    m = Path(a.mapp); mall = [NODE, HAR / 'bygg.mjs', m.resolve()]; vanta = las(m / 'klipp-info.json')['stil'] == 'ram'
    if vanta: r = ut(mall + ['kolla']); r.returncode and sys.exit(r.stdout + r.stderr); vanta_utklipp(m)   # felen i planen visas direkt
    r = ut(mall); print(r.stdout + r.stderr)
    if r.returncode: sys.exit(1)
    if a.utan_prov: return
    b = las(m / 'bygg-info.json'); P = b['delar']; tid = [0.0] + [round(d['slut'] - min(.25, (d['slut'] - d['start']) / 3), 2) for d in P] + ([round(b['langd'] - 1, 2)] if b['cta'] else [])
    shutil.rmtree(m / 'prov', ignore_errors=True)
    halvor = [tid[::2], tid[1::2]]; bilder = {}   # två webbläsare samtidigt, varannan bild var
    def ta(z): return ut([NPX, 'hyperframes', 'snapshot', m / 'comp', '--at', ','.join(map(str, halvor[z])), '--no-end', '--timeout', '90000', '-o', m / 'prov' / str(z)])
    with ThreadPoolExecutor(2) as ex: rs = list(ex.map(ta, (0, 1)))
    for z in (0, 1):
        f = sorted((p for p in (m / 'prov' / str(z)).glob('frame-*.png')), key=lambda p: int(re.search(r'frame-(\d+)', p.name)[1]))
        if len(f) < len(halvor[z]): sys.exit('bilderna blev inte klara:\n' + (rs[z].stdout + rs[z].stderr)[-1500:])
        bilder.update(zip(halvor[z], f))
    f = [bilder[t] for t in tid]
    B = [Image.open(p).convert('RGB') for p in f]; B[0].save(m / 'ruta0.jpg', quality=90); ark([x.resize((324, 576), Image.LANCZOS) for x in B], 6, m / 'prov.jpg', [f'{t:.2f}' for t in tid])
    print(f"Titta på {m / 'prov.jpg'} (sista läget i varje del) och {m / 'ruta0.jpg'} (första bilden, blir omslag)")

def klar(a):
    m = Path(a.mapp).resolve(); b = las(m / 'bygg-info.json'); L = b['langd']; t0 = time.time(); fin = m / 'FINAL.mp4'; g = m / 'granskning'; g.mkdir(exist_ok=True)
    if not a.bara_granska:
        def rendera():
            os.environ['PRODUCER_EXPERIMENTAL_FAST_CAPTURE'] = 'false'   # snabbläget gav svarta och felplacerade bilder 2026-12-28
            r = ut([NPX, 'hyperframes', 'render', m / 'comp', '--quality', 'high', '-o', m / 'render.mp4', '--fps', '30']); (m / 'render.log').write_text(r.stdout + r.stderr, encoding='utf-8')
            if r.returncode: sys.exit('renderingen misslyckades:\n' + (r.stdout + r.stderr)[-1500:])
        rendera(); print(f'renderad på {time.time() - t0:.0f} s')
        kor(['ffmpeg', '-v', 'error', '-y', '-i', m / 'film.mp4', '-vn', '-af', f'apad=whole_dur={L}', '-ac', '1', '-ar', '48000', '-c:a', 'pcm_s16le', m / 'rost.wav'])
        sh = shutil.which('sh') or 'C:/Program Files/Git/bin/sh.exe'; T2 = L + .5
        extra = [] if not a.musik else [Path(a.musik).resolve().as_posix(), b['T1'], T2, T2, b['T4']]
        kor([sh, (HAR / 'hf/ljud.sh').as_posix(), 'render.mp4', 'rost.wav', 'utan-sfx.mp4', *extra], cwd=m, stdout=subprocess.DEVNULL)
        kor(['ffmpeg', '-v', 'error', '-y', '-i', m / 'utan-sfx.mp4', '-i', m / 'render.mp4', '-filter_complex', '[0:a]aformat=sample_rates=48000:channel_layouts=stereo[a];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[s];[a][s]amix=inputs=2:normalize=0:duration=first,volume=0.6dB,alimiter=limit=0.84:level=false[m]',
             '-map', '0:v', '-map', '[m]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', fin])
        if not a.musik: print('OBS utan musik (REGLER nr 6: alltid musik)')
    granska(m, fin, b, g); print(f'klart på {time.time() - t0:.0f} s: {fin}')

def granska(m, fin, b, g):
    i = matt(fin); W, H = 180, 320
    with ThreadPoolExecutor(3) as ex:
        fr = ex.submit(lambda: kor(['ffmpeg', '-v', 'error', '-i', fin, '-vf', f'scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE).stdout)
        fl = ex.submit(lambda: ut(['ffmpeg', '-hide_banner', '-i', fin, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr)
        if b['ram']:
            for z, d in enumerate((.12, .45, .8)):
                t = b['slut'] * d; ex.submit(kor, ['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.3f}', '-i', fin, '-vf', 'crop=600:300:240:850,scale=300:-1,tile=6x5', '-frames:v', '1', g / f'hatt-{z + 1}.jpg'])
    F = np.frombuffer(fr.result(), np.uint8).reshape(-1, H, W, 3); n = len(F); G = F.mean(3); bild = lambda z, a=0, c=1: Image.fromarray(F[min(max(z, 0), n - 1), int(H * a):int(H * c)])
    fel = []; byten = sorted({round(d['start'] * 30) for d in b['delar'][1:]} | ({round(b['slut'] * 30)} if b['cta'] else set())); sk = [c['bild'] for c in las(m / 'skarvar.json')]
    if byten: ark([bild(z + k, .03, .62 if b['ram'] else 1) for z in byten for k in range(-4, 6)], 10, g / 'byten.jpg', [f'{(z + k) / 30:.2f}' for z in byten for k in range(-4, 6)])
    if sk: ark([bild(z + k, .5 if b['ram'] else .15, .97) for z in sk for k in range(-3, 3)], 12, g / 'skarvar.jpg', [f'{(z + k) / 30:.2f}' for z in sk for k in range(-3, 3)])
    if sk and b['ram']:   # hatten i stor bild, två bilder före och två efter varje klipp
        val = '+'.join(f'eq(n,{z + k})' for z in sk for k in (-2, -1, 0, 1)); kor(['ffmpeg', '-v', 'error', '-y', '-i', fin, '-vf', f"select='{val}',crop=600:300:240:850,scale=250:-1,tile=8x{-(-len(sk) // 2)}", '-frames:v', '1', '-fps_mode', 'passthrough', g / 'hatt-skarvar.jpg'])
    hv = list(range(0, n, 30)); ark([bild(z) for z in hv], 12, g / 'hela.jpg', [f'{z / 30:.1f}' for z in hv])
    # automatiska kontroller: bild som blinkar till, tom ruta, fryst film, ljud, längd
    topp = G[:, :int(H * .45)]; d1 = np.abs(np.diff(topp, axis=0)).mean((1, 2)); d2 = np.abs(topp[2:] - topp[:-2]).mean((1, 2))
    fel += [f'blinkar till vid {(z + 1) / 30:.2f}' for z in range(n - 2) if min(d1[z], d1[z + 1]) > 6 and d2[z] < .35 * min(d1[z], d1[z + 1])]
    fel += [f'nästan tom bild vid {z / 30:.2f}' for z in range(min(n, round(b['slut'] * 30))) if G[z].std() < 14][:3]
    if b['ram']:   # varje bild i ramen ska vara samma bild som i film.mp4: hittar svarta, frusna och felplacerade
        las_ = lambda f, y: np.frombuffer(kor(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'crop=900:600:90:{y},scale=60:40', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], stdout=subprocess.PIPE).stdout, np.uint8).reshape(-1, 2400).astype(np.float32)
        a_, b_ = las_(fin, 1180), las_(m / 'film.mp4', 1180 - las(m / 'klipp-info.json')['ram_y']); q_ = min(len(a_), len(b_), round(b['slut'] * 30)); z_ = lambda v: (v - v.mean(1, keepdims=True)) / (v.std(1, keepdims=True) + 1e-3)
        lik = (z_(a_[:q_]) * z_(b_[:q_])).mean(1); trasig = [z for z in range(q_) if a_[z].mean() < 12 or (1 < z < q_ - 2 and lik[z] < min(lik[z - 2:z].max(), lik[z + 1:z + 3].max()) - .02)]
        if trasig: fel.append(f"{len(trasig)} bilder är svarta eller felplacerade, första vid {', '.join(f'{z / 30:.2f}' for z in trasig[:6])}: kör klar igen")
    ram = G[:round(b['slut'] * 30), int(H * .6):int(H * .9)]; st = np.abs(np.diff(ram, axis=0)).mean((1, 2)) < .05; lop = 0
    for z, s in enumerate(st):
        lop = lop + 1 if s else 0
        if lop == 8: fel.append(f'filmen står still vid {(z - 7) / 30:.2f}')
    I = re.findall(r'I:\s+(-?[\d.]+) LUFS', fl.result())[-1]; pk = re.findall(r'Peak:\s+(-?[\d.]+|-inf) dBFS', fl.result())[-1]
    if abs(float(I) + 14) > .8: fel.append(f'ljudnivån är {I} LUFS, ska vara -14')
    if float(pk) > -1: fel.append(f'ljudtoppen är {pk} dB, ska vara under -1')
    if (i['w'], i['h'], round(i['fps'])) != (1080, 1920, 30): fel.append('fel storlek eller bildtakt')
    if abs(i['v'] - b['langd']) > .1: fel.append(f"längden är {i['v']:.2f}, skulle vara {b['langd']:.2f}")
    print(f"{i['v']:.2f} s, {I} LUFS, topp {pk} dB\n" + ('\n'.join('FEL ' + x for x in fel) or 'inga automatiska fel'))
    print(f"Titta på allt i {g}: skarvar, hatt-skarvar, byten, hatt-1 till 3, hela")

def visa_ord(a):
    for w in las(Path(a.mapp) / 'jobb.json')['ord']:
        if a.fran <= w[0] <= a.till: print(f'{w[0]:7.2f}-{w[1]:7.2f} {w[2]}')

def hor(a):
    m = Path(a.mapp); j = las(m / 'jobb.json'); y = ljud16(j['raw'])
    for s, e in zip(a.tider[::2], a.tider[1::2]):
        bit = y[int(max(0, s - .1) * 16000):int((e + .1) * 16000)]
        for namn, led in (('utan ledtråd', None), ('med ledtråd', j['ledtrad'])): print(f"{s:7.2f}-{e:7.2f}  {namn}: " + ' '.join(f'{w[2]}({w[0] + max(0, s - .1):.2f})' for w in horselprov(bit, led)))

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); sp = ap.add_subparsers(required=True)
x = sp.add_parser('start'); x.add_argument('raw'); x.add_argument('mapp'); x.add_argument('--ledtrad'); x.set_defaults(f=start)
x = sp.add_parser('klipp'); x.add_argument('mapp'); x.set_defaults(f=klipp)
x = sp.add_parser('utklipp', help='körs av klipp i bakgrunden'); x.add_argument('mapp'); x.add_argument('nr', nargs='?'); x.set_defaults(f=utklipp)
x = sp.add_parser('bygg'); x.add_argument('mapp'); x.add_argument('--utan-prov', action='store_true'); x.set_defaults(f=bygg)
x = sp.add_parser('klar'); x.add_argument('mapp'); x.add_argument('--musik'); x.add_argument('--bara-granska', action='store_true'); x.set_defaults(f=klar)
x = sp.add_parser('ord'); x.add_argument('mapp'); x.add_argument('fran', type=float); x.add_argument('till', type=float); x.set_defaults(f=visa_ord)
x = sp.add_parser('hor'); x.add_argument('mapp'); x.add_argument('tider', type=float, nargs='+'); x.set_defaults(f=hor)
if __name__ == '__main__': a = ap.parse_args(); vaken(); a.f(a)
