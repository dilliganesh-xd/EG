// ---------------------------------------------------------------------------
// Empire Gratings — static site build (zero npm dependencies, Node 18+).
//   node build.mjs  → dist/  (upload the contents of dist/ to the web root)
// Uses the Axiron template's CSS/JS (bundled) + Empire brand layer.
// ---------------------------------------------------------------------------
import { mkdirSync, writeFileSync, readFileSync, cpSync, rmSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

import { site } from './src/data/site.mjs';
import { weightChart, weightPitches } from './src/data/weights.mjs';
import { products, standardSizes as S } from './src/data/products.mjs';
import { industries } from './src/data/industries.mjs';
import { clients } from './src/data/clients.mjs';
import { articles, faqs, glossary, locations, machinery } from './src/data/content.mjs';
import { page, setAssetVersion } from './src/lib/layout.mjs';
import home from './src/pages/home.mjs';
import { productsHub, productDetail } from './src/pages/products.mjs';
import { industriesHub, industryDetail } from './src/pages/industries.mjs';
import { manufacturingHub, qualityPage, galvanizingPage, packagingPage, galleryPage } from './src/pages/manufacturing.mjs';
import { resourcesHub, articlePage, faqsPage, downloadsPage, calculatorPage, glossaryPage } from './src/pages/resources.mjs';
import { brochureHtml } from './src/pages/brochure.mjs';
import { aboutPage, contactPage, quotePage, projectsPage, locationPage, companyProfilePage, thankYouPage, privacyPage, notFoundPage } from './src/pages/company.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const SRC = join(ROOT, 'src');
const V = join(SRC, 'vendor');
const DIST = join(ROOT, 'dist');

// ---- clean dist (empty it; Windows locks folders in use) ----
mkdirSync(DIST, { recursive: true });
for (const f of readdirSync(DIST)) rmSync(join(DIST, f), { recursive: true, force: true });

// ---- copy assets ----
const copy = (from, to) => cpSync(from, join(DIST, to), { recursive: true });
copy(join(SRC, 'assets/img'), 'assets/img');
copy(join(V, 'images'), 'assets/images');
copy(join(V, 'fonts'), 'assets/fonts');
copy(join(V, 'webfonts'), 'assets/webfonts');
mkdirSync(join(DIST, 'assets/video'), { recursive: true });
for (const f of ['hero-1280.mp4', 'hero-640.mp4', 'hero-poster.jpg']) cpSync(join(ROOT, '_source/video', f), join(DIST, 'assets/video', f));
cpSync(join(SRC, 'static'), DIST, { recursive: true });
if (existsSync(join(SRC, 'assets/downloads'))) copy(join(SRC, 'assets/downloads'), 'assets/downloads');

// ---- CSS bundle: template CSS (unchanged) + brand layer ----
const cssFiles = ['bootstrap.min.css', 'slicknav.min.css', 'swiper-bundle.min.css', 'all.min.css', 'animate.css', 'magnific-popup.css', 'mousecursor.css', 'custom.css'].map((f) => join(V, 'css', f));
cssFiles.push(join(SRC, 'assets/css/empire.css'));
const minifyCss = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,])\s*/g, '$1').replace(/;}/g, '}').trim();
const css = cssFiles
  .map((f) => minifyCss(readFileSync(f, 'utf8')))
  .join('\n')
  // the template ships only the solid + brands icon fonts: drop @font-face rules for files that don't exist
  .replace(/@font-face\{[^}]*(fa-regular-400|fa-v4compatibility)[^}]*\}/g, '');
mkdirSync(join(DIST, 'assets/css'), { recursive: true });
writeFileSync(join(DIST, 'assets/css/site.css'), css);

// ---- JS bundle: template plugins in template order + function.js + empire.js ----
const jsOrder = ['jquery-3.7.1.min.js', 'bootstrap.min.js', 'jquery.slicknav.js', 'swiper-bundle.min.js', 'jquery.waypoints.min.js', 'jquery.counterup.min.js', 'jquery.magnific-popup.min.js', 'SmoothScroll.js', 'parallaxie.js', 'gsap.min.js', 'magiccursor.js', 'SplitText.min.js', 'ScrollTrigger.min.js', 'wow.min.js', 'function.js'];
const js = jsOrder
  .map((f) => {
    let code = readFileSync(join(V, 'js', f), 'utf8');
    if (f === 'SmoothScroll.js') code = `if(!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)){\n${code}\n}`;
    // cosmetic template scripts must never stop empire.js (header, menus, forms, tracking) from running
    if (f === 'magiccursor.js' || f === 'function.js') code = `try {\n${code}\n} catch (e) { console.error('[${f}]', e); }`;
    return `/* ${f} */\n${code}`;
  })
  .concat(readFileSync(join(SRC, 'assets/js/empire.js'), 'utf8'))
  .join('\n;\n');
mkdirSync(join(DIST, 'assets/js'), { recursive: true });
writeFileSync(join(DIST, 'assets/js/site.js'), js);
setAssetVersion(createHash('md5').update(css + js).digest('hex').slice(0, 8));

// ---- pages ----
const pages = [
  home(), productsHub(), ...products.map(productDetail),
  industriesHub(), ...industries.map(industryDetail),
  manufacturingHub(), qualityPage(), galvanizingPage(), packagingPage(), galleryPage(),
  resourcesHub(), ...articles.map(articlePage), faqsPage(), downloadsPage(), calculatorPage(), glossaryPage(),
  aboutPage(), companyProfilePage(), contactPage(), quotePage(), projectsPage(), ...locations.map(locationPage),
  thankYouPage(), privacyPage(), notFoundPage(),
];

const outPath = (pg) => (pg.out ? join(DIST, pg.out) : join(DIST, pg.path, 'index.html'));
const warnings = [];
const titles = new Map();
for (const pg of pages) {
  const html = page(pg);
  mkdirSync(dirname(outPath(pg)), { recursive: true });
  writeFileSync(outPath(pg), html);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) warnings.push(`${pg.path}: ${h1s} <h1>`);
  if (pg.title.length > 70) warnings.push(`${pg.path}: title ${pg.title.length} chars`);
  if (pg.description.length > 170) warnings.push(`${pg.path}: description ${pg.description.length} chars`);
  if (titles.has(pg.title)) warnings.push(`${pg.path}: duplicate title with ${titles.get(pg.title)}`);
  titles.set(pg.title, pg.path);
  const noAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/g) || []).length;
  if (noAlt) warnings.push(`${pg.path}: ${noAlt} <img> without alt`);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dup.length) warnings.push(`${pg.path}: duplicate ids ${[...new Set(dup)].slice(0, 5).join(', ')}`);
}

// ---- print brochure (rendered to PDF by tools/make-pdf.ps1) ----
if (process.argv.includes('--print')) {
  mkdirSync(join(DIST, '_print'), { recursive: true });
  writeFileSync(join(DIST, '_print/company-profile.html'), brochureHtml());
  if (existsSync(join(ROOT, '_source/print'))) cpSync(join(ROOT, '_source/print'), join(DIST, '_print/img'), { recursive: true });
  console.log('✔ print brochure written to dist/_print/ (for tools/make-pdf.ps1)');
}

// ---- sitemap (with images) ----
const today = new Date().toISOString().slice(0, 10);
const indexable = pages.filter((p) => !p.noindex);
const xmlEsc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${indexable.map((p) => {
  const html = readFileSync(outPath(p), 'utf8');
  const imgs = [...new Set([...html.matchAll(/<img src="(\/assets\/img\/[^"]+\.webp)"[^>]*alt="([^"]*)"/g)].map((m) => `${m[1]}|${m[2]}`))].slice(0, 8);
  const pr = p.path === '/' ? '1.0' : p.path.startsWith('/products/') ? '0.9' : p.path.startsWith('/industries/') || p.path.startsWith('/resources/') ? '0.7' : '0.8';
  return `  <url><loc>${site.url}${p.path}</loc><lastmod>${today}</lastmod><priority>${pr}</priority>${imgs.map((x) => { const [src, alt] = x.split('|'); return `<image:image><image:loc>${site.url}${src}</image:loc>${alt ? `<image:title>${xmlEsc(alt)}</image:title>` : ''}</image:image>`; }).join('')}</url>`;
}).join('\n')}
</urlset>
`);

// ---- robots.txt (search + AI crawlers explicitly welcome) ----
const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'GoogleOther', 'Bingbot', 'Applebot', 'Applebot-Extended', 'CCBot', 'Meta-ExternalAgent', 'DuckAssistBot', 'YouBot', 'cohere-ai', 'Amazonbot'];
writeFileSync(join(DIST, 'robots.txt'), `# Empire Gratings — ${site.url}
User-agent: *
Allow: /
Disallow: /thank-you/
Disallow: /enquiry.php
Disallow: /_print/

${aiBots.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${site.url}/sitemap.xml
# LLM-friendly summaries: ${site.url}/llms.txt  ·  ${site.url}/llms-full.txt
`);

// ---- llms.txt + llms-full.txt (llmstxt.org format) ----
const A = site.address;
const fullAddr = `${A.street}, ${A.city} – ${A.postalCode}, ${A.district} District, ${A.state}, India`;
const llms = `# Empire Gratings

> Empire Gratings (${site.legalName}) is an ${site.certificationText} steel grating manufacturer at Gummidipoondi, near Chennai, Tamil Nadu, India, with engineering and fabrication experience since ${site.since}. It manufactures electroforged, manual welded, press-locked, heavy-duty, hot-dip galvanized, mild steel and stainless steel gratings, trench and drain covers, cut-out gratings, stair treads, grating clamps, handrails, industrial platforms and structural steel, and offers CNC plasma cutting and fabrication services. Monthly capacity is ${site.facility.monthlyCapacity}; any order quantity is accepted.

Key facts:
- Factory: ${fullAddr}
- Phone / WhatsApp: ${site.phone.display} · Email: ${site.email.address}
- Standard electroforged sizes: bearing bars ${S.bearingBars.join(', ')} mm; cross bars ${S.crossBars.join(' or ')}; panels up to ${S.maxPanel}; plain or serrated
- Finishes: ${S.finishes.join(', ')}; hot-dip galvanizing in accordance with IS 4759; mild steel IS 2062 E250 Grade A
- Clients (as published by the company): ${clients.join(', ')}
- Dispatch across India by truck or container; export enquiries welcome

## Company
- [Company profile — all facts](${site.url}/company-profile/): legal name, certifications, capacity, facility, products, sizes, clients, contacts
- [About](${site.url}/about/): history since ${site.since}, mission, vision, leadership
- [Manufacturing facility & machinery](${site.url}/manufacturing/)
- [Quality control](${site.url}/manufacturing/quality-control/)
- [Contact](${site.url}/contact/) · [Request a quote](${site.url}/request-a-quote/)

## Products
${products.map((p) => `- [${p.name}](${site.url}/products/${p.slug}/): ${p.card}`).join('\n')}

## Industries
${industries.map((i) => `- [${i.name}](${site.url}/industries/${i.slug}/)`).join('\n')}

## Guides & tools
${articles.map((a) => `- [${a.title}](${site.url}/resources/${a.slug}/): ${a.excerpt}`).join('\n')}
- [Grating weight calculator](${site.url}/resources/grating-weight-calculator/)
- [Grating glossary](${site.url}/resources/grating-glossary/)
- [FAQs](${site.url}/resources/faqs/)

## Optional
- [Full knowledge base (plain text)](${site.url}/llms-full.txt)
`;
writeFileSync(join(DIST, 'llms.txt'), llms);

const stripHtml = (h) => h.replace(/<(h2)[^>]*>/g, '\n### ').replace(/<li>/g, '\n- ').replace(/<tr>/g, '\n').replace(/<\/t[hd]>/g, ' | ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/\n{3,}/g, '\n\n').trim();
const full = `${llms}

---

# Empire Gratings — full knowledge base

## Company facts
- Brand: ${site.brand}
- Legal name: ${site.legalName} (also: ${site.alternateNames.join(', ')})
- Experience: since ${site.since} (engineering design, heavy & mild fabrication; now steel gratings, steel trading and galvanizing)
- GSTIN: ${site.gstin} · CIN: ${site.cin}
- Certifications: ${site.certifications.join(', ')}
- Leadership: ${site.leadership.map((l) => `${l.name}, ${l.role}`).join('; ')}
- Facility: ${site.facility.openLand} site, ${site.facility.shed} production shed, ${site.facility.office} office, ${site.facility.near}
- Capacity: ${site.facility.monthlyCapacity} per month (${site.facility.annualCapacity} per year)
- Machinery: ${machinery.map((m) => `${m.name} (${m.use})`).join('; ')}
- Phones: ${site.phones.map((p) => `${p.display} (${p.label})`).join('; ')}
- Emails: ${site.emails.map((e) => `${e.address} (${e.label})`).join('; ')}
- Address: ${fullAddr}
- Website: ${site.url}

## Products in detail
${products.map((p) => `### ${p.name}
URL: ${site.url}/products/${p.slug}/
${p.intro.join(' ')}
Manufacturing: ${p.process}
Specifications: ${p.specs.map(([k, v]) => `${k}: ${v}`).join('; ')}
Applications: ${p.applications.join(', ')}
${(p.faqs || []).map(([q, a]) => `Q: ${q}\nA: ${a}`).join('\n')}`).join('\n\n')}

## Industries served
${industries.map((i) => `### ${i.name}\n${i.intro}\nTypical uses: ${i.uses.join(', ')}.`).join('\n\n')}

## Frequently asked questions
${faqs.map(([q, a]) => `Q: ${q}\nA: ${a}`).join('\n\n')}

## Glossary
${glossary.map(([t, d]) => `- ${t}: ${d}`).join('\n')}

## Guides
${articles.map((a) => `### ${a.title}\n${stripHtml(a.body)}`).join('\n\n')}
`;
const weightRows = weightChart.map(([f, r, v]) => `| ${f} | ${r} mm | ${v.map((x) => x.toFixed(2)).join(' | ')} |`).join('\n');
const weightTxt = `
## Grating weight chart (kg per m², mild steel, uncoated)

Columns = bearing-bar pitch × cross-bar pitch (mm). Galvanizing adds 610 g or 910 g per sq.m.

| Flat | Rod | ${weightPitches.join(' | ')} |
|---|---|${weightPitches.map(() => '---').join('|')}|
${weightRows}
`;
writeFileSync(join(DIST, 'llms-full.txt'), full + weightTxt);

// ---- web manifest ----
writeFileSync(join(DIST, 'site.webmanifest'), JSON.stringify({ name: site.brand, short_name: 'Empire Gratings', start_url: '/', icons: [{ src: '/assets/img/favicon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/img/logo-mark.png', sizes: '512x512', type: 'image/png' }], theme_color: '#172A46', background_color: '#FFFFFF', display: 'browser' }, null, 2));

// ---- Content Security Policy (sent by .htaccess). Allows only this site + Google Tag Manager/Analytics/Ads,
// Google Fonts and the Google Maps embed. If a new third-party tool is added in GTM, add its domain here. ----
const G = 'https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.doubleclick.net https://*.googleadservices.com https://*.google.com https://*.google.co.in https://*.gstatic.com';
export const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${G}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  `img-src 'self' data: blob: ${G}`,
  `connect-src 'self' ${G}`,
  "frame-src https://www.google.com https://maps.google.com https://www.googletagmanager.com https://td.doubleclick.net",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "frame-ancestors 'self'",
  'upgrade-insecure-requests',
].join('; ');
if (process.argv.includes('--csp-test')) writeFileSync(join(DIST, '_csp.txt'), CSP);

// ---- .htaccess: 301s from the old empiregratings.com URLs + caching ----
const legacy = [...products.filter((p) => p.legacy).map((p) => [p.legacy, `/products/${p.slug}/`]), ['/index.html', '/'], ['/about-us.html', '/about/'], ['/contact-us.html', '/contact/'], ['/gallery.html', '/gallery/'], ['/career.html', '/about/']];
writeFileSync(join(DIST, '.htaccess'), `# Empire Gratings — Apache / Hostinger
ErrorDocument 404 /404.html
ErrorDocument 403 /404.html
Options -Indexes -MultiViews
DirectoryIndex index.html
ServerSignature Off

# ---- Security: only enquiry.php may run as PHP; hide dotfiles, backups and source files ----
<FilesMatch "\\.(php\\d?|phtml|phar|inc|sql|sh|bak|old|orig|swp|log|ini|env|md|yml|yaml|lock|dist|zip|tar|gz|7z|rar)$">
  Require all denied
</FilesMatch>
<Files "enquiry.php">
  Require all granted
</Files>

<IfModule mod_rewrite.c>
RewriteEngine On
# Force HTTPS and the canonical host (no www)
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} ^www\\. [NC]
RewriteRule ^ https://empiregratings.com%{REQUEST_URI} [L,R=301]

# Only normal web methods
RewriteCond %{REQUEST_METHOD} !^(GET|HEAD|POST)$ [NC]
RewriteRule ^ - [F]
# Hidden files (.git, .env, .htpasswd …) except Let's Encrypt validation
RewriteRule (^|/)\\.(?!well-known/) - [F]
# Common attack / probe paths (this is not a WordPress or PHP-app site)
RewriteRule ^(wp-admin|wp-login\\.php|wp-content|wp-includes|xmlrpc\\.php|phpmyadmin|pma|cgi-bin|vendor/phpunit|\\.env|\\.git|config\\.php|admin\\.php|shell|backup) - [F,NC]
# Query-string attacks (SQL injection, file inclusion, script injection)
RewriteCond %{QUERY_STRING} (union.*select|concat\\(|base64_|<script|%3Cscript|\\.\\./|etc/passwd|proc/self|GLOBALS\\[|_REQUEST\\[) [NC]
RewriteRule ^ - [F]
# Known vulnerability scanners and abusive scrapers (search engines and AI crawlers stay allowed)
RewriteCond %{HTTP_USER_AGENT} (sqlmap|nikto|acunetix|nessus|masscan|zgrab|nmap|wpscan|dirbuster|gobuster|ffuf|nuclei|havij|netsparker|jorgee|python-urllib|libwww-perl|MJ12bot|DotBot|BLEXBot|PetalBot|SemrushBot|AhrefsBot|MegaIndex|serpstatbot|DataForSeoBot) [NC]
RewriteRule ^ - [F]
# The enquiry handler accepts only POST
RewriteCond %{REQUEST_METHOD} !^POST$
RewriteRule ^enquiry\\.php$ - [F]
</IfModule>

# 301 redirects from the previous website (keep rankings)
${legacy.map(([from, to]) => `Redirect 301 ${from} ${to}`).join('\n')}

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml application/json text/xml application/xml text/plain
</IfModule>
<IfModule mod_headers.c>
  <FilesMatch "\\.(css|js|webp|jpg|jpeg|png|svg|ico|woff2|woff|mp4)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(html|xml|txt)$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()"
  Header always set Cross-Origin-Opener-Policy "same-origin-allow-popups"
  Header always set Content-Security-Policy "${CSP}"
  Header always unset X-Powered-By
  Header unset X-Powered-By"
</IfModule>
<IfModule mod_mime.c>
  AddType video/mp4 .mp4
  AddType image/webp .webp
  AddType text/plain .txt
</IfModule>
`);

// ---- internal link + asset check ----
const built = new Set(pages.map((p) => p.path));
const broken = new Set();
for (const pg of pages) {
  const html = readFileSync(outPath(pg), 'utf8');
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
    if (/\.[a-z0-9]{2,12}$/i.test(href) || href.startsWith('/assets/')) { if (!existsSync(join(DIST, href))) broken.add(`${pg.path} → ${href}`); continue; }
    if (!built.has(href)) broken.add(`${pg.path} → ${href}`);
  }
  for (const [, src] of html.matchAll(/(?:src|data-mobile|data-desktop|poster)="(\/[^"?]+)/g)) if (!existsSync(join(DIST, src))) broken.add(`${pg.path} → ${src} (missing)`);
  for (const [, set] of html.matchAll(/srcset="([^"]+)"/g)) for (const part of set.split(',')) { const u = part.trim().split(' ')[0].split('?')[0]; if (u.startsWith('/') && !existsSync(join(DIST, u))) broken.add(`${pg.path} → ${u} (missing)`); }
  for (const [, u] of html.matchAll(/url\('(\/[^']+)'\)/g)) if (!existsSync(join(DIST, u.split('?')[0]))) broken.add(`${pg.path} → ${u} (missing bg)`);
}

// ---- SEO page map doc ----
const h1Of = (pg) => { const m = readFileSync(outPath(pg), 'utf8').match(/<h1[^>]*>([\s\S]*?)<\/h1>/); return m ? m[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim() : ''; };
const cell = (s) => String(s).replace(/\|/g, '\\|');
mkdirSync(join(ROOT, 'docs'), { recursive: true });
writeFileSync(join(ROOT, 'docs/SEO_PAGE_MAP.md'), `# SEO Page Map\n\n_Auto-generated by \`node build.mjs\`. ${pages.length} pages, ${indexable.length} indexable. Canonical base: ${site.url}_\n\n| URL | Title | H1 | Meta description | Schema |\n|---|---|---|---|---|\n${pages.map((p) => `| \`${p.path}\` | ${cell(p.title)} | ${cell(h1Of(p))} | ${cell(p.description)} | ${[...new Set((p.schema || []).map((s) => [].concat(s['@type']).join('+')))].join(', ') || '—'} |`).join('\n')}\n\n## 301 redirects from the old site\n\n${legacy.map(([f, t]) => `- \`${f}\` → \`${t}\``).join('\n')}\n`);

// ---- report ----
const size = (dir) => readdirSync(dir).reduce((n, f) => { const p = join(dir, f); const s = statSync(p); return n + (s.isDirectory() ? size(p) : s.size); }, 0);
console.log(`\n✔ Built ${pages.length} pages → dist/  (css ${(css.length / 1024).toFixed(0)} KB, js ${(js.length / 1024).toFixed(0)} KB, total ${(size(DIST) / 1048576).toFixed(1)} MB)`);
console.log(warnings.length ? `\n⚠ Warnings (${warnings.length}):\n  - ${warnings.join('\n  - ')}` : '✔ SEO checks passed (1×H1, title/description length, unique titles, alt text, unique ids)');
console.log(broken.size ? `\n✖ Broken links/assets (${broken.size}):\n  - ${[...broken].slice(0, 40).join('\n  - ')}` : '✔ No broken internal links or assets');
console.log(`✔ sitemap.xml, robots.txt (AI crawlers allowed), llms.txt, llms-full.txt, .htaccess (${legacy.length} redirects)`);
if (broken.size) process.exitCode = 1;
