# Design System — Empire Gratings

**Base:** the purchased **Axiron** template (Awaiken) — its markup, CSS (`src/vendor/css/custom.css`), animations
and fonts are used unchanged. **Brand layer:** `src/assets/css/empire.css` overrides tokens and adds new components.
Both are bundled into one file, `/assets/css/site.css`, at build time.

## Brand tokens (`:root` in empire.css)

| Token | Value | Use |
|---|---|---|
| `--primary-color` | `#172A46` navy | Headings, dark sections, footer, menus |
| `--brand-navy` | `#002B4E` | Logo navy — app icons, machinery cards |
| `--accent-color` | `#FB7E14` orange | Icon circles, highlights — warm orange, complementary to the navy. Always navy text on it (5.6:1), never white |
| `--cta` | `#CA5000` | Orange button fill with white text (4.5:1). Button labels are Clash Grotesk 17px, weight 500 |
| `--accent-hover` | `#FFA04D` | Hover fill, focus ring on dark sections |
| `--accent-ink` | `#963F00` deep amber | Accent text and small icons on light backgrounds (7.0:1 on white) |
| `--focus` | `#C25200` | Keyboard focus ring on light backgrounds |
| `--accent-bright` | `#FB7E14` | Accent text and icons on dark backgrounds |
| `--wa` | `#0F7B45` | WhatsApp buttons (darkened WhatsApp green, 5.3:1) |
| `--bg-color` | `#FBF7EF` warm paper | Light sections, form fields |

## Typography (from the template)

- **Clash Grotesk** (Indian Type Foundry, variable font, self-hosted) — headings, buttons, numbers.
- **DM Sans** (Google Fonts) — body text, 17px.

## Logo & icons

- **Transparent client logos** (`EG white logo.png`, `EG dark logo.png`, copies in `_source/`) →
  `tools/make-brand-images.py` writes `logo-white-*`/`logo-dark-*` (320/640 px, WebP + PNG), `logo-schema.png`
  (structured data), the favicon/app icons/preloader mark (emblem cropped from the white logo, on navy) and the OG image.
- White logo: transparent header, footer, PDF. Dark logo: scrolled/solid header, mobile menu.
- Icons: **Font Awesome 7** (solid + brands, shipped with the template) inside the template's animated icon circles.
  No emoji. Only the solid and brands font files exist — don't use `fa-regular`.

## Motion (template engine)

| Effect | Where | Library |
|---|---|---|
| Letter-by-letter heading reveal | All section titles (`text-anime-style-3`) | GSAP + SplitText |
| Fade-up on scroll | Cards, text blocks (`wow fadeInUp`) | WOW.js + animate.css |
| Image reveal wipe | Key images (`reveal`) | GSAP ScrollTrigger |
| Parallax backgrounds | Dark sections, page headers | parallaxie |
| Sliders | Products, projects | Swiper |
| Counters | Stats | counterUp |
| Smooth scrolling, custom cursor | Whole site | SmoothScroll.js, magic cursor |
| Lightbox | Galleries | Magnific Popup |
| Hero video, client marquee, WhatsApp pulse, rotating badge | Brand layer | CSS + empire.js |

**Reduced motion:** visitors with "reduce motion" switched on (common on corporate Windows PCs) get no text/scroll
animations, no parallax or smooth-scroll and the client strip as a static grid. The hero video autoplays for
everyone (muted, looped; client decision — no play/pause button).
All content stays visible.

## Components added in the brand layer

Header (below) · intro loader (brand curtain, first page of a visit only) · **3D grating configurator** (`src/lib/configurator.mjs` + `empire.js`: canvas 3D preview with drag-to-rotate and close-up, standard-size sliders, live weight, "Get a quote for…" link that pre-fills the RFQ) · product cards (category chip, two key points, View details / Get quote) · video hero with glass quote card and stats bar · client marquee ·
industry cards · order steps · spec list · standards row · machinery cards · process cards · timeline · link/tool cards ·
Grating Finder · weight calculator · glossary · leadership cards · contact details grid · quote/RFQ forms with
drag-and-drop drawing upload · CTA section with form · call-back form in footer · mobile Call/WhatsApp/Quote bar ·
floating WhatsApp button.

## Header

- **Transparent** over the dark hero / page header (white logo, white links, soft top gradient for legibility) with a
  slim top bar: ISO · Since 2012 · factory · phone · email · WhatsApp.
- Turns **solid white** (dark logo, navy links, shadow) after 24 px of scroll, whenever a menu is open, and always on pages
  without a dark top (`solidHeader: true`, e.g. 404). The top bar folds away once scrolled; the bar shrinks 86 → 74 px.
- Desktop nav: Products (white mega menu — 4 category columns + "Have a drawing?" photo card), Industries (2-column
  menu with icons), Manufacturing, Projects, Resources, About, Contact · phone (≥1400 px) · **Get A Quote**.
  Menus open on mouse hover or with the chevron button (disclosure pattern: `aria-expanded`, Esc closes, closes on blur).
- Below 1200 px: full-screen **drawer** (product groups and company sections as accordions, Quote / Call / WhatsApp
  buttons pinned at the bottom), focus trapped, Esc closes, page scroll locked. Replaces the template's slicknav menu.
- `--header-h` drives `scroll-padding-top` and the sticky category tabs, so anchors never land under the header.
- Page headers: left-aligned breadcrumb → label → H1 → optional lead and buttons (product and industry pages get
  Quote + WhatsApp buttons in the banner).

## Accessibility

Skip link; 1 H1 per page (build-checked); alt text on all images (build-checked); visible amber focus ring; keyboard
access to menus (disclosure buttons, Esc, focus trap in the mobile drawer); form labels, inline errors, `aria-invalid`, live status messages; 4.5:1 button text;
hero video is decorative (muted, `aria-hidden`).
