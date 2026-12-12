import { industries } from '../data/industries.mjs';
import { products, standardSizes as S } from '../data/products.mjs';
import { clients, projects } from '../data/clients.mjs';
import { orderSteps, locations, machinery } from '../data/content.mjs';
import {
  esc, fa, img, imgSrc, site, abs, pageHeader, sectionTitle, productSlide, industryCard, ctaSection, rfqForm, contactForm,
  btnQuote, btnWa, contactBox, breadcrumbSchema, organizationSchema, telHref, mailHref, whatsappLink, defaultWaMessage,
  checkUl, footerText, yearsSince,
  btnBrochure,
} from '../lib/layout.mjs';

const F = site.facility;
const A = site.address;
const fullAddress = `${A.street}, ${A.city} – ${A.postalCode}, ${A.district} District, ${A.state}, India`;

export function aboutPage() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'About', href: '/about/' }];
  const values = [
    ['fa-solid fa-award', 'Quality Excellence', 'Products that meet high standards of quality, durability and performance.'],
    ['fa-solid fa-scale-balanced', 'Integrity', 'Honest, transparent and ethical business.'],
    ['fa-solid fa-handshake', 'Customer Commitment', 'Understanding requirements and working to exceed expectations.'],
    ['fa-solid fa-lightbulb', 'Innovation', 'Continuous improvement and modern manufacturing techniques.'],
    ['fa-solid fa-helmet-safety', 'Safety First', 'A safe workplace and products that support industrial safety.'],
    ['fa-solid fa-clock', 'Reliability', 'Consistent quality and on-time delivery.'],
    ['fa-solid fa-people-group', 'Teamwork', 'Collaboration, mutual respect and shared responsibility.'],
    ['fa-solid fa-leaf', 'Sustainability', 'Responsible use of resources and less waste.'],
  ];
  const body = `
${pageHeader({ title: 'About Empire Gratings', crumbs, bg: 'factory-exterior-gummidipoondi', actions: `${btnQuote('Get A Quote', 'page_header')}${btnBrochure('page_header', 'btn-ghost')}` })}
<div class="about-us">
  <div class="container">
    <div class="row">
      <div class="col-xl-6">
        <div class="about-us-image-box wow fadeInUp">
          <div class="about-us-image"><figure class="image-anime reveal">${img('production-bay-overhead-crane', { sizes: '(min-width: 1200px) 600px, 100vw' })}</figure></div>
          <div class="about-us-review-box">
            <div class="about-us-review-box-header"><h2><span class="counter">${yearsSince()}</span>+ years</h2></div>
            <div class="about-us-review-box-body"><div class="satisfy-client-content"><p>Engineering design, heavy &amp; mild fabrication and steel gratings — since ${site.since}.</p></div></div>
          </div>
        </div>
      </div>
      <div class="col-xl-6">
        <div class="about-us-content">
          ${sectionTitle({ sub: 'Our Story', title: 'From engineering design to India-wide grating supply', text: `Our journey began in ${site.since} with engineering design and heavy &amp; mild fabrication for companies such as L&amp;T, NHAI, Southern Railway, Hero MotoCorp and Thermax.` })}
          <div class="about-us-body wow fadeInUp" data-wow-delay="0.3s">
            <div class="about-us-body-content">
              <p>That experience led to ${esc(site.legalName)} — our grating and fabrication plant at Getnamalli village near Gummidipoondi SIPCOT, north of Chennai. We manufacture electroforged and manual welded gratings, drain and trench covers, cut-out gratings, stair treads, grating clamps and handrails, and offer CNC plasma cutting, folding, rolling, blasting and painting.</p>
              <div class="about-us-body-list">${checkUl([esc(site.certificationText), `${esc(F.land)} site · ${esc(F.shed)} shed`, `${esc(F.monthlyCapacity)} per month`])}</div>
              <div class="about-us-btn">${btnQuote('Request A Quote', 'about_story')}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<div class="our-approach light-section">
  <div class="container">
    <div class="row section-row"><div class="col-xl-12">${sectionTitle({ sub: 'Our Approach', title: 'Mission, vision &amp; values', center: true })}</div></div>
    <div class="row">
      <div class="col-xl-4 col-md-6"><div class="approach-item wow fadeInUp">
        <div class="approach-item-header"><div class="icon-box">${fa('fa-solid fa-bullseye')}</div><div class="approach-item-title"><h2>Our Mission</h2></div></div>
        <div class="approach-item-body"><div class="approach-item-body-list">${checkUl(['Premium-quality gratings to national &amp; international standards', 'On-time delivery, consistent quality, competitive pricing', 'Continuous improvement through technology', 'Long-term customer relationships', 'Safety, environmental responsibility and ethics'])}</div></div>
      </div></div>
      <div class="col-xl-4 col-md-6"><div class="approach-item wow fadeInUp" data-wow-delay="0.2s">
        <div class="approach-item-header"><div class="icon-box">${fa('fa-solid fa-eye')}</div><div class="approach-item-title"><h2>Our Vision</h2></div></div>
        <div class="approach-item-body"><div class="approach-item-body-content"><p>To be a leading manufacturer of high-quality steel gratings and fabricated solutions, recognised for engineering excellence, innovation, reliability and customer satisfaction — while contributing to safe and sustainable industrial infrastructure.</p></div></div>
      </div></div>
      <div class="col-xl-4 col-md-6"><div class="approach-item wow fadeInUp" data-wow-delay="0.4s">
        <div class="approach-item-header"><div class="icon-box">${fa('fa-solid fa-gem')}</div><div class="approach-item-title"><h2>Our Promise</h2></div></div>
        <div class="approach-item-body"><div class="approach-item-body-list">${checkUl(['Made to your drawing', 'Any order quantity', 'Stage-wise quality checks', 'One supplier for the access package'])}</div></div>
      </div></div>
    </div>
  </div>
</div>

<section class="values-section" aria-labelledby="values-title">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Core Values', title: 'What we stand for', center: true, id: 'values-title' })}</div></div>
    <div class="values-grid">${values.map(([ic, t, d], i) => `<div class="value-card wow fadeInUp" data-wow-delay="${(i % 4) * 0.1}s"><span class="icon-box">${fa(ic)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  </div>
</section>

<section class="leadership-section light-section" aria-labelledby="lead-title">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Leadership', title: 'The people behind Empire', center: true, id: 'lead-title' })}</div></div>
    <div class="row justify-content-center">${site.leadership.map((l, i) => `<div class="col-xl-4 col-md-6"><div class="leader-card wow fadeInUp" data-wow-delay="${i * 0.15}s"><span class="leader-initials" aria-hidden="true">${l.name.replace(/^M(r|rs)\. /, '').split(/[ .]+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('')}</span><h3>${esc(l.name)}</h3><p>${esc(l.role)}</p></div></div>`).join('')}</div>
  </div>
</section>

<div class="our-features dark-section parallaxie" style="background-image:url('${imgSrc('fabrication-bay', 1600)}')">
  <div class="container">
    <div class="company-slider-box">
      <div class="company-slider-title"><h3>Certifications &amp; standards</h3></div>
      <ul class="standards-row">
        <li>${fa('fa-solid fa-certificate')}<span><strong>ISO 9001</strong>Quality management</span></li>
        <li>${fa('fa-solid fa-helmet-safety')}<span><strong>ISO 45001</strong>Occupational health &amp; safety</span></li>
        <li>${fa('fa-solid fa-cubes-stacked')}<span><strong>IS 2062 E250 A</strong>Mild steel raw material</span></li>
        <li>${fa('fa-solid fa-shield-halved')}<span><strong>IS 4759</strong>Hot-dip galvanizing</span></li>
      </ul>
    </div>
  </div>
</div>
${ctaSection({ source: 'about' })}`;
  return {
    path: '/about/',
    key: 'about',
    nav: 'about',
    title: 'About Empire Gratings — Empire Design & Techno Fab Pvt. Ltd.',
    description: `About Empire Gratings: steel grating & fabrication experts since ${site.since}, ISO 9001 & 45001 certified, with a plant at Gummidipoondi near Chennai.`,
    schema: [breadcrumbSchema(crumbs), organizationSchema()],
    body,
  };
}

export function contactPage() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Contact', href: '/contact/' }];
  const body = `
${pageHeader({ title: 'Contact Empire Gratings', crumbs, bg: 'factory-exterior-gummidipoondi' })}
<div class="page-contact-us">
  <div class="container">
    <div class="row">
      <div class="col-xl-12">
        <div class="contact-image-form-box">
          <div class="contact-image-box wow fadeInUp">
            <div class="contact-us-image"><figure>${img('factory-office-2', { sizes: '(min-width: 1200px) 500px, 100vw' })}</figure></div>
            <div class="contact-info-item-list">
              <div class="contact-info-item"><div class="icon-box"><img src="/assets/images/icon-headphone-white.svg" alt=""></div><div class="contact-info-item-content"><p>Sales &amp; WhatsApp</p><h2><a href="${telHref}" data-track="phone_click" data-track-label="contact_page">${esc(site.phone.display)}</a></h2></div></div>
              <div class="contact-info-item"><div class="icon-box"><img src="/assets/images/icon-mail-white.svg" alt=""></div><div class="contact-info-item-content"><p>E-mail us</p><h2><a href="${mailHref}" data-track="email_click" data-track-label="contact_page">${esc(site.email.address)}</a></h2></div></div>
            </div>
          </div>
          <div class="contact-us-form">
            ${sectionTitle({ sub: 'Contact us', title: 'Talk to our sales team about your project' })}
            ${contactForm({ source: 'contact-page', idp: 'cf' })}
          </div>
        </div>
      </div>
    </div>
    <div class="contact-details-grid">
      <div class="contact-detail wow fadeInUp"><span class="icon-box">${fa('fa-solid fa-phone')}</span><h3>Phone</h3>${site.phones.map((p) => `<p><a href="tel:${p.href}" data-track="phone_click" data-track-label="contact_details">${esc(p.display)}</a> <small>${esc(p.label)}</small></p>`).join('')}</div>
      <div class="contact-detail wow fadeInUp" data-wow-delay="0.1s"><span class="icon-box">${fa('fa-solid fa-envelope')}</span><h3>Email</h3>${site.emails.map((e) => `<p><a href="mailto:${e.address}" data-track="email_click" data-track-label="contact_details">${esc(e.address)}</a> <small>${esc(e.label)}</small></p>`).join('')}</div>
      <div class="contact-detail wow fadeInUp" data-wow-delay="0.2s"><span class="icon-box">${fa('fa-solid fa-location-dot')}</span><h3>Factory</h3><address>${esc(site.shortLegal)}<br>${esc(A.street)},<br>${esc(A.city)} – ${esc(A.postalCode)}, ${esc(A.district)} District,<br>${esc(A.state)}, India</address><p><a href="${site.mapUrl}" target="_blank" rel="noopener">Get directions →</a></p></div>
      <div class="contact-detail wow fadeInUp" data-wow-delay="0.3s"><span class="icon-box">${fa('fa-brands fa-whatsapp')}</span><h3>WhatsApp</h3><p>Send drawings, BOQs and site photos.</p><p><a href="${whatsappLink(defaultWaMessage)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="contact_details">${esc(site.whatsapp.display)}</a></p><p><small>Factory: ${esc(site.hours)}<br>${esc(site.enquiryHours)}</small></p></div>
    </div>
  </div>
</div>
<div class="google-map">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Factory Location', title: 'Find our Gummidipoondi factory', center: true, text: 'Near Gummidipoondi SIPCOT on the Getnamalli – Sirupuzhalpettai Road, north of Chennai. Factory visits by appointment.' })}</div></div>
    <div class="row"><div class="col-lg-12"><div class="google-map-iframe wow fadeInUp" data-wow-delay="0.4s"><iframe src="${site.mapEmbedUrl}" title="Map of the Empire Gratings factory, Gummidipoondi" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div></div></div>
  </div>
</div>`;
  return {
    path: '/contact/',
    key: 'contact',
    nav: 'contact',
    title: 'Contact Empire Gratings — +91 90951 58999 | Gummidipoondi',
    description: `Contact Empire Gratings: ${site.phone.display}, ${site.email.address}. Factory at Getnamalli, Gummidipoondi – 601201, Tamil Nadu. WhatsApp your drawings.`,
    schema: [breadcrumbSchema(crumbs), organizationSchema()],
    body,
  };
}

export function quotePage() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Request a Quote', href: '/request-a-quote/' }];
  const body = `
${pageHeader({ title: 'Request A Quote', crumbs, bg: 'gen-galvanized-stack' })}
<section class="quote-page">
  <div class="container">
    <div class="row">
      <div class="col-xl-8"><div class="form-card form-card--rfq wow fadeInUp">${rfqForm({ source: 'rfq-page' })}</div></div>
      <div class="col-xl-4">
        <aside class="quote-aside">
          <div class="sidebar-cta-box sidebar-cta-simple"><div class="sidebar-cta-content-box"><h2>What happens next</h2><ol class="mini-steps">${orderSteps.map((s) => `<li><strong>${esc(s.title)}</strong> — ${esc(s.text)}</li>`).join('')}</ol></div></div>
          <div class="sidebar-cta-box sidebar-cta-simple sidebar-cta-dark"><div class="sidebar-cta-content-box"><h2>Prefer another way?</h2>
            <ul><li><a href="${telHref}" data-track="phone_click" data-track-label="rfq_aside"><img src="/assets/images/icon-phone-accent.svg" alt="">${esc(site.phone.display)}</a></li><li><a href="${mailHref}" data-track="email_click" data-track-label="rfq_aside"><img src="/assets/images/icon-mail-accent.svg" alt="">${esc(site.email.address)}</a></li></ul>
            ${btnWa('WhatsApp Your Drawing', undefined, 'rfq_aside', 'btn-block')}</div></div>
          <ul class="trust-mini">
            <li>${fa('fa-solid fa-certificate')} ${esc(site.certificationText)}</li>
            <li>${fa('fa-solid fa-boxes-stacked')} Any order quantity</li>
            <li>${fa('fa-solid fa-industry')} ${esc(F.monthlyCapacity)} monthly capacity</li>
            <li>${fa('fa-solid fa-location-dot')} Factory near Chennai</li>
          </ul>
        </aside>
      </div>
    </div>
  </div>
</section>`;
  return {
    path: '/request-a-quote/',
    key: 'quote',
    nav: '',
    title: 'Request a Quote — Steel Gratings & Fabrication | Empire Gratings',
    description: 'Request a quotation for steel gratings, trench covers, stair treads, handrails or fabrication. Upload your drawing or BOQ — any order quantity.',
    schema: [breadcrumbSchema(crumbs)],
    body,
  };
}

export function projectsPage() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Projects', href: '/projects/' }];
  const body = `
${pageHeader({ title: 'Projects &amp; Clients', crumbs, bg: 'gen-ind-oil-gas', actions: `${btnQuote('Get A Quote', 'page_header')}${btnBrochure('page_header', 'btn-ghost')}` })}
<div class="page-projects">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Project References', title: 'Trusted by India\'s industrial leaders', center: true, text: 'Our team has supplied and fabricated for leading EPC contractors and plants. Detailed references and photographs of similar work are available on request.' })}</div></div>
    <div class="row">${projects.map((p, i) => `<div class="col-xl-4 col-md-6"><div class="project-item wow fadeInUp" data-wow-delay="${(i % 3) * 0.15}s">
      <div class="project-item-image"><figure class="image-anime">${img(p.img, { sizes: '(min-width: 1200px) 400px, 50vw', alt: `${p.client} — project reference` })}</figure></div>
      <div class="project-item-content"><ul><li>${p.industrySlug ? `<a href="/industries/${p.industrySlug}/">${esc(p.industry)}</a>` : esc(p.industry)}</li></ul><h2>${esc(p.client)}</h2></div>
    </div></div>`).join('')}</div>
    <div class="client-wall wow fadeInUp">
      <h2>Companies our team has worked with</h2>
      <ul>${clients.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
    </div>
    ${footerText('Need references for your tender? <a href="/contact/">Ask our team</a>.')}
  </div>
</div>
${ctaSection({ source: 'projects' })}`;
  return {
    path: '/projects/',
    key: 'projects',
    nav: 'projects',
    title: 'Projects & Clients — Tata Projects, NTPC, IOCL | Empire Gratings',
    description: 'Empire Gratings project references: Tata Projects, NTPC Vallur, Indian Oil Corporation, Seftech India, Danieli India, and clients including L&T, Thermax, Hero MotoCorp.',
    schema: [breadcrumbSchema(crumbs)],
    body,
  };
}

export function locationPage(loc) {
  const crumbs = [{ name: 'Home', href: '/' }, { name: loc.title, href: `/${loc.slug}/` }];
  const featured = products.filter((p) => p.featured).slice(0, 6);
  const body = `
${pageHeader({ title: esc(loc.title), crumbs, bg: 'factory-exterior-gummidipoondi', actions: `${btnQuote('Get A Quote', 'page_header')}${btnBrochure('page_header', 'btn-ghost')}` })}
<div class="about-us">
  <div class="container">
    <div class="row align-items-center">
      <div class="col-xl-6"><div class="about-us-image-box wow fadeInUp"><div class="about-us-image"><figure class="image-anime reveal">${img(loc.city === 'Chennai' ? 'factory-exterior-gummidipoondi' : 'loading-crane-truck', { sizes: '(min-width: 1200px) 600px, 100vw' })}</figure></div></div></div>
      <div class="col-xl-6">
        <div class="about-us-content">
          ${sectionTitle({ sub: `Empire Gratings · ${loc.city}`, title: loc.city === 'Chennai' ? 'Your steel grating factory, next to Chennai' : 'Manufactured in Tamil Nadu, delivered across India', text: esc(loc.intro) })}
          <div class="about-us-body-list wow fadeInUp">${checkUl(loc.points.map(esc))}</div>
          <div class="product-cta-inline wow fadeInUp">${btnQuote('Request A Quote', `loc_${loc.city}`)}${btnWa('WhatsApp Us', undefined, `loc_${loc.city}`)}</div>
        </div>
      </div>
    </div>
  </div>
</div>
<div class="our-services light-section">
  <div class="container">
    <div class="row section-row"><div class="col-lg-12">${sectionTitle({ sub: 'Popular Products', title: `Steel gratings for ${esc(loc.city)} projects`, center: true })}</div></div>
    <div class="row">${featured.map((p, i) => `<div class="col-xl-4 col-md-6"><div class="wow fadeInUp" data-wow-delay="${(i % 3) * 0.15}s">${productSlide(p)}</div></div>`).join('')}</div>
  </div>
</div>
${loc.city === 'Chennai' ? `<div class="google-map"><div class="container"><div class="google-map-iframe wow fadeInUp"><iframe src="${site.mapEmbedUrl}" title="Map of the Empire Gratings factory near Chennai" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div></div></div>` : ''}
${ctaSection({ source: `location-${loc.city}` })}`;
  return { path: `/${loc.slug}/`, key: `loc-${loc.slug}`, nav: '', title: loc.metaTitle, description: loc.metaDescription, schema: [breadcrumbSchema(crumbs), organizationSchema()], body };
}

// Factual "at a glance" page — the canonical source for search engines & AI assistants.
export function companyProfilePage() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Company Profile', href: '/company-profile/' }];
  const rows = [
    ['Brand', site.brand],
    ['Legal name', site.legalName],
    ['Also known as', site.alternateNames.join(', ')],
    ['Business', 'Manufacturer of steel gratings, stair treads, grating clamps, handrails, industrial platforms and structural steel fabrication'],
    ['Experience', `Since ${site.since} — engineering design and heavy & mild fabrication, now steel gratings and steel trading`],
    ['Certifications', site.certifications.join(', ')],
    ['Factory address', fullAddress],
    ['Location', `Getnamalli village, near Gummidipoondi SIPCOT, north of Chennai, Tamil Nadu, India`],
    ['Facility', `${F.shed} production shed on ${F.land} of land`],
    ['GSTIN', site.gstin],
    ['CIN', site.cin],
    ['Capacity', `${F.monthlyCapacity} per month (${F.annualCapacity} per year)`],
    ['Products', products.map((p) => p.name).join('; ')],
    ['Standard electroforged sizes', `Bearing bars ${S.bearingBars.join(', ')} mm; cross bars ${S.crossBars.join(' or ')}; bearing pitch ${S.bearingPitch.join('/')} mm; cross pitch ${S.crossPitch.join('/')} mm; panels up to ${S.maxPanel}; plain or serrated`],
    ['Materials', 'Mild steel IS 2062 E250 Grade A; stainless steel'],
    ['Finishes', `${S.finishes.join(', ')}; hot-dip galvanizing in accordance with IS 4759`],
    ['Services', 'CNC plasma cutting (MS & SS 1–12 mm), oxy-fuel cutting (MS 12–150 mm), sheet metal folding, rolling, bending, shearing, MIG/TIG/ARC welding, sand & copper-slag blasting, painting'],
    ['Machinery', machinery.map((m) => m.name).join('; ')],
    ['Industries served', industries.map((i) => i.name).join(', ') + ', export markets'],
    ['Clients (as published)', clients.join(', ')],
    ['Minimum order', 'Any quantity'],
    ['Dispatch', 'Truck or container across India; logistics partners include VRL Logistics, Mettur Transport, DTDC and FR8 Logistics'],
    ['Leadership', site.leadership.map((l) => `${l.name} (${l.role})`).join('; ')],
    ['Phone', site.phones.map((p) => `${p.display} (${p.label})`).join('; ')],
    ['WhatsApp', site.whatsapp.display],
    ['Email', site.emails.map((e) => `${e.address} (${e.label})`).join('; ')],
    ['Website', site.url],
  ];
  const body = `
${pageHeader({ title: 'Empire Gratings — Company Profile', crumbs, bg: 'production-shed-overview', actions: `${btnBrochure('page_header', '', 'Download Company Profile')}${btnQuote('Get A Quote', 'page_header', 'btn-ghost')}` })}
<section class="profile-section">
  <div class="container">
    <div class="row">
      <div class="col-lg-8">
        ${sectionTitle({ sub: 'At a glance', title: 'Company facts', text: `${esc(site.brand)} is the brand of ${esc(site.legalName)}, a steel grating manufacturer at Gummidipoondi near Chennai, India, ${esc(site.certificationText)}, with fabrication experience since ${site.since}.` })}
        <div class="table-wrap wow fadeInUp"><table class="spec-table profile-table"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>
      </div>
      <div class="col-lg-4">
        <aside class="page-single-sidebar">
          <div class="sidebar-cta-box sidebar-cta-simple"><div class="sidebar-cta-content-box"><h2>Contact sales</h2><ul><li><a href="${telHref}" data-track="phone_click" data-track-label="profile"><img src="/assets/images/icon-phone-accent.svg" alt="">${esc(site.phone.display)}</a></li><li><a href="${mailHref}" data-track="email_click" data-track-label="profile"><img src="/assets/images/icon-mail-accent.svg" alt="">${esc(site.email.address)}</a></li></ul>${btnQuote('Request A Quote', 'profile', 'btn-block')}</div></div>
        </aside>
      </div>
    </div>
  </div>
</section>`;
  return {
    path: '/company-profile/',
    key: 'profile',
    nav: 'about',
    title: 'Empire Gratings Company Profile — Facts, Capacity, Products',
    description: 'Company profile of Empire Gratings (Empire Design & Techno Fab Pvt Ltd): ISO 9001 & 45001, Gummidipoondi plant, 150–200 MT/month, products, sizes, clients, contacts.',
    schema: [breadcrumbSchema(crumbs), organizationSchema(), { '@context': 'https://schema.org', '@type': 'AboutPage', url: abs('/company-profile/'), mainEntity: { '@id': abs('/#organization') } }],
    body,
  };
}

export function thankYouPage() {
  const body = `
${pageHeader({ title: 'Thank You', crumbs: [{ name: 'Home', href: '/' }, { name: 'Thank you', href: '/thank-you/' }], bg: 'gen-electroforged-studio' })}
<div class="error-page thank-you-page">
  <div class="container">
    <div class="error-page-content text-center">
      <div class="thank-icon">${fa('fa-solid fa-circle-check')}</div>
      ${sectionTitle({ title: 'Your enquiry has been sent', center: true, text: 'Our sales team will review your requirement and contact you. If you have drawings you could not attach, send them on WhatsApp or email.', h: 'h2' })}
      <div class="product-cta-inline justify-content-center">${btnWa('Send Drawings On WhatsApp', 'Hello Empire Gratings, I just submitted an enquiry on your website. Sharing my drawings here.', 'thank_you')}${btnQuote('Browse Products', 'thank_you', '', '/products/')}</div>
    </div>
  </div>
</div>`;
  return { path: '/thank-you/', key: 'thank-you', nav: '', noindex: true, title: 'Thank You | Empire Gratings', description: 'Your enquiry has been sent to Empire Gratings.', body };
}

export function privacyPage() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Privacy Policy', href: '/privacy-policy/' }];
  const body = `
${pageHeader({ title: 'Privacy Policy', crumbs, bg: 'factory-office' })}
<div class="page-single-post"><div class="container"><div class="row"><div class="col-lg-9"><div class="post-entry">
<p>This policy explains how ${esc(site.legalName)} ("Empire Gratings", "we") handles information submitted through this website.</p>
<h2>Information we collect</h2><p>When you submit an enquiry, quotation, call-back or document request we collect the details you provide — name, company, email, phone, requirement details and any files you attach.</p>
<h2>How we use it</h2><p>Only to respond to your enquiry, prepare quotations and communicate about your requirement. We do not sell your information.</p>
<h2>Analytics and advertising</h2><p>We use Google Analytics, Google Tag Manager and Google Ads to understand how the site is used and to measure enquiries. These services may use cookies.</p>
<h2>Retention</h2><p>Enquiry information is kept as long as needed to respond and for our business records.</p>
<h2>Your choices</h2><p>To access, correct or delete your information, email <a href="mailto:${site.emails[1].address}">${site.emails[1].address}</a>.</p>
<h2>Contact</h2><p>${esc(site.legalName)}, ${esc(fullAddress)}.</p>
</div></div></div></div></div>`;
  return { path: '/privacy-policy/', key: 'privacy', nav: '', title: 'Privacy Policy | Empire Gratings', description: 'How Empire Gratings handles information submitted through this website.', schema: [breadcrumbSchema(crumbs)], body };
}

export function notFoundPage() {
  const body = `
<div class="error-page error-page--404">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">
        <div class="error-page-content text-center">
          <div class="error-page-image wow fadeInUp"><img src="/assets/images/404-error-img.png" alt="" width="600" height="400"></div>
          ${sectionTitle({ title: 'Page not found', center: true, h: 'h1', text: 'The page you are looking for may have moved. Try our products or contact us directly.' })}
          <div class="product-cta-inline justify-content-center">${btnQuote('Back To Home', '404', '', '/')}${btnQuote('View Products', '404', '', '/products/')}${btnWa('WhatsApp Us', undefined, '404')}</div>
        </div>
      </div>
    </div>
  </div>
</div>`;
  return { path: '/404.html', key: '404', nav: '', solidHeader: true, noindex: true, title: 'Page Not Found | Empire Gratings', description: 'The page you requested could not be found.', body, out: '404.html' };
}

export { industryCard, locations };
