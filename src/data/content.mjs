// ---------------------------------------------------------------------------
// FAQs, knowledge-center guides, glossary, process data, locations.
// Empire-specific facts come from the questionnaire and the client's current
// website. General technical text is written as general information.
// ---------------------------------------------------------------------------
import { standardSizes as S } from './products.mjs';

export const manufacturingSteps = [
  ['Raw material procurement', 'Material received with Mill Test Certificates; grade and dimensions verified.', 'fa-solid fa-truck-ramp-box'],
  ['Cutting of flats & cross bars', 'Bearing bars and cross bars cut on shearing, cutting and CNC machines.', 'fa-solid fa-scissors'],
  ['Fabrication & welding', 'Electro-forging, press-locking or MIG / TIG / ARC welding.', 'fa-solid fa-fire-flame-curved'],
  ['Edge banding & frames', 'Panels banded; frames fabricated for trench and drain covers.', 'fa-solid fa-vector-square'],
  ['Dimensional & visual inspection', 'Bar spacing, alignment, squareness and weld quality checked.', 'fa-solid fa-ruler-combined'],
  ['Surface cleaning & finishing', 'Blasting and cleaning to prepare for the specified finish.', 'fa-solid fa-spray-can-sparkles'],
  ['Galvanizing or painting', 'Hot-dip galvanized (IS 4759), painted or self colour.', 'fa-solid fa-shield-halved'],
  ['Final quality inspection', 'Dimensions, appearance, markings and quantity against specification.', 'fa-solid fa-clipboard-check'],
  ['Packing & dispatch', 'Stacked, bundled, strapped, labelled and wrapped; truck or container.', 'fa-solid fa-truck-fast'],
];

export const qcStages = [
  { icon: 'fa-solid fa-file-circle-check', title: 'Raw material inspection', points: ['Material grade and dimensions verified', 'Mill Test Certificates (MTCs) checked'] },
  { icon: 'fa-solid fa-magnifying-glass', title: 'In-process inspection', points: ['Bar spacing, alignment and dimensions', 'Weld quality and fabrication accuracy'] },
  { icon: 'fa-solid fa-ruler-combined', title: 'Dimensional inspection', points: ['Length, width, thickness and squareness', 'Tolerances as per approved drawings'] },
  { icon: 'fa-solid fa-fire-flame-simple', title: 'Weld inspection', points: ['Visual inspection for cracks, porosity and incomplete fusion'] },
  { icon: 'fa-solid fa-shield-halved', title: 'Galvanizing / coating inspection', points: ['Coating thickness and surface finish', 'Uncoated areas, excess zinc, defects'] },
  { icon: 'fa-solid fa-clipboard-check', title: 'Final inspection', points: ['Dimensions, appearance, markings and quantity', 'Compliance with customer specification'] },
  { icon: 'fa-solid fa-box-open', title: 'Packing & dispatch inspection', points: ['Correct packing and labelling', 'Documentation checked before shipment'] },
];

// Machinery — questionnaire + current website + factory photos
export const machinery = [
  { name: 'Electro-forging grating welding machine', use: 'High-current resistance welding of bearing bars and twisted cross bars', icon: 'fa-solid fa-bolt' },
  { name: 'CNC plasma & oxy-fuel cutting machine', use: 'Plasma: MS & SS 1–12 mm · Oxy-fuel: MS 12–150 mm', icon: 'fa-solid fa-fire', img: 'cnc-plasma-cutting-machine' },
  { name: 'Hydraulic press brake', use: 'Sheet metal folding and bending', icon: 'fa-solid fa-compress', img: 'press-brake-machine' },
  { name: 'Plate rolling machines', use: 'Rolling plates and shells', icon: 'fa-solid fa-circle-notch', img: 'plate-rolling-machine' },
  { name: 'Hydraulic power press', use: 'Press-locking and forming', icon: 'fa-solid fa-weight-hanging', img: 'hydraulic-power-press' },
  { name: 'Hydraulic ironworker', use: 'Punching, shearing and notching sections', icon: 'fa-solid fa-scissors', img: 'hydraulic-ironworker' },
  { name: 'Radial drilling machine', use: 'Drilling plates, end plates and sections', icon: 'fa-solid fa-screwdriver', img: 'radial-drilling-machine' },
  { name: 'Grating cutting & automatic shearing machines', use: 'Cutting panels, flats and bars to size', icon: 'fa-solid fa-ruler-horizontal' },
  { name: 'Square twisting rod machine', use: 'Twisted square cross bars for electroforged grating', icon: 'fa-solid fa-rotate' },
  { name: 'MIG, TIG & ARC welding', use: 'SS gratings, frames, handrails and fabrication', icon: 'fa-solid fa-fire-flame-curved' },
  { name: 'Sand & copper-slag blasting', use: 'Surface preparation before painting', icon: 'fa-solid fa-wind', img: 'sand-blasting-equipment' },
  { name: 'Mobile crane & truck', use: 'Material handling, loading and dispatch', icon: 'fa-solid fa-truck-pickup', img: 'loading-crane-truck' },
];

export const rawMaterials = [
  'MS flat bars (bearing bars) — IS 2062 E250 Grade A',
  'MS square bars (cross bars), twisted in-house',
  'Stainless steel flat bars and round / square bars',
  'MS plates and structural sections (angles, channels, flats)',
  'MS pipes for handrails',
  'Welding electrodes, MIG wire, CO₂ shielding gas',
  'Primer and industrial paint',
  'Nuts, bolts and grating clamps',
  'Marking paint and identification tags',
  'Steel straps, wooden pallets and plastic wrap for packing',
];

export const galvanizingSteps = [
  ['Degreasing', 'Surface cleaning to remove oil and dirt.'],
  ['Acid pickling', 'Removes rust and mill scale.'],
  ['Water rinsing', 'Removes pickling residue.'],
  ['Fluxing', 'Prepares the clean steel to react with zinc.'],
  ['Drying', 'Panels dried before dipping.'],
  ['Zinc immersion', 'Dipped in molten zinc at approximately 450°C.'],
  ['Cooling / quenching', 'Cooled, and quenched if required.'],
  ['Final inspection', 'Coating thickness and surface finish checked.'],
];

export const orderSteps = [
  { icon: 'fa-solid fa-paper-plane', title: 'Send your requirement', text: 'Drawing, BOQ, sketch or site photo with sizes — upload, WhatsApp or email.' },
  { icon: 'fa-solid fa-clipboard-list', title: 'Technical review & quote', text: 'We confirm material, bar size, finish and quantity, then send a quotation.' },
  { icon: 'fa-solid fa-industry', title: 'Manufacture & inspect', text: 'Fabricated from MTC-verified steel, inspected in-process and before dispatch.' },
  { icon: 'fa-solid fa-truck-fast', title: 'Pack & dispatch', text: 'Bundled, strapped and labelled; dispatched by truck or container.' },
];

export const rfqChecklist = [
  'Drawing, layout or BOQ (PDF, DWG, image — anything works)',
  'Bearing bar size & pitch — or the load and span',
  'Material (MS / SS) and finish (galvanized, painted, self colour)',
  'Panel sizes and quantity',
  'Delivery location and required date',
];

export const faqs = [
  ['What is your minimum order quantity?', 'There is no fixed minimum. We accept any order quantity — from a single replacement panel to full project lots.'],
  ['What sizes of steel grating do you manufacture?', `Standard electroforged gratings use ${S.bearingBars.join(', ')} mm MS bearing bars with 6 or 8 mm twisted cross bars, bearing bar pitch of 30–50 mm and cross bar pitch of 40–100 mm. Panels are made up to 6000 × 1000 mm and cut to size. Custom sizes are made to drawing.`],
  ['Can you manufacture gratings to our drawings?', 'Yes. Most of our work is made to customer drawings and project specifications. Upload your drawing with the quote form, or send it on WhatsApp or email.'],
  ['Are you ISO certified?', 'Yes. Empire Design & Techno Fab is ISO 9001 and ISO 45001 certified. Certificate copies are shared on request.'],
  ['What is your manufacturing capacity?', 'Our monthly manufacturing capacity is 150–200 MT — an annual production capacity of 1,800–2,400 MT.'],
  ['What materials and finishes do you offer?', 'Mild steel (IS 2062 E250 Grade A) and stainless steel. Finishes: self colour, hot-dip galvanized (in accordance with IS 4759), painted, and electro-polished for stainless steel.'],
  ['What is the delivery lead time?', 'Lead time depends on the product, specification and quantity, and is confirmed with your quotation. Tell us your required date when you enquire.'],
  ['Where is your factory?', 'Our plant is at No. 241/1 & 2, Getnamalli to Sirupuzhalpettai Road, Getnamalli Village, Sirupuzhalpettai Post, Gummidipoondi – 601201, Tamil Nadu — near Gummidipoondi SIPCOT, north of Chennai.'],
  ['Do you supply across India?', 'Yes. Products are dispatched by truck or container after final inspection. Logistics partners we use include VRL Logistics, Mettur Transport, DTDC and FR8 Logistics. Export enquiries are welcome.'],
  ['Do you supply MS and GI steel sections?', 'Yes. We trade in MS pipe, round pipe, square tube, angle (ISA), channel (ISMC), I-beam (ISMB), square bar, round bar and flat, and the same range in GI. All types of steel products are also galvanized at our works.'],
  ['Which companies have you worked with?', 'Our team has served companies including Tata Projects, NTPC Vallur, Indian Oil Corporation, Thermax, Hero MotoCorp, Southern Railway, L&T, NHAI, Danieli India and Seftech India.'],
  ['Do you offer CNC plasma cutting and other job work?', 'Yes — CNC plasma cutting of MS & SS from 1 to 12 mm, oxy-fuel cutting of MS from 12 to 150 mm, sheet metal folding, rolling, sand / copper-slag blasting and painting.'],
  ['Can I send my drawings on WhatsApp?', 'Yes. WhatsApp your drawing, BOQ or site photos with dimensions to +91 90951 58999 and our team will respond.'],
];

// ---------------------------------------------------------------------------
// Glossary (terms as used on empiregratings.com + general grating terms)
// ---------------------------------------------------------------------------
export const glossary = [
  ['Bearing bar (load bar)', 'The load-carrying flat bars, in MS or stainless steel, that run in the direction of the grating span.'],
  ['Cross bar', 'The connecting bars that run across the bearing bars, usually at right angles. In electroforged grating these are square twisted bars.'],
  ['Span', 'The distance between the points of grating support. The direction of the bearing bars is called the span, even if it is shorter than the width.'],
  ['Width', 'The dimension perpendicular to the bearing bars — the direction of the cross bars.'],
  ['Bearing bar centres (pitch)', 'The centre-to-centre distance between bearing bars, e.g. 30, 35, 40, 41 or 50 mm.'],
  ['Cross bar centres (pitch)', 'The centre-to-centre distance between cross bars, e.g. 40, 50, 75 or 100 mm.'],
  ['Frame bar / banding bar', 'A flat bar welded to the ends or edges of a grating panel to close the bar ends and stiffen the panel.'],
  ['Cut-out', 'An area of grating removed to clear an obstruction or let pipes, ducts or columns pass through.'],
  ['Notch', 'A small cut-out at the edge or corner of a panel to fit around a column, bracket or structure.'],
  ['Toe plate (kick plate)', 'A vertical plate along an edge that stops tools and objects falling from a platform or walkway.'],
  ['Nosing', 'The front edge of a stair tread, often a chequered or serrated anti-slip strip.'],
  ['Serrated grating', 'Grating whose bearing bars have a notched top edge for extra slip resistance.'],
  ['Plain grating', 'Grating with smooth, non-serrated bearing bars.'],
  ['Electro-forging', 'A process that fuses cross bars into bearing bars using high electric current and hydraulic pressure.'],
  ['Press-locking', 'Assembling slotted bearing bars and cross bars by pressing them together under high pressure, without welding.'],
  ['Self colour', 'Supplied bare, without paint or galvanizing.'],
  ['Hot-dip galvanizing (HDG)', 'Coating steel with zinc by dipping it in molten zinc at around 450°C for corrosion protection.'],
  ['Grating clamp (saddle clamp)', 'A fastener that fixes grating to a support without welding.'],
  ['MTC', 'Mill Test Certificate — the steel mill’s certificate of chemical and mechanical properties for a batch of steel.'],
];

// ---------------------------------------------------------------------------
// Locations (genuinely useful local pages only)
// ---------------------------------------------------------------------------
export const locations = [
  {
    slug: 'steel-grating-manufacturer-chennai',
    city: 'Chennai',
    title: 'Steel Grating Manufacturer near Chennai',
    metaTitle: 'Steel Grating Manufacturer in Chennai | Empire Gratings',
    metaDescription: 'Steel grating manufacturer near Chennai — our Gummidipoondi plant makes electroforged, galvanized & SS gratings, stair treads and handrails. Get a quote.',
    intro: 'Our manufacturing plant is at Getnamalli, Gummidipoondi — near Gummidipoondi SIPCOT on the north side of Chennai. Buyers across the Chennai industrial belt can visit the factory, inspect material and collect or receive dispatches directly from the manufacturer.',
    points: [
      'Factory at Gummidipoondi, near SIPCOT — north of Chennai',
      'Close to the Ennore, Manali, Ponneri and Sri City industrial areas',
      'Factory visits and material inspection welcome by appointment',
      'Dispatch by truck with crane loading from our plant',
    ],
  },
  {
    slug: 'steel-grating-supplier-india',
    city: 'India',
    title: 'Steel Grating Supplier Across India',
    metaTitle: 'Steel Grating Supplier Across India | Empire Gratings',
    metaDescription: 'Empire Gratings supplies steel gratings, stair treads, handrails and fabrication across India from its Tamil Nadu plant. Export enquiries welcome.',
    intro: 'From our plant in Tamil Nadu we manufacture and dispatch steel gratings, stair treads, handrails and fabricated steel for projects across India. Products are packed for transport and dispatched by truck or container after final inspection.',
    points: [
      'Dispatch by truck or container across India',
      'Logistics partners include VRL Logistics, Mettur Transport, DTDC and FR8 Logistics',
      'Packed for transport: stacked, bundled, strapped, labelled and wrapped',
      'Export enquiries welcome',
    ],
  },
];

// ---------------------------------------------------------------------------
// Knowledge-center guides (HTML bodies)
// ---------------------------------------------------------------------------
const sizeTable = `<div class="table-wrap"><table class="table">
<thead><tr><th scope="col">Parameter</th><th scope="col">Standard options (Empire Gratings)</th></tr></thead>
<tbody>
<tr><th scope="row">Bearing bar (MS flat)</th><td>${S.bearingBars.join(', ')} mm</td></tr>
<tr><th scope="row">Cross bar (twisted square)</th><td>${S.crossBars.join(' or ')}</td></tr>
<tr><th scope="row">Bearing bar pitch (c/c)</th><td>${S.bearingPitch.join(', ')} mm</td></tr>
<tr><th scope="row">Cross bar pitch (c/c)</th><td>${S.crossPitch.join(', ')} mm</td></tr>
<tr><th scope="row">Maximum panel</th><td>${S.maxPanel}</td></tr>
<tr><th scope="row">Surface</th><td>${S.types.join(' or ')}</td></tr>
<tr><th scope="row">Finish</th><td>${S.finishes.join(', ')}</td></tr>
</tbody></table></div>`;

export const articles = [
  {
    slug: 'electroforged-grating-sizes',
    title: 'Electroforged Grating Sizes & Bearing Bar Chart',
    category: 'Specifications',
    readMins: 4,
    img: 'gen-electroforged-studio',
    excerpt: 'Standard bearing bar sizes, cross bar sizes, pitches and panel dimensions for electroforged steel gratings — and how to specify them.',
    description: 'Standard electroforged steel grating sizes: bearing bars 25×3 to 50×5 mm, 6/8 mm cross bars, 30–50 mm and 40–100 mm pitch, panels up to 6000×1000 mm.',
    related: ['electroforged-steel-gratings', 'galvanized-steel-gratings', 'ms-gratings'],
    body: `
<p>Electroforged steel grating is specified by three things: the <strong>bearing bar</strong> (depth × thickness), the <strong>bar spacing</strong> in both directions, and the <strong>panel size</strong>. Getting these right in your RFQ is the fastest way to an accurate quotation.</p>
<h2>Standard sizes we manufacture</h2>
${sizeTable}
<p>A common way to write a grating specification is <em>bearing bar size / bearing bar pitch × cross bar pitch</em> — for example <strong>30×5 mm, 30 × 100 mm pitch</strong>.</p>
<h2>How to choose the bearing bar</h2>
<p>Deeper and thicker bearing bars carry more load over longer spans. The right section depends on the load (pedestrian, trolley, forklift, vehicle), the clear span between supports and your deflection limit. Your design engineer or consultant should specify the load and span; we then confirm a section to suit.</p>
<h2>Bar spacing</h2>
<ul>
<li><strong>Bearing bar pitch</strong> (30–50 mm): closer pitch gives a stiffer panel and smaller openings — useful where small objects or heels must not fall through.</li>
<li><strong>Cross bar pitch</strong> (40–100 mm): 100 mm is common for general walkways; closer cross bar pitch is used for heavier duty or where a finer mesh is needed.</li>
</ul>
<h2>Panel size</h2>
<p>Panels are produced up to 6000 mm long and 1000 mm wide and then cut to your exact span and width. Remember that the span is always measured along the bearing bars.</p>
<h2>Plain or serrated</h2>
<p>Serrated bearing bars add slip resistance for wet, oily or sloping areas. Plain bars are standard for general use.</p>
`,
  },
  {
    slug: 'steel-grating-rfq-checklist',
    title: 'What to Include in a Steel Grating RFQ',
    category: 'Procurement',
    readMins: 5,
    img: 'gen-galvanized-stack',
    excerpt: 'The details that let a manufacturer quote steel grating accurately the first time — and avoid weeks of back-and-forth.',
    description: 'A practical checklist for procurement teams and engineers: the information to include in a steel grating RFQ for an accurate, comparable quotation.',
    related: ['customized-gratings', 'electroforged-steel-gratings', 'platform-gratings'],
    body: `
<p>An incomplete request for quotation is the most common reason grating quotes take longer than they should. The checklist below covers what a manufacturer needs to quote accurately the first time.</p>
<h2>1. Drawing, layout or BOQ</h2>
<p>A layout drawing showing panel sizes, openings and cut-outs is ideal. A BOQ, a marked-up sketch or site photos with measured dimensions also work.</p>
<h2>2. Grating type</h2>
<p>Electroforged, manual welded, press-locked or heavy-duty — or an application product such as trench covers, drain gratings or stair treads. If unsure, describe the application.</p>
<h2>3. Bearing bar size and pitch — or the load</h2>
<p>Specify bearing bar depth, thickness and spacing if your drawing defines them. If not, state the <strong>load requirement</strong> and the <strong>clear span</strong> between supports.</p>
<h2>4. Material and finish</h2>
<ul><li><strong>Material:</strong> mild steel or stainless steel (state the SS grade).</li><li><strong>Finish:</strong> hot-dip galvanized, painted, self colour or electro-polished.</li></ul>
<h2>5. Quantity and panel sizes</h2>
<p>Number of panels per size, or total area with panel size limits. Mention banding, cut-out banding and panel marking.</p>
<h2>6. Accessories</h2>
<p>Grating clamps, trench frames, stair tread nosing and end plates, and handrails if part of the package.</p>
<h2>7. Delivery location, date and documents</h2>
<p>Where and when you need it, and whether you need Mill Test Certificates or inspection reports with dispatch.</p>
`,
  },
  {
    slug: 'electroforged-vs-press-locked-grating',
    title: 'Electroforged vs Press-Locked Grating',
    category: 'Product Comparison',
    readMins: 4,
    img: 'gen-press-locked',
    excerpt: 'Two ways to join bearing bars and cross bars — welded and weld-free. How each is made and where each is typically used.',
    description: 'How electroforged and press-locked steel gratings are manufactured, how they differ, and what to consider when choosing between them.',
    related: ['electroforged-steel-gratings', 'press-locked-steel-gratings', 'manual-welded-gratings'],
    body: `
<p>Most steel gratings are made from <strong>bearing bars</strong> (flat bars on edge that carry the load) and <strong>cross bars</strong> (which hold the bearing bars at a fixed spacing). The difference between electroforged and press-locked grating is how they are joined.</p>
<h2>Electroforged grating</h2>
<p>Square twisted cross rods are fused into the bearing bars with high current and pressure. Every intersection is welded, making a one-piece panel — the standard choice for industrial floors, platforms, walkways and stair treads.</p>
<h2>Press-locked grating</h2>
<p>Slotted bearing bars and cross bars are pressed together under high pressure. The bars lock mechanically without welding and sit flush, giving a neat, uniform mesh often used in architectural and visible areas.</p>
<div class="table-wrap"><table class="table"><thead><tr><th scope="col"></th><th scope="col">Electroforged</th><th scope="col">Press-locked</th></tr></thead><tbody>
<tr><th scope="row">Joint</th><td>Resistance-welded at each intersection</td><td>Slotted bars pressed together</td></tr>
<tr><th scope="row">Surface</th><td>Cross bars slightly proud (&gt;1 mm) for grip</td><td>Bars flush</td></tr>
<tr><th scope="row">Typical use</th><td>Floors, platforms, walkways, treads</td><td>Architectural, visible areas</td></tr>
</tbody></table></div>
<h2>And manual welded grating?</h2>
<p>Manual welded grating is hand-welded, which allows heavier or non-standard bars and shapes — useful for drainage areas, machine handling and heavy vehicular traffic.</p>
`,
  },
  {
    slug: 'serrated-vs-plain-grating',
    title: 'Serrated vs Plain Steel Grating',
    category: 'Safety',
    readMins: 3,
    img: 'gen-serrated-closeup',
    excerpt: 'When serrated bearing bars are worth specifying — and when plain grating is the better choice.',
    description: 'The difference between serrated and plain steel grating, where serrated grating improves slip resistance, and how to specify it.',
    related: ['electroforged-steel-gratings', 'stair-treads', 'walkway-gratings'],
    body: `
<p><strong>Plain</strong> grating has smooth-topped bearing bars. <strong>Serrated</strong> grating has a notched top edge on the bearing bars that bites into footwear, improving slip resistance.</p>
<h2>Where serrated grating helps</h2>
<ul><li>Wet, oily or greasy areas</li><li>Outdoor walkways exposed to rain</li><li>Ramps and sloping walkways</li><li>Stair treads and landings</li><li>Food, chemical and marine environments</li></ul>
<h2>Where plain grating is fine</h2>
<p>Dry indoor platforms, mezzanines, trench covers and general walkways — where cost matters and slip risk is low.</p>
<h2>Things to know</h2>
<p>In electroforged grating the twisted cross bars already stand slightly proud of the bearing bars, which adds some grip even on plain grating. Serrations slightly reduce the effective bar depth, so mention serration when you specify the load and span.</p>
<p>Empire Gratings supplies electroforged grating with plain or serrated bearing bars.</p>
`,
  },
  {
    slug: 'what-is-hot-dip-galvanizing',
    title: 'What Is Hot-Dip Galvanizing of Steel Grating?',
    category: 'Galvanizing',
    readMins: 4,
    img: 'gen-galvanized-stack',
    excerpt: 'How hot-dip galvanizing protects steel gratings from corrosion, the steps in the process, and what is inspected afterwards.',
    description: 'An explanation of the hot-dip galvanizing process for steel gratings — surface preparation, zinc immersion and coating inspection.',
    related: ['galvanized-steel-gratings', 'trench-cover-gratings', 'ms-gratings'],
    body: `
<p>Hot-dip galvanizing (HDG) protects carbon steel from corrosion by coating it in zinc. The steel is dipped in molten zinc, which bonds with the surface. Because the whole panel is dipped, faces, edges and welds are all coated.</p>
<h2>The process</h2>
<ol><li><strong>Degreasing</strong> — removes oil and dirt.</li><li><strong>Acid pickling</strong> — removes rust and mill scale.</li><li><strong>Rinsing</strong> — removes pickling residue.</li><li><strong>Fluxing</strong> — prepares the surface to react with zinc.</li><li><strong>Drying</strong>.</li><li><strong>Immersion</strong> in molten zinc at about 450°C.</li><li><strong>Cooling</strong> — and quenching if required.</li><li><strong>Inspection</strong> — coating thickness and finish.</li></ol>
<h2>What is checked afterwards</h2>
<ul><li>Zinc coating thickness</li><li>Complete coverage — no bare spots</li><li>Adhesion and finish</li><li>Excess zinc and surface defects</li></ul>
<h2>Before or after fabrication?</h2>
<p>For gratings, galvanizing after fabrication is standard so that cut edges and welds are coated. In India, HDG is commonly specified to IS 4759.</p>
`,
  },
  {
    slug: 'ms-vs-ss-gratings',
    title: 'MS vs SS Gratings: Choosing the Right Material',
    category: 'Materials',
    readMins: 4,
    img: 'gen-ss-grating',
    excerpt: 'Mild steel or stainless steel? The trade-offs between cost, corrosion resistance and finish for industrial gratings.',
    description: 'A comparison of mild steel (MS) and stainless steel (SS) gratings — how they are made, protected, and where each is typically used.',
    related: ['ms-gratings', 'ss-gratings', 'galvanized-steel-gratings'],
    body: `
<p>Most industrial gratings are made from <strong>mild steel (MS)</strong> or <strong>stainless steel (SS)</strong>. The choice comes down to environment, hygiene and budget.</p>
<h2>Mild steel</h2>
<p>Strong, available and economical — the default for flooring, platforms, walkways and trench covers. It needs protection: hot-dip galvanizing, or paint in protected indoor areas.</p>
<h2>Stainless steel</h2>
<p>Corrosion resistant without coating and easy to clean — typical in food, pharma, chemical, washdown and coastal areas. It costs more, and the grade should match the environment.</p>
<div class="table-wrap"><table class="table"><thead><tr><th scope="col"></th><th scope="col">MS grating</th><th scope="col">SS grating</th></tr></thead><tbody>
<tr><th scope="row">Corrosion protection</th><td>Galvanizing or paint</td><td>Inherent</td></tr>
<tr><th scope="row">Relative cost</th><td>Lower</td><td>Higher</td></tr>
<tr><th scope="row">Hygiene / washdown</th><td>Limited</td><td>Well suited</td></tr>
</tbody></table></div>
<p>We make MS gratings from IS 2062 E250 Grade A steel and SS gratings from stainless flats and cross rods, MIG welded and surface finished or electro-polished.</p>
`,
  },
  {
    slug: 'how-to-calculate-grating-weight',
    title: 'How to Calculate Steel Grating Weight',
    category: 'Engineering',
    readMins: 4,
    img: 'gen-heavy-duty',
    excerpt: 'A simple method to estimate the weight of steel grating per square metre from bar sizes and spacing — with a free calculator.',
    description: 'How to estimate steel grating weight per square metre from bearing bar size, bar pitch and cross bar size, with a worked example and free online calculator.',
    related: ['electroforged-steel-gratings', 'ms-gratings', 'galvanized-steel-gratings'],
    body: `
<p>Knowing the approximate weight of a grating helps with transport planning, structural checks and cost comparisons. You can estimate it from the bar sizes and spacing.</p>
<h2>The method</h2>
<p>Steel has a density of about <strong>7,850 kg/m³</strong>. For one square metre of grating:</p>
<ul>
<li><strong>Bearing bars per metre</strong> = 1000 ÷ bearing bar pitch (mm)</li>
<li><strong>Bearing bar weight</strong> (kg/m²) ≈ bars per metre × depth (mm) × thickness (mm) × 0.00785</li>
<li><strong>Cross bars per metre</strong> = 1000 ÷ cross bar pitch (mm)</li>
<li><strong>Cross bar weight</strong> (kg/m²) ≈ cross bars per metre × (bar size in mm)² × 0.00785</li>
</ul>
<h2>Worked example</h2>
<p>25×3 mm bearing bars at 30 mm pitch, 6 mm cross bars at 100 mm pitch:</p>
<ul><li>Bearing bars: 33.3 × 25 × 3 × 0.00785 ≈ 19.6 kg/m²</li><li>Cross bars: 10 × 36 × 0.00785 ≈ 2.8 kg/m²</li><li><strong>Total ≈ 22.4 kg/m²</strong> (self colour, before banding)</li></ul>
<p>Banding bars, cut-outs and galvanizing change the final weight, so treat this as an estimate. <a href="/resources/grating-weight-calculator/">Try the grating weight calculator</a> or ask us for exact weights with your quotation.</p>
`,
  },
];

export const articleBySlug = Object.fromEntries(articles.map((a) => [a.slug, a]));
