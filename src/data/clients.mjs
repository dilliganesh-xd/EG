// ---------------------------------------------------------------------------
// CLIENTS & PROJECT REFERENCES — as published on the client's own website
// (empiregratings.com). Official logos (sources in _source/client-logos/SOURCES.md) are
// shown where available, otherwise a text wordmark. [CLIENT CONFIRMATION] that these may be displayed.
// Project scope/quantities are NOT stated because they were not supplied.
// ---------------------------------------------------------------------------

export const clients = [
  'Tata Projects',
  'NTPC Vallur',
  'Indian Oil Corporation',
  'Thermax',
  'Hero MotoCorp',
  'Southern Railway',
  'L&T',
  'NHAI',
  'Danieli India',
  'Seftech India',
];

// Logo files: drop the client's official logo into src/assets/img/clients/<slug>.svg (or .webp/.png)
// and it replaces the text wordmark in the "Trusted by" strip automatically. Slug = clientSlug(name).
export const clientSlug = (name) => name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const projects = [
  { client: 'Tata Projects', industry: 'Petrochemical & EPC', img: 'project-tata-projects', industrySlug: 'petrochemical' },
  { client: 'NTPC Vallur', industry: 'Power', img: 'project-ntpc-vallur', industrySlug: 'power-plants' },
  { client: 'Indian Oil Corporation', industry: 'Oil & Gas', img: 'project-indian-oil', industrySlug: 'oil-gas' },
  { client: 'Seftech India Pvt Ltd', industry: 'Process Plants', img: 'project-seftech-india', industrySlug: 'chemical-plants' },
  { client: 'Danieli India Limited', industry: 'Steel plant engineering', img: 'project-daniel-india', industrySlug: null },
];
