"""Professional clean-up for the client's photos before WebP export (used by process-photos.py
and make-print-images.py). Originals in _source/photos are never modified.

Steps: neutral white balance -> rust removal (grating photos only) -> auto levels -> gentle S-curve
-> clarity (local contrast) -> vibrance -> output sharpening (done per size by the caller).
Requires Pillow + numpy.
"""
import numpy as np
from PIL import Image, ImageFilter

# Grating photos where rust / red-oxide primer is turned into clean steel grey.
RUST_KEYS = {
    'grating-panels-stack', 'cut-out-grating-panel', 'electroforged-grating-panels',
    'painted-gratings-dispatch', 'painted-grating-yard', 'galvanized-grating-panels',
    'grating-walkway-handrail', 'platform-grating-handrail', 'grating-clamp-saddle',
    'manual-welded-grating', 'manual-welded-grating-stack', 'manual-welded-grating-cutout',
    'cutout-grating-panel', 'trench-grating-covers', 'banner-manual-welded', 'press-brake-grating-stock',
}
# Graphics: leave colours alone, only a light sharpen.
SKIP_KEYS = {'production-bay-overhead-crane', 'factory-exterior-gummidipoondi', 'grating-terminology-diagram', 'press-locked-grating-render'}


def _rgb_to_hsv(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx, mn = a.max(-1), a.min(-1)
    d = mx - mn
    h = np.zeros_like(mx)
    m = d > 1e-6
    rc = np.where(m, (mx - r) / np.where(m, d, 1), 0)
    gc = np.where(m, (mx - g) / np.where(m, d, 1), 0)
    bc = np.where(m, (mx - b) / np.where(m, d, 1), 0)
    h = np.where(r == mx, bc - gc, np.where(g == mx, 2.0 + rc - bc, 4.0 + gc - rc))
    h = np.where(m, (h / 6.0) % 1.0, 0)
    s = np.where(mx > 1e-6, d / np.where(mx > 1e-6, mx, 1), 0)
    return h, s, mx


def _smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def _luma(a):
    return a[..., 0] * 0.2126 + a[..., 1] * 0.7152 + a[..., 2] * 0.0722


def white_balance(a, strength=0.6):
    """Grey-world on mid-tone, low-saturation pixels (ignores sky, paint and shadows)."""
    h, s, v = _rgb_to_hsv(a)
    sel = (v > 0.15) & (v < 0.92) & (s < 0.35)
    if sel.sum() < 500:
        return a
    mean = a[sel].mean(0)
    gains = mean.mean() / np.maximum(mean, 1e-3)
    gains = np.clip(1 + (gains - 1) * strength, 0.88, 1.15)
    return np.clip(a * gains, 0, 1)


# Wide banner photos that need extra care: (rust-removal region as fraction of height, target width)
HERO_KEYS = {'production-shed-overview': {'rust_from': 0.60, 'protect': (0.82, 0.97, 0.70), 'width': 2000}}  # protect = (x0, x1, y_max) keeps the orange machine


def hero_cleanup(im, key):
    """Banner-grade clean-up for a low-res real photo: strong JPEG-artefact removal, 2-step Lanczos upscale,
    rust -> steel grey only in the lower (floor) region, detail sharpening. Nothing is invented."""
    cfg = HERO_KEYS[key]
    im = im.convert('RGB')
    # 1) de-block / denoise: median then a soft blend of a light blur in flat areas (edges kept via a detail mask)
    med = im.filter(ImageFilter.MedianFilter(3))
    soft = med.filter(ImageFilter.GaussianBlur(0.9))
    edges = np.asarray(med.convert('L').filter(ImageFilter.FIND_EDGES).filter(ImageFilter.GaussianBlur(1.2)), dtype=np.float32) / 255.0
    keep = np.clip(edges * 4.0, 0, 1)[..., None]
    a = np.asarray(med, dtype=np.float32) * keep + np.asarray(soft, dtype=np.float32) * (1 - keep)
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    # 2) upscale in two Lanczos steps with light sharpening between
    w, h = im.size; tw = cfg['width']
    mid = im.resize(((w + tw) // 2, round(h * ((w + tw) / 2) / w)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.0, percent=35, threshold=2))
    big = mid.resize((tw, round(h * tw / w)), Image.LANCZOS)
    # 3) colour: white balance, rust only on the floor region, levels, contrast
    a = np.asarray(big, dtype=np.float32) / 255.0
    a = white_balance(a)
    H, W = a.shape[:2]; y0 = int(H * cfg['rust_from'])
    before = a.copy()
    a[y0:] = remove_rust(a[y0:], lift=0.02, gain=1.0)          # rust -> darker, natural steel grey
    if 'protect' in cfg:
        x0, x1, ym = cfg['protect']; a[y0:int(H * ym), int(W * x0):int(W * x1)] = before[y0:int(H * ym), int(W * x0):int(W * x1)]
    a = s_curve(a, 0.14)                                         # contrast without brightening
    a = vibrance(a, 0.08)
    out = Image.fromarray((a * 255 + 0.5).astype(np.uint8))
    # 4) detail + clarity
    out = out.filter(ImageFilter.UnsharpMask(radius=1.4, percent=70, threshold=3))
    return out.filter(ImageFilter.UnsharpMask(radius=30, percent=12, threshold=2))


def remove_rust(a, lift=0.17, gain=1.12):
    """Rust / red-oxide (orange-brown-red hues) -> neutral, slightly cool galvanized-steel grey."""
    h, s, v = _rgb_to_hsv(a)
    hue = h * 360
    # red-orange-brown window 334..360 and 0..36 degrees, fading out by 46 (keeps yellow paint)
    hue_w = np.where(hue < 180, 1 - _smooth(hue, 36, 46), _smooth(hue, 320, 334))
    sat_w = _smooth(s, 0.06, 0.20)
    mask = np.clip(hue_w * sat_w, 0, 1)
    # grow the mask by a pixel so thin rusty bars are fully covered, then feather the edge
    m_img = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    mask = np.asarray(m_img, dtype=np.float32)[..., None] / 255.0
    y = _luma(a)[..., None]
    # galvanized look: grey with a faint cool cast, a little brighter than rust, keeping texture from luma
    steel = np.clip(lift + y * gain, 0, 1) * np.array([0.98, 1.0, 1.035])
    return np.clip(a * (1 - mask) + steel * mask, 0, 1)


def auto_levels(a, lo=0.35, hi=99.5):
    y = _luma(a)
    b, w = np.percentile(y, lo), np.percentile(y, hi)
    # set the black point, but only lift highlights on dull photos (protects bright factory interiors)
    b, w = min(b, 0.08), max(w, 0.93)
    out = np.clip((a - b) / max(w - b, 1e-3), 0, 1)
    # soft highlight roll-off instead of hard clipping
    return np.where(out > 0.85, 0.85 + (out - 0.85) * 0.75, out)


def s_curve(a, amount=0.22):
    sm = a * a * (3 - 2 * a)
    return np.clip(a + (sm - a) * amount, 0, 1)


def vibrance(a, amount=0.12, protect=None):
    y = _luma(a)[..., None]
    mx, mn = a.max(-1, keepdims=True), a.min(-1, keepdims=True)
    sat = mx - mn
    k = amount * (1 - np.clip(sat * 1.6, 0, 1))
    if protect is not None:
        k = k * (1 - protect)
    return np.clip(y + (a - y) * (1 + k), 0, 1)


def enhance(im, key):
    """Return an enhanced RGB PIL image."""
    im = im.convert('RGB')
    if key in SKIP_KEYS or key.startswith('gen-'):
        return im.filter(ImageFilter.UnsharpMask(radius=1, percent=40, threshold=2))
    # light denoise first so JPEG noise from the old originals isn't amplified (and doesn't bloat the WebP)
    im = Image.blend(im, im.filter(ImageFilter.MedianFilter(3)), 0.55)
    a = np.asarray(im, dtype=np.float32) / 255.0
    a = white_balance(a)
    rust = key in RUST_KEYS
    if rust:
        a = remove_rust(a)
    a = auto_levels(a)
    bright = float(np.mean(_luma(a))) > 0.55
    a = s_curve(a, 0.08 if bright else 0.16)
    a = vibrance(a, 0.04 if rust else 0.12)
    out = Image.fromarray((a * 255 + 0.5).astype(np.uint8))
    # clarity: large-radius, low-strength unsharp mask = local contrast ("stock photo" crispness)
    out = out.filter(ImageFilter.UnsharpMask(radius=max(10, out.width // 50), percent=10 if bright else 16, threshold=2))
    return out


def upscale_small(im, min_w=820, max_factor=1.6):
    """Lanczos upscale for tiny originals so cards on retina screens stay crisp (no detail is invented)."""
    w, h = im.size
    if w >= min_w:
        return im
    f = min(max_factor, min_w / w)
    big = im.resize((round(w * f), round(h * f)), Image.LANCZOS)
    return big.filter(ImageFilter.UnsharpMask(radius=1.2, percent=45, threshold=3))


def output_sharpen(im):
    return im.filter(ImageFilter.UnsharpMask(radius=0.8, percent=40, threshold=4))
