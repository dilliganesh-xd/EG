"""Recolour the orange "GRATINGS" line of the header wordmark (eg-logo-{dark,light}-{60,120}.webp) to the brand orange.
Keep TARGET in step with --accent-color in src/assets/css/empire.css. Originals are kept in _source/eg-logo-orange/ and this
script always reads from there, so it can be re-run with a different colour.
Run: python tools/recolor-wordmark.py   (requires Pillow)
"""
import colorsys
import os
import shutil

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, 'src', 'assets', 'img')
ORIG = os.path.join(ROOT, '_source', 'eg-logo-orange')

# dark variant sits on the white header -> deeper amber; light variant sits on the dark hero -> brand amber
TARGET = {'dark': (0xE5, 0x69, 0x00), 'light': (0xFB, 0x7E, 0x14)}

os.makedirs(ORIG, exist_ok=True)
for tone in TARGET:
    for size in (60, 120):
        name = f'eg-logo-{tone}-{size}.webp'
        src = os.path.join(ORIG, name)
        if not os.path.exists(src):
            shutil.copy2(os.path.join(IMG, name), src)
        im = Image.open(src).convert('RGBA')
        tr, tg, tb = TARGET[tone]
        th, tl, ts = colorsys.rgb_to_hls(tr / 255, tg / 255, tb / 255)
        px = []
        for r, g, b, a in im.getdata():
            h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
            if a and s > 0.25 and (h < 0.12 or h > 0.96):
                # keep the pixel's relative lightness (anti-aliasing against white/transparent), swap hue + saturation
                nl = min(1.0, tl * (l / 0.54))
                nr, ng, nb = colorsys.hls_to_rgb(th, nl, ts)
                px.append((round(nr * 255), round(ng * 255), round(nb * 255), a))
            else:
                px.append((r, g, b, a))
        im.putdata(px)
        im.save(os.path.join(IMG, name), 'WEBP', quality=90, alpha_quality=95, method=6)
        print('recoloured', name)
