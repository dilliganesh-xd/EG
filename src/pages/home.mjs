import { products, standardSizes as S } from '../data/products.mjs';
import { industries } from '../data/industries.mjs';
import { existsSync } from 'node:fs';
import { configuratorSection } from '../lib/configurator.mjs';
import { clients, projects, clientSlug } from '../data/clients.mjs';
import { faqs, articles, orderSteps } from '../data/content.mjs';
import {
  esc, fa, img, imgSrc, site, sectionTitle, productSlide, industryCard, faqAccordion, ctaSection,
  quickQuoteForm, btnQuote, contactBox, footerText, organizationSchema, faqSchema, abs,
  telHref, whatsappLink, defaultWaMessage, yearsSince, checkUl,
  BROCHURE,
} from '../lib/layout.mjs';

// "Trusted by" strip: the client's logo if src/assets/img/clients/<slug>.(svg|webp|png) exists, else a text wordmark
const LOGO_DIR = new URL('../assets/img/clients/', import.meta.url);
function clientMark(name, dup) {
  const file = ['svg', 'webp', 'png'].map((ext) => `${clientSlug(name)}.${ext}`).find((f) => existsSync(new URL(f, LOGO_DIR)));
  const hide = dup ? ' aria-hidden="true"' : '';
  return file
    ? `<span class="marquee-item marquee-logo" role="listitem"${hide}><img src="/assets/img/clients/${file}" alt="${dup ? '' : esc(name)}" height="44" loading="lazy" decoding="async"></span>`
    : `<span class="marquee-item" role="listitem"${hide}>${esc(name)}</span>`;
}

export default function home() {
  const F = site.facility;
  const yrs = yearsSince();
  const featured = products.filter((p) => p.featured);
  const rest = products.filter((p) => !p.featured);

  const body = `
<!-- Hero with background video -->
<section class="hero hero-video dark-section" aria-labelledby="hero-title">
  <div class="hero-bg-video" aria-hidden="true">
    <video class="js-hero-video" muted loop playsinline autoplay preload="none" poster="/assets/video/hero-poster.jpg" data-mobile="/assets/video/hero-640.mp4" data-desktop="/assets/video/hero-1280.mp4"></video>
  </div>
  <div class="container">
    <div class="row align-items-center">
      <div class="col-xl-7">
        <div class="hero-content">
          <div class="section-title">
            <span class="section-sub-title wow fadeInUp">${esc(site.certificationText)} · Since ${site.since}</span>
            <h1 id="hero-title" class="text-anime-style-3" data-cursor="-opaque">India's trusted steel grating manufacturer</h1>
            <p class="wow fadeInUp" data-wow-delay="0.2s">Electroforged, manual welded, galvanized &amp; stainless steel gratings, stair treads, handrails and fabrication — made to your drawing at our ${esc(F.openLand)} plant near Chennai.</p>
          </div>
          <div class="hero-content-body wow fadeInUp" data-wow-delay="0.4s">
            <div class="hero-body-item"><div class="icon-box">${fa('fa-solid fa-ruler-combined')}</div><div class="hero-body-item-content"><h2>Panels up to 6000 × 1000 mm</h2></div></div>
            <div class="hero-body-item"><div class="icon-box">${fa('fa-solid fa-industry')}</div><div class="hero-body-item-content"><h2>${esc(F.monthlyCapacity)} monthly capacity</h2></div></div>
          </div>
          <div class="hero-content-footer wow fadeInUp" data-wow-delay="0.6s">
            <div class="hero-btn"><a href="/request-a-quote/" class="btn-default btn-highlighted" data-track="quote_cta" data-track-label="hero">Get A Quote</a></div>
            <div class="video-play-button video-play-button--wa">
              <a href="${whatsappLink(defaultWaMessage)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="hero">
                <span class="bg-effect">${fa('fa-brands fa-whatsapp')}</span>
                <p>WhatsApp your drawing</p>
              </a>
            </div>
            <a class="hero-phone" href="${telHref}" data-track="phone_click" data-track-label="hero">${fa('fa-solid fa-phone')} ${esc(site.phone.display)}</a>
          </div>
          <a class="hero-brochure wow fadeInUp" data-wow-delay="0.7s" href="${BROCHURE}" download data-track="file_download" data-track-label="brochure_hero">${fa('fa-solid fa-file-pdf')}<span><strong>Download Company Brochure</strong><small>Products, sizes &amp; facility · PDF</small></span>${fa('fa-solid fa-arrow-down')}</a>
        </div>
      </div>
      <div class="col-xl-5">
        <div class="hero-quote wow fadeInUp" data-wow-delay="0.5s">
          ${quickQuoteForm({ source: 'home-hero', idp: 'hero', title: 'Get a quotation', sub: 'Tell us what you need — we reply with a price.' })}
        </div>
      </div>
    </div>
  </div>
  <div class="hero-stats">
    <div class="container">
      <ul class="hero-stats-list">
        <li><strong><span class="counter">${yrs}</span>+</strong><span>Years of fabrication expertise</span></li>
        <li><strong>150–<span class="counter">200</span> MT</strong><span>Monthly manufacturing capacity</span></li>
        <li><strong><span class="counter">${products.length}</span></strong><span>Product lines, made to drawing</span></li>
        <li><strong>ISO</strong><span>9001 &amp; 45001 certified</span></li>
      </ul>
    </div>
  </div>
</section>

<!-- Client marquee -->
<section class="client-marquee" aria-label="Clients">
  <div class="container"><p class="client-marquee-title">Trusted by project teams at</p></div>
  <div class="marquee" role="list">
    <div class="marquee-track">${[...clients, ...clients].map((c, i) => clientMark(c, i >= clients.length)).join('')}</div>
  </div>
</section>

<!-- About -->
<div class="about-us">
  <div class="container">
    <div class="row">
      <div class="col-xl-6">
        <div class="about-us-image-box wow fadeInUp">
          <div class="about-us-image"><figure class="image-anime reveal">${img('factory-exterior-gummidipoondi', { sizes: '(min-width: 1200px) 600px, 100vw' })}</figure></div>
          <div class="about-us-review-box">
            <div class="about-us-review-box-header"><h2>Since ${site.since}</h2></div>
            <div class="about-us-review-box-body">
              <div class="satisfy-client-images">
                <div class="satisfy-client-image"><figure class="image-anime"><img src="${imgSrc('gen-serrated-closeup', 600)}" alt="" width="60" height="60" loading="lazy"></figure></div>
                <div class="satisfy-client-image"><figure class="image-anime"><img src="${imgSrc('gen-stair-tread', 600)}" alt="" width="60" height="60" loading="lazy"></figure></div>
                <div class="satisfy-client-image"><figure class="image-anime"><img src="${imgSrc('gen-grating-clamp', 600)}" alt="" width="60" height="60" loading="lazy"></figure></div>
                <div class="satisfy-client-image add-more"><h2><span class="counter">${products.length}</span></h2></div>
              </div>
              <div class="satisfy-client-content"><p>Product lines for India's industry</p></div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-xl-6">
        <div class="about-us-content">
          ${sectionTitle({ sub: 'About Empire Gratings', title: 'Built on over a decade of fabrication expertise', text: `Our journey began in ${site.since} with engineering design and heavy &amp; mild fabrication for companies such as L&amp;T, NHAI, Southern Railway, Hero MotoCorp and Thermax. Today, ${esc(site.shortLegal)} manufactures steel gratings, stair treads and handrails at its own plant near Gummidipoondi SIPCOT.` })}
          <div class="about-us-body wow fadeInUp" data-wow-delay="0.4s">
            <div class="about-us-body-content">
              <div class="about-us-body-list">
                <h3>Everything for industrial access, from one plant</h3>
                ${checkUl(['Electroforged &amp; manual welded gratings', 'Stair treads, clamps &amp; handrails', 'CNC cutting, blasting, painting &amp; galvanizing'])}
              </div>
              <div class="about-us-btn"><a href="/about/" class="btn-default">More About Us</a></div>
            </div>
            <div class="about-experience-box">
              <div class="about-experience-content"><h2><span class="counter">${yrs}</span>+</h2><p>Years of engineering &amp; fabrication</p></div>
              <div class="about-cert-badges">
                <span>${fa('fa-solid fa-certificate')} ISO 9001</span>
                <span>${fa('fa-solid fa-helmet-safety')} ISO 45001</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Products slider -->
<div class="our-services light-section" id="products">
  <div class="container">
    <div class="row section-row">
      <div class="col-lg-12">
        ${sectionTitle({ sub: 'Our Products', title: 'Steel gratings &amp; access systems, made to your drawing', center: true })}
      </div>
    </div>
    <div class="row">
      <div class="col-lg-12">
        <div class="service-item-slider wow fadeInUp">
          <div class="swiper">
            <div class="swiper-wrapper" data-cursor-text="Drag">
              ${[...featured, ...rest].map((p) => `<div class="swiper-slide">${productSlide(p)}</div>`).join('')}
            </div>
          </div>
          <div class="slider-controls">
            <button type="button" class="slider-arrow" data-slider-prev aria-label="Previous products">${fa('fa-solid fa-arrow-left')}</button>
            <div class="service-pagination"></div>
            <button type="button" class="slider-arrow" data-slider-next aria-label="Next products">${fa('fa-solid fa-arrow-right')}</button>
          </div>
        </div>
      </div>
      <div class="col-lg-12">
        <div class="section-footer-text wow fadeInUp" data-wow-delay="0.2s">
          <p><span>Custom</span>Can't find your size? We manufacture to drawing. <a href="/products/">View all ${products.length} products</a></p>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- 3D grating configurator -->
${configuratorSection()}

<!-- Why choose us -->
<div class="why-choose-us">
  <div class="container">
    <div class="row section-row align-items-center">
      <div class="col-xl-6">${sectionTitle({ sub: 'Why Choose Us', title: 'Why EPC contractors &amp; plants buy direct from Empire' })}</div>
      <div class="col-xl-6">
        <div class="section-content-btn">
          <div class="section-title-content wow fadeInUp" data-wow-delay="0.2s"><p>One manufacturer for gratings, stair treads, clamps, handrails and supporting steel — with stage-wise quality checks, any order quantity and dispatch by truck or container across India.</p></div>
          <div class="section-btn wow fadeInUp" data-wow-delay="0.4s">${btnQuote('Request A Quote', 'why_section')}</div>
        </div>
      </div>
    </div>
    <div class="row">
      <div class="col-xl-4">
        <div class="why-choose-item-list">
          <div class="why-choose-item wow fadeInUp">
            <div class="why-choose-item-content"><h2>Made to your drawing</h2><p>Cut-outs, notches, circular panels and frames — exactly as drawn.</p></div>
            <div class="why-choose-item-image"><figure>${img('gen-cutout-platform', { sizes: '400px', max: 600 })}</figure></div>
          </div>
          <div class="why-choose-item wow fadeInUp" data-wow-delay="0.2s">
            <div class="why-choose-item-content"><h2>In-house CNC cutting</h2><p>CNC plasma &amp; oxy-fuel cutting, bending and rolling at our plant.</p></div>
            <div class="why-choose-item-image"><figure>${img('gen-cnc-plasma', { sizes: '400px', max: 600 })}</figure></div>
          </div>
        </div>
      </div>
      <div class="col-xl-8">
        <div class="why-choose-video-counter-box wow fadeInUp" data-wow-delay="0.4s">
          <div class="why-choose-video-box">
            <div class="why-choose-video-btn-box">
              <div class="why-choose-video-btn"><a href="/gallery/" class="bg-effect" data-cursor-text="View" aria-label="View our factory gallery">${fa('fa-solid fa-images')}</a></div>
            </div>
            <div class="why-choose-video-image"><figure class="image-anime">${img('production-bay-overhead-crane', { sizes: '(min-width: 1200px) 800px, 100vw' })}</figure></div>
          </div>
          <div class="why-choose-counter-item-list">
            <div class="why-choose-counter-item"><h2><span class="counter">200</span> MT</h2><p>Monthly capacity (150–200 MT)</p></div>
            <div class="why-choose-counter-item"><h2><span class="counter">20000</span></h2><p>Sq.ft production shed</p></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Capability (dark parallax) -->
<div class="our-features dark-section parallaxie" style="background-image:url('${imgSrc('cnc-plasma-cutting-bay', 1600)}')">
  <div class="container">
    <div class="row align-items-center">
      <div class="col-xl-6">
        <div class="features-content">
          ${sectionTitle({ sub: 'Manufacturing Strength', title: 'A complete grating &amp; fabrication plant under one roof', text: `Electro-forging, press-locking, CNC plasma &amp; oxy-fuel cutting, press-brake bending, plate rolling, MIG/TIG/ARC welding, sand &amp; copper-slag blasting and painting — with a ${esc(F.shed)} production shed on a ${esc(F.land)} site.` })}
          <div class="features-btn wow fadeInUp" data-wow-delay="0.4s"><a href="/manufacturing/" class="btn-default btn-highlighted">Explore Our Plant</a></div>
        </div>
      </div>
      <div class="col-xl-6">
        <div class="features-item-list">
          ${[
            ['fa-solid fa-bolt', 'Electro-forging line', 'Twisted cross bars fused at high current and tonnage.'],
            ['fa-solid fa-fire', 'CNC plasma cutting', 'MS &amp; SS 1–12 mm; oxy-fuel MS 12–150 mm.'],
            ['fa-solid fa-shield-halved', 'Galvanized or painted', 'HDG to IS 4759, blasting &amp; industrial paint.'],
            ['fa-solid fa-clipboard-check', 'Stage-wise QC', 'MTC checks to final and dispatch inspection.'],
          ].map(([ic, t, d]) => `<div class="features-item"><div class="features-counter-circle features-icon">${fa(ic)}</div><div class="features-item-content"><h2>${t}</h2><p>${d}</p></div></div>`).join('')}
        </div>
      </div>
      <div class="col-lg-12">
        <div class="company-slider-box wow fadeInUp">
          <div class="company-slider-title"><h3>Standards &amp; certifications we work to</h3></div>
          <ul class="standards-row">
            <li>${fa('fa-solid fa-certificate')}<span><strong>ISO 9001</strong>Quality management</span></li>
            <li>${fa('fa-solid fa-helmet-safety')}<span><strong>ISO 45001</strong>Occupational health &amp; safety</span></li>
            <li>${fa('fa-solid fa-cubes-stacked')}<span><strong>IS 2062 E250 A</strong>Mild steel raw material</span></li>
            <li>${fa('fa-solid fa-shield-halved')}<span><strong>IS 4759</strong>Hot-dip galvanizing</span></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Industries -->
<section class="our-industries" aria-labelledby="ind-title">
  <div class="container">
    <div class="row section-row align-items-center">
      <div class="col-xl-6">${sectionTitle({ sub: 'Industries We Serve', title: 'Gratings for plants, utilities &amp; infrastructure', id: 'ind-title' })}</div>
      <div class="col-xl-6"><div class="section-content-btn"><div class="section-title-content wow fadeInUp"><p>Material, finish and duty chosen for the environment — from refineries and power stations to metro, water treatment and food plants.</p></div><div class="section-btn wow fadeInUp" data-wow-delay="0.2s"><a class="btn-default" href="/industries/">All Industries</a></div></div></div>
    </div>
    <div class="industry-grid">${industries.map((i, n) => industryCard(i, (n % 4) * 0.1)).join('')}</div>
  </div>
</section>

<!-- Projects -->
<div class="our-projects">
  <div class="container">
    <div class="row section-row align-items-center">
      <div class="col-xl-6">${sectionTitle({ sub: 'Projects & Clients', title: 'Trusted on sites that cannot afford to fail' })}</div>
      <div class="col-xl-6"><div class="section-content-btn"><div class="section-title-content wow fadeInUp" data-wow-delay="0.2s"><p>Our team has supplied and fabricated for leading EPC contractors, power, oil &amp; gas and manufacturing companies across South India.</p></div><div class="section-btn wow fadeInUp" data-wow-delay="0.4s"><a class="btn-default" href="/projects/">View Projects</a></div></div></div>
    </div>
    <div class="row">
      <div class="col-lg-12">
        <div class="project-item-slider wow fadeInUp">
          <div class="swiper">
            <div class="swiper-wrapper" data-cursor-text="Drag">
              ${projects.map((p) => `<div class="swiper-slide"><div class="project-item">
                <div class="project-item-image"><a href="/projects/" data-cursor-text="View"><figure class="image-anime">${img(p.img, { sizes: '(min-width: 1200px) 400px, 50vw', alt: `${p.client} — project reference` })}</figure></a></div>
                <div class="project-item-content"><ul><li>${p.industrySlug ? `<a href="/industries/${p.industrySlug}/">${esc(p.industry)}</a>` : esc(p.industry)}</li></ul><h3><a href="/projects/">${esc(p.client)}</a></h3></div>
              </div></div>`).join('')}
            </div>
            <div class="project-pagination"></div>
          </div>
        </div>
      </div>
      <div class="col-lg-12">${footerText(`Planning a project? <a href="/request-a-quote/">Get a free quotation</a>`)}</div>
    </div>
  </div>
</div>

<!-- Factory band -->
<div class="intro-video dark-section parallaxie" style="background-image:url('${imgSrc('production-shed-overview', 1600)}')">
  <div class="container">
    <div class="row">
      <div class="col-xl-12">
        <div class="intro-video-content">
          ${sectionTitle({ sub: 'Inside Our Factory', title: 'See where your gratings are made — Gummidipoondi, near Chennai' })}
          <div class="intro-video-circle">
            <a href="/gallery/" data-cursor-text="View" aria-label="Explore our factory gallery"><img src="/assets/img/explore-factory-circle.svg" alt="" width="140" height="140"></a>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Standard sizes (template expertise layout) -->
<div class="our-expertise">
  <div class="container">
    <div class="row align-items-center">
      <div class="col-xl-6">
        <div class="expertise-content">
          ${sectionTitle({ sub: 'Standard Sizes', title: 'Electroforged grating sizes, ready to specify', text: 'Standard sections we manufacture — or send your own specification and we make it to drawing.' })}
          <div class="spec-list wow fadeInUp" data-wow-delay="0.3s">
            <dl>
              <div><dt>Bearing bars (MS flat)</dt><dd>${S.bearingBars.join(' · ')} mm</dd></div>
              <div><dt>Cross bars</dt><dd>${S.crossBars.join(' / ')} twisted square</dd></div>
              <div><dt>Bearing bar pitch</dt><dd>${S.bearingPitch.join(' · ')} mm</dd></div>
              <div><dt>Cross bar pitch</dt><dd>${S.crossPitch.join(' · ')} mm</dd></div>
              <div><dt>Max panel</dt><dd>${S.maxPanel}</dd></div>
              <div><dt>Finish</dt><dd>${S.finishes.join(' · ')}</dd></div>
            </dl>
          </div>
          <div class="expertise-footer wow fadeInUp" data-wow-delay="0.4s">
            <div class="expertise-btn"><a href="/resources/grating-weight-calculator/" class="btn-default">3D Configurator</a></div>
            ${contactBox()}
          </div>
        </div>
      </div>
      <div class="col-xl-6">
        <div class="expertise-image-box wow fadeInUp" data-wow-delay="0.2s">
          <div class="expertise-image"><figure>${img('gen-electroforged-studio', { sizes: '(min-width: 1200px) 600px, 100vw' })}</figure></div>
          <div class="expertise-image-content"><ul><li>Plain &amp; serrated</li><li>MS &amp; stainless steel</li></ul></div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- How ordering works -->
<section class="order-steps light-section" aria-labelledby="order-title">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'How It Works', title: 'From drawing to dispatch in four steps', center: true, id: 'order-title', text: 'No minimum order and no complicated forms — send what you have and our team takes it from there.' })}</div></div>
    <div class="order-steps-grid">
      ${orderSteps.map((s, i) => `<div class="order-step wow fadeInUp" data-wow-delay="${i * 0.15}s"><span class="order-step-no">0${i + 1}</span><div class="icon-box">${fa(s.icon)}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join('')}
    </div>
  </div>
</section>

<!-- FAQ -->
<div class="our-faqs">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Frequently Asked Questions', title: 'Answers for engineers &amp; buyers', center: true })}</div></div>
    <div class="row">
      <div class="col-xl-6">
        <div class="faq-content wow fadeInUp">
          <div class="faq-info-item">
            <div class="icon-box"><img src="/assets/images/icon-faq-answer.svg" alt=""></div>
            <div class="faq-info-content"><h3>Still have questions?</h3><p>Talk to our sales team about sizes, loads, finishes, lead times or a site visit to our factory.</p></div>
          </div>
          <div class="faq-info-body-box">
            <div class="faq-info-content"><h3>Contact information</h3><p>Send drawings on WhatsApp or email, or call us during working hours.</p></div>
            <div class="faq-contact-list">
              <div class="faq-contact-item"><div class="icon-box"><img src="/assets/images/icon-phone-white.svg" alt=""></div><div class="faq-contact-item-content"><h3>Phone / WhatsApp</h3><p><a href="${telHref}" data-track="phone_click" data-track-label="faq_box">${esc(site.phone.display)}</a></p></div></div>
              <div class="faq-contact-item"><div class="icon-box"><img src="/assets/images/icon-location-white.svg" alt=""></div><div class="faq-contact-item-content"><h3>Our factory</h3><p>Gummidipoondi – ${esc(site.address.postalCode)}, Tamil Nadu</p></div></div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-xl-6"><div class="faq-contant-box">${faqAccordion(faqs.slice(0, 6), 'home-faq')}</div></div>
      <div class="col-lg-12">${footerText(`More answers in our <a href="/resources/faqs/">complete FAQ</a>.`)}</div>
    </div>
  </div>
</div>

<!-- Knowledge -->
<div class="our-blog">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Knowledge Center', title: 'Guides for engineers &amp; procurement teams', center: true })}</div></div>
    <div class="row">
      ${articles.slice(0, 3).map((a, i) => `<div class="col-xl-4 col-md-6"><div class="post-item wow fadeInUp" data-wow-delay="${i * 0.2}s">
        <div class="post-featured-image"><figure class="image-anime">${img(a.img, { sizes: '(min-width: 1200px) 400px, 50vw', max: 1000, alt: a.title })}</figure>
          <div class="post-item-btn"><a href="/resources/${a.slug}/" aria-label="Read: ${esc(a.title)}"><img src="/assets/images/arrow-white.svg" alt=""></a></div></div>
        <div class="post-item-body"><div class="post-item-meta"><ul><li>${fa('fa-solid fa-clock')} ${a.readMins} min read · ${esc(a.category)}</li></ul></div>
          <div class="post-item-content"><h3><a href="/resources/${a.slug}/">${esc(a.title)}</a></h3></div></div>
      </div></div>`).join('')}
    </div>
  </div>
</div>

${ctaSection({ source: 'home-cta' })}
`;

  return {
    path: '/',
    key: 'home',
    nav: '',
    title: 'Steel Grating Manufacturer in India | Empire Gratings, Chennai',
    description: 'ISO 9001 & 45001 certified steel grating manufacturer near Chennai: electroforged, galvanized & SS gratings, stair treads, handrails, fabrication. Since 2012.',
    preload: [{ href: '/assets/video/hero-poster.jpg' }],
    schema: [
      organizationSchema(),
      { '@context': 'https://schema.org', '@type': 'WebSite', '@id': abs('/#website'), name: site.brand, alternateName: site.alternateNames, url: abs('/'), publisher: { '@id': abs('/#organization') }, inLanguage: 'en-IN' },
      faqSchema(faqs.slice(0, 6)),
    ],
    body,
  };
}
