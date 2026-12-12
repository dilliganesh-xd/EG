# Empire Gratings — Website

Website for **Empire Gratings** (Empire Design and Techno-Fab Pvt. Ltd.), steel grating manufacturer at
Gummidipoondi, near Chennai. Live domain: **https://empiregratings.com**

- **62 pages**: home, 18 products, 14 industries, manufacturing (facility, QC, galvanizing, packaging), factory
  gallery, knowledge center (7 guides, FAQs, glossary, weight calculator, downloads), about, company profile,
  contact, request-a-quote, projects, 2 location pages, privacy, thank-you, 404.
- **Design**: the purchased **Axiron** template (its CSS, JS animations, fonts and markup) + an Empire brand layer.
- **Build**: zero-dependency Node script that generates every page from data files.

## Build & preview

```bash
node build.mjs
```

Output goes to `dist/`. Preview locally:

```bash
python -m http.server 5188 --directory dist
```

The build also: checks one `<h1>` per page, title/description lengths, unique titles, alt text, unique ids,
every internal link and asset; writes `sitemap.xml` (with images), `robots.txt`, `llms.txt`, `llms-full.txt`,
`.htaccess` (301 redirects + caching) and `docs/SEO_PAGE_MAP.md`.

## Where to edit

| What | File |
|---|---|
| Phones, emails, address, analytics IDs, facility facts, form endpoint | `src/data/site.mjs` |
| Products (copy, specs, photos, FAQs, old URLs) | `src/data/products.mjs` |
| Industries | `src/data/industries.mjs` |
| Clients & project references | `src/data/clients.mjs` |
| FAQs, guides, glossary, machinery, process, locations | `src/data/content.mjs` |
| Header, footer, forms, cards, CTA section | `src/lib/layout.mjs` |
| 3D configurators: gratings (home, calculator, 14 product pages — presets in `PRODUCT_PRESETS`) and handrail / platform / clamp models (4 product pages — `STRUCT_PRESETS`) | `src/lib/configurator.mjs` (markup), `src/assets/js/empire.js` (3D, weights, quantities) |
| Page layouts | `src/pages/*.mjs` |
| Brand styles (on top of the template) | `src/assets/css/empire.css` |
| Behaviour (video, forms, finder, calculator, tracking) | `src/assets/js/empire.js` |
| Template CSS/JS/fonts (keep unchanged) | `src/vendor/` |
| Enquiry email handler | `src/static/enquiry.php` |
| PDF brochure layout | `src/pages/brochure.mjs` |

**Add a product:** append it to `src/data/products.mjs` (with a photo key from `src/data/media.json`) and rebuild —
menus, footer, quote-form dropdown, sitemap, llms.txt and related links all update.

**Add photos:** put originals in `_source/photos/`, add them to `PHOTOS` in `tools/process-photos.py`, run
`python tools/process-photos.py`, then use the new key.

**Regenerate the PDF company profile** (after changing products/contacts), with the preview server running:

```powershell
powershell -ExecutionPolicy Bypass -File tools\make-pdf.ps1
```

## Deploy (Hostinger / cPanel / any Apache host)

1. `node build.mjs`
2. Upload the **contents** of `dist/` to `public_html/` (include the hidden `.htaccess`).
3. Send a test enquiry from `/request-a-quote/` **with a PDF attached** and confirm it arrives at sales@.
4. In Google Search Console: submit `https://empiregratings.com/sitemap.xml`, then check the old URLs
   (e.g. `/electro-forged-steel-gratings.html`) redirect with 301.

See `docs/LAUNCH_CHECKLIST.md` for the full list.

## Tools (one-off asset scripts, need Python + Pillow)

| Script | Does |
|---|---|
| `tools/process-photos.py` | Client photos → professional clean-up (`tools/photo_enhance.py`: white balance, levels, clarity, rust removal on grating photos) → responsive WebP (400/600/1000/1600) + `src/data/media.json` |
| `tools/make-brand-images.py` | Header/footer logos (white + dark, WebP/PNG), schema logo, favicon, app icons, preloader mark and social share image from the client's transparent logos in `_source/` |
| `tools/make-print-images.py` | JPEG copies of photos for the PDF brochure |
| `tools/make-pdf.ps1` | Builds and prints the PDF company profile with headless Edge |

## Docs

- `docs/LAUNCH_CHECKLIST.md` — what to do before and after going live
- `docs/CONTENT_GAPS.md` — facts to confirm, content still wanted from Empire
- `docs/GROWTH_PLAN.md` — SEO, AI-assistant visibility and lead-generation plan
- `docs/DESIGN_SYSTEM.md` — template + brand layer, colours, fonts, components, animations
- `docs/TEMPLATE_AUDIT.md` — how the Axiron template is used
- `docs/SEO_PAGE_MAP.md` — every URL with title, H1, description, schema (auto-generated)
