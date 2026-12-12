// ---------------------------------------------------------------------------
// 3D Grating Configurator — live 3D preview (canvas, no library) + standard-size
// sliders + weight estimate + "Get a quote for…" hand-off to the RFQ form.
// Behaviour lives in empire.js (initConfigurator). Sizes come from standardSizes.
// ---------------------------------------------------------------------------
import { standardSizes as S } from '../data/products.mjs';
import { chartFlats, chartBearingPitch, chartCrossPitch, weightChartJson } from '../data/weights.mjs';
import { esc, fa } from './layout.mjs';

const range = (id, name, label, { min, max, step = 1, value, list = '' }) => `<div class="cfg-row">
  <label class="cfg-label" for="${id}">${label}</label>
  <input class="cfg-range" type="range" id="${id}" name="${name}" min="${min}" max="${max}" step="${step}" value="${value}"${list ? ` data-list="${esc(list)}"` : ''}>
  <output class="cfg-value" for="${id}" data-out="${name}"></output>
</div>`;

const seg = (name, label, options, checked) => `<fieldset class="cfg-seg">
  <legend class="cfg-label">${label}</legend>
  <div class="cfg-seg-opts">${options.map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}"${v === checked ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>
</fieldset>`;

export function gratingConfigurator({ id = 'cfg', heading = 'h2', eyebrow = '3D Grating Configurator', titleTag = true, preset = {}, product = null, title = '' } = {}) {
  const P = { L: 1000, W: 1000, bb: '25x5', bp: '30', cp: '100', q: 10, cb: '6', fin: 'galv', ...preset };
  const bb = chartFlats; // sizes on Empire's weight chart — every result is a chart value
  const H = heading;
  return `<div class="grating-config" id="${id}" data-grating-config${product ? ` data-product="${product.slug}" data-product-name="${esc(product.name)}"` : ''}>
  <script type="application/json" class="cfg-weights">${weightChartJson()}</script>
  <div class="cfg-stage-wrap"><div class="cfg-stage">
    <canvas class="cfg-canvas" role="img" aria-label="3D preview of the configured steel grating panel"></canvas>
    <div class="cfg-stage-bar">
      <div class="cfg-view" role="group" aria-label="Preview">
        <button type="button" class="is-active" data-view="panel" aria-pressed="true">Full panel</button>
        <button type="button" data-view="detail" aria-pressed="false">Close-up</button>
      </div>
      <div class="cfg-rotate">
        <button type="button" data-rotate="-1" aria-label="Rotate left">${fa('fa-solid fa-rotate-left')}</button>
        <button type="button" data-rotate="1" aria-label="Rotate right">${fa('fa-solid fa-rotate-right')}</button>
      </div>
    </div>
    <p class="cfg-hint">${fa('fa-solid fa-hand-pointer')} Drag to rotate</p>
  </div></div>
  <div class="cfg-panel">
    <p class="cfg-eyebrow">${esc(eyebrow)}</p>
    ${titleTag ? `<${H} class="cfg-title">${title || 'Size your grating.<br><span>See it in 3D.</span>'}</${H}>` : ''}
    <p class="cfg-lead">Pick a panel size and a standard bar specification — the grating updates live with its estimated weight. Send it straight to us for a quotation.</p>
    <form class="cfg-form" novalidate onsubmit="return false">
      ${range(`${id}-l`, 'L', 'Length (span)', { min: 300, max: 6000, step: 50, value: P.L })}
      ${range(`${id}-w`, 'W', 'Width', { min: 200, max: 1000, step: 10, value: P.W })}
      ${range(`${id}-bb`, 'bb', 'Bearing bar', { min: 0, max: bb.length - 1, value: Math.max(0, bb.indexOf(P.bb)), list: bb.join(',') })}
      ${range(`${id}-bp`, 'bp', 'Bar pitch', { min: 0, max: chartBearingPitch.length - 1, value: Math.max(0, chartBearingPitch.indexOf(String(P.bp))), list: chartBearingPitch.join(',') })}
      ${range(`${id}-cp`, 'cp', 'Cross bar pitch', { min: 0, max: chartCrossPitch.length - 1, value: Math.max(0, chartCrossPitch.indexOf(String(P.cp))), list: chartCrossPitch.join(',') })}
      ${range(`${id}-q`, 'q', 'Quantity', { min: 1, max: 500, value: P.q })}
      <div class="cfg-segs">
        ${seg('cb', 'Cross bar', [['6', '6 mm'], ['8', '8 mm']], String(P.cb))}
        ${seg('fin', 'Finish', [['galv', 'Galvanized'], ['paint', 'Painted'], ['black', 'Self colour'], ['ss', 'Stainless']], P.fin)}
      </div>
    </form>
    <div class="cfg-tiles" aria-live="polite">
      <div class="cfg-tile"><span>Per m²</span><strong data-r="m2">—</strong></div>
      <div class="cfg-tile"><span>Per panel</span><strong data-r="panel">—</strong></div>
      <div class="cfg-tile cfg-tile--total"><span>Total weight</span><strong data-r="total">—</strong></div>
    </div>
    <p class="cfg-note" data-r="note"></p>
    <a class="cfg-cta" href="/request-a-quote/" data-track="quote_cta" data-track-label="configurator"><span>Get a quote for</span> <b data-r="cta">—</b> <i class="cfg-cta-arrow" aria-hidden="true">${fa('fa-solid fa-arrow-right')}</i></a>
    <p class="cfg-small">${fa('fa-solid fa-circle-info')} Weights from Empire's square-metre weight chart (mild steel). Galvanizing adds 610–910 g per sq.m (610 g used here). Final weight and price are confirmed with your quotation.</p>
  </div>
</div>`;
}

export function configuratorSection({ id = 'configurator' } = {}) {
  return `<section class="config-section" id="${id}" aria-labelledby="${id}-title">
  <div class="container">
    ${gratingConfigurator({ id: `${id}-tool` }).replace('class="cfg-title"', `class="cfg-title" id="${id}-title"`)}
  </div>
</section>`;
}

// Product pages: which products get the 3D configurator, and their starting specification
export const PRODUCT_PRESETS = {
  'electroforged-steel-gratings': {},
  'manual-welded-gratings': { bb: '25x5', bp: '40', cp: '50', fin: 'black' },
  'press-locked-steel-gratings': { bp: '30', cp: '50' },
  'heavy-duty-steel-gratings': { bb: '40x6', bp: '30', cp: '50', cb: '8' },
  'galvanized-steel-gratings': { fin: 'galv' },
  'ms-gratings': { fin: 'black' },
  'ss-gratings': { fin: 'ss' },
  'trench-cover-gratings': { L: 1000, W: 400, bb: '32x5', q: 20 },
  'drainage-channel-gratings': { L: 1000, W: 300, bb: '30x5', q: 25 },
  'platform-gratings': { L: 3000, W: 1000, bb: '30x5' },
  'walkway-gratings': { L: 2000, W: 800, bb: '25x5' },
  'stair-treads': { L: 1000, W: 270, bb: '30x5', q: 20 },
  'customized-gratings': { L: 1500, W: 900 },
  'industrial-platforms-catwalks': { L: 3000, W: 1000, bb: '32x5' },
};

export function productConfiguratorSection(p) {
  const preset = PRODUCT_PRESETS[p.slug];
  if (!preset) return '';
  return `<section class="config-section config-section--product" id="configurator" aria-labelledby="configurator-title">
  <div class="container">
    ${gratingConfigurator({ id: 'configurator-tool', preset, product: p, eyebrow: `3D view · ${p.short}`, title: `Configure your ${esc(p.short)}.<br><span>See it in 3D.</span>` }).replace('class="cfg-title"', 'class="cfg-title" id="configurator-title"')}
  </div>
</section>`;
}

// ---------------------------------------------------------------------------
// Structure configurator — 3D handrail / platform / clamp models for the
// non-grating product pages. Quantities only (no weights/loads without verified data).
// Behaviour: empire.js ([data-structure-config]).
// ---------------------------------------------------------------------------
const STRUCT_MODELS = {
  handrail: {
    eyebrow: '3D view · Handrails',
    title: 'Plan your handrail run.<br><span>See it in 3D.</span>',
    ranges: [['L', 'Run length', 1000, 12000, 250, 6000, 'mm'], ['H', 'Height', 900, 1200, 50, 1000, 'mm'], ['S', 'Post spacing', 1000, 2000, 100, 1500, 'mm']],
    segs: [['rails', 'Rails', [['2', '2 rails'], ['3', '3 rails']], '2'], ['toe', 'Toe plate', [['1', 'Yes'], ['0', 'No']], '1'], ['fin', 'Finish', [['galv', 'Galvanized'], ['yellow', 'Safety yellow'], ['ss', 'Stainless']], 'galv']],
    tiles: [['posts', 'Posts'], ['rail', 'Rail length'], ['toe', 'Toe plate']],
  },
  platform: {
    eyebrow: '3D view · Platforms & structures',
    title: 'Size your platform.<br><span>See it in 3D.</span>',
    ranges: [['L', 'Length', 1500, 9000, 250, 4000, 'mm'], ['W', 'Width', 800, 3000, 100, 1500, 'mm'], ['H', 'Deck height', 500, 4000, 100, 1800, 'mm']],
    segs: [['rail', 'Handrail', [['all', 'All sides'], ['long', 'Long sides'], ['none', 'None']], 'all'], ['fin', 'Finish', [['galv', 'Galvanized'], ['paint', 'Painted grey'], ['yellow', 'Safety yellow rails']], 'galv']],
    tiles: [['area', 'Deck area'], ['panels', 'Grating panels'], ['rail', 'Handrail']],
  },
  clamp: {
    eyebrow: '3D view · Grating clamps',
    title: 'Count your clamps.<br><span>See them in 3D.</span>',
    ranges: [['panels', 'Grating panels', 1, 500, 1, 20, 'nos'], ['per', 'Clamps per panel', 2, 8, 1, 4, 'nos']],
    segs: [['fin', 'Finish', [['galv', 'Galvanized'], ['ss', 'Stainless']], 'galv']],
    tiles: [['clamps', 'Clamps'], ['spare', 'With 5% spare'], ['sets', 'Bolt sets']],
  },
};
export const STRUCT_PRESETS = {
  'handrails-access-systems': 'handrail',
  'structural-steel-fabrication': 'platform',
  'fabrication-services': 'platform',
  'grating-clamps': 'clamp',
};

export function structureConfiguratorSection(p) {
  const model = STRUCT_PRESETS[p.slug];
  if (!model) return '';
  const m = STRUCT_MODELS[model];
  const id = 'configurator-tool';
  return `<section class="config-section config-section--product" id="configurator" aria-labelledby="configurator-title">
  <div class="container">
  <div class="grating-config" id="${id}" data-structure-config="${model}" data-product="${p.slug}" data-product-name="${esc(p.name)}">
  <div class="cfg-stage-wrap"><div class="cfg-stage">
    <canvas class="cfg-canvas" role="img" aria-label="3D preview of the configured ${esc(p.short.toLowerCase())}"></canvas>
    <div class="cfg-stage-bar"><span></span>
      <div class="cfg-rotate">
        <button type="button" data-rotate="-1" aria-label="Rotate left">${fa('fa-solid fa-rotate-left')}</button>
        <button type="button" data-rotate="1" aria-label="Rotate right">${fa('fa-solid fa-rotate-right')}</button>
      </div>
    </div>
    <p class="cfg-hint">${fa('fa-solid fa-hand-pointer')} Drag to rotate</p>
  </div></div>
  <div class="cfg-panel">
    <p class="cfg-eyebrow">${esc(m.eyebrow)}</p>
    <h2 class="cfg-title" id="configurator-title">${m.title}</h2>
    <p class="cfg-lead">Adjust the main dimensions — the model updates live with the quantities you'd order. Send it to us and we'll detail it to your site drawing.</p>
    <form class="cfg-form" novalidate onsubmit="return false">
      ${m.ranges.map(([n, label, min, max, step, value, unit]) => range(`${id}-${n}`, n, label, { min, max, step, value }).replace('<input ', `<input data-unit="${unit}" `)).join('')}
      <div class="cfg-segs">${m.segs.map(([n, label, opts, chk]) => seg(n, label, opts, chk)).join('')}</div>
    </form>
    <div class="cfg-tiles" aria-live="polite">${m.tiles.map(([k, t], i) => `<div class="cfg-tile${i === m.tiles.length - 1 ? ' cfg-tile--total' : ''}"><span>${t}</span><strong data-r="${k}">—</strong></div>`).join('')}</div>
    <p class="cfg-note" data-r="note"></p>
    <a class="cfg-cta" href="/request-a-quote/" data-track="quote_cta" data-track-label="configurator"><span>Get a quote for</span> <b data-r="cta">—</b> <i class="cfg-cta-arrow" aria-hidden="true">${fa('fa-solid fa-arrow-right')}</i></a>
    <p class="cfg-small">${fa('fa-solid fa-circle-info')} Indicative layout and quantities. Sections, fixings and final quantities are confirmed from your drawing with the quotation.</p>
  </div>
  </div>
  </div>
</section>`;
}
