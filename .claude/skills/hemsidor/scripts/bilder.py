#!/usr/bin/env python
"""Bilderna till en demo. Kräver Pillow och numpy.

python bilder.py ark <mapp> [ut.jpg]            alla bilder på ett ark, med namn och storlek
python bilder.py gor <lista.txt> <från> <till>  beskär och döper om. En rad per bild:
                                                foto-01.jpg tjanst-altan [x,y]   (960x720 jpg)
                                                pensel.png  marke-malning        (240x240 webp, för 3D-märken)
                                                x,y är vad som ska vara i mitten, 0 till 1. Utelämnat = mitten.
                                                Främmande namn, telefonnummer eller ansikte: lägg till sudda=x1,y1,x2,y2 (0 till 1 i originalet), flera går bra
python bilder.py logo <logo.png> <till> <kund>  beskär logotypen, skalar upp en liten fil och gör en ljus variant
                                                till filmen: logo-<kund>.png och logo-<kund>-ljus.png, plus logo-prov.png
                                                En liten logotyp med rena färger ritas om. Blev det fel: lägg till ordet rak sist
"""
import glob, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps


def oppna(f):
    return ImageOps.exif_transpose(Image.open(f))


def ark(mapp, ut='.tmp/ark.jpg'):
    f = sorted(x for e in ('jpg', 'jpeg', 'png', 'webp') for x in glob.glob(f'{mapp}/*.{e}'))
    if not f:
        sys.exit(f'Inga bilder i {mapp}')
    k = 4 if len(f) <= 24 else 6
    B, H = 1600 // k, 1200 // k + 18
    a = Image.new('RGB', (B * k, H * -(-len(f) // k)), '#222')
    for i, x in enumerate(f):
        im = oppna(x).convert('RGBA'); s = im.size
        im.thumbnail((B - 6, H - 22)); p = (i % k * B + 3, i // k * H + 17)
        a.paste(Image.new('RGB', im.size, 'white'), p); a.paste(im, p, im)
        ImageDraw.Draw(a).text((p[0], p[1] - 14), f'{os.path.basename(x)}  {s[0]}x{s[1]}', fill='white')
    os.makedirs(os.path.dirname(ut) or '.', exist_ok=True)
    a.save(ut, quality=85); print(len(f), 'bilder. Titta på', os.path.abspath(ut))


def gor(lista, fran, till):
    os.makedirs(till, exist_ok=True); n = 0
    for rad in open(lista, encoding='utf-8'):
        d = rad.split('#')[0].split()
        if len(d) < 2:
            continue
        c = next((tuple(map(float, x.split(','))) for x in d[2:] if '=' not in x), (0.5, 0.5))
        im = oppna(f'{fran}/{d[0]}')
        for x in d[2:]:
            if x.startswith('sudda='):
                q = [float(v) for v in x[6:].split(',')]; ruta = tuple(round(v * im.size[i % 2]) for i, v in enumerate(q))
                im.paste(im.crop(ruta).filter(ImageFilter.GaussianBlur(max(6, im.width / 90))), ruta[:2])
        if d[1].startswith('marke-'):
            im = im.convert('RGBA'); v = Image.new('RGBA', im.size, 'white'); v.alpha_composite(im)
            ImageOps.fit(v.convert('RGB'), (240, 240), Image.LANCZOS).save(f'{till}/{d[1]}.webp', quality=88)
        else:
            if im.width < 700:
                print(f'  OBS: {d[0]} är bara {im.width} px bred')
            ImageOps.fit(im.convert('RGB'), (960, 720), Image.LANCZOS, centering=c).save(f'{till}/{d[1]}.jpg', quality=84, optimize=True, progressive=True)
        n += 1
    print(n, 'bilder klara i', till)


GRANS = 0.27
KANT = (0.85, 0.12, 0.42)   # suddning, och var kanten börjar och är hel. Tätare gränser är skarpare men gör bokstäverna taggiga
KANT_REN = (0.6, 0.3, 0.7)     # för en logotyp som redan är ren: samma tjocklek som originalet


def renrita(im, bredd=1400):
    """Ritar om en liten, suddig logotyp med rena färgytor och skarpa kanter. Ger None om den inte består av några få rena färger."""
    x = np.asarray(im).astype(float) / 255; r, a = x[..., :3], x[..., 3]
    y = np.pad(r, ((1, 1), (1, 1), (0, 0)), mode='edge')
    jamn = sum(np.abs(y[1 + i:1 + i + r.shape[0], 1 + j:1 + j + r.shape[1]] - r).max(2) for i, j in ((-1, 0), (0, -1))) + sum(np.abs(np.roll(r, -1, ax) - r).max(2) for ax in (0, 1))
    k = r[(a > 0.95) & (jamn < 0.25)]
    if len(k) < 200:
        return None
    # Färgerna: den vanligaste först, sedan den vanligaste som inte liknar någon redan vald
    farger, kvar = [], k
    while len(farger) < 6 and len(kvar) > 0.02 * len(k):
        h, n = np.unique((kvar * 12).round().astype(int), axis=0, return_counts=True)
        c = np.median(kvar[np.abs(kvar - h[n.argmax()] / 12).max(1) < 0.09], axis=0)
        kvar = kvar[np.linalg.norm(kvar - c, axis=1) > 0.16]
        farger.append(c)
    # En blandning av vitt och en annan färg är en suddig kant, ingen egen färg
    norm = lambda c: (1 - c) / max(np.linalg.norm(1 - c), 1e-6)
    farger = [c for c in farger if c.min() < 0.8 and not any(f is not c and np.linalg.norm(1 - f) > np.linalg.norm(1 - c) and np.linalg.norm(norm(f) - norm(c)) < 0.05 + 0.5 * max(0, c.min() - 0.4) for f in farger)]
    if not farger:
        return None
    # Kärnan i en tunn bokstav är mörkare än medlet: ta färgen där den är som tätast
    nk = (1 - k) / np.maximum(np.linalg.norm(1 - k, axis=1), 1e-6)[:, None]; djup = np.linalg.norm(1 - k, axis=1)
    narm = np.stack([np.linalg.norm(nk - norm(c), axis=1) for c in farger], 1); hor = narm.argmin(1)
    for i in range(len(farger)):
        m = (hor == i) & (narm[:, i] < 0.12) & (djup > 0.3)
        if m.sum() > 30:
            farger[i] = np.median(k[m & (djup >= np.percentile(djup[m], 65))], axis=0)
    F = np.array(farger); D = 1 - F
    # Hur mycket av varje färg som finns i pixeln, om resten är vitt
    t = np.clip(np.einsum('hwc,fc->hwf', 1 - r, D) / (D ** 2).sum(1), 0, 1)
    fel = np.linalg.norm((1 - r)[:, :, None] - t[..., None] * D, axis=3)
    val = (fel + 0.10 * (1 - t)).argmin(2); bast = np.take_along_axis(fel, val[..., None], 2)[..., 0]
    if (bast[a > 0.95] < 0.12).mean() < 0.90:
        return None
    T = np.take_along_axis(t, val[..., None], 2)[..., 0]; tack = a * T ** 0.6
    saker = (T > 0.8) & (a > 0.9) & (bast < 0.08)         # mitt i ytan är färgen säker, kanterna ärver den
    W = bredd * 2; H = round(W * im.height / im.width); sk = W / im.width

    def upp(m, sud):
        return np.asarray(Image.fromarray((m * 255).round().astype('uint8')).resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(sud * sk))).astype(float) / 255

    vikt = saker * T * np.exp(-(bast / 0.05) ** 2)
    # Varje sammanhängande del (en bokstav, ett streck) som nästan bara har en färg får den färgen överallt
    m = a * T > 0.25; del_ = np.where(m, np.arange(1, m.size + 1).reshape(m.shape), 0)
    while True:
        q = np.pad(del_, 1); ny = np.where(m, np.max([q[1 + y:1 + y + m.shape[0], 1 + x:1 + x + m.shape[1]] for y in (-1, 0, 1) for x in (-1, 0, 1)], axis=0), 0)
        if (ny == del_).all():
            break
        del_ = ny
    _, nr = np.unique(del_, return_inverse=True); nr = nr.reshape(m.shape)
    roster = np.stack([np.bincount(nr.ravel(), (vikt * (val == i)).ravel()) for i in range(len(F))], 1)
    # Små ljusa delar (ett litet fönster, en tunn linje) saknar säker kärna: ta färgen ur delens medelton
    nF = D / np.linalg.norm(D, axis=1)[:, None]
    for n in np.nonzero(roster.sum(1) < 6)[0]:
        c = ((1 - r) * (a * m * (nr == n))[..., None]).sum((0, 1)); roster[n] = 0; roster[n, np.linalg.norm(nF - c / max(np.linalg.norm(c), 1e-6), axis=1).argmin()] = 1
    andel = roster / np.maximum(roster.sum(1, keepdims=True), 1e-9)
    ren_del = (andel.max(1) > 0.75)[nr] & m; vinnare = andel.argmax(1)[nr]
    suddig = (T[a > 0.9] < 0.8).mean() > 0.25             # vita rester inne i logotypen: ett dåligt original
    sud, fran, till = KANT if suddig else KANT_REN
    mjuk = upp(a * T, sud); kant = np.clip((mjuk - fran) / (till - fran), 0, 1); kant = kant * kant * (3 - 2 * kant)
    # Ett långt, tunt streck behåller sin toning ut mot ändarna
    streck = np.zeros(m.shape)
    for n in range(1, nr.max() + 1):
        yy, xx = np.nonzero(nr == n)
        if len(yy) and np.ptp(xx) > 0.3 * im.width and np.ptp(xx) > 12 * (np.ptp(yy) + 1):
            streck[max(0, yy.min() - 5):yy.max() + 6, :] = 1
    kant = np.where(upp(streck, 0.01) > 0.5, np.clip(mjuk * 1.15, 0, 1), kant)
    tung = [np.where(ren_del, (vinnare == i) * 1.0, vikt * (val == i)) for i in range(len(F))]
    yta = np.stack([sum(v * upp(t_, sud) for v, sud in ((1, 1.0), (0.6, 4), (0.3, 12))) + 1e-3 * upp(tack * (val == i), 25) for i, t_ in enumerate(tung)], -1).argmax(2)
    rgba = Image.fromarray((np.dstack([F[yta], kant]) * 255).round().astype('uint8'), 'RGBA')
    ut = rgba.convert('RGBa').resize((bredd, H // 2), Image.LANCZOS).convert('RGBA')
    # Spärr: jämför med originalet på grått. Har en vit del, en toning eller tät text försvunnit lämnas logotypen som den var
    def gra(l):
        g = Image.new('RGBA', im.size, '#909090'); g.alpha_composite(l if l.size == im.size else l.resize(im.size, Image.LANCZOS))
        return np.asarray(g.convert('RGB').filter(ImageFilter.GaussianBlur(im.width / 130))).astype(float) / 255
    avvik = np.percentile(np.abs(gra(im) - gra(ut)).max(2), 99)
    if avvik > GRANS:
        return None
    print('  Ritade om logotypen med rena färger:', ' '.join('#%02x%02x%02x' % tuple((f * 255).round().astype(int)) for f in F))
    return ut


def logo(fil, till, kund, lage=''):
    os.makedirs(till, exist_ok=True)
    im = Image.open(fil).convert('RGBA'); org = im
    if im.getchannel('A').getextrema()[0] > 250:            # vit platta: gör det vita genomskinligt
        r = np.asarray(im.convert('RGB')).astype(float) / 255
        if r[[0, 0, -1, -1], [0, -1, 0, -1]].min() < 0.9:
            sys.exit('Logotypen har en färgad platta. Frilägg den för hand först.')
        a = np.clip((1 - r.min(2)) / 0.25, 0, 1)
        im = Image.fromarray((np.dstack([r, a]) * 255).astype('uint8'), 'RGBA')
    im = im.crop(im.getchannel('A').point(lambda v: 255 if v > 12 else 0).getbbox())
    ren = renrita(im) if im.width < 900 and lage != 'rak' else None
    if ren:
        print(f'  OBS: originalet är bara {im.width} px brett. Be om originalfilen.'); im = ren
    elif im.width < 900:
        k = 1400 / im.width
        print(f'  OBS: originalet är bara {im.width} px brett. Uppskalat, be om originalfilen.')
        p = im.convert('RGBa').resize((1400, round(im.height * k)), Image.LANCZOS).convert('RGBA')
        al = p.getchannel('A').filter(ImageFilter.GaussianBlur(k * 0.45))
        p.putalpha(al.point(lambda v: max(0, min(255, round((v - 128) * 1.8 + 128)))))
        im = p
    # Kanterna bär ofta rester av en vit bakgrund: ta färgen från de täta pixlarna intill
    x = np.asarray(im).astype(float) / 255; r, a = x[..., :3], x[..., 3]
    v = a * (1 - r.min(2)) ** 3 + 1e-6; sud = max(1.5, im.width / 500)
    n = int(sud * 3); vikt = np.exp(-np.arange(-n, n + 1) ** 2 / (2 * sud * sud)); vikt /= vikt.sum()

    def mjuk(m):
        for ax in (0, 1):
            p = np.pad(m, [(n, n) if ax == q else (0, 0) for q in (0, 1)], mode='edge')
            m = sum(w * np.take(p, range(i, i + m.shape[ax]), axis=ax) for i, w in enumerate(vikt))
        return m

    if not ren and (r[a > 0.5].min(1) > 0.85).mean() < 0.02:            # en logotyp med egna vita ytor lämnas som den är
        r = np.clip(np.stack([mjuk(r[..., i] * v) / mjuk(v) for i in range(3)], -1), 0, 1)
        im = Image.fromarray((np.dstack([r, a]) * 255).round().astype('uint8'), 'RGBA')
    im.save(f'{till}/logo-{kund}.png', optimize=True)
    # Ljus variant: grått och svart blir vitt, färgerna blir ljusa men behåller sin ton
    mx, mn = r.max(2), r.min(2)
    farg = np.clip(((mx - mn) - 0.08) / 0.12, 0, 1)[..., None]
    klar = r / np.maximum(mx, 1e-3)[..., None] * np.maximum(mx, 0.74)[..., None]
    ljus = (klar * 0.72 + 0.28) * farg + (1 - farg)
    L = Image.fromarray((np.dstack([ljus, a]) * 255).astype('uint8'), 'RGBA'); L.save(f'{till}/logo-{kund}-ljus.png', optimize=True)
    prov = Image.new('RGB', (1500, 760), 'white'); ImageDraw.Draw(prov).rectangle((750, 0, 1500, 760), fill='#26332c')
    for i, l in enumerate((im, L)):
        for bredd, y in ((640, 40), (150, 640)):            # stor som i heron, liten som i headern
            m = l.resize((bredd, max(1, round(l.height * bredd / l.width))), Image.LANCZOS)
            if y == 40 and m.height > 560:
                m.thumbnail((640, 560))
            prov.paste(m, (i * 750 + 55, y), m)
    m = Image.new('RGBA', org.size, 'white'); m.alpha_composite(org); m.thumbnail((400, 200)); prov.paste(m, (320, 540))   # originalet, att jämföra med
    ImageDraw.Draw(prov).text((320, 525), 'ORIGINALET', fill='#999')
    os.makedirs('.tmp', exist_ok=True); prov.save('.tmp/logo-prov.png')
    print(f'logo-{kund}.png och logo-{kund}-ljus.png: w: {im.width}, h: {im.height}. Titta på', os.path.abspath('.tmp/logo-prov.png'))


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    k = {'ark': ark, 'gor': gor, 'logo': logo}.get(sys.argv[1] if len(sys.argv) > 1 else '')
    if not k or len(sys.argv) < 3:
        sys.exit(__doc__)
    k(*sys.argv[2:])
