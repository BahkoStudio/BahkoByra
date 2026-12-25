#!/usr/bin/env python
"""Hämtar text och bilder ur firmans egna Instagraminlägg, utan inloggning.

python insta.py <konto eller inläggskoder...>     till .tmp/insta/, med ett ark att titta på
    python insta.py byggwilliam                   inläggskoderna som profilen visar
    python insta.py DVYQwHpDcGZ DQraMO-jHm6       bilderna och texten i de inläggen
Bilderna är firmans egna och får användas i deras förslag. Svarar Instagram inte: fråga Mathias efter bilder.
"""
import os, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
import bilder

UT = '.tmp/insta'


def hamta(url):
    try:
        return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=20).read()
    except Exception as e:
        print('  Gick inte att hämta:', url[:70], e); return b''


def ren(s):
    for _ in range(3):
        s = re.sub(r'\\+u([0-9a-fA-F]{4})', lambda m: chr(int(m[1], 16)), s)
    s = re.sub(r'\\+n', ' ', s).replace('\\', '')
    return s.encode('utf-16', 'surrogatepass').decode('utf-16', 'ignore')


def inlagg(kod):
    t = hamta(f'https://www.instagram.com/p/{kod}/embed/captioned/').decode('utf-8', 'ignore')
    bild = list(dict.fromkeys(ren(m) for m in re.findall(r'display_url\\*":\\*"(.*?)\\*"', t)))
    if not bild:
        bild = [m.replace('&amp;', '&') for m in re.findall(r'class="EmbeddedMediaImage"[^>]*?src="([^"]+)"', t)]
    text = re.search(r'edge_media_to_caption.*?text\\*":\\*"(.*?)\\*"\}', t)
    text = ren(text[1]) if text else ' '.join(re.sub(r'<[^>]+>', ' ', ''.join(re.findall(r'class="Caption".*?</div>', t, re.S)[:1])).split())
    return kod, bild, text


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    if len(a) == 1 and not re.fullmatch(r'[A-Za-z0-9_-]{11}', a[0]) or a[0].startswith('@'):
        t = hamta(f'https://www.instagram.com/{a[0].strip("@")}/embed/').decode('utf-8', 'ignore')
        a = list(dict.fromkeys(re.findall(r'shortcode\\*":\\*"([A-Za-z0-9_-]+)', t)))
        if not a:
            sys.exit('Instagram visade inga inlägg utan inloggning. Fråga Mathias efter tre länkar.')
    os.makedirs(UT, exist_ok=True)
    with ThreadPoolExecutor(6) as p:
        jobb = []
        for kod, bild, text in p.map(inlagg, a[:12]):
            print(f'{kod}: {len(bild)} bilder. {text[:400]}')
            jobb += [(u, f'{UT}/{kod}-{i + 1}.jpg') for i, u in enumerate(bild)]
        for (u, f), d in zip(jobb, p.map(lambda j: hamta(j[0]), jobb)):
            if d:
                open(f, 'wb').write(d)
    if jobb:
        bilder.ark(UT, '.tmp/insta-ark.jpg')
