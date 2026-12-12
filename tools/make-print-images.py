"""JPEG copies of site photos for the PDF brochure (PDF embeds JPEG natively;
WebP gets re-encoded losslessly by Chrome and bloats the file).
Run: python tools/make-print-images.py  → _source/print/{key}.jpg"""
import json, os
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
media = json.load(open(os.path.join(ROOT, 'src', 'data', 'media.json'), encoding='utf-8'))
out = os.path.join(ROOT, '_source', 'print'); os.makedirs(out, exist_ok=True)
for key, m in media.items():
    w = [s for s in m['sizes'] if s <= 1000][-1] if any(s <= 1000 for s in m['sizes']) else m['sizes'][0]
    im = Image.open(os.path.join(ROOT, 'src', 'assets', 'img', f'{key}-{w}.webp')).convert('RGB')
    if im.width > 900: im = im.resize((900, round(im.height * 900 / im.width)), Image.LANCZOS)
    im.save(os.path.join(out, f'{key}.jpg'), 'JPEG', quality=70, optimize=True, progressive=True)
print(len(media), 'print images', sum(os.path.getsize(os.path.join(out, f)) for f in os.listdir(out)) // 1024, 'KB')
