"""Build the header wordmark (eg-logo-{dark,light}-{60,120}.webp): emblem + EMPIRE come from the original artwork,
the orange "GRATINGS" line is redrawn larger and heavier so it stays readable at header size (about 50px tall).
Originals are kept in _source/eg-logo-orange/ and this script always reads from there, so it can be re-run.
Run: python tools/recolor-wordmark.py   (requires Pillow and the Windows font Times New Roman Bold)
"""
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, 'src', 'assets', 'img')
ORIG = os.path.join(ROOT, '_source', 'eg-logo-orange')
FONT = os.path.join(os.environ.get('WINDIR', r'C:\Windows'), 'Fonts', 'timesbd.ttf')

# dark variant sits on the white header -> deeper orange; light variant sits on the dark hero -> brighter orange
TARGET = {'dark': (0xD6, 0x5A, 0x00), 'light': (0xFF, 0x8F, 0x2B)}

# geometry in pixels of the 483x120 artwork
SPLIT_X, SPLIT_Y = 132, 82      # text block starts right of SPLIT_X; EMPIRE is above SPLIT_Y, GRATINGS below
EMPIRE_UP = 14                  # move EMPIRE up to make room
LEFT, RIGHT = 137, 482          # GRATINGS spans the width of EMPIRE
TOP, CAP = 74, 39               # top and cap height of the GRATINGS letters (was 27)
STROKE = 0.5                    # extra weight on every edge
SS = 8                          # supersampling


def gratings_mask(size):
    font = ImageFont.truetype(FONT, 100 * SS)
    box = font.getbbox('I')
    font = ImageFont.truetype(FONT, round(100 * SS * CAP * SS / (box[3] - box[1])))
    stroke = round(STROKE * SS)
    glyphs = [font.getbbox(c, stroke_width=stroke) for c in 'GRATINGS']
    gap = ((RIGHT - LEFT) * SS - sum(b[2] - b[0] for b in glyphs)) / 7
    cap_top = font.getbbox('I')[1]
    mask = Image.new('L', (size[0] * SS, size[1] * SS), 0)
    draw = ImageDraw.Draw(mask)
    x = LEFT * SS
    for c, b in zip('GRATINGS', glyphs):
        draw.text((round(x - b[0]), TOP * SS - cap_top), c, font=font, fill=255, stroke_width=stroke)
        x += b[2] - b[0] + gap
    print('letter gap %.1fpx' % (gap / SS))
    return mask.resize(size, Image.LANCZOS)


for tone, colour in TARGET.items():
    src = Image.open(os.path.join(ORIG, f'eg-logo-{tone}-120.webp')).convert('RGBA')
    w, h = src.size
    out = src.copy()
    out.paste((0, 0, 0, 0), (SPLIT_X, 0, w, h))
    out.paste(src.crop((SPLIT_X, EMPIRE_UP, w, SPLIT_Y)), (SPLIT_X, 0))
    line = Image.new('RGBA', src.size, colour + (0,))
    line.putalpha(gratings_mask(src.size))
    out = Image.alpha_composite(out, line)
    for size in (120, 60):
        name = f'eg-logo-{tone}-{size}.webp'
        im = out if size == 120 else out.resize((242, 60), Image.LANCZOS)
        im.save(os.path.join(IMG, name), 'WEBP', quality=92, alpha_quality=100, method=6)
        print('built', name, im.size)
