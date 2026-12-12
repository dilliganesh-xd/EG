// ---------------------------------------------------------------------------
// Print brochure (A4) → rendered to PDF by tools/make-pdf.ps1 (headless Edge).
// Output: /assets/downloads/Empire-Gratings-Company-Profile.pdf
// Built from the same data as the website so it never goes out of date.
// ---------------------------------------------------------------------------
import { site, yearsSince } from '../data/site.mjs';
import { products, categories, standardSizes as S } from '../data/products.mjs';
import { industries } from '../data/industries.mjs';
import { clients } from '../data/clients.mjs';
import { qcStages, machinery, manufacturingSteps } from '../data/content.mjs';
import { esc } from '../lib/layout.mjs';
const imgSrc = (key) => `/_print/img/${key}.jpg`; // JPEG copies (see tools/make-print-images.py)

const A = site.address;
const chunk = (arr, n) => arr.reduce((acc, x, i) => (i % n ? acc[acc.length - 1].push(x) : acc.push([x]), acc), []);
const footer = (n) => `<footer class="pf"><span>Empire Gratings · ${esc(site.shortLegal)}</span><span>${esc(site.phone.display)} · ${esc(site.email.address)} · empiregratings.com</span><span>${n}</span></footer>`;

export function brochureHtml() {
  let n = 3; // cover, about, manufacturing come first
  const productPages = chunk(products, 4).map((group) => `
<section class="page">
  <header class="ph"><span>Product catalogue</span><strong>${esc(categories.find((c) => c.id === group[0].category).name)}</strong></header>
  <div class="pgrid">${group.map((p) => `
    <article class="pcard">
      <div class="pimg" style="background-image:url('${imgSrc(p.img, 600)}')"></div>
      <div class="pbody">
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.card)}</p>
        <ul>${p.specs.slice(0, 4).map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join('')}</ul>
        <p class="plink">empiregratings.com/products/${p.slug}/</p>
      </div>
    </article>`).join('')}
  </div>
  ${footer(++n)}
</section>`);

  return `<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow">
<title>Empire Gratings — Company Profile &amp; Product Catalogue</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400..700&display=swap">
<style>
@font-face{font-family:Clash;src:url(/assets/fonts/ClashGrotesk-Variable.woff2) format("woff2");font-weight:200 700}
@page{size:A4;margin:0}
*{box-sizing:border-box}html,body{margin:0;padding:0}
html,body{background:#fff}body{font-family:"DM Sans",Arial,sans-serif;color:#2c3642;font-size:10.5pt;line-height:1.5;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3{font-family:Clash,Arial,sans-serif;color:#172A46;margin:0;font-weight:600;line-height:1.1}
.page{background:#fff;position:relative;width:210mm;height:297mm;padding:18mm 16mm 22mm;overflow:hidden;page-break-after:always;break-after:page}
.page:last-child{page-break-after:auto}
.ph{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #FB7E14;padding-bottom:4mm;margin-bottom:8mm;font-size:9pt;text-transform:uppercase;letter-spacing:.14em;color:#6b7684}
.ph strong{font-family:Clash;font-size:15pt;letter-spacing:0;text-transform:none;color:#172A46}
.pf{position:absolute;left:16mm;right:16mm;bottom:9mm;display:flex;justify-content:space-between;font-size:7.5pt;color:#8591a0;border-top:1px solid #e1e6ec;padding-top:3mm}
.eyebrow{display:inline-block;font-size:8.5pt;letter-spacing:.16em;text-transform:uppercase;color:#963F00;font-weight:700;margin-bottom:3mm}
/* cover */
.cover{padding:0;color:#fff;background:#172A46}
.cover .bg{position:absolute;inset:0;background-size:cover;background-position:center}
.cover .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,18,32,.55) 0%,rgba(6,18,32,.35) 40%,rgba(6,18,32,.95) 78%)}
.cover .in{position:absolute;inset:0;padding:18mm 16mm;display:flex;flex-direction:column}
.cover img.logo{width:80mm}
.cover h1{color:#fff;font-size:34pt;margin-top:auto;max-width:170mm}
.cover h1 span{color:#FB7E14}
.cover .sub{font-size:12.5pt;color:#dfe6ee;margin:5mm 0 8mm;max-width:160mm}
.badges{display:flex;gap:3mm;flex-wrap:wrap}
.badges span{border:1px solid rgba(255,255,255,.35);border-radius:20mm;padding:1.8mm 4mm;font-size:9pt;font-weight:600}
.cstrip{margin-top:10mm;padding-top:6mm;border-top:1px solid rgba(255,255,255,.25);display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;font-size:9pt;color:#dfe6ee}
.cstrip b{display:block;color:#fff;font-size:10.5pt}
/* about */
.lead{font-size:12pt;color:#172A46;margin:0 0 5mm}
.two{display:grid;grid-template-columns:1.15fr .85fr;gap:9mm}
.facts{display:grid;grid-template-columns:1fr 1fr;gap:3mm;margin:6mm 0}
.fact{background:#FBF7EF;border-radius:3mm;padding:4mm}
.fact b{display:block;font-family:Clash;font-size:16pt;color:#172A46;font-weight:600}
.fact span{font-size:8.5pt;color:#5c6670}
.photo{border-radius:3mm;background-size:cover;background-position:center}
.certs{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin-top:6mm}
.cert{border:1px solid #e1e6ec;border-radius:3mm;padding:3.5mm;text-align:center}
.cert b{display:block;font-family:Clash;font-size:12pt;color:#963F00}
.cert span{font-size:8pt}
.people{display:flex;gap:4mm;margin-top:5mm}
.people div{flex:1;background:#172A46;color:#fff;border-radius:3mm;padding:4mm}
.people b{display:block;font-family:Clash;font-size:11pt}
.people span{font-size:8.5pt;color:#FB7E14}
/* gallery */
.gal{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:30mm;gap:3mm;margin-bottom:4mm}
.gal .photo:first-child{grid-column:span 2;grid-row:span 2}
.mach{columns:2;column-gap:8mm;font-size:8.2pt;margin:0;padding:0;list-style:none}
.mach li{break-inside:avoid;padding:1.6mm 0;border-bottom:1px solid #e9edf2}
.mach b{color:#172A46}
/* products */
.pgrid{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:6mm;height:228mm}
.pcard{border:1px solid #e1e6ec;border-radius:3.5mm;overflow:hidden;display:flex;flex-direction:column}
.pimg{height:48mm;background-size:cover;background-position:center}
.pbody{padding:4mm 4.5mm;display:flex;flex-direction:column;flex:1}
.pbody h3{font-size:13pt;margin-bottom:1.5mm}
.pbody p{margin:0 0 2mm;font-size:9pt}
.pbody ul{margin:0;padding-left:4mm;font-size:8.3pt;line-height:1.45}
.pbody b{color:#172A46}
.plink{margin-top:auto!important;color:#963F00;font-size:8pt!important;font-weight:600}
/* specs & qc */
table{width:100%;border-collapse:collapse;font-size:9.5pt;margin-bottom:7mm}
th,td{text-align:left;padding:2.6mm 3.5mm;border-bottom:1px solid #e1e6ec;vertical-align:top}
th{width:38%;background:#FBF7EF;color:#172A46;font-weight:600}
.qc{display:grid;grid-template-columns:repeat(2,1fr);gap:3mm}
.qc div{border-left:3px solid #FB7E14;background:#F7F8FA;padding:3mm 4mm;font-size:8.8pt}
.qc b{display:block;color:#172A46;font-family:Clash;font-size:10.5pt}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin-bottom:6mm}
.steps div{background:#172A46;color:#dfe6ee;border-radius:3mm;padding:3mm;font-size:8.3pt}
.steps b{display:block;color:#fff;font-size:9.5pt}
.steps i{font-style:normal;color:#FB7E14;font-family:Clash;font-size:13pt}
/* industries */
.inds{display:grid;grid-template-columns:repeat(2,1fr);gap:3mm;margin-bottom:8mm}
.inds div{padding:3mm 4mm;border:1px solid #e1e6ec;border-radius:3mm;font-size:8.6pt}
.inds b{display:block;color:#172A46;font-size:10.5pt;font-family:Clash}
.clients{display:flex;flex-wrap:wrap;gap:2.5mm}
.clients span{background:#172A46;color:#fff;border-radius:20mm;padding:2mm 4.5mm;font-weight:600;font-size:9.5pt}
/* back */
.back{background:#172A46;color:#dfe6ee}
.back h2{color:#fff;font-size:30pt;margin:30mm 0 6mm}
.back h2 span{color:#FB7E14}
.cgrid{display:grid;grid-template-columns:1fr 1fr;gap:6mm;margin-top:10mm}
.cgrid div{border:1px solid rgba(255,255,255,.18);border-radius:3mm;padding:5mm}
.cgrid b{display:block;color:#FB7E14;font-size:8.5pt;letter-spacing:.14em;text-transform:uppercase;margin-bottom:2mm}
.cgrid p{margin:0;color:#fff;font-size:11pt}
.back img.logo{width:72mm}
</style></head><body>

<section class="page cover">
  <div class="bg" style="background-image:url('${imgSrc('factory-exterior-gummidipoondi', 1600)}')"></div><div class="shade"></div>
  <div class="in">
    <img class="logo" src="/assets/img/logo-white-640.png" alt="Empire Design &amp; Technofab Pvt Ltd">
    <h1>India's trusted <span>steel grating</span> manufacturer</h1>
    <p class="sub">Company profile &amp; product catalogue — electroforged, manual welded, galvanized &amp; stainless steel gratings, stair treads, clamps, handrails and fabrication, made to your drawing near Chennai.</p>
    <div class="badges"><span>${esc(site.certificationText)}</span><span>Since ${site.since}</span><span>${esc(site.facility.monthlyCapacity)} / month</span><span>Any order quantity</span></div>
    <div class="cstrip"><div><b>${esc(site.phone.display)}</b>Sales &amp; WhatsApp</div><div><b>${esc(site.email.address)}</b>Quotations</div><div><b>empiregratings.com</b>Gummidipoondi – ${A.postalCode}, Tamil Nadu</div></div>
  </div>
</section>

<section class="page">
  <header class="ph"><span>About us</span><strong>${yearsSince()}+ years of engineering &amp; fabrication</strong></header>
  <div class="two">
    <div>
      <span class="eyebrow">Who we are</span>
      <p class="lead">${esc(site.brand)} is the brand of ${esc(site.legalName)} — a steel grating and fabrication manufacturer at Getnamalli village, ${esc(site.facility.near)}.</p>
      <p>Our journey began in ${site.since} with engineering design and heavy &amp; mild fabrication for companies such as L&amp;T, NHAI, Southern Railway, Hero MotoCorp and Thermax. Today we manufacture electroforged and manual welded gratings, drain and trench covers, cut-out gratings, stair treads, grating clamps and handrails, and offer CNC plasma cutting, folding, rolling, blasting and painting.</p>
      <div class="facts">
        <div class="fact"><b>${esc(site.facility.land)}</b><span>Manufacturing site</span></div>
        <div class="fact"><b>${esc(site.facility.shed)}</b><span>Production shed</span></div>
        <div class="fact"><b>${esc(site.facility.monthlyCapacity)}</b><span>Monthly capacity</span></div>
        <div class="fact"><b>${esc(site.facility.annualCapacity)}</b><span>Annual capacity</span></div>
      </div>
      <span class="eyebrow">Leadership</span>
      <div class="people">${site.leadership.map((l) => `<div><b>${esc(l.name)}</b><span>${esc(l.role)}</span></div>`).join('')}</div>
    </div>
    <div>
      <div class="photo" style="height:120mm;background-image:url('${imgSrc('production-bay-overhead-crane', 1000)}')"></div>
      <div class="photo" style="height:62mm;margin-top:4mm;background-image:url('${imgSrc('galvanized-stair-tower', 1000)}')"></div>
    </div>
  </div>
  <div class="certs">
    <div class="cert"><b>ISO 9001</b><span>Quality management</span></div>
    <div class="cert"><b>ISO 45001</b><span>Health &amp; safety</span></div>
    <div class="cert"><b>IS 2062 E250 A</b><span>Mild steel</span></div>
    <div class="cert"><b>IS 4759</b><span>Hot-dip galvanizing</span></div>
  </div>
  ${footer(2)}
</section>

<section class="page">
  <header class="ph"><span>Manufacturing</span><strong>Our plant at Gummidipoondi</strong></header>
  <div class="gal">${['gen-cnc-plasma', 'press-brake-machine', 'plate-rolling-machine', 'gen-fab-shop', 'loading-crane-truck', 'gen-galvanized-stack', 'hydraulic-ironworker'].map((k) => `<div class="photo" style="background-image:url('${imgSrc(k, 1000)}')"></div>`).join('')}</div>
  <span class="eyebrow">Machinery</span>
  <ul class="mach">${machinery.map((m) => `<li><b>${esc(m.name)}</b> — ${esc(m.use)}</li>`).join('')}</ul>
  ${footer(3)}
</section>
${productPages.join('')}

<section class="page">
  <header class="ph"><span>Specifications</span><strong>Standard sizes &amp; manufacturing process</strong></header>
  <span class="eyebrow">Standard electroforged grating sizes</span>
  <table><tbody>
    <tr><th>Bearing bars (MS flat)</th><td>${S.bearingBars.join(', ')} mm</td></tr>
    <tr><th>Cross bars (twisted square)</th><td>${S.crossBars.join(' or ')}</td></tr>
    <tr><th>Bearing bar pitch (c/c)</th><td>${S.bearingPitch.join(', ')} mm</td></tr>
    <tr><th>Cross bar pitch (c/c)</th><td>${S.crossPitch.join(', ')} mm</td></tr>
    <tr><th>Maximum panel</th><td>${S.maxPanel} — cut to size</td></tr>
    <tr><th>Surface / finish</th><td>${S.types.join(' or ')} · ${S.finishes.join(', ')}</td></tr>
  </tbody></table>
  <span class="eyebrow">Manufacturing process</span>
  <div class="steps">${manufacturingSteps.map(([t, d], i) => `<div><i>${String(i + 1).padStart(2, '0')}</i><b>${esc(t)}</b>${esc(d)}</div>`).join('')}</div>
  ${footer(n + 1)}
</section>

<section class="page">
  <header class="ph"><span>Quality</span><strong>Inspected at every stage</strong></header>
  <p class="lead">Seven inspection points, from Mill Test Certificate verification on arrival to packing and documentation checks before shipment. ${esc(site.certificationText)}.</p>
  <div class="qc">${qcStages.map((q) => `<div><b>${esc(q.title)}</b>${q.points.map(esc).join(' · ')}</div>`).join('')}</div>
  <div class="two" style="margin-top:8mm">
    <div class="photo" style="height:78mm;background-image:url('${imgSrc('gen-electroforged-studio')}')"></div>
    <div class="photo" style="height:78mm;background-image:url('${imgSrc('loading-crane-truck')}')"></div>
  </div>
  <p style="margin-top:6mm">Products are stacked, bundled, strapped, labelled and wrapped, then crane-loaded and dispatched by truck or container across India. Logistics partners we use include VRL Logistics, Mettur Transport, DTDC and FR8 Logistics.</p>
  ${footer(n + 2)}
</section>

<section class="page">
  <header class="ph"><span>Markets</span><strong>Industries &amp; clients</strong></header>
  <div class="inds">${industries.map((i) => `<div><b>${esc(i.name)}</b>${esc(i.uses.slice(0, 3).join(' · '))}</div>`).join('')}</div>
  <span class="eyebrow">Companies our team has worked with</span>
  <div class="clients">${clients.map((c) => `<span>${esc(c)}</span>`).join('')}</div>
  ${footer(n + 3)}
</section>

<section class="page back">
  <img class="logo" src="/assets/img/logo-white-640.png" alt="">
  <h2>Send your drawing.<br><span>Get a quotation.</span></h2>
  <p style="font-size:12pt;max-width:150mm">Share a drawing, BOQ or just the sizes and quantity — our team reviews every enquiry and responds with questions or a quotation, for any order quantity.</p>
  <div class="cgrid">
    <div><b>Sales &amp; WhatsApp</b>${site.phones.map((p) => `<p>${esc(p.display)}</p>`).join('')}</div>
    <div><b>Email</b>${site.emails.map((e) => `<p>${esc(e.address)}</p>`).join('')}</div>
    <div style="grid-column:span 2"><b>Factory</b><p>${esc(site.shortLegal)}<br>${esc(A.street)},<br>${esc(A.city)} – ${A.postalCode}, ${esc(A.district)} District, ${esc(A.state)}, India</p></div>
    <div style="grid-column:span 2"><b>Online</b><p>empiregratings.com · Request a quote: empiregratings.com/request-a-quote/</p></div>
  </div>
</section>
</body></html>`;
}
