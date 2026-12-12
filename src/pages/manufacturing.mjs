import { manufacturingSteps, qcStages, machinery, rawMaterials, galvanizingSteps } from '../data/content.mjs';
import { productBySlug, giSections } from '../data/products.mjs';
import { profileIcon } from '../lib/profiles.mjs';
import {
  esc, fa, img, imgBig, imgAlt, imgGroup, mediaKeys, site, pageHeader, sectionTitle, productSlide, ctaSection, contactBox,
  btnQuote, btnBrochure, breadcrumbSchema, footerText, checkUl,
} from '../lib/layout.mjs';

// Gallery = the client's real photos only (no generated images), sharp ones only
const GALLERY_SKIP = new Set(['cnc-plasma-cutting-in-action', 'grating-panels-stack', 'electroforged-grating-panels', 'painted-grating-yard', 'galvanized-grating-panels', 'electroforged-grating-surface', 'electroforged-grating-closeup', 'serrated-grating-closeup', 'stair-tread-galvanized-3', 'grating-clamp-saddle', 'grating-clamp-installed', 'handrail-platform-yellow', 'handrail-walkway-yellow', 'press-locked-grating-render', 'cut-out-grating-panel', 'cutout-grating-panel', 'stair-treads-stack', 'handrail-walkway-curved', 'cutout-grating-valve', 'cutout-grating-column', 'stair-tread-galvanized-2', 'drain-grating-channel', 'trench-grating-covers']);
const realPhoto = (k) => !k.startsWith('gen-') && !GALLERY_SKIP.has(k);


const F = site.facility;
const base = [{ name: 'Home', href: '/' }, { name: 'Manufacturing', href: '/manufacturing/' }];
const subNav = (active) => `<nav class="cat-tabs" aria-label="Manufacturing sections"><div class="container"><ul>${[
  ['/manufacturing/', 'Facility & Machinery', 'fa-solid fa-industry'],
  ['/manufacturing/quality-control/', 'Quality Control', 'fa-solid fa-clipboard-check'],
  ['/manufacturing/galvanizing/', 'Galvanizing', 'fa-solid fa-shield-halved'],
  ['/manufacturing/packaging-dispatch/', 'Packaging & Dispatch', 'fa-solid fa-truck-fast'],
  ['/gallery/', 'Gallery', 'fa-solid fa-images'],
].map(([h, l, ic]) => `<li><a href="${h}"${h === active ? ' aria-current="page"' : ''}>${fa(ic)} ${esc(l)}</a></li>`).join('')}</ul></div></nav>`;

export function manufacturingHub() {
  const body = `
${pageHeader({ title: 'Manufacturing Facility &amp; Machinery', crumbs: base, bg: 'production-bay-overhead-crane', actions: `${btnQuote('Get A Quote', 'page_header')}${btnBrochure('page_header', 'btn-ghost')}` })}
${subNav('/manufacturing/')}
<div class="what-we-do">
  <div class="container">
    <div class="row align-items-center">
      <div class="col-xl-6">
        <div class="what-we-image-box">
          <div class="what-we-image-box-1">
            <div class="what-we-image"><figure class="image-anime reveal">${img('factory-office', { sizes: '300px', max: 600 })}</figure></div>
            <div class="what-we-client-served-box wow fadeInUp">
              <div class="icon-box">${fa('fa-solid fa-industry')}</div>
              <div class="what-we-client-content"><h2><span class="counter">20,000</span></h2><p>Sq.ft production shed</p></div>
            </div>
          </div>
          <div class="what-we-image-box-2"><div class="what-we-image"><figure class="image-anime reveal">${img('factory-exterior-gummidipoondi', { sizes: '400px', max: 1000 })}</figure></div></div>
        </div>
      </div>
      <div class="col-xl-6">
        <div class="what-we-content">
          ${sectionTitle({ sub: 'Our Plant', title: `A ${esc(F.openLand)} manufacturing site at Gummidipoondi`, text: `Our factory is at Getnamalli village, ${esc(F.near)}. It has a ${esc(F.shed)} production shed with overhead cranes and offices, on ${esc(F.land)} of land with an open yard for storage, painting and dispatch.` })}
          <div class="what-we-content-list wow fadeInUp" data-wow-delay="0.4s">
            ${checkUl([`Monthly capacity ${esc(F.monthlyCapacity)}`, `Annual capacity ${esc(F.annualCapacity)}`, 'Electro-forging &amp; press-locking', 'CNC plasma &amp; oxy-fuel cutting', 'Blasting, painting &amp; galvanizing', esc(site.certificationText)])}
          </div>
          <div class="what-we-footer wow fadeInUp" data-wow-delay="0.6s">
            <div class="what-we-btn">${btnQuote('Book A Factory Visit', 'mfg_visit', '', '/contact/')}</div>
            ${contactBox()}
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<section class="machinery-section light-section" aria-labelledby="mach-title">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Machinery', title: 'The machines behind every grating', center: true, id: 'mach-title' })}</div></div>
    <div class="row">${machinery.map((m, i) => `<div class="col-xl-3 col-lg-4 col-md-6"><div class="machine-card wow fadeInUp" data-wow-delay="${(i % 4) * 0.1}s">
      ${m.img ? `<figure class="image-anime">${img(m.img, { sizes: '(min-width: 1200px) 300px, 50vw', max: 600, alt: m.name })}</figure>` : `<div class="machine-card-icon">${fa(m.icon)}</div>`}
      <div class="machine-card-body"><h3>${esc(m.name)}</h3><p>${esc(m.use)}</p></div>
    </div></div>`).join('')}</div>
  </div>
</section>

<section class="process-section" aria-labelledby="proc-title">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Manufacturing Process', title: 'Nine controlled stages, raw material to dispatch', center: true, id: 'proc-title' })}</div></div>
    <ol class="process-grid">${manufacturingSteps.map(([t, d, ic], i) => `<li class="process-card wow fadeInUp" data-wow-delay="${(i % 3) * 0.15}s"><div class="process-card-head"><span class="icon-box">${fa(ic)}</span><span class="process-no">${String(i + 1).padStart(2, '0')}</span></div><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="our-expertise raw-section light-section" aria-labelledby="raw-title">
  <div class="container">
    <div class="row align-items-center">
      <div class="col-xl-6">
        <div class="expertise-content">
          ${sectionTitle({ sub: 'Raw Materials', title: 'Verified steel, sourced direct', id: 'raw-title', text: 'Raw materials are sourced directly from local manufacturers. Material grade and dimensions are verified and Mill Test Certificates checked on receipt.' })}
          <div class="what-we-content-list wow fadeInUp">${checkUl(rawMaterials.map(esc))}</div>
        </div>
      </div>
      <div class="col-xl-6">
        <div class="link-cards">
          <a class="link-card wow fadeInUp" href="/manufacturing/quality-control/"><span class="icon-box">${fa('fa-solid fa-clipboard-check')}</span><span><strong>Quality control</strong>Seven inspection stages</span>${fa('fa-solid fa-arrow-right')}</a>
          <a class="link-card wow fadeInUp" data-wow-delay="0.1s" href="/manufacturing/galvanizing/"><span class="icon-box">${fa('fa-solid fa-shield-halved')}</span><span><strong>Hot-dip galvanizing</strong>In accordance with IS 4759</span>${fa('fa-solid fa-arrow-right')}</a>
          <a class="link-card wow fadeInUp" data-wow-delay="0.2s" href="/products/fabrication-services/"><span class="icon-box">${fa('fa-solid fa-gears')}</span><span><strong>Fabrication services</strong>CNC cutting, folding, rolling, blasting</span>${fa('fa-solid fa-arrow-right')}</a>
          <a class="link-card wow fadeInUp" data-wow-delay="0.3s" href="/manufacturing/packaging-dispatch/"><span class="icon-box">${fa('fa-solid fa-truck-fast')}</span><span><strong>Packaging &amp; dispatch</strong>Truck or container, across India</span>${fa('fa-solid fa-arrow-right')}</a>
          <a class="link-card wow fadeInUp" data-wow-delay="0.4s" href="/gallery/"><span class="icon-box">${fa('fa-solid fa-images')}</span><span><strong>Factory gallery</strong>${mediaKeys().filter((k) => realPhoto(k) && ['factory', 'machinery', 'dispatch', 'products'].includes(imgGroup(k))).length} real photos</span>${fa('fa-solid fa-arrow-right')}</a>
        </div>
      </div>
    </div>
  </div>
</section>
${ctaSection({ source: 'manufacturing' })}`;
  return {
    path: '/manufacturing/',
    key: 'manufacturing',
    nav: 'manufacturing',
    title: 'Grating Manufacturing Plant, Gummidipoondi | Empire Gratings',
    description: `Our ${F.openLand} steel grating plant near Chennai: electro-forging, CNC plasma cutting, press brake, plate rolling, blasting & painting. ${F.monthlyCapacity}/month capacity.`,
    schema: [breadcrumbSchema(base)],
    body,
  };
}

export function qualityPage() {
  const crumbs = [...base, { name: 'Quality Control', href: '/manufacturing/quality-control/' }];
  const body = `
${pageHeader({ title: 'Quality Control', crumbs, bg: 'gen-serrated-closeup' })}
${subNav('/manufacturing/quality-control/')}
<section class="qc-section" aria-labelledby="qc-title">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Inspection Stages', title: 'Inspected at every stage — not only before dispatch', center: true, id: 'qc-title', text: 'Seven inspection points, from Mill Test Certificate verification on arrival to packing and documentation checks before shipment.' })}</div></div>
    <div class="row">${qcStages.map((q, i) => `<div class="col-xl-3 col-lg-4 col-md-6"><div class="approach-item qc-item wow fadeInUp" data-wow-delay="${(i % 4) * 0.1}s">
      <div class="approach-item-header"><div class="icon-box">${fa(q.icon)}</div><div class="approach-item-title"><h3>${esc(q.title)}</h3></div></div>
      <div class="approach-item-body"><div class="approach-item-body-list">${checkUl(q.points.map(esc))}</div></div>
    </div></div>`).join('')}
    <div class="col-xl-3 col-lg-4 col-md-6"><div class="approach-item qc-item qc-item--cta wow fadeInUp" data-wow-delay="0.3s"><div class="approach-item-header"><div class="icon-box">${fa('fa-solid fa-file-circle-check')}</div><div class="approach-item-title"><h3>Need documents?</h3></div></div><div class="approach-item-body"><p>Certificate copies are shared on request. Mention MTC or inspection report needs in your RFQ.</p>${btnQuote('Request A Quote', 'qc_card')}</div></div></div>
    </div>
  </div>
</section>
<section class="light-section standards-section" aria-labelledby="std-title">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Standards', title: 'Standards &amp; certifications', center: true, id: 'std-title' })}</div></div>
    <ul class="standards-row standards-row--light">
      <li>${fa('fa-solid fa-certificate')}<span><strong>ISO 9001</strong>Quality management system</span></li>
      <li>${fa('fa-solid fa-helmet-safety')}<span><strong>ISO 45001</strong>Occupational health &amp; safety</span></li>
      <li>${fa('fa-solid fa-cubes-stacked')}<span><strong>IS 2062 E250 Grade A</strong>Mild steel raw material</span></li>
      <li>${fa('fa-solid fa-shield-halved')}<span><strong>IS 4759</strong>Hot-dip galvanizing</span></li>
    </ul>
  </div>
</section>
${ctaSection({ source: 'quality' })}`;
  return {
    path: '/manufacturing/quality-control/',
    key: 'quality',
    nav: 'manufacturing',
    title: 'Quality Control for Steel Gratings | ISO 9001 | Empire Gratings',
    description: 'Seven-stage quality control: MTC verification, in-process, dimensional, weld, galvanizing/coating, final and dispatch inspection. ISO 9001 & ISO 45001 certified.',
    schema: [breadcrumbSchema(crumbs)],
    body,
  };
}

export function galvanizingPage() {
  const crumbs = [...base, { name: 'Galvanizing', href: '/manufacturing/galvanizing/' }];
  const body = `
${pageHeader({ title: 'Hot-Dip Galvanizing', crumbs, bg: 'galvanized-stair-tower' })}
${subNav('/manufacturing/galvanizing/')}
<section class="process-section" aria-labelledby="galv-title">
  <div class="container">
    <div class="row align-items-start">
      <div class="col-xl-6">
        ${sectionTitle({ sub: 'The Process', title: 'Eight steps of hot-dip galvanizing', id: 'galv-title', text: 'Gratings are hot-dip galvanized after fabrication and inspection, in accordance with IS 4759 — so faces, edges and welds are all coated.' })}
        <ol class="timeline">${galvanizingSteps.map(([t, d], i) => `<li class="timeline-item wow fadeInUp" data-wow-delay="${i * 0.08}s"><span class="timeline-no">${i + 1}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ol>
      </div>
      <div class="col-xl-6">
        <div class="galv-media wow fadeInUp">
          <figure class="image-anime reveal">${img('gen-galvanized-stack', { sizes: '(min-width: 1200px) 600px, 100vw' })}</figure>
          <div class="galv-checks"><h3>${fa('fa-solid fa-clipboard-check')} Coating quality checks</h3>${checkUl(['Zinc coating thickness measurement', 'Visual inspection for complete coverage', 'Coating adhesion and finish', 'Verification against applicable standards'])}</div>
        </div>
      </div>
    </div>
  </div>
</section>
<section class="galv-works" aria-labelledby="galv-works-title">
  <div class="container">
    <div class="galv-works-box wow fadeInUp">
      <div>
        ${sectionTitle({ sub: 'Galvanizing Works', title: 'All types of steel products galvanized here', id: 'galv-works-title', text: 'Besides our own gratings, we hot-dip galvanize steel products and fabrications for customers — send the item list, sizes and weight for a quotation.' })}
        <div class="product-cta-inline">${btnQuote('Get A Galvanizing Quote', 'galvanizing_works', '', '/request-a-quote/?product=galvanizing-works')}<a class="btn-default btn-highlighted btn-ghost-dark" href="/products/galvanizing-works/">Galvanizing works</a></div>
      </div>
      <ul class="section-grid section-grid--gi">${giSections.map(([, name, prof]) => `<li>${profileIcon(prof)}<span>${esc(name)}</span></li>`).join('')}<li>${fa('fa-solid fa-border-all')}<span>Gratings &amp; fabrications</span></li></ul>
    </div>
  </div>
</section>
<div class="our-services light-section">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Galvanized Products', title: 'Available hot-dip galvanized', center: true })}</div></div>
    <div class="row">${['galvanizing-works', 'gi-steel-sections', 'galvanized-steel-gratings'].map((s, i) => `<div class="col-xl-4 col-md-6"><div class="wow fadeInUp" data-wow-delay="${i * 0.15}s">${productSlide(productBySlug[s])}</div></div>`).join('')}</div>
    ${footerText('Guide: <a href="/resources/what-is-hot-dip-galvanizing/">What is hot-dip galvanizing?</a>')}
  </div>
</div>
${ctaSection({ source: 'galvanizing', product: 'galvanized-steel-gratings' })}`;
  return {
    path: '/manufacturing/galvanizing/',
    key: 'galvanizing',
    nav: 'manufacturing',
    title: 'Hot-Dip Galvanizing of Steel Gratings (IS 4759) | Empire Gratings',
    description: 'Hot-dip galvanizing near Chennai: gratings galvanized as per IS 4759, plus all types of steel products galvanized for customers — pipes, angles, channels.',
    schema: [breadcrumbSchema(crumbs)],
    body,
  };
}

export function packagingPage() {
  const crumbs = [...base, { name: 'Packaging & Dispatch', href: '/manufacturing/packaging-dispatch/' }];
  const items = [
    ['fa-solid fa-boxes-stacked', 'Stacked & bundled', 'Panels stacked by size and bundled for handling.'],
    ['fa-solid fa-tape', 'Strapped & wrapped', 'Steel straps, wooden pallets and plastic wrap as required.'],
    ['fa-solid fa-tags', 'Labelled & tagged', 'Identification tags and marking for easy site location.'],
    ['fa-solid fa-clipboard-check', 'Dispatch inspection', 'Packing, labelling and documents verified before shipment.'],
    ['fa-solid fa-truck-ramp-box', 'Crane loading', 'Loaded with our mobile crane onto truck or container.'],
    ['fa-solid fa-map-location-dot', 'Across India', 'Dispatched by truck or container; export enquiries welcome.'],
  ];
  const body = `
${pageHeader({ title: 'Packaging &amp; Dispatch', crumbs, bg: 'gen-galvanized-stack' })}
${subNav('/manufacturing/packaging-dispatch/')}
<section class="order-steps" aria-labelledby="pack-title">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Packing', title: 'Packed to arrive the way it left', center: true, id: 'pack-title' })}</div></div>
    <div class="order-steps-grid order-steps-grid--3">${items.map(([ic, t, d], i) => `<div class="order-step wow fadeInUp" data-wow-delay="${(i % 3) * 0.15}s"><div class="icon-box">${fa(ic)}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
    <div class="row gallery-items dispatch-photos">${['loading-crane-truck', 'painted-gratings-dispatch', 'dispatch-truck'].map((k, i) => `<div class="col-md-4"><div class="photo-gallery wow fadeInUp" data-wow-delay="${i * 0.15}s"><a href="${imgBig(k)}" title="${esc(imgAlt(k))}" data-cursor-text="View"><figure class="image-anime">${img(k, { sizes: '(min-width: 992px) 400px, 100vw', max: 1000 })}</figure></a></div></div>`).join('')}</div>
  </div>
</section>
<section class="light-section" aria-labelledby="log-title">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Logistics', title: 'Logistics partners we use', center: true, id: 'log-title' })}</div></div>
    <ul class="standards-row standards-row--light">${['VRL Logistics', 'Mettur Transport', 'DTDC', 'FR8 Logistics'].map((n) => `<li>${fa('fa-solid fa-truck')}<span><strong>${n}</strong>Logistics partner</span></li>`).join('')}</ul>
  </div>
</section>
${ctaSection({ source: 'packaging' })}`;
  return {
    path: '/manufacturing/packaging-dispatch/',
    key: 'packaging',
    nav: 'manufacturing',
    title: 'Packaging & Dispatch of Steel Gratings | Empire Gratings',
    description: 'Steel gratings stacked, bundled, strapped, labelled and wrapped, crane-loaded and dispatched by truck or container across India after final inspection.',
    schema: [breadcrumbSchema(crumbs)],
    body,
  };
}

export function galleryPage() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Gallery', href: '/gallery/' }];
  const groups = [['all', 'All photos'], ['factory', 'Factory'], ['machinery', 'Machinery'], ['products', 'Products'], ['dispatch', 'Dispatch']];
  const keys = mediaKeys().filter((k) => realPhoto(k) && ['factory', 'machinery', 'products', 'dispatch'].includes(imgGroup(k)));
  const body = `
${pageHeader({ title: 'Factory &amp; Product Gallery', crumbs, bg: 'fabrication-bay' })}
${subNav('/gallery/')}
<div class="page-gallery">
  <div class="container">
    <div class="gallery-filter wow fadeInUp" role="group" aria-label="Filter photos">${groups.map(([g, l], i) => `<button type="button" class="gallery-filter-btn${i ? '' : ' is-active'}" data-filter="${g}" aria-pressed="${i ? 'false' : 'true'}">${l}</button>`).join('')}</div>
    <div class="row gallery-items page-gallery-box">${keys.map((k, i) => `<div class="col-lg-4 col-6 gallery-cell" data-group="${imgGroup(k)}"><div class="photo-gallery wow fadeInUp" data-wow-delay="${(i % 3) * 0.1}s"><a href="${imgBig(k)}" title="${esc(imgAlt(k))}" data-cursor-text="View"><figure class="image-anime">${img(k, { sizes: '(min-width: 992px) 400px, 50vw', max: 1000 })}</figure></a></div></div>`).join('')}</div>
  </div>
</div>
${ctaSection({ source: 'gallery', title: 'Visit our factory or request a quotation' })}`;
  return {
    path: '/gallery/',
    key: 'gallery',
    nav: 'manufacturing',
    title: 'Factory & Product Gallery | Empire Gratings, Gummidipoondi',
    description: 'Real photos of the Empire Gratings factory near Chennai — CNC plasma cutting, press brake, plate rolling, galvanized gratings, stair treads, handrails and dispatch.',
    schema: [breadcrumbSchema(crumbs)],
    body,
  };
}
