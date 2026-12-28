#!/usr/bin/env python
"""Gör all film till en demo i ett steg, utan kostnad. Kräver ffmpeg och Pillow.

python media.py --ut web/public/<kund>/media --logo logo.png \
    --hero hero-ra.mp4 --varfor foto-a.jpg --kontakt foto-b.jpg \
    [--mobil-x 0.5] [--varfor-fokus 0.5,0.4] [--kontakt-fokus 0.5,0.5] [--kort "#ffffff"]
--kontakt tar ett foto eller en film (till exempel herofilmen igen).

Ut: video-hero, video-hero-mobil, video-varfor (6 s inzoomning + logokort), video-kontakt,
en poster till varje (bildruta 0) och ett kontaktark att titta på (.tmp/media-ark.jpg).
--mobil-x   var i sidled den stående beskärningen ligger (0 vänster, 1 höger)
--fokus     vad zoomen går mot (x,y från 0 till 1)
--kort      logokortets färg: vitt till mörka logotyper, temats mork till ljusa
Delar du inte anger hoppas över, så en enda film kan göras om.
"""
import argparse, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

FPS = 24


def ff(*a, **k):
    return subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True, **k)


def langd(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))


def skriv(ut, storlek, rutor, crf):
    """Skickar färdiga rutor rakt in i ffmpeg, utan mellanfiler."""
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '%dx%d' % storlek, '-r', str(FPS), '-i', '-',
                          '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', ut], stdin=subprocess.PIPE)
    for r in rutor:
        p.stdin.write(r.tobytes())
    p.stdin.close()
    if p.wait():
        raise RuntimeError('ffmpeg misslyckades: ' + ut)


def zoom(foto, storlek, antal, mangd, fokus):
    """Långsam inzoomning med delar av en pixel, därför utan darr."""
    b = ImageOps.exif_transpose(Image.open(foto)).convert('RGB')
    W, H = storlek
    k = max(W / b.width, H / b.height)
    if b.width < W * 0.7:
        print(f'  OBS: {os.path.basename(foto)} är bara {b.width} px bred och blir mjuk i {W} px')
    vb, vh = W / k, H / k                       # det som syns vid zoom 1, i fotots pixlar
    for i in range(antal):
        t = i / max(antal - 1, 1)
        z = 1 + mangd * (t * t * (3 - 2 * t))   # mjuk start och mjukt stopp
        w, h = vb / z, vh / z
        x = (b.width - w) * fokus[0]
        y = (b.height - h) * fokus[1]
        yield b.transform((W, H), Image.AFFINE, (w / W, 0, x, 0, h / H, y), Image.BICUBIC)


def varfor(a):
    S = (1280, 720)
    film = list(zoom(a.varfor, S, 6 * FPS, 0.08, a.varfor_fokus))
    kort = Image.new('RGB', S, a.kort)
    logo = None
    if a.logo:
        logo = Image.open(a.logo).convert('RGBA')
        logo = logo.crop(logo.getchannel('A').getbbox())
        s = min(S[0] * 0.70 / logo.width, S[1] * 0.72 / logo.height)
        logo = logo.resize((round(logo.width * s), round(logo.height * s)), Image.LANCZOS)
    else:
        print('  OBS: ingen logotyp angiven, slutkortet blir tomt')

    def kortruta(i):
        r = kort.copy()
        if logo:
            o = max(0.0, min(1.0, (i / FPS - 0.25) / 0.6))
            m = logo.getchannel('A').point(lambda v: int(v * o))
            r.paste(logo, ((S[0] - logo.width) // 2, (S[1] - logo.height) // 2), m)
        return r

    n = round(0.6 * FPS)
    slut = [kortruta(i) for i in range(round(2.6 * FPS))]
    over = [Image.blend(film[-n + i], slut[i], (i + 1) / (n + 1)) for i in range(n)]
    skriv(f'{a.ut}/video-varfor.mp4', S, film[:-n] + over + slut[n:], 24)
    return ['video-varfor']


def kontakt(a):
    if a.kontakt.lower().endswith(('.mp4', '.mov', '.webm')):
        ff('-i', a.kontakt, '-an', '-vf', 'scale=960:540:force_original_aspect_ratio=increase,crop=960:540,boxblur=2:1', '-c:v', 'libx264', '-preset', 'slow',
           '-crf', '30', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', f'{a.ut}/video-kontakt.mp4')
        return ['video-kontakt']
    # Fram och tillbaka så att loopen inte syns. Lätt suddad, mallen lägger resten.
    from PIL import ImageFilter
    r = [x.filter(ImageFilter.GaussianBlur(1.6)) for x in zoom(a.kontakt, (960, 540), 6 * FPS, 0.08, a.kontakt_fokus)]
    skriv(f'{a.ut}/video-kontakt.mp4', (960, 540), r + r[-2:0:-1], 30)
    return ['video-kontakt']


def hero(a):
    ff('-i', a.hero, '-an', '-vf', 'scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080',
       '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-maxrate', '3M', '-bufsize', '6M', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', f'{a.ut}/video-hero.mp4')
    return ['video-hero']


def heromobil(a):
    ff('-i', a.hero, '-an', '-vf', f"crop='min(iw,ih*9/16)':ih:'(iw-ow)*{a.mobil_x}':0,scale=720:1280:flags=lanczos",
       '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', f'{a.ut}/video-hero-mobil.mp4')
    return ['video-hero-mobil']


def par(s):
    x, y = s.split(',')
    return float(x), float(y)


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('--ut', required=True)
    for n in ('logo', 'hero', 'varfor', 'kontakt'):
        p.add_argument('--' + n)
    p.add_argument('--mobil-x', type=float, default=0.5)
    p.add_argument('--varfor-fokus', type=par, default=(0.5, 0.4))
    p.add_argument('--kontakt-fokus', type=par, default=(0.5, 0.5))
    p.add_argument('--kort', default='#ffffff')
    p.add_argument('--ark', default='.tmp/media-ark.jpg')
    a = p.parse_args()
    os.makedirs(a.ut, exist_ok=True)
    jobb = [f for v, f in ((a.hero, hero), (a.hero, heromobil), (a.varfor, varfor), (a.kontakt, kontakt)) if v]
    if not jobb:
        sys.exit('Ange minst en av --hero, --varfor, --kontakt')
    with ThreadPoolExecutor(4) as ex:
        namn = [n for r in ex.map(lambda f: f(a), jobb) for n in r]
    rutor = []
    for n in namn:
        f = f'{a.ut}/{n}.mp4'
        d = langd(f)
        poster = f"{a.ut}/{n.replace('video-', 'poster-')}.jpg"
        ff('-i', f, '-frames:v', '1', '-update', '1', '-q:v', '3', poster)
        rad = []
        for t in (0, d * 0.35, d * 0.7, d - 0.06):
            raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-ss', f'{t:.2f}', '-i', f, '-frames:v', '1', '-vf', 'scale=-2:260', '-f', 'image2pipe', '-c:v', 'png', '-'])
            import io
            rad.append(Image.open(io.BytesIO(raw)).convert('RGB'))
        rutor.append(rad)
        mb = os.path.getsize(f) / 1e6
        print(f"  {n}.mp4  {d:.1f} s  {mb:.2f} MB{'   OBS: över 3 MB' if mb > 3 else ''}")
    B = max(sum(r.width + 6 for r in rad) for rad in rutor)
    ark = Image.new('RGB', (B, 266 * len(rutor)), '#222')
    for y, rad in enumerate(rutor):
        x = 0
        for r in rad:
            ark.paste(r, (x, y * 266)); x += r.width + 6
    os.makedirs(os.path.dirname(a.ark) or '.', exist_ok=True)
    ark.save(a.ark, quality=85)
    print('Titta på', os.path.abspath(a.ark), '(rad för rad: ' + ', '.join(namn) + ')')


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
