import { industries } from '../data/industries.mjs';
import { productBySlug } from '../data/products.mjs';
import {
  esc, fa, img, site, pageHeader, sectionTitle, productSlide, industryCard, ctaSection,
  btnQuote, btnWa, btnBrochure, breadcrumbSchema, telHref, mailHref, footerText,
} from '../lib/layout.mjs';

export function industriesHub() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Industries', href: '/industries/' }];
  const body = `
${pageHeader({ title: 'Industries We Serve', crumbs, bg: 'project-ntpc-vallur', lead: 'Gratings, stair treads, handrails and fabricated steel for oil &amp; gas, power, infrastructure, ports, factories and more — supplied to EPC contractors and plant owners across India.', actions: `${btnQuote('Get A Quote', 'page_header')}${btnBrochure('page_header', 'btn-ghost')}` })}
<section class="our-industries page-industries" aria-labelledby="ind-hub-title">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Industries', title: 'Steel gratings chosen for your environment', center: true, id: 'ind-hub-title', text: 'Gratings, stair treads, handrails and fabricated access systems — with material, finish and duty selected for refineries, power stations, metro, water treatment, food plants and more.' })}</div></div>
    <div class="row">${industries.map((i, n) => `<div class="col-xl-4 col-md-6"><a class="industry-feature wow fadeInUp" data-wow-delay="${(n % 3) * 0.15}s" href="/industries/${i.slug}/">
      <figure class="image-anime">${img(i.img, { sizes: '(min-width: 1200px) 400px, 50vw', max: 1000, alt: `Steel gratings for ${i.name}` })}</figure>
      <div class="industry-feature-body"><span class="icon-box">${fa(i.icon)}</span><h2>${esc(i.name)}</h2><p>${esc(i.intro)}</p><span class="readmore-btn">Explore</span></div>
    </a></div>`).join('')}</div>
    ${footerText('Industry not listed, or buying for export? <a href="/request-a-quote/">Send your requirement</a> — export enquiries are welcome.')}
  </div>
</section>
${ctaSection({ source: 'industries-hub' })}`;
  return {
    path: '/industries/',
    key: 'industries',
    nav: 'industries',
    title: 'Industries We Serve — Steel Gratings for Industry | Empire Gratings',
    description: 'Steel gratings, trench covers, stair treads and handrails for oil & gas, power, petrochemical, infrastructure, metro, water treatment, cement, food and marine.',
    schema: [breadcrumbSchema(crumbs)],
    body,
  };
}

export function industryDetail(i) {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Industries', href: '/industries/' }, { name: i.name, href: `/industries/${i.slug}/` }];
  const prods = i.products.map((s) => productBySlug[s]).filter(Boolean);
  const wa = `Hello Empire Gratings, I have a grating requirement for a ${i.name} project. Please share a quotation.`;
  const body = `
${pageHeader({ title: `Steel Gratings for ${esc(i.name)}`, crumbs, bg: i.img, sub: 'Industry', lead: esc(i.intro), actions: `${btnQuote('Request A Quote', 'page_header')}${btnWa('WhatsApp Us', wa, 'page_header')}${btnBrochure('page_header', 'btn-ghost')}` })}
<div class="page-service-single">
  <div class="container">
    <div class="row">
      <div class="col-lg-4 order-2 order-lg-1">
        <aside class="page-single-sidebar">
          <div class="sidebar-cta-box sidebar-cta-box--first wow fadeInUp">
            <div class="sidebar-cta-box-header">
              <div class="sidebar-cta-image"><figure class="image-anime">${img(i.img, { sizes: '400px', max: 600, alt: '' })}</figure></div>
              <div class="icon-box"><img src="/assets/images/icon-headphone-white.svg" alt=""></div>
            </div>
            <div class="sidebar-cta-content-box">
              <h2>${esc(i.name)} requirement?</h2>
              <p class="sidebar-cta-sub">Share your drawing, BOQ or tender specification.</p>
              <div class="sidebar-cta-btns">${btnQuote('Request A Quote', 'industry_sidebar', 'btn-block')}${btnWa('WhatsApp Us', wa, 'industry_sidebar', 'btn-block')}${btnBrochure('industry_sidebar', 'btn-block btn-outline-light')}</div>
              <ul>
                <li><a href="${telHref}" data-track="phone_click" data-track-label="industry_sidebar"><img src="/assets/images/icon-phone-accent.svg" alt="">${esc(site.phone.display)}</a></li>
                <li><a href="${mailHref}" data-track="email_click" data-track-label="industry_sidebar"><img src="/assets/images/icon-mail-accent.svg" alt="">${esc(site.email.address)}</a></li>
              </ul>
            </div>
          </div>
          <div class="page-category-list wow fadeInUp" data-wow-delay="0.2s">
            <h2 class="page-category-list-title">Industries</h2>
            <ul>${industries.map((x) => `<li${x.slug === i.slug ? ' class="active"' : ''}><a href="/industries/${x.slug}/"${x.slug === i.slug ? ' aria-current="page"' : ''}>${esc(x.name)}</a></li>`).join('')}</ul>
          </div>
        </aside>
      </div>
      <div class="col-lg-8 order-1 order-lg-2">
        <div class="service-single-content">
          <div class="page-single-image"><figure class="image-anime reveal">${img(i.img, { sizes: '(min-width: 992px) 800px, 100vw', eager: true, alt: `${i.name} — industrial site` })}</figure></div>
          <div class="service-entry">
            <div class="service-work-box">
              <h2 class="text-anime-style-3">Typical uses in ${esc(i.name.toLowerCase())}</h2>
              <ul class="app-list wow fadeInUp">${i.uses.map((u) => `<li>${fa('fa-solid fa-check')} ${esc(u)}</li>`).join('')}</ul>
            </div>
            <div class="service-capability-box">
              <h2 class="text-anime-style-3">Selection considerations</h2>
              <div class="service-capability-item-list">${i.considerations.map((c, n) => `<div class="service-capability-item wow fadeInUp" data-wow-delay="${n * 0.15}s"><div class="icon-box">${fa(['fa-solid fa-shield-halved', 'fa-solid fa-compass-drafting', 'fa-solid fa-link'][n % 3])}</div><div class="service-capability-item-content"><p>${esc(c)}</p></div></div>`).join('')}</div>
              <p class="muted">General guidance — material, section and finish should follow your project specification; our team confirms these with you before quoting.</p>
            </div>
            <div class="service-entry-info-box">
              <h2 class="text-anime-style-3">Manufacturing support for your project</h2>
              <p class="wow fadeInUp">Gratings are manufactured at our ${esc(site.facility.openLand)} plant at Gummidipoondi with a monthly capacity of ${esc(site.facility.monthlyCapacity)}. Every order goes through raw-material MTC verification, in-process, dimensional, weld and coating inspection before dispatch.</p>
              <p><a class="readmore-btn" href="/manufacturing/quality-control/">Our quality control</a></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<div class="our-services light-section">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Recommended Products', title: `Products for ${esc(i.name.toLowerCase())}`, center: true })}</div></div>
    <div class="row">${prods.map((p, n) => `<div class="col-xl-4 col-md-6"><div class="wow fadeInUp" data-wow-delay="${(n % 3) * 0.15}s">${productSlide(p)}</div></div>`).join('')}</div>
  </div>
</div>
${ctaSection({ title: `Gratings for your ${esc(i.name.toLowerCase())} project`, source: `industry-${i.slug}` })}`;
  return {
    path: `/industries/${i.slug}/`,
    key: `industry-${i.slug}`,
    nav: 'industries',
    title: `Steel Gratings for ${i.name} | Empire Gratings`,
    description: `Steel gratings, stair treads and handrails for ${i.name.toLowerCase()} — made to your drawing in galvanized MS or stainless steel. Any quantity. Request a quote.`,
    schema: [breadcrumbSchema(crumbs)],
    body,
  };
}

export { industryCard };
