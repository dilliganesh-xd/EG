import { productConfiguratorSection, structureConfiguratorSection } from '../lib/configurator.mjs';
import { products, categories, productBySlug, msSections, giSections } from '../data/products.mjs';
import { profileIcon } from '../lib/profiles.mjs';
import { msTubes, msRoundPipes, msLists, sgPremium, galvJobItems } from '../data/stock.mjs';
import { industryBySlug } from '../data/industries.mjs';
import { articles } from '../data/content.mjs';
import {
  esc, fa, img, imgSrc, imgBig, imgAlt, site, pageHeader, sectionTitle, productSlide, faqAccordion, ctaSection,
  btn, btnQuote, btnWa, btnBrochure, breadcrumbSchema, faqSchema, productWaMessage, telHref, mailHref, whatsappLink, footerText, abs,
} from '../lib/layout.mjs';

function sectionGrid(kind, title) {
  const list = kind === 'ms' ? msSections : giSections;
  return `<div class="section-grid-box wow fadeInUp">
    <h2>${esc(title)}</h2>
    <ul class="section-grid section-grid--${kind}">${list.map(([, name, prof]) => `<li>${profileIcon(prof)}<span>${esc(name)}</span></li>`).join('')}</ul>
    ${kind === 'ms' ? '<p class="section-grid-note">Indian Standard sections: <strong>ISMB</strong> (beams), <strong>ISMC</strong> (channels), <strong>ISA</strong> (angles).</p>' : ''}
  </div>`;
}

// lowercase a product name for mid-sentence use, keeping abbreviations (MS, GI, SS) in capitals
const lc = (t) => t.split(' ').map((w) => (/^[A-Z]{2,}$/.test(w) ? w : w.toLowerCase())).join(' ');

function stockSizes(p) {
  const pairTable = (title, icon, rows, head) => `<div class="stock-card"><h3>${profileIcon(icon)} ${esc(title)}</h3><div class="table-wrap"><table class="table stock-table"><thead><tr><th scope="col">${head}</th><th scope="col">Thickness (mm)</th></tr></thead><tbody>${rows.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></div></div>`;
  const chips = (icon, title, list, unit) => `<div class="stock-card"><h3>${profileIcon(icon)} ${esc(title)}</h3><ul class="stock-chips">${list.map((x) => `<li>${esc(x)}${unit ? ` <small>${unit}</small>` : ''}</li>`).join('')}</ul></div>`;
  if (p.slug === 'ms-steel-sections') {
    const unit = { square: 'mm Ø/□', plate: 'mm thk', chequered: 'mm thk', coil: 'mm' };
    return `<div class="stock-box wow fadeInUp" id="stock-sizes"><h2>Sizes in stock</h2><p class="stock-lead">All sizes in mm. Other sizes on request — send the section, size and quantity for a quotation.</p>
      <div class="stock-grid stock-grid--2">${pairTable('MS square & rectangular tube', 'tube', msTubes, 'Size')}${pairTable('MS round pipe', 'pipe', msRoundPipes, 'Outside dia.')}</div>
      <div class="stock-grid">${msLists.map(([icon, title, list]) => chips(icon, title, list, unit[icon] || '')).join('')}</div></div>`;
  }
  if (p.slug === 'gi-steel-sections') {
    return `<div class="stock-box wow fadeInUp" id="stock-sizes"><h2>SG Premium — available</h2><p class="stock-lead">Size × thickness in mm. Need a size that isn't listed? Any MS section from our stock can be hot-dip galvanized at our works.</p>
      <div class="stock-grid">${chips('tube', 'SG Premium tubes & pipes', sgPremium, '')}${chips('pipe', 'Galvanized at our works', galvJobItems, '')}</div></div>`;
  }
  if (p.slug === 'galvanizing-works') {
    return `<div class="stock-box wow fadeInUp" id="stock-sizes"><h2>Outside job-work galvanizing</h2><p class="stock-lead">Send the item list, sizes and weight — we quote for galvanizing your material.</p>
      <div class="stock-grid">${chips('pipe', 'Items we galvanize', galvJobItems, '')}</div></div>`;
  }
  return '';
}

const catBg = { gratings: 'gen-serrated-closeup', application: 'gen-drain-channel', accessories: 'gen-grating-clamp', fabrication: 'gen-fab-shop' };


// ---- Grating Finder: 3 questions → recommended products + finish (general guidance) ----
export function gratingFinder({ id = 'finder' } = {}) {
  const q = (name, legend, opts) => `<fieldset class="finder-q"><legend>${legend}</legend><div class="finder-opts">${opts.map(([v, ic, l], i) => `<label class="finder-opt"><input type="radio" name="${name}" value="${v}"${i === 0 ? ' checked' : ''}><span>${fa(ic)} ${l}</span></label>`).join('')}</div></fieldset>`;
  const data = Object.fromEntries(products.map((p) => [p.slug, { n: p.short, img: imgSrc(p.img, 600), c: p.card }]));
  return `<section class="grating-finder light-section" id="${id}" aria-labelledby="${id}-title">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Grating Finder', title: 'Not sure which grating you need?', center: true, id: `${id}-title`, text: 'Answer three quick questions — we suggest the right product and finish, then our team confirms the specification with you.' })}</div></div>
    <div class="row">
      <div class="col-xl-7">
        <script type="application/json" id="${id}-data">${JSON.stringify(data).replace(/</g, '\u003c')}</script>
        <form class="finder-form form-card wow fadeInUp" data-source="${id}-data" novalidate>
          ${q('app', '1. Where will it be used?', [['walk', 'fa-solid fa-person-walking', 'Walkway / platform'], ['stairs', 'fa-solid fa-stairs', 'Stairs'], ['drain', 'fa-solid fa-water', 'Trench / drain'], ['vehicle', 'fa-solid fa-truck', 'Vehicle area'], ['cutout', 'fa-solid fa-scissors', 'Around pipes / columns'], ['visible', 'fa-solid fa-building', 'Architectural / visible'], ['structure', 'fa-solid fa-industry', 'Complete platform / structure']])}
          ${q('env', '2. What is the environment?', [['indoor', 'fa-solid fa-warehouse', 'Indoor & dry'], ['outdoor', 'fa-solid fa-cloud-rain', 'Outdoor / wet'], ['corrosive', 'fa-solid fa-flask-vial', 'Chemical / coastal'], ['hygienic', 'fa-solid fa-hand-sparkles', 'Food / pharma (hygienic)']])}
          ${q('load', '3. What will it carry?', [['foot', 'fa-solid fa-person', 'People (pedestrian)'], ['trolley', 'fa-solid fa-dolly', 'Trolleys / forklifts'], ['truck', 'fa-solid fa-truck-moving', 'Trucks / heavy vehicles']])}
        </form>
      </div>
      <div class="col-xl-5">
        <div class="finder-result dark-section wow fadeInUp" data-wow-delay="0.2s" aria-live="polite">
          <p class="calc-result-label">We recommend</p>
          <div class="finder-cards"></div>
          <dl class="calc-result-list finder-spec"></dl>
          <a class="btn-default btn-highlighted btn-block finder-quote" href="/request-a-quote/" data-track="quote_cta" data-track-label="grating_finder">Get A Quote For This</a>
          <p class="calc-note">${fa('fa-solid fa-circle-info')} General guidance — bar section and finish are confirmed against your load, span and project specification.</p>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

export function productsHub() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Products', href: '/products/' }];
  const body = `
${pageHeader({ title: 'Steel Gratings &amp; Fabrication Products', crumbs, bg: 'gen-electroforged-studio', lead: `${products.length} products in ${categories.length} groups — gratings, drain and trench covers, stair treads, handrails and structural fabrication, made to drawing at our Gummidipoondi factory.`, actions: `${btnQuote('Get A Quote', 'page_header')}${btnBrochure('page_header', 'btn-ghost')}` })}
<nav class="cat-tabs" aria-label="Product categories"><div class="container"><ul><li><a href="#finder">${fa('fa-solid fa-wand-magic-sparkles')} Grating Finder</a></li>${categories.map((c) => `<li><a href="#${c.id}">${fa(c.icon)} ${esc(c.name)}</a></li>`).join('')}</ul></div></nav>
${gratingFinder()}
${categories.map((c, n) => `<section class="page-services product-cat${n % 2 ? '' : ' light-section'}" id="${c.id}" aria-labelledby="${c.id}-title">
  <div class="container">
    <div class="row section-row align-items-center">
      <div class="col-xl-7">${sectionTitle({ sub: c.blurb, title: esc(c.name), id: `${c.id}-title` })}</div>
      <div class="col-xl-5"><div class="section-content-btn"><div class="section-btn wow fadeInUp">${btnQuote('Get A Quote', `hub_${c.id}`)}</div></div></div>
    </div>
    <div class="row">${products.filter((p) => p.category === c.id).map((p, i) => `<div class="col-xl-4 col-md-6"><div class="wow fadeInUp" data-wow-delay="${(i % 3) * 0.15}s">${productSlide(p)}</div></div>`).join('')}</div>
  </div>
</section>`).join('')}
<section class="page-services">
  <div class="container">${footerText(`Don't see exactly what you need? Most of our work is made to customer drawings. <a href="/request-a-quote/">Send your drawing</a>`)}</div>
</section>
${ctaSection({ source: 'products-hub' })}`;
  return {
    path: '/products/',
    key: 'products',
    nav: 'products',
    title: 'Steel Grating Products — Gratings, Treads, Handrails | Empire Gratings',
    description: 'Electroforged, manual welded, press-locked, galvanized, MS and SS gratings, trench & drain covers, stair treads, clamps, handrails and fabrication services.',
    schema: [
      breadcrumbSchema(crumbs),
      { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Empire Gratings products', itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/products/${p.slug}/`), name: p.name })) },
    ],
    body,
  };
}

export function productDetail(p) {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Products', href: '/products/' }, { name: p.short, href: `/products/${p.slug}/` }];
  const quoteHref = `/request-a-quote/?product=${p.slug}`;
  const wa = productWaMessage(p.name);
  const inds = p.industries.map((s) => industryBySlug[s]).filter(Boolean);
  const guides = articles.filter((a) => a.related.includes(p.slug)).slice(0, 3);
  const gallery = (p.gallery || [p.img]).filter((k, i, arr) => arr.indexOf(k) === i);
  const second = gallery[1] || p.img;

  const body = `
${pageHeader({ title: esc(p.name), crumbs, bg: p.img.startsWith('gen-') ? p.img : catBg[p.category], sub: categories.find((c) => c.id === p.category).name, lead: esc(p.card), actions: `${btnQuote('Request A Quote', 'page_header', '', quoteHref)}${btnWa('WhatsApp Us', wa, 'page_header')}${btnBrochure('page_header', 'btn-ghost')}` })}
<div class="page-service-single">
  <div class="container">
    <div class="row">
      <div class="col-lg-4 order-2 order-lg-1">
        <aside class="page-single-sidebar">
          <div class="sidebar-cta-box sidebar-cta-box--first wow fadeInUp">
            <div class="sidebar-cta-box-header">
              <div class="sidebar-cta-image"><figure class="image-anime">${img(p.img, { sizes: '400px', max: 600, alt: '' })}</figure></div>
              <div class="icon-box"><img src="/assets/images/icon-headphone-white.svg" alt=""></div>
            </div>
            <div class="sidebar-cta-content-box">
              <h2>Get a price for ${esc(lc(p.short))}</h2>
              <p class="sidebar-cta-sub">Send your drawing or sizes — any order quantity.</p>
              <div class="sidebar-cta-btns">
                ${btnQuote('Request A Quote', 'product_sidebar', 'btn-block', quoteHref)}
                ${btnWa('WhatsApp Enquiry', wa, 'product_sidebar', 'btn-block')}
                ${btnBrochure('product_sidebar', 'btn-block btn-outline-light')}
              </div>
              <ul>
                <li><a href="${telHref}" data-track="phone_click" data-track-label="product_sidebar"><img src="/assets/images/icon-phone-accent.svg" alt="">${esc(site.phone.display)}</a></li>
                <li><a href="${mailHref}" data-track="email_click" data-track-label="product_sidebar"><img src="/assets/images/icon-mail-accent.svg" alt="">${esc(site.email.address)}</a></li>
              </ul>
            </div>
          </div>
          <div class="page-category-list wow fadeInUp" data-wow-delay="0.2s">
            <h2 class="page-category-list-title">Our Products</h2>
            <ul>${products.map((x) => `<li${x.slug === p.slug ? ' class="active"' : ''}><a href="/products/${x.slug}/"${x.slug === p.slug ? ' aria-current="page"' : ''}>${esc(x.short)}</a></li>`).join('')}</ul>
          </div>
        </aside>
      </div>
      <div class="col-lg-8 order-1 order-lg-2">
        <div class="service-single-content">
          <div class="page-single-image">
            <figure class="image-anime reveal">${img(p.img, { sizes: '(min-width: 992px) 800px, 100vw', eager: true, alt: p.name })}</figure>
            ${p.imgNote ? `<span class="img-note">${esc(p.imgNote)}</span>` : ''}
          </div>
          <div class="service-entry">
            ${p.intro.map((t, i) => `<p class="wow fadeInUp"${i ? ' data-wow-delay="0.2s"' : ''}>${esc(t)}</p>`).join('')}
            <div class="product-cta-inline wow fadeInUp">
              ${btnQuote('Request A Quote', 'product_intro', '', quoteHref)}
              ${btnWa('WhatsApp Us', wa, 'product_intro')}
            </div>

            ${p.sections ? sectionGrid(p.sections, p.slug === 'galvanizing-works' ? 'Products we galvanize' : p.sections === 'ms' ? 'MS sections we supply' : 'GI sections we supply') : ''}

            ${stockSizes(p)}

            <div class="service-entry-info-box">
              <h2 class="text-anime-style-3">${esc(p.processTitle || `How ${lc(p.short)} are made`)}</h2>
              <p class="wow fadeInUp">${esc(p.process)}</p>
              <div class="service-entry-video-content">
                <div class="service-entry-image-video wow fadeInUp gallery-items" data-wow-delay="0.2s">
                  <figure class="image-anime">${img(second, { sizes: '(min-width: 992px) 400px, 100vw', max: 1000 })}</figure>
                  <div class="video-play-button" data-cursor-text="View"><a href="${imgBig(second)}" title="${esc(imgAlt(second))}" aria-label="Enlarge photo"><span class="bg-effect">${fa('fa-solid fa-expand')}</span></a></div>
                </div>
                <div class="service-entry-info-item wow fadeInUp" data-wow-delay="0.4s">
                  <div class="service-entry-info-item-content">
                    ${p.steps ? `<ol class="mini-steps">${p.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>` : `<h3>Any order quantity</h3><p>From single pieces to project lots.</p>`}
                  </div>
                </div>
              </div>
            </div>

            <div class="service-capability-box">
              <h2 class="text-anime-style-3">Key features</h2>
              <div class="service-capability-item-list">
                ${p.features.map(([t, d], i) => `<div class="service-capability-item wow fadeInUp" data-wow-delay="${i * 0.15}s"><div class="icon-box">${fa(['fa-solid fa-circle-check', 'fa-solid fa-shoe-prints', 'fa-solid fa-compass-drafting', 'fa-solid fa-shield-halved'][i % 4])}</div><div class="service-capability-item-content"><h3>${esc(t)}</h3><p>${esc(d)}</p></div></div>`).join('')}
              </div>
            </div>

            <div class="spec-box">
              <h2 class="text-anime-style-3">Specifications</h2>
              <p class="wow fadeInUp">We manufacture to customer drawings and specifications. Exact dimensions, bar sizes and load class are confirmed in the quotation.</p>
              <div class="table-wrap wow fadeInUp"><table class="spec-table"><caption class="sr-only">${esc(p.name)} specifications</caption><tbody>${p.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>
              ${p.note ? `<p class="callout">${fa('fa-solid fa-circle-info')} <span>${esc(p.note)}</span></p>` : ''}
            </div>

            <div class="service-work-box">
              <h2 class="text-anime-style-3">Typical applications</h2>
              <ul class="app-list wow fadeInUp">${p.applications.map((a) => `<li>${fa('fa-solid fa-check')} ${esc(a)}</li>`).join('')}</ul>
              <h3 class="sub-h">Industries</h3>
              <ul class="chip-list wow fadeInUp">${inds.map((i) => `<li><a class="chip" href="/industries/${i.slug}/">${fa(i.icon)} ${esc(i.name)}</a></li>`).join('')}</ul>
            </div>

            ${gallery.length > 1 ? `<div class="product-gallery">
              <h2 class="text-anime-style-3">Photo gallery</h2>
              <div class="row gallery-items">${gallery.map((k, i) => `<div class="col-md-4 col-6"><div class="photo-gallery wow fadeInUp" data-wow-delay="${(i % 3) * 0.1}s"><a href="${imgBig(k)}" title="${esc(imgAlt(k))}" data-cursor-text="View"><figure class="image-anime">${img(k, { sizes: '(min-width: 992px) 260px, 50vw', max: 600 })}</figure></a></div></div>`).join('')}</div>
            </div>` : ''}
          </div>

          ${p.faqs?.length ? `<div class="page-single-faqs"><div class="section-title"><h2 class="text-anime-style-3" data-cursor="-opaque">Frequently asked questions</h2></div>${faqAccordion(p.faqs, `faq-${p.slug}`)}</div>` : ''}

          ${guides.length ? `<div class="guide-box wow fadeInUp"><h2>Related guides</h2><ul>${guides.map((a) => `<li><a href="/resources/${a.slug}/">${fa('fa-solid fa-book-open')} ${esc(a.title)}</a></li>`).join('')}</ul></div>` : ''}
        </div>
      </div>
    </div>
  </div>
</div>

${productConfiguratorSection(p)}${structureConfiguratorSection(p)}

<div class="our-services light-section related-products">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Related Products', title: 'Often ordered together', center: true })}</div></div>
    <div class="row">${p.related.map((s) => productBySlug[s]).filter(Boolean).slice(0, 3).map((r, i) => `<div class="col-xl-4 col-md-6"><div class="wow fadeInUp" data-wow-delay="${i * 0.15}s">${productSlide(r)}</div></div>`).join('')}</div>
  </div>
</div>

${ctaSection({ title: `Get a quotation for ${esc(lc(p.short))}`, product: p.slug, source: `product-${p.slug}` })}`;

  const schema = [
    breadcrumbSchema(crumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: p.name,
      url: abs(`/products/${p.slug}/`),
      description: p.metaDescription,
      primaryImageOfPage: abs(imgBig(p.img)),
      about: { '@type': 'Thing', name: p.name },
      publisher: { '@id': abs('/#organization') },
    },
  ];
  if (p.faqs?.length) schema.push(faqSchema(p.faqs));
  return { path: `/products/${p.slug}/`, key: `product-${p.slug}`, nav: 'products', title: p.metaTitle, description: p.metaDescription, schema, body };
}

export { imgSrc, whatsappLink };
