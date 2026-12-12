"""Brand assets from the client's transparent logos (_source/logo-white-original.png, _source/logo-dark-original.png):
logo-white/dark-{320,640}.{webp,png} (header, footer, PDF), logo-schema.png (structured data),
favicon.ico, favicon-192.png, apple-touch-icon.png, logo-mark(-120).png (emblem on navy, preloader/manifest),
og-empire-gratings.jpg (1200x630 social image using a real factory photo),
explore-factory-circle.svg (rotating badge).
Run: python tools/make-brand-images.py   (requires Pillow)
"""
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, 'src', 'assets', 'img')
STATIC = os.path.join(ROOT, 'src', 'static')
PHOTOS = os.path.join(ROOT, '_source', 'photos')
NAVY = (23, 42, 70)

# ---- new transparent logos (client supplied: EG white logo.png / EG dark logo.png) ----
WHITE = Image.open(os.path.join(ROOT, '_source', 'logo-white-original.png')).convert('RGBA')
DARK = Image.open(os.path.join(ROOT, '_source', 'logo-dark-original.png')).convert('RGBA')
WHITE = WHITE.crop(WHITE.getbbox()); DARK = DARK.crop(DARK.getbbox())
for name, im in (('logo-white', WHITE), ('logo-dark', DARK)):
    for w in (320, 640):  # 1x / 2x for a ~52px-high header logo
        r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(os.path.join(IMG, f'{name}-{w}.webp'), 'WEBP', quality=82, alpha_quality=90, method=6)
        r.save(os.path.join(IMG, f'{name}-{w}.png'), optimize=True)
# logo for structured data / e-mail: dark logo on white, 1200 wide
flat = Image.new('RGB', (DARK.width + 80, DARK.height + 80), 'white'); flat.paste(DARK, (40, 40), DARK)
flat.resize((1200, round(flat.height * 1200 / flat.width)), Image.LANCZOS).save(os.path.join(IMG, 'logo-schema.png'), optimize=True)

# ---- square emblem cropped from the white logo, on navy ----
a = WHITE.split()[-1]
H = WHITE.height
# the emblem is about as wide as the logo is tall: find the first empty column after 0.6·H (ignoring the tagline row)
empty = lambda x: all(a.getpixel((x, y)) < 30 for y in range(0, int(H * 0.62), 2))
gap_start = next(x for x in range(int(H * 0.6), WHITE.width) if empty(x))
emblem = WHITE.crop((0, 0, gap_start, WHITE.height)).copy()
# the tagline row starts just right of the bottom chevron: find its top and erase it from the crop
row_has_text = lambda y: any(a.getpixel((x, y)) > 60 for x in range(gap_start + 20, min(WHITE.width, gap_start + 600), 2))
blank = next(y for y in range(int(H * 0.55), H) if not row_has_text(y))          # gap under the company name
tag_top = next(y for y in range(blank, H) if row_has_text(y))                      # first row of the tagline
px = emblem.load()
for y in range(tag_top - 2, H):
    for x in range(int(gap_start * 0.8), gap_start):
        px[x, y] = (0, 0, 0, 0)
emblem = emblem.crop(emblem.getbbox())
side = max(emblem.size); pad = int(side * 0.16)
sq = Image.new('RGBA', (side + 2 * pad, side + 2 * pad), (0, 43, 78, 255))
sq.alpha_composite(emblem, ((sq.width - emblem.width) // 2, (sq.height - emblem.height) // 2))
sq = sq.convert('RGB')
def icon(size):
    return sq.resize((size, size), Image.LANCZOS)
icon(512).save(os.path.join(IMG, 'logo-mark.png'))
icon(120).save(os.path.join(IMG, 'logo-mark-120.png'), optimize=True)
icon(192).save(os.path.join(IMG, 'favicon-192.png'))
icon(180).save(os.path.join(IMG, 'apple-touch-icon.png'))
icon(256).save(os.path.join(STATIC, 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])

# ---- Open Graph image ----
W, H = 1200, 630
bg = Image.open(os.path.join(PHOTOS, 'infrastructure__infrastructure-full-22.jpg')).convert('RGB')
r = max(W / bg.width, H / bg.height)
bg = bg.resize((int(bg.width * r) + 1, int(bg.height * r) + 1), Image.LANCZOS).crop((0, 0, W, H))
bg = ImageEnhance.Brightness(bg).enhance(0.55)
ov = Image.new('RGBA', (W, H))
d = ImageDraw.Draw(ov)
for x in range(W):  # left-to-right navy gradient
    a = int(245 - 150 * (x / W))
    d.line([(x, 0), (x, H)], fill=(6, 18, 32, a))
og = Image.alpha_composite(bg.convert('RGBA'), ov)
lg = WHITE.resize((460, round(WHITE.height * 460 / WHITE.width)), Image.LANCZOS)
og.alpha_composite(lg, (70, 60))
d = ImageDraw.Draw(og)
def font(size, bold=True):
    for f in (['C:/Windows/Fonts/bahnschrift.ttf'] if True else []) + ['C:/Windows/Fonts/arialbd.ttf']:
        if os.path.exists(f):
            ft = ImageFont.truetype(f, size)
            try: ft.set_variation_by_name('Bold' if bold else 'SemiLight')
            except Exception: pass
            return ft
    return ImageFont.load_default()
d.text((72, 250), "India's trusted", font=font(62), fill='white')
d.text((72, 322), 'steel grating manufacturer', font=font(62), fill=(251, 126, 20))
d.text((74, 420), 'Electroforged · Galvanized · SS gratings · Stair treads · Handrails', font=font(27, False), fill=(225, 232, 240))
d.rectangle([72, 492, 1128, 494], fill=(255, 255, 255, 60))
d.text((74, 516), 'ISO 9001 & 45001  ·  Since 2012  ·  Gummidipoondi, Chennai  ·  +91 90951 58999', font=font(25), fill='white')
og.convert('RGB').save(os.path.join(IMG, 'og-empire-gratings.jpg'), quality=86, optimize=True)

# ---- rotating "Explore our factory" badge ----
svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160">
<defs><path id="c" d="M80,80 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0"/></defs>
<circle cx="80" cy="80" r="79" fill="#FB7E14"/>
<text font-family="Arial, Helvetica, sans-serif" font-size="13.5" font-weight="700" letter-spacing="3.2" fill="#172A46"><textPath href="#c">EXPLORE OUR FACTORY • EXPLORE OUR FACTORY •</textPath></text>
<g transform="translate(80 80)" fill="none" stroke="#172A46" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M-14 14 14 -14"/><path d="M-6 -14H14V6"/></g>
</svg>'''
open(os.path.join(IMG, 'explore-factory-circle.svg'), 'w', encoding='utf-8').write(svg)
print('brand assets written from the new transparent logos')
