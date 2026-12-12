// ---------------------------------------------------------------------------
// SITE CONFIGURATION — single source of truth for NAP, contact, analytics.
// Sources: Business Discovery Questionnaire + client's current public site
// (empiregratings.com). Change once here, rebuild, every page updates.
// ---------------------------------------------------------------------------

export const site = {
  url: 'https://empiregratings.com',
  urlIsPlaceholder: false,

  brand: 'Empire Gratings',
  legalName: 'Empire Design and Techno-Fab Private Limited',
  shortLegal: 'Empire Design & Techno Fab Pvt. Ltd.',
  alternateNames: ['Empire Design & Techno Fab', 'Empire Techfab', 'EDTF', 'Empire Design and Techno Fab Pvt Ltd'],
  since: '2012', // client confirmed "Since 2012"
  tagline: 'Steel Gratings, Stair Treads, Handrails & Fabrication',
  certifications: ['ISO 9001', 'ISO 45001'], // client approved wording (no version years)
  certificationText: 'ISO 9001 & ISO 45001 certified',

  leadership: [ // client confirmed 2026-11-02
    { name: 'Mr. Raja Natarajan', role: 'Chief Executive Officer' },
    { name: 'Mrs. Nivetha Subramani', role: 'Managing Director' },
    { name: 'Mrs. Kalpana Harikrishnan', role: 'Director' },
  ],

  facility: {
    location: 'Getnamalli, Gummidipoondi',
    near: 'near Gummidipoondi SIPCOT, about 50 km north of Chennai',
    openLand: '3-acre', // client confirmed 2026-11-02: 20,000 sq.ft shed + 3 acres of open land
    land: '3 acres',
    shed: '20,000 sq.ft',
    monthlyCapacity: '150–200 MT',
    annualCapacity: '1,800–2,400 MT',
  },

  // ---- Contact (from empiregratings.com) ----
  phone: { display: '+91 90951 58999', href: '+919095158999', placeholder: false },
  phones: [
    { display: '+91 90951 58999', href: '+919095158999', label: 'Sales & WhatsApp' },
    { display: '+91 90950 58999', href: '+919095058999', label: 'Office' },
    { display: '+91 90430 43091', href: '+919043043091', label: 'Enquiries' },
  ],
  whatsapp: { number: '919095158999', display: '+91 90951 58999', placeholder: false },
  email: { address: 'sales@empiregratings.com', placeholder: false },
  emails: [
    { address: 'sales@empiregratings.com', label: 'Sales & quotations' },
    { address: 'info@empiregratings.com', label: 'General enquiries' },
    { address: 'purchase@empiregratings.com', label: 'Purchase / vendors' },
  ],
  address: {
    street: 'No. 241/1 & 2, Getnamalli to Sirupuzhalpettai Road, Getnamalli Village, Sirupuzhalpettai Post',
    locality: 'Getnamalli, Gummidipoondi',
    city: 'Gummidipoondi',
    district: 'Tiruvallur',
    state: 'Tamil Nadu',
    postalCode: '601201',
    country: 'IN',
    countryName: 'India',
    placeholder: false,
  },
  hours: 'Mon – Sat, 9:00 AM – 6:00 PM', // client confirmed 2026-11-02
  hoursPlaceholder: false,
  enquiryHours: 'WhatsApp & email enquiries 24 × 7',
  responseTime: '', // e.g. 'within one working day' — only if sales can keep it
  mapQuery: 'Empire Design and Techno Fab Pvt Ltd, Getnamalli, Gummidipoondi 601201',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Getnamalli%2C%20Sirupuzhalpettai%2C%20Gummidipoondi%20601201&t=&z=13&ie=UTF8&iwloc=&output=embed',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Getnamalli%2C+Sirupuzhalpettai%2C+Gummidipoondi+601201',
  gbpUrl: '', // [CONTENT REQUIRED] Google Business Profile link
  gstin: '33AAFCE6344M1ZG',
  cin: 'U74999TN2019PTC131537',
  social: { linkedin: '', youtube: '', facebook: '', instagram: '' },

  // ---- Forms ----
  // The current site already posts enquiries to a PHP script on the same host,
  // so the new site ships /enquiry.php (mail + attachments). Test on the live host.
  form: {
    endpoint: '/enquiry.php',
    hiddenFields: {},
    maxUploadMB: 10,
  },

  // ---- Analytics — IDs already used on the current empiregratings.com ----
  // Search engine verification: paste the content="..." code from Google Search Console / Bing Webmaster, then rebuild
  verification: { google: '', bing: '' },
  gtmId: 'GTM-PQQF7BSW',
  ga4Id: 'G-BGC9PNCLCK',
  adsId: 'AW-11391499964',

  ogImage: '/assets/img/og-empire-gratings.jpg',
};

export const whatsappLink = (message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const defaultWaMessage =
  'Hello Empire Gratings, I would like a quotation for steel gratings.';

export const productWaMessage = (productName) =>
  `Hello Empire Gratings, I am interested in ${productName}. Please share a quotation.`;

export const yearsSince = () => new Date().getFullYear() - Number(site.since);
