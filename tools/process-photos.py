"""Convert the client's original photos (_source/photos, downloaded from the
current empiregratings.com site with permission) into SEO-named, responsive
WebP files in src/assets/img/, and write src/data/media.json (sizes + alt text).

Every photo is cleaned up first (tools/photo_enhance.py): white balance, levels, contrast, clarity,
rust removal on grating photos, Lanczos upscale of tiny originals, and output sharpening per size.

Run:  python tools/process-photos.py      (requires Pillow + numpy)
"""
import json, os, sys
from PIL import Image, ImageOps
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photo_enhance import enhance, upscale_small, output_sharpen, hero_cleanup, HERO_KEYS

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, '_source', 'photos')
OUT = os.path.join(ROOT, 'src', 'assets', 'img')
MANIFEST = os.path.join(ROOT, 'src', 'data', 'media.json')
WIDTHS = [1600, 1000, 600, 400]
os.makedirs(OUT, exist_ok=True)

I = 'infrastructure__infrastructure-full-'
P = 'products__'
# key: (source file, alt text, group)
PHOTOS = {
    # --- Factory / infrastructure (real) ---
    'factory-exterior-gummidipoondi': ('factory-exterior-new.png', 'Empire Design & Techno Fab factory at Getnamalli, Gummidipoondi, near Chennai', 'factory'),
    'production-shed-overview': (I + '10.jpg', 'Production shed at the Empire Gratings factory', 'factory'),
    'production-bay-overhead-crane': ('production-bay-new.png', 'Fabrication bay with overhead crane and hydraulic press', 'factory'),
    'cnc-plasma-cutting-bay': (I + '23.jpg', 'CNC plasma cutting bay inside the Empire Gratings shed', 'factory'),
    'fabrication-bay': (I + '24.jpg', 'Steel fabrication bay at the Gummidipoondi plant', 'factory'),
    'shop-floor-press-brake': (I + '5.jpg', 'Shop floor with press brake and steel plate stock', 'factory'),
    'press-brake-grating-stock': (I + '25.jpg', 'Press brake and grating panels on the shop floor', 'factory'),
    'workshop-bay': (I + '4.jpg', 'Workshop bay with press brake and steel sections', 'factory'),
    'production-shed-exterior': (I + '26.jpg', 'Production shed exterior at the Empire factory', 'factory'),
    'raw-material-store': (I + '27.jpg', 'Covered raw-material store', 'factory'),
    'factory-office': (I + '20.jpg', 'Factory office block inside the production shed', 'factory'),
    'factory-office-2': (I + '21.jpg', 'Two-storey office inside the Empire Gratings shed', 'factory'),
    'open-yard': (I + '33.jpg', 'Open yard at the Gummidipoondi site', 'factory'),
    # --- Machinery (real) ---
    'cnc-plasma-cutting-machine': (I + '13.jpg', 'CNC plasma and oxy-fuel cutting machine', 'machinery'),
    'cnc-plasma-cutting-in-action': (I + '14.jpg', 'CNC plasma cutting steel plate', 'machinery'),
    'press-brake-machine': (I + '12.jpg', 'Hydraulic press brake for sheet metal bending', 'machinery'),
    'plate-rolling-machine': (I + '7.jpg', 'Plate rolling machine', 'machinery'),
    'plate-rolling-machine-2': (I + '6.jpg', 'Three-roll plate bending machine', 'machinery'),
    'hydraulic-ironworker': (I + '8.jpg', 'Hydraulic ironworker for punching and shearing', 'machinery'),
    'radial-drilling-machine': (I + '9.jpg', 'Radial drilling machine', 'machinery'),
    'power-press-operation': (I + '15.jpg', 'Power press operation at the Empire factory', 'machinery'),
    'power-press': (I + '16.jpg', 'Mechanical power press', 'machinery'),
    'hydraulic-power-press': (I + '17.jpg', 'Hydraulic power press', 'machinery'),
    'bar-processing-machine': (I + '18.jpg', 'Bar processing machine', 'machinery'),
    'air-compressor-plant': (I + '11.jpg', 'Compressed air plant', 'machinery'),
    'sand-blasting-equipment': (I + '31.jpg', 'Sand and copper-slag blasting equipment', 'machinery'),
    'portable-air-compressor': (I + '32.jpg', 'Portable air compressor', 'machinery'),
    'dispatch-truck': (I + '28.jpg', 'Company truck for dispatch', 'dispatch'),
    'mobile-crane': (I + '29.jpg', 'Mobile crane for material handling', 'dispatch'),
    'loading-crane-truck': (I + '30.jpg', 'Loading gratings for dispatch with a mobile crane', 'dispatch'),
    # --- Products at the factory (real) ---
    'grating-panels-stack': (I + '1.jpg', 'Stack of electroforged steel grating panels', 'products'),
    'cut-out-grating-panel': (I + '3.jpg', 'Grating panel with cut-out made to drawing', 'products'),
    'electroforged-grating-panels': (I + '19.jpg', 'Electroforged steel grating panels', 'products'),
    'painted-gratings-dispatch': (I + '35.jpg', 'Painted steel gratings stacked for dispatch', 'products'),
    'platform-grating-handrail': (I + '36.jpg', 'Platform grating with handrail', 'products'),
    'painted-grating-yard': (I + '37.jpg', 'Painted steel gratings in the stock yard', 'products'),
    'galvanized-grating-panels': (I + '38.jpg', 'Hot-dip galvanized steel grating panels', 'products'),
    'grating-walkway-handrail': (I + '39.jpg', 'Grating walkway with handrail', 'products'),
    'galvanized-stair-tower': (I + '40.jpg', 'Galvanized staircase tower with grating stair treads', 'products'),
    'galvanized-stair-tower-2': (I + '41.jpg', 'Galvanized access stair tower fabricated by Empire', 'products'),
    'galvanized-grating-clamp': (I + '42.jpg', 'Galvanized grating clamp fixing grating bars', 'products'),
    'grating-stair-installed': (I + '43.jpg', 'Grating stair treads installed on a staircase', 'products'),
    # --- Product galleries (from current site) ---
    'electroforged-grating-stack': (P + 'electro-forged__electro-forged-full-1.jpg', 'Galvanized electroforged steel gratings stacked', 'products'),
    'electroforged-grating-closeup': (P + 'electro-forged__electro-forged-full-2.jpg', 'Close-up of electroforged grating with twisted cross bars', 'products'),
    'electroforged-grating-surface': (P + 'electro-forged__electro-forged-full-3.jpg', 'Electroforged grating surface', 'products'),
    'serrated-grating-closeup': (P + 'electro-forged__electro-forged-full-4.jpg', 'Serrated steel grating bearing bars', 'products'),
    'stair-tread-galvanized': (P + 'electro-forged__step-treads-full-5.jpg', 'Galvanized grating stair tread with end plates and nosing', 'products'),
    'stair-tread-galvanized-2': (P + 'electro-forged__step-treads-full-2.jpg', 'Grating stair tread with anti-slip nosing', 'products'),
    'stair-tread-galvanized-3': (P + 'electro-forged__step-treads-full-3.jpg', 'Grating stair tread with pre-punched end plates', 'products'),
    'stair-treads-stack': (P + 'electro-forged__step-treads-full-4.jpg', 'Stack of grating stair treads', 'products'),
    'grating-clamp-saddle': (P + 'grating-clamps__grating-clamps-full-3.jpg', 'Saddle type grating clamp', 'products'),
    'grating-clamp-installed': (P + 'grating-clamps__grating-clamps-full-1.jpg', 'Grating clamp fitted between bearing bars', 'products'),
    'handrail-walkway-curved': (P + 'handrails__handrails-full-1.jpg', 'Industrial pipe handrail along a walkway', 'products'),
    'handrail-platform-yellow': (P + 'handrails__handrails-full-2.jpg', 'Platform with stairs and yellow safety handrails', 'products'),
    'handrail-walkway-yellow': (P + 'handrails__handrails-full-3.jpg', 'Grating walkway with yellow handrails on a roof', 'products'),
    'manual-welded-grating': (P + 'manual-gratings__manual-gratings-full-1.jpg', 'Manual welded steel grating panel', 'products'),
    'manual-welded-grating-stack': (P + 'manual-gratings__manual-gratings-full-2.jpg', 'Stack of manual welded gratings', 'products'),
    'manual-welded-grating-cutout': (P + 'manual-gratings__manual-gratings-full-4.jpg', 'Manual welded grating with notched corner', 'products'),
    'press-locked-grating-render': (P + 'manual-gratings__manual-gratings-full-7.jpg', 'Representative render of slotted press-locked grating bars', 'products'),
    'cutout-grating-valve': (P + 'cutout-gratings__cutout-gratings-full-1.jpg', 'Grating with cut-outs around pipes on a platform', 'products'),
    'cutout-grating-column': (P + 'cutout-gratings__cutout-gratings-full-3.jpg', 'Grating cut-out around a column with handrail', 'products'),
    'cutout-grating-panel': (P + 'cutout-gratings__cutout-gratings-full-4.jpg', 'Grating panel with notched cut-out', 'products'),
    'drain-grating-channel': (P + 'drain-gratings__drain-gratings-full-1.jpg', 'Drain channel grating in a paved area', 'products'),
    'trench-grating-covers': (P + 'drain-gratings__drain-gratings-full-2.jpg', 'Trench cover gratings over a drain channel', 'products'),
    'drain-grating-galvanized': (P + 'drain-gratings__drain-gratings-full-3.jpg', 'Galvanized drain grating covers', 'products'),
    # --- Wide banners from the current site ---
    'banner-electroforged': ('main-slider__electro-forged-gratings.jpg', 'Electroforged steel gratings', 'banner'),
    'banner-drainage': ('main-slider__drainage-gratings.jpg', 'Drainage gratings', 'banner'),
    'banner-handrails': ('main-slider__handrails.jpg', 'Industrial handrails', 'banner'),
    'banner-manual-welded': ('main-slider__manual-welded-gratings.jpg', 'Manual welded gratings', 'banner'),
    'banner-fabrication': ('main-slider__other-services.jpg', 'Fabrication services', 'banner'),
    # --- Client project sites (photos from current site) ---
    'project-tata-projects': ('project-tata.jpg', 'Tata Projects industrial site', 'project'),
    'project-ntpc-vallur': ('project-ntpc.jpg', 'NTPC Vallur power station', 'project'),
    'project-indian-oil': ('project-indianoil.jpg', 'Indian Oil Corporation storage terminal', 'project'),
    'project-seftech-india': ('project-seftech.jpg', 'Seftech India process plant', 'project'),
    'project-daniel-india': ('project-daniel.jpg', 'Danieli India facility', 'project'),
    # --- Generated product photography (_source/generated, AI studio renders — shown as "Representative image") ---
    'gen-electroforged-studio': ('../generated/gen-electroforged-studio.png', 'Galvanized electroforged steel bar grating panel', 'products'),
    'gen-serrated-closeup': ('../generated/gen-serrated-closeup.png', 'Close-up of serrated steel grating bearing bars and twisted cross bars', 'products'),
    'gen-galvanized-stack': ('../generated/gen-galvanized-stack.png', 'Stack of hot-dip galvanized steel gratings on a pallet', 'products'),
    'gen-manual-welded': ('../generated/gen-manual-welded.png', 'Square-mesh manual welded steel grating panel', 'products'),
    'gen-ss-grating': ('../generated/gen-ss-grating.png', 'Stainless steel bar grating panel', 'products'),
    'gen-trench-cover': ('../generated/gen-trench-cover.png', 'Galvanized trench cover grating over a concrete trench', 'products'),
    'gen-drain-channel': ('../generated/gen-drain-channel.png', 'Drainage channel grating in a paved area', 'products'),
    'gen-catwalk': ('../generated/gen-catwalk.png', 'Grating catwalk with yellow handrails in a process plant', 'products'),
    'gen-stair-tread': ('../generated/gen-stair-tread.png', 'Galvanized grating stair tread with nosing and end plates', 'products'),
    'gen-grating-clamp': ('../generated/gen-grating-clamp.png', 'Galvanized grating clamp fixing grating to a steel beam', 'products'),
    'gen-press-locked': ('../generated/gen-press-locked.png', 'Galvanized press-locked steel grating panel', 'products'),
    'gen-heavy-duty': ('../generated/gen-heavy-duty.png', 'Heavy-duty galvanized steel grating with deep bearing bars', 'products'),
    'gen-cutout-platform': ('../generated/gen-cutout-platform.png', 'Grating platform with cut-outs fitted around pipes and valves', 'products'),
    'gen-ind-oil-gas': ('../generated/gen-ind-oil-gas.png', 'Refinery process unit with galvanized grating walkways and handrails', 'industry'),
    'gen-ind-power': ('../generated/gen-ind-power.png', 'Power plant boiler house with grating platforms and stairways', 'industry'),
    'gen-ind-petrochemical': ('../generated/gen-ind-petrochemical.png', 'Petrochemical pipe rack with a grating maintenance walkway', 'industry'),
    'gen-ind-infrastructure': ('../generated/gen-ind-infrastructure.png', 'Bridge deck drainage gratings and inspection walkway', 'industry'),
    'gen-ind-metro': ('../generated/gen-ind-metro.png', 'Metro station platform with drainage gratings and service walkway', 'industry'),
    'gen-ind-railways': ('../generated/gen-ind-railways.png', 'Railway maintenance depot with grating inspection walkways', 'industry'),
    'gen-ind-construction': ('../generated/gen-ind-construction.png', 'Building under construction with a steel staircase using grating treads', 'industry'),
    'gen-ms-sections': ('../generated/gen-ms-sections.png', 'Mild steel sections: I-beam, channel, angle, square tube, pipe, round bar, square bar and flat', 'products'),
    'gen-gi-sections': ('../generated/gen-gi-sections.png', 'Galvanized (GI) steel sections: I-beam, channel, angle, square tube, pipe, round bar, square bar and flat', 'products'),
    'gen-cnc-plasma': ('../generated/gen-cnc-plasma.png', 'CNC plasma cutting machine cutting a steel plate', 'products'),
    'gen-fab-shop': ('../generated/gen-fab-shop.png', 'Structural steel fabrication shop with fabricated beams and frames', 'products'),
    'gen-ind-water': ('../generated/gen-ind-water.png', 'Water treatment plant with galvanized grating walkways over clarifier tanks', 'industry'),
    'gen-ind-pharma': ('../generated/gen-ind-pharma.png', 'Pharmaceutical plant with stainless steel grating platforms', 'industry'),
    'gen-ind-food': ('../generated/gen-ind-food.png', 'Food processing plant with stainless steel grating platforms and stairs', 'industry'),
    'gen-ind-marine': ('../generated/gen-ind-marine.png', 'Port jetty with galvanized grating walkways and stairs', 'industry'),
    'gen-ind-cement': ('../generated/gen-ind-cement.png', 'Cement plant preheater tower with grating platforms and stairs', 'industry'),
    'gen-ms-stock': ('../generated/gen-ms-stock.png', 'Mild steel sections in stock: I-beams, channels, angles, tubes, pipes and bars', 'products'),
    'gen-gi-stock': ('../generated/gen-gi-stock.png', 'Galvanized (GI) steel sections in stock: pipes, square tubes, angles, channels and bars', 'products'),
    # --- Diagrams ---
    'grating-terminology-diagram': ('technical-details.jpg', 'Steel grating terminology: span, width, bearing bars, cross bars and spacing', 'diagram'),
}

# Straighten tilted originals (degrees, PIL rotate: negative = clockwise); empty corners are cropped away
ROTATE = {'painted-gratings-dispatch': -8.45}

def straighten(img, a):
    import math
    w, h = img.size; t = math.radians(abs(a)); c, s = math.cos(t), math.sin(t)
    cw, ch = int((w * c - h * s) / (c * c - s * s)), int((h * c - w * s) / (c * c - s * s))
    r = img.rotate(a, resample=Image.BICUBIC)
    return r.crop(((w - cw) // 2, (h - ch) // 2, (w + cw) // 2, (h + ch) // 2))

manifest = {}
for key, (src, alt, group) in PHOTOS.items():
    path = os.path.join(SRC, src)
    for old in [f for f in os.listdir(OUT) if f.startswith(key + '-') and f[len(key) + 1:-5].isdigit() and f.endswith('.webp')]:
        os.remove(os.path.join(OUT, old))  # drop sizes from earlier runs
    im = ImageOps.exif_transpose(Image.open(path)).convert('RGB')
    if key in ROTATE: im = straighten(im, ROTATE[key])
    im = hero_cleanup(im, key) if key in HERO_KEYS else upscale_small(enhance(im, key))
    w0, h0 = im.size
    # every standard width smaller than the original, plus the original (capped at 1600)
    sizes = sorted({w for w in WIDTHS if w < w0} | {min(w0, WIDTHS[0])})
    for tw in sizes:
        r = output_sharpen(im if tw == w0 else im.resize((tw, round(h0 * tw / w0)), Image.LANCZOS))
        r.save(os.path.join(OUT, f'{key}-{tw}.webp'), 'WEBP', quality=72 if tw > 600 else 76, method=6)
    manifest[key] = {'w': w0, 'h': h0, 'sizes': sizes, 'alt': alt, 'group': group}

with open(MANIFEST, 'w', encoding='utf-8') as f:
    json.dump(manifest, f, indent=1)
total = sum(os.path.getsize(os.path.join(OUT, x)) for x in os.listdir(OUT))
print(f'{len(manifest)} photos -> {len(os.listdir(OUT))} files, {total/1024/1024:.1f} MB')
