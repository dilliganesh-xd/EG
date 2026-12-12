import { articles, faqs, glossary } from '../data/content.mjs';
import { gratingConfigurator } from '../lib/configurator.mjs';
import { weightChart, weightPitches } from '../data/weights.mjs';
import { productBySlug, standardSizes as S } from '../data/products.mjs';
import {
  esc, fa, img, imgBig, site, abs, pageHeader, sectionTitle, faqAccordion, ctaSection, contactForm,
  btnQuote, btnWa, breadcrumbSchema, faqSchema, telHref, footerText,
} from '../lib/layout.mjs';

const base = [{ name: 'Home', href: '/' }, { name: 'Resources', href: '/resources/' }];
export const ARTICLE_DATE = '2026-09-29';

const postCard = (a, i) => `<div class="col-xl-4 col-md-6"><div class="post-item wow fadeInUp" data-wow-delay="${(i % 3) * 0.15}s">
  <div class="post-featured-image"><figure class="image-anime">${img(a.img, { sizes: '(min-width: 1200px) 400px, 50vw', max: 1000, alt: a.title })}</figure>
    <div class="post-item-btn"><a href="/resources/${a.slug}/" aria-label="Read: ${esc(a.title)}"><img src="/assets/images/arrow-white.svg" alt=""></a></div></div>
  <div class="post-item-body"><div class="post-item-meta"><ul><li>${fa('fa-solid fa-clock')} ${a.readMins} min read · ${esc(a.category)}</li></ul></div>
    <div class="post-item-content"><h2><a href="/resources/${a.slug}/">${esc(a.title)}</a></h2><p>${esc(a.excerpt)}</p></div></div>
</div></div>`;

export function resourcesHub() {
  const body = `
${pageHeader({ title: 'Knowledge Center', crumbs: base, bg: 'gen-electroforged-studio' })}
<section class="tools-section" aria-labelledby="tools-title">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Free Tools', title: 'Tools for engineers &amp; buyers', center: true, id: 'tools-title' })}</div></div>
    <div class="row">
      ${[
        ['/resources/grating-weight-calculator/', 'fa-solid fa-cube', 'Grating 3D configurator', 'Size a panel, see it in 3D and get its weight in kg/m², per panel and in total.'],
        ['/resources/grating-glossary/', 'fa-solid fa-book', 'Grating glossary', 'Span, pitch, banding, cut-outs, nosing — every term explained.'],
        ['/resources/faqs/', 'fa-solid fa-circle-question', 'Buyer FAQs', 'Quantities, sizes, finishes, lead times and dispatch.'],
        ['/resources/downloads/', 'fa-solid fa-file-arrow-down', 'Catalogue &amp; downloads', 'Request our catalogue, company profile and datasheets.'],
      ].map(([h, ic, t, d], i) => `<div class="col-xl-3 col-md-6"><a class="tool-card wow fadeInUp" data-wow-delay="${i * 0.1}s" href="${h}"><span class="icon-box">${fa(ic)}</span><h3>${t}</h3><p>${d}</p><span class="readmore-btn">Open</span></a></div>`).join('')}
    </div>
  </div>
</section>
<div class="our-blog light-section">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Guides', title: 'Steel grating guides', center: true })}</div></div>
    <div class="row">${articles.map(postCard).join('')}</div>
  </div>
</div>
${ctaSection({ source: 'resources' })}`;
  return {
    path: '/resources/',
    key: 'resources',
    nav: 'resources',
    title: 'Steel Grating Knowledge Center — Guides & Tools | Empire Gratings',
    description: 'Steel grating sizes, weight calculator, glossary, RFQ checklist, electroforged vs press-locked, serrated vs plain, galvanizing and MS vs SS guides.',
    schema: [breadcrumbSchema(base)],
    body,
  };
}

export function articlePage(a) {
  const crumbs = [...base, { name: a.title, href: `/resources/${a.slug}/` }];
  const rel = a.related.map((s) => productBySlug[s]).filter(Boolean);
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 4);
  const body = `
${pageHeader({ title: esc(a.title), crumbs, bg: a.img, sub: `${a.category} · ${a.readMins} min read`, lead: esc(a.excerpt) })}
<div class="page-single-post">
  <div class="container">
    <div class="row">
      <div class="col-lg-8">
        <div class="post-image"><figure class="image-anime reveal">${img(a.img, { sizes: '(min-width: 992px) 800px, 100vw', eager: true, alt: a.title })}</figure></div>
        <article class="post-content">
          <div class="post-entry">${a.body}</div>
          <div class="article-cta wow fadeInUp">
            <h3>Have a grating requirement?</h3>
            <p>Send your drawing or specification and our team will respond with a quotation.</p>
            <div class="btn-group-inline">${btnQuote('Request A Quote', 'article_inline')}${btnWa('WhatsApp Us', undefined, 'article_inline')}</div>
          </div>
        </article>
      </div>
      <div class="col-lg-4">
        <aside class="page-single-sidebar">
          <div class="page-category-list wow fadeInUp"><h2 class="page-category-list-title">Related products</h2><ul>${rel.map((p) => `<li><a href="/products/${p.slug}/">${esc(p.short)}</a></li>`).join('')}</ul></div>
          <div class="page-category-list wow fadeInUp" data-wow-delay="0.2s"><h2 class="page-category-list-title">More guides</h2><ul>${others.map((o) => `<li><a href="/resources/${o.slug}/">${esc(o.title)}</a></li>`).join('')}</ul></div>
          <div class="sidebar-cta-box sidebar-cta-simple wow fadeInUp" data-wow-delay="0.3s"><div class="sidebar-cta-content-box"><h2>Talk to an expert</h2><ul><li><a href="${telHref}" data-track="phone_click" data-track-label="article_sidebar"><img src="/assets/images/icon-phone-accent.svg" alt="">${esc(site.phone.display)}</a></li></ul>${btnQuote('Get A Quote', 'article_sidebar', 'btn-block')}</div></div>
        </aside>
      </div>
    </div>
  </div>
</div>
${ctaSection({ source: `article-${a.slug}` })}`;
  return {
    path: `/resources/${a.slug}/`,
    key: `article-${a.slug}`,
    nav: 'resources',
    title: `${a.title} | Empire Gratings`,
    description: a.description,
    ogType: 'article',
    schema: [
      breadcrumbSchema(crumbs),
      { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.description, image: abs(imgBig(a.img)), datePublished: ARTICLE_DATE, dateModified: ARTICLE_DATE, mainEntityOfPage: abs(`/resources/${a.slug}/`), author: { '@type': 'Organization', name: site.brand, url: abs('/') }, publisher: { '@id': abs('/#organization') } },
    ],
    body,
  };
}

export function faqsPage() {
  const crumbs = [...base, { name: 'FAQs', href: '/resources/faqs/' }];
  const body = `
${pageHeader({ title: 'Frequently Asked Questions', crumbs, bg: 'gen-galvanized-stack' })}
<div class="page-faqs">
  <div class="container">
    <div class="row">
      <div class="col-lg-4">
        <aside class="page-single-sidebar">
          <div class="sidebar-cta-box sidebar-cta-simple wow fadeInUp"><div class="sidebar-cta-content-box"><h2>Still have a question?</h2><p class="sidebar-cta-sub">Ask our team directly — by phone, WhatsApp or email.</p>${btnWa('Ask On WhatsApp', 'Hello Empire Gratings, I have a question about your gratings.', 'faq_page', 'btn-block')}<ul><li><a href="${telHref}" data-track="phone_click" data-track-label="faq_page"><img src="/assets/images/icon-phone-accent.svg" alt="">${esc(site.phone.display)}</a></li></ul></div></div>
        </aside>
      </div>
      <div class="col-lg-8"><div class="page-single-faqs">${faqAccordion(faqs, 'all-faqs')}</div></div>
    </div>
  </div>
</div>
${ctaSection({ source: 'faqs' })}`;
  return {
    path: '/resources/faqs/',
    key: 'faqs',
    nav: 'resources',
    title: 'Steel Grating FAQs — Sizes, MOQ, Lead Time | Empire Gratings',
    description: 'FAQs: grating sizes, minimum order, capacity, materials, finishes, ISO certification, lead time, dispatch across India, CNC cutting and WhatsApp drawings.',
    schema: [breadcrumbSchema(crumbs), faqSchema(faqs)],
    body,
  };
}

export function downloadsPage() {
  const crumbs = [...base, { name: 'Catalogue & Downloads', href: '/resources/downloads/' }];
  const items = [
    ['fa-solid fa-book-open', 'Product catalogue', 'Gratings, stair treads, clamps, handrails and fabrication'],
    ['fa-solid fa-building', 'Company profile', 'Facility, capacity, machinery, clients and quality process'],
    ['fa-solid fa-ruler-combined', 'Datasheets & drawings', 'Technical information for your application'],
    ['fa-solid fa-certificate', 'Certificate copies', 'ISO 9001 and ISO 45001 certificates'],
  ];
  const body = `
${pageHeader({ title: 'Catalogue &amp; Downloads', crumbs, bg: 'gen-galvanized-stack' })}
<div class="page-contact-us">
  <div class="container">
    <div class="row">
      <div class="col-xl-5">
        ${sectionTitle({ sub: 'Available on request', title: 'Documents we can share' })}
        <ul class="download-list">${items.map(([ic, t, d], i) => `<li class="wow fadeInUp" data-wow-delay="${i * 0.1}s"><span class="icon-box">${fa(ic)}</span><span><strong>${t}</strong>${d}</span></li>`).join('')}</ul>
        <a class="btn-default btn-highlighted" href="/assets/downloads/Empire-Gratings-Company-Profile.pdf" download data-track="file_download" data-track-label="company_profile_pdf">Download Company Profile (PDF)</a>
        <p class="muted" style="margin-top:16px">Need datasheets or certificates? Tell us your product and application — we'll send the most relevant documents.</p>
      </div>
      <div class="col-xl-7">
        <div class="form-card">
          <h2 class="form-card-title">Request documents</h2>
          ${contactForm({ source: 'downloads-page', idp: 'dl', submit: 'Request Documents', name: 'document-request' })}
        </div>
      </div>
    </div>
  </div>
</div>
${ctaSection({ source: 'downloads' })}`;
  return {
    path: '/resources/downloads/',
    key: 'downloads',
    nav: 'resources',
    title: 'Steel Grating Catalogue & Company Profile | Empire Gratings',
    description: 'Request the Empire Gratings product catalogue, company profile, datasheets, drawings and ISO certificate copies for steel gratings and fabrication.',
    schema: [breadcrumbSchema(crumbs)],
    body,
  };
}

export function calculatorPage() {
  const crumbs = [...base, { name: 'Grating Weight Calculator', href: '/resources/grating-weight-calculator/' }];
  const body = `
${pageHeader({ title: 'Grating Weight Calculator &amp; 3D Configurator', crumbs, bg: 'gen-serrated-closeup', lead: 'Choose a panel size and a standard bar specification, see the grating in 3D and get its estimated weight — then request a quotation in one click.' })}
<section class="calc-section">
  <div class="container">
    ${gratingConfigurator({ id: 'calc-tool', eyebrow: 'Weight calculator · 3D configurator' })}
    <div class="weight-chart wow fadeInUp" id="weight-chart">
      <div class="weight-chart-head">
        <h2>Electroforged grating weight chart (kg per m²)</h2>
        <p>One square metre (1000 × 1000 mm) of mild steel electroforged grating, uncoated. Columns are <strong>bearing-bar pitch × cross-bar pitch</strong> in mm. Galvanizing adds <strong>610 g or 910 g per sq.m</strong>.</p>
      </div>
      <div class="table-wrap"><table class="table weight-table">
        <caption class="sr-only">Steel grating weight in kg per square metre by bearing flat, cross rod and pitch</caption>
        <thead><tr><th scope="col">Flat (mm)</th><th scope="col">Rod</th>${weightPitches.map((c) => `<th scope="col">${c.replace('x', ' × ')}</th>`).join('')}</tr></thead>
        <tbody>${weightChart.map(([f, r, v]) => `<tr><th scope="row">${f.replace('x', ' × ')}</th><td>${r} mm</td>${v.map((x) => `<td>${x.toFixed(2)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>
      <p class="weight-chart-note">${fa('fa-solid fa-circle-info')} Example: 25 × 5 mm flat with 6 mm twisted rod at 30 × 100 mm pitch = <strong>37.59 kg/m²</strong> (black); galvanized ≈ 38.20 kg/m². Panel weight = kg/m² × length (m) × width (m). <a href="/resources/how-to-calculate-grating-weight/">How grating weight is calculated</a>.</p>
    </div>
  </div>
</section>
${ctaSection({ source: 'calculator' })}`;
  return {
    path: '/resources/grating-weight-calculator/',
    key: 'calculator',
    nav: 'resources',
    title: 'Steel Grating Weight Calculator (kg/m²) | Empire Gratings',
    description: 'Free steel grating weight calculator: estimate kg/m², panel and total weight from bearing bar size, pitch and cross bars for MS or SS electroforged grating.',
    schema: [breadcrumbSchema(crumbs), { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Steel Grating Weight Calculator', url: abs('/resources/grating-weight-calculator/'), applicationCategory: 'BusinessApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, publisher: { '@id': abs('/#organization') } }],
    body,
  };
}

export function glossaryPage() {
  const crumbs = [...base, { name: 'Grating Glossary', href: '/resources/grating-glossary/' }];
  const body = `
${pageHeader({ title: 'Steel Grating Glossary', crumbs, bg: 'gen-serrated-closeup' })}
<section class="glossary-section">
  <div class="container">
    <div class="row">
      <div class="col-lg-7">
        ${sectionTitle({ sub: 'Terminology', title: 'Grating terms, explained simply' })}
        <dl class="glossary-list">${glossary.map(([t, d]) => `<div class="glossary-item wow fadeInUp" id="${t.toLowerCase().replace(/[^a-z0-9]+/g, '-')}"><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>
      </div>
      <div class="col-lg-5">
        <figure class="glossary-diagram wow fadeInUp">${img('grating-terminology-diagram', { sizes: '(min-width: 992px) 480px, 100vw', alt: 'Diagram of steel grating terminology: span, width, bearing bars, cross bars and spacing' })}<figcaption>Grating terminology: span, width, bearing bar depth, thickness and spacing, cross bar spacing.</figcaption></figure>
      </div>
    </div>
  </div>
</section>
${ctaSection({ source: 'glossary' })}`;
  return {
    path: '/resources/grating-glossary/',
    key: 'glossary',
    nav: 'resources',
    title: 'Steel Grating Glossary — Terms Explained | Empire Gratings',
    description: 'Steel grating terms explained: bearing bar, cross bar, span, width, pitch, banding bar, cut-out, notch, toe plate, nosing, serrated, electro-forging and more.',
    schema: [breadcrumbSchema(crumbs), { '@context': 'https://schema.org', '@type': 'DefinedTermSet', name: 'Steel grating glossary', url: abs('/resources/grating-glossary/'), hasDefinedTerm: glossary.map(([t, d]) => ({ '@type': 'DefinedTerm', name: t, description: d })) }],
    body,
  };
}

export { footerText };
