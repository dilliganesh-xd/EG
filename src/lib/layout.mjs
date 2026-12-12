// ---------------------------------------------------------------------------
// Layout + components, built on the Axiron template markup (header, sections,
// footer, animations) so all template CSS/JS effects work unchanged.
// ---------------------------------------------------------------------------
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { site, whatsappLink, defaultWaMessage, productWaMessage, yearsSince } from '../data/site.mjs';
import { products, categories } from '../data/products.mjs';
import { industries } from '../data/industries.mjs';

const media = JSON.parse(readFileSync(new URL('../data/media.json', import.meta.url), 'utf8'));

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const abs = (path) => site.url + path;
export let ASSET_VERSION = '1';
export const setAssetVersion = (v) => (ASSET_VERSION = v);

export const telHref = `tel:${site.phone.href}`;
export const mailHref = `mailto:${site.email.address}`;
const year = new Date().getFullYear();
export const fa = (cls, label = '') => `<i class="${cls}"${label ? ` aria-label="${label}" role="img"` : ' aria-hidden="true"'}></i>`;

// ---------------- Images ----------------
// Cache-busting: each image URL carries ?v=<hash of the file>, so a replaced photo is fetched fresh
// (images are cached for a year by .htaccess).
const IMG_DIR = new URL('../assets/img/', import.meta.url);
const verCache = new Map();
function ver(file) {
  if (!verCache.has(file)) {
    let v = '0';
    try { v = createHash('md5').update(readFileSync(new URL(file, IMG_DIR))).digest('hex').slice(0, 8); } catch {}
    verCache.set(file, v);
  }
  return verCache.get(file);
}
const imgUrl = (key, size) => `/assets/img/${key}-${size}.webp?v=${ver(`${key}-${size}.webp`)}`;
export function imgSrc(key, w = 1000) {
  const m = media[key];
  if (!m) throw new Error(`Unknown image: ${key}`);
  const size = m.sizes.filter((s) => s <= w).pop() || m.sizes[0];
  return imgUrl(key, size);
}
export function img(key, { sizes = '100vw', cls = '', eager = false, alt = null, max = 1600 } = {}) {
  const m = media[key];
  if (!m) throw new Error(`Unknown image: ${key}`);
  const list = m.sizes.filter((s) => s <= max);
  const top = list[list.length - 1];
  const srcset = list.map((s) => `${imgUrl(key, s)} ${s}w`).join(', ');
  const h = Math.round((m.h * top) / m.w);
  const src = imgUrl(key, list.find((s) => s >= 1000) || top);
  return `<img src="${src}" srcset="${srcset}" sizes="${sizes}" width="${top}" height="${h}" alt="${esc(alt ?? m.alt)}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
export const imgAlt = (key) => media[key]?.alt || '';
export const imgGroup = (key) => media[key]?.group || '';
export const imgBig = (key) => imgUrl(key, media[key].sizes[media[key].sizes.length - 1]);
export const mediaKeys = (group) => Object.keys(media).filter((k) => !group || media[k].group === group);

// ---------------- Structured data ----------------
function jsonLd(obj) {
  return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
}
export function organizationSchema() {
  const a = site.address;
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': abs('/#organization'),
    name: site.brand,
    legalName: site.legalName,
    alternateName: site.alternateNames,
    url: abs('/'),
    logo: { '@type': 'ImageObject', url: abs('/assets/img/logo-schema.png'), width: 1200, height: 423 },
    image: abs(imgBig('factory-exterior-gummidipoondi')),
    description: 'Manufacturer of electroforged, manual welded, press-locked, galvanized and stainless steel gratings, trench and drain covers, stair treads, grating clamps, handrails, platforms and structural steel fabrication, based at Gummidipoondi near Chennai, India.',
    foundingDate: site.since,
    telephone: site.phone.href,
    email: site.email.address,
    priceRange: '₹₹',
    ...(site.gstin ? { taxID: site.gstin, vatID: site.gstin } : {}),
    ...(site.cin ? { identifier: { '@type': 'PropertyValue', propertyID: 'CIN', value: site.cin } } : {}),
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' }],
    address: { '@type': 'PostalAddress', streetAddress: a.street, addressLocality: a.city, addressRegion: a.state, postalCode: a.postalCode, addressCountry: a.country },
    areaServed: { '@type': 'Country', name: 'India' },
    hasMap: site.mapUrl,
    contactPoint: site.phones.map((p) => ({ '@type': 'ContactPoint', telephone: p.href, contactType: p.label.includes('Sales') ? 'sales' : 'customer service', areaServed: 'IN', availableLanguage: ['en', 'ta', 'hi'] })),
    founder: site.leadership.slice(0, 1).map((l) => ({ '@type': 'Person', name: l.name.replace(/^M(r|rs)\. /, ''), jobTitle: l.role })),
    employee: site.leadership.map((l) => ({ '@type': 'Person', name: l.name.replace(/^M(r|rs)\. /, ''), jobTitle: l.role })),
    hasCredential: site.certifications.map((c) => ({ '@type': 'EducationalOccupationalCredential', credentialCategory: 'certification', name: c })),
    knowsAbout: ['Steel gratings', 'Electroforged gratings', 'Hot-dip galvanizing', 'Stair treads', 'Handrails', 'Structural steel fabrication', 'CNC plasma cutting'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Steel gratings and fabrication',
      itemListElement: products.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Product', name: p.name, url: abs(`/products/${p.slug}/`) } })),
    },
    ...(site.gbpUrl ? { sameAs: [site.gbpUrl, ...Object.values(site.social).filter(Boolean)] } : {}),
  };
}
export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.href) })),
});
export const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

// ---------------- Head ----------------
function head(pg) {
  const canonical = abs(pg.path);
  const ogImage = abs(pg.ogImage || site.ogImage);
  const tags = [
    site.gtmId ? `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtmId}');</script>` : '',
    site.ga4Id ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${site.ga4Id}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${site.ga4Id}');${site.adsId ? `gtag('config','${site.adsId}');` : ''}</script>` : '',
  ].join('');
  const preload = (pg.preload || []).map((p) => `<link rel="preload" as="${p.as || 'image'}" href="${p.href}"${p.media ? ` media="${p.media}"` : ''}${p.type ? ` type="${p.type}"` : ''} fetchpriority="high">`).join('');
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>try{if(sessionStorage.getItem('eg-intro'))document.documentElement.classList.add('eg-intro-seen')}catch(e){}</script>
<title>${esc(pg.title)}</title>
<meta name="description" content="${esc(pg.description)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${pg.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}">
<meta name="author" content="${esc(site.legalName)}">
${site.verification?.google ? `<meta name="google-site-verification" content="${esc(site.verification.google)}">` : ''}${site.verification?.bing ? `<meta name="msvalidate.01" content="${esc(site.verification.bing)}">` : ''}
<meta name="theme-color" content="#172A46">
<meta name="geo.region" content="IN-TN"><meta name="geo.placename" content="Gummidipoondi, Tiruvallur, Tamil Nadu">
<meta property="og:type" content="${pg.ogType || 'website'}">
<meta property="og:site_name" content="${site.brand}">
<meta property="og:title" content="${esc(pg.ogTitle || pg.title)}">
<meta property="og:description" content="${esc(pg.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/assets/img/favicon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="alternate" type="text/plain" title="LLM summary" href="/llms.txt">
<link rel="preload" href="/assets/fonts/ClashGrotesk-Variable.woff2" as="font" type="font/woff2" crossorigin>
${preload}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400&display=swap">
<link rel="stylesheet" href="/assets/css/site.css?v=${ASSET_VERSION}">
${(pg.schema || []).map(jsonLd).join('\n')}
${tags}
</head>`;
}

// ---------------- Header ----------------
// Custom header: transparent over dark page tops, solid white once scrolled (or on .is-solid pages).
const LOGO_W = 320, LOGO_H = 103, LOGO_H_DARK = 105; // intrinsic size of the 1x logo files
const logoWhite = (attrs = '') => `<img class="logo-on-dark" src="/assets/img/logo-white-320.webp" srcset="/assets/img/logo-white-320.webp 1x, /assets/img/logo-white-640.webp 2x" width="${LOGO_W}" height="${LOGO_H}" ${attrs}>`;
const logoDark = (attrs = '') => `<img class="logo-on-light" src="/assets/img/logo-dark-320.webp" srcset="/assets/img/logo-dark-320.webp 1x, /assets/img/logo-dark-640.webp 2x" width="${LOGO_W}" height="${LOGO_H_DARK}" ${attrs}>`;
// Brand lockup for the header: emblem from the company logo + "Empire Gratings" wordmark (site font)
const brandMark = (variant = 'both') => {
  const im = (tone, cls) => `<img${cls ? ` class="${cls}"` : ''} src="/assets/img/eg-logo-${tone}-60.webp?v=${ver(`eg-logo-${tone}-60.webp`)}" srcset="/assets/img/eg-logo-${tone}-60.webp?v=${ver(`eg-logo-${tone}-60.webp`)} 1x, /assets/img/eg-logo-${tone}-120.webp?v=${ver(`eg-logo-${tone}-120.webp`)} 2x" width="242" height="60" alt="Empire Gratings">`;
  if (variant === 'dark') return im('dark');
  if (variant === 'white') return im('light');
  return im('light', 'logo-on-dark') + im('dark', 'logo-on-light').replace('alt="Empire Gratings"', 'alt="" aria-hidden="true"');
};
const cur = (a, b) => (a === b ? ' aria-current="page"' : '');
const ddLink = ([href, label, icon, desc]) => `<li><a href="${href}"><span class="dd-icon">${fa(icon)}</span><span class="dd-text"><strong>${esc(label)}</strong>${desc ? `<small>${esc(desc)}</small>` : ''}</span></a></li>`;

const MFG_LINKS = [
  ['/manufacturing/', 'Facility & Machinery', 'fa-solid fa-industry', 'Our Gummidipoondi plant'],
  ['/manufacturing/quality-control/', 'Quality Control', 'fa-solid fa-clipboard-check', 'Inspection at every stage'],
  ['/manufacturing/galvanizing/', 'Hot-Dip Galvanizing', 'fa-solid fa-shield-halved', 'In accordance with IS 4759'],
  ['/products/fabrication-services/', 'Fabrication Services', 'fa-solid fa-fire', 'CNC plasma, folding, welding'],
  ['/manufacturing/packaging-dispatch/', 'Packaging & Dispatch', 'fa-solid fa-truck-fast', 'Delivered across India'],
  ['/gallery/', 'Factory Gallery', 'fa-solid fa-images', 'Real photos of our plant'],
];
const RES_LINKS = [
  ['/resources/', 'Knowledge Center', 'fa-solid fa-book-open', 'Guides for engineers & buyers'],
  ['/resources/grating-weight-calculator/', '3D Configurator', 'fa-solid fa-cube', 'Size it, see it, get its weight'],
  ['/products/#finder', 'Grating Finder', 'fa-solid fa-wand-magic-sparkles', 'Find the right grating'],
  ['/resources/grating-glossary/', 'Grating Glossary', 'fa-solid fa-spell-check', 'Every term explained'],
  ['/resources/faqs/', 'FAQs', 'fa-solid fa-circle-question', 'Sizes, quantity, lead time'],
  ['/resources/downloads/', 'Catalogue (PDF)', 'fa-solid fa-file-arrow-down', 'Company profile & products'],
];

function header(active, solid = false) {
  const mega = `<div class="nav-panel mega" id="nav-products">
      <div class="mega-cols">${categories.map((c) => `<div class="mega-col"><a class="mega-col-title" href="/products/#${c.id}">${fa(c.icon)}<span>${esc(c.name)}</span></a><ul>${products.filter((p) => p.category === c.id).map((p) => `<li><a href="/products/${p.slug}/">${esc(p.short)}</a></li>`).join('')}</ul></div>`).join('')}</div>
      <a class="mega-feature" href="/request-a-quote/" data-track="quote_cta" data-track-label="mega_menu">
        <span class="mega-feature-img">${img('gen-cnc-plasma', { sizes: '300px', max: 600, alt: '' })}</span>
        <span class="mega-feature-body"><span class="mega-feature-tag">${fa('fa-solid fa-compass-drafting')} Made to drawing</span><strong>Have a drawing or BOQ?</strong><span>Send it and get a quotation — any order quantity.</span><span class="mega-feature-cta">Get A Quote ${fa('fa-solid fa-arrow-right')}</span></span>
      </a>
    </div>`;
  const indPanel = `<div class="nav-panel dropdown dropdown--grid" id="nav-industries"><ul>${industries.map((i) => `<li><a href="/industries/${i.slug}/"><span class="dd-icon">${fa(i.icon)}</span><span class="dd-text"><strong>${esc(i.name)}</strong></span></a></li>`).join('')}</ul><a class="dropdown-all" href="/industries/">View all industries ${fa('fa-solid fa-arrow-right')}</a></div>`;
  const mfgPanel = `<div class="nav-panel dropdown" id="nav-mfg"><ul>${MFG_LINKS.map(ddLink).join('')}</ul></div>`;
  const resPanel = `<div class="nav-panel dropdown dropdown--right" id="nav-res"><ul>${RES_LINKS.map(ddLink).join('')}</ul></div>`;
  const item = (key, href, label, panel = '', id = '') => panel
    ? `<li class="nav-item has-panel${id === 'nav-products' ? ' has-mega' : ''}"><a class="nav-link" href="${href}"${cur(active, key)}>${label}</a><button class="nav-caret" type="button" aria-expanded="false" aria-controls="${id}"><span class="sr-only">${label} menu</span>${fa('fa-solid fa-chevron-down')}</button>${panel}</li>`
    : `<li class="nav-item"><a class="nav-link" href="${href}"${cur(active, key)}>${label}</a></li>`;
  const mGroup = (label, icon, links) => `<details class="m-group"><summary>${fa(icon)}<span>${label}</span>${fa('fa-solid fa-chevron-down')}</summary><ul>${links.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ul></details>`;

  return `<a class="skip-link" href="#main">Skip to main content</a>
<header class="site-header${solid ? ' is-solid' : ''}" data-site-header>
  <div class="site-topbar">
    <div class="container">
      <p class="site-topbar-note">${fa('fa-solid fa-certificate')} ${esc(site.certificationText)}<span class="sep" aria-hidden="true"></span>Since ${site.since}<span class="tb-wide"><span class="sep" aria-hidden="true"></span><a class="site-topbar-map" href="${site.mapUrl}" target="_blank" rel="noopener" data-track="map_click" data-track-label="topbar" aria-label="Factory: Gummidipoondi, Chennai – open in Google Maps">${fa('fa-solid fa-location-dot')} Factory: Gummidipoondi, Chennai</a></span></p>
      <ul class="site-topbar-links">
        <li><a href="${telHref}" data-track="phone_click" data-track-label="topbar">${fa('fa-solid fa-phone')} ${esc(site.phone.display)}</a></li>
        <li><a href="${mailHref}" data-track="email_click" data-track-label="topbar">${fa('fa-solid fa-envelope')} ${esc(site.email.address)}</a></li>
        <li><a href="${whatsappLink(defaultWaMessage)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="topbar">${fa('fa-brands fa-whatsapp')} WhatsApp</a></li>
      </ul>
    </div>
  </div>
  <div class="site-navbar">
    <div class="container">
      <a class="site-logo brand-logo" href="/" aria-label="Empire Gratings — home">${brandMark()}</a>
      <nav class="site-nav" aria-label="Main">
        <ul class="nav-list">
          ${item('products', '/products/', 'Products', mega, 'nav-products')}
          ${item('industries', '/industries/', 'Industries', indPanel, 'nav-industries')}
          ${item('manufacturing', '/manufacturing/', 'Manufacturing', mfgPanel, 'nav-mfg')}
          ${item('projects', '/projects/', 'Projects')}
          ${item('resources', '/resources/', 'Resources', resPanel, 'nav-res')}
          ${item('about', '/about/', 'About')}
          ${item('contact', '/contact/', 'Contact')}
        </ul>
      </nav>
      <div class="nav-actions">
        <a class="nav-phone" href="${telHref}" data-track="phone_click" data-track-label="header"><span class="nav-phone-icon">${fa('fa-solid fa-phone')}</span><span class="nav-phone-text"><small>Call sales</small>${esc(site.phone.display)}</span></a>
        <a href="/request-a-quote/" class="btn-default nav-cta" data-track="quote_cta" data-track-label="header">Get A Quote</a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav"><span class="sr-only">Open menu</span><span class="bars" aria-hidden="true"><span></span><span></span><span></span></span></button>
      </div>
    </div>
  </div>
</header>
<div class="mobile-nav" id="mobile-nav" role="dialog" aria-modal="true" aria-label="Site menu" hidden>
  <div class="mobile-nav-head">
    <a class="site-logo brand-logo brand-logo--dark" href="/" aria-label="Empire Gratings — home">${brandMark('dark')}</a>
    <button class="mobile-nav-close" type="button"><span class="sr-only">Close menu</span>${fa('fa-solid fa-xmark')}</button>
  </div>
  <div class="mobile-nav-body">
    <p class="m-label">Products</p>
    ${categories.map((c) => mGroup(esc(c.name), c.icon, products.filter((p) => p.category === c.id).map((p) => [`/products/${p.slug}/`, p.short]))).join('')}
    <p class="m-label">Company</p>
    ${mGroup('Industries', 'fa-solid fa-city', [...industries.map((i) => [`/industries/${i.slug}/`, i.name]), ['/industries/', 'All industries']])}
    ${mGroup('Manufacturing', 'fa-solid fa-gears', MFG_LINKS)}
    ${mGroup('Resources', 'fa-solid fa-book-open', RES_LINKS)}
    <ul class="m-links">
      <li><a href="/projects/">${fa('fa-solid fa-building')}<span>Projects &amp; Clients</span></a></li>
      <li><a href="/about/">${fa('fa-solid fa-circle-info')}<span>About Us</span></a></li>
      <li><a href="/contact/">${fa('fa-solid fa-location-dot')}<span>Contact</span></a></li>
    </ul>
  </div>
  <div class="mobile-nav-cta">
    <a href="/request-a-quote/" class="btn-default" data-track="quote_cta" data-track-label="mobile_menu">Get A Quote</a>
    <div class="mobile-nav-cta-row">
      <a href="${telHref}" class="m-call" data-track="phone_click" data-track-label="mobile_menu">${fa('fa-solid fa-phone')} Call</a>
      <a href="${whatsappLink(defaultWaMessage)}" target="_blank" rel="noopener" class="m-wa" data-track="whatsapp_click" data-track-label="mobile_menu">${fa('fa-brands fa-whatsapp')} WhatsApp</a>
    </div>
  </div>
</div>`;
}

// ---------------- Footer ----------------
function footer() {
  const a = site.address;
  const leftProducts = products.slice(0, 7);
  return `<footer class="main-footer dark-section">
  <div class="container">
    <div class="row">
      <div class="col-xl-4">
        <div class="about-footer">
          <div class="footer-header">
            <div class="section-title">
              <h2>Let's build your next project together</h2>
            </div>
            <div class="footer-social-links">
              <ul>
                <li><a href="${whatsappLink(defaultWaMessage)}" target="_blank" rel="noopener" aria-label="WhatsApp" data-track="whatsapp_click" data-track-label="footer_icon">${fa('fa-brands fa-whatsapp')}</a></li>
                <li><a href="${telHref}" aria-label="Call" data-track="phone_click" data-track-label="footer_icon">${fa('fa-solid fa-phone')}</a></li>
                <li><a href="${mailHref}" aria-label="Email" data-track="email_click" data-track-label="footer_icon">${fa('fa-solid fa-envelope')}</a></li>
                <li><a href="${site.mapUrl}" target="_blank" rel="noopener" aria-label="Factory location on Google Maps">${fa('fa-solid fa-location-dot')}</a></li>
                ${site.social.linkedin ? `<li><a href="${site.social.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${fa('fa-brands fa-linkedin-in')}</a></li>` : ''}
                ${site.social.youtube ? `<li><a href="${site.social.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${fa('fa-brands fa-youtube')}</a></li>` : ''}
              </ul>
            </div>
          </div>
          <div class="footer-logo">
            ${logoWhite('alt="Empire Gratings — Empire Design &amp; Techno Fab Pvt Ltd" loading="lazy"').replace(' class="logo-on-dark"', '')}
            <p class="footer-cert">${fa('fa-solid fa-certificate')} ${esc(site.certificationText)}</p>
          </div>
        </div>
      </div>
      <div class="col-xl-8">
        <div class="footer-content-box">
          <div class="footer-newsletter-box">
            <div class="footer-newsletter-box-title">
              <h2>Request a call back</h2>
            </div>
            <div class="footer-newsletter-form">
              <form class="lead-form callback-form" data-form="callback" action="${site.form.endpoint}" method="post" data-endpoint="${site.form.endpoint}" data-email="${site.email.address}" novalidate>
                <input type="hidden" name="form_name" value="callback"><input type="hidden" name="page_url" value="">
                <div class="hp-field" aria-hidden="true"><label>Leave empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
                <div class="form-group field">
                  <label class="sr-only" for="cb-phone">Your mobile number</label>
                  <input type="tel" name="phone" class="form-control" id="cb-phone" placeholder="Your mobile number*" autocomplete="tel" inputmode="tel" required>
                  <button type="submit" class="newsletter-btn" aria-label="Request a call back"><img src="/assets/images/arrow-white.svg" alt=""></button>
                  <p class="field-error" id="cb-phone-error" hidden></p>
                </div>
                <div class="form-status" role="status" aria-live="polite" tabindex="-1"></div>
              </form>
            </div>
          </div>
          <div class="footer-links-box">
            <div class="footer-links footer-quick-links">
              <h2>Company</h2>
              <ul>
                <li><a href="/about/">About Us</a></li>
                <li><a href="/manufacturing/">Manufacturing</a></li>
                <li><a href="/manufacturing/quality-control/">Quality Control</a></li>
                <li><a href="/projects/">Projects & Clients</a></li>
                <li><a href="/gallery/">Factory Gallery</a></li>
                <li><a href="/resources/">Knowledge Center</a></li>
                <li><a href="/contact/">Contact Us</a></li>
              </ul>
            </div>
            <div class="footer-links footer-service-links">
              <h2>Products</h2>
              <ul>${leftProducts.map((p) => `<li><a href="/products/${p.slug}/">${esc(p.short)}</a></li>`).join('')}<li><a href="/products/">All products →</a></li></ul>
            </div>
            <div class="footer-links footer-contact-links">
              <h2>Contact Info</h2>
              <ul>
                <li><span>Sales:</span><a href="${telHref}" data-track="phone_click" data-track-label="footer">${esc(site.phone.display)}</a></li>
                <li><span>Office:</span><a href="tel:${site.phones[1].href}" data-track="phone_click" data-track-label="footer">${esc(site.phones[1].display)}</a></li>
                <li><span>E-mail:</span><a href="${mailHref}" data-track="email_click" data-track-label="footer">${esc(site.email.address)}</a></li>
                <li><span>Factory:</span><a class="footer-map-link" href="${site.mapUrl}" target="_blank" rel="noopener" data-track="map_click" data-track-label="footer" title="Open in Google Maps">${esc(a.street)}, ${esc(a.city)} – ${esc(a.postalCode)}, ${esc(a.state)}</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="col-xl-12">
        <div class="footer-copyright-text">
          <p>Copyright © ${year} ${esc(site.legalName)}. All Rights Reserved. · <a href="/privacy-policy/">Privacy</a> · <a href="/sitemap.xml">Sitemap</a></p>
          ${site.gstin || site.cin ? `<p class="footer-ids">${site.gstin ? `GSTIN: ${esc(site.gstin)}` : ''}${site.gstin && site.cin ? ' · ' : ''}${site.cin ? `CIN: ${esc(site.cin)}` : ''}</p>` : ''}
        </div>
      </div>
    </div>
  </div>
</footer>
<div class="mobile-bar" role="navigation" aria-label="Quick contact">
  <a href="${telHref}" data-track="phone_click" data-track-label="mobile_bar">${fa('fa-solid fa-phone')}<span>Call</span></a>
  <a href="${whatsappLink(defaultWaMessage)}" target="_blank" rel="noopener" class="mobile-bar-wa" data-track="whatsapp_click" data-track-label="mobile_bar">${fa('fa-brands fa-whatsapp')}<span>WhatsApp</span></a>
  <a href="/request-a-quote/" class="mobile-bar-quote" data-track="quote_cta" data-track-label="mobile_bar">${fa('fa-solid fa-file-invoice')}<span>Get Quote</span></a>
</div>
<a class="wa-float" href="${whatsappLink(defaultWaMessage)}" target="_blank" rel="noopener" aria-label="Chat with Empire Gratings on WhatsApp" data-track="whatsapp_click" data-track-label="float">${fa('fa-brands fa-whatsapp')}<span class="wa-float-label">Chat with us</span></a>`;
}

// ---------------- Page wrapper ----------------
export function page(pg) {
  return `${head(pg)}
<body data-page="${pg.key || ''}">
${site.gtmId ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${site.gtmId}" height="0" width="0" style="display:none;visibility:hidden" title="Google Tag Manager"></iframe></noscript>` : ''}
<div class="site-loader" aria-hidden="true"><div class="site-loader-inner"><span class="site-logo brand-logo brand-logo--loader">${brandMark('white')}</span><span class="site-loader-bar"><span></span></span><span class="site-loader-tag">Steel gratings · Made to drawing</span></div></div>
${header(pg.nav, pg.solidHeader)}
<main id="main" tabindex="-1">
${pg.body}
</main>
${footer()}
<dialog class="quote-modal" id="quote-modal" aria-labelledby="quote-modal-title">
  <button type="button" class="quote-modal-close" data-close-quote aria-label="Close">${fa('fa-solid fa-xmark')}</button>
  <div class="quote-modal-head">
    <p class="cfg-eyebrow">Request a quotation</p>
    <h2 id="quote-modal-title">Get a quote from Empire Gratings</h2>
    <p class="quote-modal-sub">Share your requirement — our sales team replies with questions or a quotation. Only name and mobile are required.</p>
    <p class="quote-modal-spec" hidden></p>
  </div>
  ${quickQuoteForm({ source: 'quote-popup', idp: 'qm', withUpload: true, withEmail: true, title: '', sub: '' })}
  <p class="quote-modal-alt">${fa('fa-brands fa-whatsapp')} Prefer WhatsApp? <a href="${whatsappLink(defaultWaMessage)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="quote_popup">Send your drawing on WhatsApp</a> · ${fa('fa-solid fa-phone')} <a href="${telHref}" data-track="phone_click" data-track-label="quote_popup">${esc(site.phone.display)}</a></p>
</dialog>
<script src="/assets/js/site.js?v=${ASSET_VERSION}" defer></script>
</body>
</html>
`;
}

// ---------------- Components (template markup) ----------------
export function sectionTitle({ sub = '', title, text = '', center = false, h = 'h2', id = '', anim = true }) {
  return `<div class="section-title${center ? ' section-title-center' : ''}">
  ${sub ? `<span class="section-sub-title wow fadeInUp">${esc(sub)}</span>` : ''}
  <${h}${id ? ` id="${id}"` : ''}${anim ? ' class="text-anime-style-3" data-cursor="-opaque"' : ''}>${title}</${h}>
  ${text ? `<p class="wow fadeInUp" data-wow-delay="0.2s">${text}</p>` : ''}
</div>`;
}

export function pageHeader({ title, crumbs, bg = 'production-bay-overhead-crane', sub = '', lead = '', actions = '' }) {
  return `<div class="page-header parallaxie" style="background-image:url('${imgSrc(bg, 1600)}')">
  <div class="container">
    <div class="page-header-box">
      <nav class="wow fadeInUp" aria-label="Breadcrumb">
        <ol class="breadcrumb">${crumbs.map((c, i) => (i === crumbs.length - 1 ? `<li class="breadcrumb-item active" aria-current="page">${esc(c.name)}</li>` : `<li class="breadcrumb-item"><a href="${c.href}">${esc(c.name)}</a></li>`)).join('')}</ol>
      </nav>
      ${sub ? `<span class="section-sub-title wow fadeInUp">${esc(sub)}</span>` : ''}
      <h1 class="text-anime-style-3" data-cursor="-opaque">${title}</h1>
      ${lead ? `<p class="page-header-lead wow fadeInUp" data-wow-delay="0.2s">${lead}</p>` : ''}
      ${actions ? `<div class="page-header-actions wow fadeInUp" data-wow-delay="0.3s">${actions}</div>` : ''}
    </div>
  </div>
</div>`;
}

export const btn = (label, href, { cls = '', track = 'quote_cta', label2 = 'section', target = '' } = {}) =>
  `<a href="${href}" class="btn-default ${cls}" data-track="${track}" data-track-label="${label2}"${target ? ` target="${target}" rel="noopener"` : ''}>${label}</a>`;
export const btnQuote = (label = 'Get A Quote', trackLabel = 'section', cls = '', href = '/request-a-quote/') => btn(label, href, { cls, label2: trackLabel });
export const BROCHURE = '/assets/downloads/Empire-Gratings-Company-Profile.pdf';
export const btnBrochure = (trackLabel = 'section', cls = '', label = 'Download Brochure') =>
  `<a href="${BROCHURE}" class="btn-default btn-brochure ${cls}" download data-track="file_download" data-track-label="brochure_${trackLabel}">${fa('fa-solid fa-file-arrow-down')} ${label} <span class="btn-meta">PDF</span></a>`;
export const btnWa = (label = 'WhatsApp Us', msg = defaultWaMessage, trackLabel = 'section', cls = '') =>
  `<a href="${whatsappLink(msg)}" class="btn-default btn-wa ${cls}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="${trackLabel}">${fa('fa-brands fa-whatsapp')} ${label}</a>`;

export function contactBox({ label = 'Call Our Sales Team' } = {}) {
  return `<div class="about-us-contact-box">
  <div class="icon-box"><img src="/assets/images/icon-headphone-white.svg" alt=""></div>
  <div class="about-us-conatct-content"><p>${esc(label)}</p><h3><a href="${telHref}" data-track="phone_click" data-track-label="contact_box">${esc(site.phone.display)}</a></h3></div>
</div>`;
}

export function footerText(html, { cls = '' } = {}) {
  return `<div class="section-footer-text section-satisfy-img wow fadeInUp ${cls}" data-wow-delay="0.2s">
  <div class="satisfy-client-images"><div class="satisfy-client-image add-more"><img src="/assets/images/icon-phone-white.svg" alt=""></div></div>
  <p>${html}</p>
</div>`;
}

export function productSlide(p, { h = 'h3' } = {}) {
  const cat = categories.find((c) => c.id === p.category);
  const points = (p.features || []).slice(0, 2).map(([t]) => t);
  return `<article class="product-card">
  <a class="product-card-media" href="/products/${p.slug}/" data-cursor-text="View" tabindex="-1" aria-hidden="true">
    ${img(p.img, { sizes: '(min-width: 1200px) 410px, (min-width: 768px) 50vw, 100vw', max: 1000, alt: '' })}
    <span class="product-card-cat">${fa(cat.icon)} ${esc(cat.name)}</span>
    ${p.imgNote ? `<span class="img-note">${esc(p.imgNote)}</span>` : ''}
  </a>
  <div class="product-card-body">
    <${h} class="product-card-title"><a href="/products/${p.slug}/">${esc(p.short)}</a></${h}>
    <p class="product-card-text">${esc(p.card)}</p>
    ${points.length ? `<ul class="product-card-points">${points.map((t) => `<li>${fa('fa-solid fa-circle-check')} ${esc(t)}</li>`).join('')}</ul>` : ''}
    <div class="product-card-foot">
      <a class="product-card-link" href="/products/${p.slug}/">View details ${fa('fa-solid fa-arrow-right')}</a>
      <a class="product-card-quote" href="/request-a-quote/?product=${p.slug}" data-track="quote_cta" data-track-label="product_card">Get quote</a>
    </div>
  </div>
</article>`;
}

export function industryCard(i, delay = 0) {
  return `<a class="industry-card wow fadeInUp" data-wow-delay="${delay}s" href="/industries/${i.slug}/">
  <span class="industry-card-icon">${fa(i.icon)}</span>
  <span class="industry-card-name">${esc(i.name)}</span>
  <span class="industry-card-arrow">${fa('fa-solid fa-arrow-right')}</span>
</a>`;
}

export function faqAccordion(faqs, id = 'accordion', { open = 0 } = {}) {
  return `<div class="faq-accordion" id="${id}">${faqs
    .map(([q, a], i) => {
      const n = String(i + 1).padStart(2, '0');
      const shown = i === open;
      return `<div class="accordion-item wow fadeInUp" data-wow-delay="${Math.min(i, 5) * 0.1}s">
  <h3 class="accordion-header" id="${id}-h${i}">
    <button class="accordion-button${shown ? '' : ' collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#${id}-c${i}" aria-expanded="${shown}" aria-controls="${id}-c${i}">${n}. ${esc(q)}</button>
  </h3>
  <div id="${id}-c${i}" class="accordion-collapse collapse${shown ? ' show' : ''}" role="region" aria-labelledby="${id}-h${i}" data-bs-parent="#${id}">
    <div class="accordion-body"><p>${esc(a)}</p></div>
  </div>
</div>`;
    })
    .join('')}</div>`;
}

export const checkUl = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join('')}</ul>`;

// ---------------- Forms ----------------
function productOptions(selected = '', required = false) {
  return `<option value="">${required ? 'Select a product *' : 'Select a product'}</option>${categories
    .map((c) => `<optgroup label="${esc(c.name)}">${products.filter((p) => p.category === c.id).map((p) => `<option value="${esc(p.name)}" data-slug="${p.slug}"${p.slug === selected ? ' selected' : ''}>${esc(p.short)}</option>`).join('')}</optgroup>`)
    .join('')}<option value="Multiple / not sure">Multiple products / not sure</option>`;
}
const field = (id, label, input, { col = 'col-md-6', required = false, hint = '' } = {}) =>
  `<div class="form-group ${col} mb-4 field">
  <label class="form-label" for="${id}">${label}${required ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label>
  ${input}
  ${hint ? `<p class="field-hint" id="${id}-hint">${hint}</p>` : ''}
  <p class="field-error" id="${id}-error" hidden></p>
</div>`;

function formOpen(name, source, multipart = false) {
  return `<form class="lead-form" data-form="${name}" action="${site.form.endpoint}" method="post"${multipart ? ' enctype="multipart/form-data"' : ''} data-endpoint="${esc(site.form.endpoint)}" data-email="${esc(site.email.address)}" data-max-mb="${site.form.maxUploadMB}" novalidate>
  <input type="hidden" name="form_name" value="${name}"><input type="hidden" name="form_source" value="${esc(source)}"><input type="hidden" name="page_url" value="">
  <div class="hp-field" aria-hidden="true"><label>Leave this field empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></div>`;
}
const responseNote = () => (site.responseTime ? `Our sales team typically responds ${esc(site.responseTime)}.` : 'Our sales team reviews every enquiry and responds with questions or a quotation.');
const submitCol = (label, note = true) => `<div class="col-md-12">
    <button type="submit" class="btn-default btn-submit"><span class="btn-label">${label}</span></button>
    ${note ? `<p class="form-note">${fa('fa-solid fa-lock')} ${responseNote()} Your details are used only to respond. <a href="/privacy-policy/">Privacy</a></p>` : ''}
    <div class="form-status" role="status" aria-live="polite" tabindex="-1"></div>
  </div>`;
// closes the open .row and the form
function formClose(label, { note = true } = {}) {
  return `${submitCol(label, note)}
</div>
</form>`;
}
const upload = (id) => `<div class="form-group col-md-12 mb-4 field field--file">
  <span class="form-label" id="${id}-label">Attach drawing / BOQ <span class="opt">(optional)</span></span>
  <label class="dropzone" for="${id}">
    ${fa('fa-solid fa-cloud-arrow-up')}
    <span class="dropzone-text"><strong>Choose files</strong> or drag them here<br><small>PDF, DWG, DXF, JPG, PNG, XLSX · up to ${site.form.maxUploadMB} MB</small></span>
    <input id="${id}" name="attachments[]" type="file" multiple accept=".pdf,.dwg,.dxf,.jpg,.jpeg,.png,.xls,.xlsx,.doc,.docx" aria-describedby="${id}-label ${id}-list">
  </label>
  <ul class="file-list" id="${id}-list" aria-live="polite"></ul>
  <p class="field-error" id="${id}-error" hidden></p>
</div>`;

export function quickQuoteForm({ source = 'hero', idp = 'hq', product = '', withUpload = false, withEmail = false, title = 'Get a quotation', sub = '' } = {}) {
  return `<div class="quote-card">
  ${title ? `<div class="quote-card-head"><p class="quote-card-title">${title}</p>${sub ? `<p class="quote-card-sub">${sub}</p>` : ''}</div>` : ''}
  <div class="contact-form">
  ${formOpen('quick-quote', source, withUpload)}
  <div class="row">
    ${field(`${idp}-name`, 'Your name', `<input id="${idp}-name" name="name" type="text" class="form-control" autocomplete="name" required aria-describedby="${idp}-name-error">`, { required: true })}
    ${field(`${idp}-phone`, 'Mobile / WhatsApp', `<input id="${idp}-phone" name="phone" type="tel" class="form-control" inputmode="tel" autocomplete="tel" required aria-describedby="${idp}-phone-error" placeholder="+91">`, { required: true })}
    ${withEmail ? field(`${idp}-email`, 'Email', `<input id="${idp}-email" name="email" type="email" class="form-control" autocomplete="email" aria-describedby="${idp}-email-error">`, { col: 'col-md-12' }) : ''}
    ${field(`${idp}-product`, 'Product', `<select id="${idp}-product" name="product" class="form-control form-select">${productOptions(product)}</select>`, { col: 'col-md-12' })}
    ${field(`${idp}-msg`, 'Requirement', `<textarea id="${idp}-msg" name="message" class="form-control" rows="3" placeholder="Size, quantity, material, finish…"></textarea>`, { col: 'col-md-12' })}
    ${withUpload ? upload(`${idp}-file`) : ''}
  ${formClose('Request Quotation')}
  </div>
</div>`;
}

export function rfqForm({ source = 'rfq-page', idp = 'rfq', product = '' } = {}) {
  return `<div class="contact-form">
${formOpen('rfq', source, true)}
<fieldset class="form-step"><legend><span class="step-num">1</span> Your details</legend>
<div class="row">
  ${field(`${idp}-name`, 'Full name', `<input id="${idp}-name" name="name" type="text" class="form-control" autocomplete="name" required aria-describedby="${idp}-name-error">`, { required: true })}
  ${field(`${idp}-company`, 'Company', `<input id="${idp}-company" name="company" type="text" class="form-control" autocomplete="organization" required aria-describedby="${idp}-company-error">`, { required: true })}
  ${field(`${idp}-email`, 'Work email', `<input id="${idp}-email" name="email" type="email" class="form-control" autocomplete="email" required aria-describedby="${idp}-email-error">`, { required: true })}
  ${field(`${idp}-phone`, 'Mobile / WhatsApp', `<input id="${idp}-phone" name="phone" type="tel" class="form-control" inputmode="tel" autocomplete="tel" required aria-describedby="${idp}-phone-error" placeholder="+91">`, { required: true })}
</div></fieldset>
<fieldset class="form-step"><legend><span class="step-num">2</span> Your requirement</legend>
<div class="row">
  ${field(`${idp}-product`, 'Product', `<select id="${idp}-product" name="product" class="form-control form-select" required aria-describedby="${idp}-product-error">${productOptions(product, true)}</select>`, { required: true })}
  ${field(`${idp}-qty`, 'Quantity', `<input id="${idp}-qty" name="quantity" type="text" class="form-control" aria-describedby="${idp}-qty-hint" placeholder="e.g. 120 sq.m, 40 nos, 5 MT">`, { hint: 'Area, number of panels or tonnage — approximate is fine.' })}
  ${field(`${idp}-msg`, 'Requirement details', `<textarea id="${idp}-msg" name="message" class="form-control" rows="5" required aria-describedby="${idp}-msg-hint ${idp}-msg-error" placeholder="Panel sizes, bearing bar size & pitch or load, finish, application…"></textarea>`, { col: 'col-md-12', required: true, hint: 'Not sure of the specification? Describe the application — our team will help.' })}
  ${upload(`${idp}-file`)}
  <div class="col-md-12 mb-4"><details class="more-fields"><summary>${fa('fa-solid fa-sliders')} Add technical details <span class="opt">(optional — helps us quote faster)</span></summary>
  <div class="row">
    ${field(`${idp}-material`, 'Material', `<select id="${idp}-material" name="material" class="form-control form-select"><option value="">Select</option><option>Mild steel (MS)</option><option>Stainless steel (SS)</option><option>Not sure</option></select>`)}
    ${field(`${idp}-finish`, 'Finish', `<select id="${idp}-finish" name="finish" class="form-control form-select"><option value="">Select</option><option>Hot-dip galvanized</option><option>Painted</option><option>Self colour</option><option>Electro-polished (SS)</option><option>Not sure</option></select>`)}
    ${field(`${idp}-surface`, 'Surface', `<select id="${idp}-surface" name="surface" class="form-control form-select"><option value="">Select</option><option>Plain</option><option>Serrated</option><option>Not sure</option></select>`)}
    ${field(`${idp}-industry`, 'Industry', `<select id="${idp}-industry" name="industry" class="form-control form-select"><option value="">Select</option>${industries.map((i) => `<option>${esc(i.name)}</option>`).join('')}<option>Other</option></select>`)}
    ${field(`${idp}-load`, 'Load requirement', `<input id="${idp}-load" name="load_requirement" type="text" class="form-control" placeholder="e.g. pedestrian, forklift, wheel load">`)}
    ${field(`${idp}-location`, 'Delivery location', `<input id="${idp}-location" name="delivery_location" type="text" class="form-control" autocomplete="address-level2" placeholder="City, State">`)}
    ${field(`${idp}-date`, 'Required by', `<input id="${idp}-date" name="required_by" type="date" class="form-control">`)}
  </div></details></div>
</div></fieldset>
<div class="row">${submitCol('Send RFQ')}</div>
</form>
</div>`;
}

export function contactForm({ source = 'contact-page', idp = 'cf', submit = 'Send Message', name = 'contact', message = true } = {}) {
  return `<div class="contact-form">
${formOpen(name, source)}
<div class="row">
  ${field(`${idp}-name`, 'Full name', `<input id="${idp}-name" name="name" type="text" class="form-control" autocomplete="name" required aria-describedby="${idp}-name-error">`, { required: true })}
  ${field(`${idp}-company`, 'Company', `<input id="${idp}-company" name="company" type="text" class="form-control" autocomplete="organization">`)}
  ${field(`${idp}-email`, 'Email', `<input id="${idp}-email" name="email" type="email" class="form-control" autocomplete="email" required aria-describedby="${idp}-email-error">`, { required: true })}
  ${field(`${idp}-phone`, 'Mobile / WhatsApp', `<input id="${idp}-phone" name="phone" type="tel" class="form-control" inputmode="tel" autocomplete="tel" required aria-describedby="${idp}-phone-error" placeholder="+91">`, { required: true })}
  ${message ? field(`${idp}-msg`, name === 'contact' ? 'Message' : 'What do you need?', `<textarea id="${idp}-msg" name="message" class="form-control" rows="5"${name === 'contact' ? ' required' : ''} aria-describedby="${idp}-msg-error"></textarea>`, { col: 'col-md-12', required: name === 'contact' }) : ''}
${formClose(submit)}
</div>`;
}

// ---------------- CTA section (end of most pages) ----------------
export function ctaSection({ title = 'Send your drawing. Get a quotation.', product = '', source = 'cta-section' } = {}) {
  return `<section class="cta-quote dark-section" aria-labelledby="cta-quote-title">
  <div class="container">
    <div class="row align-items-center">
      <div class="col-xl-6">
        <div class="cta-quote-content">
          ${sectionTitle({ sub: 'Request a quotation', title, id: 'cta-quote-title', text: 'Share a drawing, BOQ or just the sizes and quantity. Our team reviews every enquiry and responds with questions or a quotation — for any order quantity.' })}
          <ul class="cta-contact-list wow fadeInUp" data-wow-delay="0.3s">
            <li><span class="icon-box">${fa('fa-solid fa-phone')}</span><span><small>Call sales</small><a href="${telHref}" data-track="phone_click" data-track-label="cta_section">${esc(site.phone.display)}</a></span></li>
            <li><span class="icon-box icon-box--wa">${fa('fa-brands fa-whatsapp')}</span><span><small>WhatsApp drawings</small><a href="${whatsappLink(product ? productWaMessage(product) : defaultWaMessage)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="cta_section">Chat on WhatsApp</a></span></li>
            <li><span class="icon-box">${fa('fa-solid fa-envelope')}</span><span><small>Email RFQs</small><a href="${mailHref}" data-track="email_click" data-track-label="cta_section">${esc(site.email.address)}</a></span></li>
          </ul>
          <ul class="cta-proof wow fadeInUp" data-wow-delay="0.4s">
            <li>${fa('fa-solid fa-certificate')} ${esc(site.certificationText)}</li>
            <li>${fa('fa-solid fa-boxes-stacked')} Any order quantity</li>
            <li>${fa('fa-solid fa-compass-drafting')} Made to drawing</li>
          </ul>
          <div class="cta-brochure wow fadeInUp" data-wow-delay="0.5s">${btnBrochure('cta_section', 'btn-ghost')}</div>
        </div>
      </div>
      <div class="col-xl-6">
        ${quickQuoteForm({ source, idp: 'cta', product, withUpload: true, withEmail: true, title: 'Quick quote request', sub: 'Takes under a minute — only name and mobile are required.' })}
      </div>
    </div>
  </div>
</section>`;
}

export { site, whatsappLink, defaultWaMessage, productWaMessage, yearsSince, media };
