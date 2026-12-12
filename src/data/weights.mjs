// ---------------------------------------------------------------------------
// EMPIRE GRATINGS — ONE SQUARE METRE WEIGHT IN KG (1000 mm × 1000 mm panel)
// Source: client's printed weight chart (supplied 2026-11-02). Mild steel, black (uncoated).
// Columns = bearing-bar pitch × cross-bar pitch (mm). Rows = bearing flat × cross rod.
// Note on the chart: galvanizing weight is added to the square-metre weight (610 g or 910 g per sq.m).
// ---------------------------------------------------------------------------

export const weightPitches = ['40x100', '40x75', '40x50', '30x100', '30x75', '30x50', '35x100', '35x75', '35x50'];

export const weightChart = [
  ['25x5', 6, [29.81, 30.94, 32.64, 37.59, 38.72, 40.42, 33.70, 34.83, 36.53]],
  ['25x5', 8, [31.79, 33.80, 36.82, 39.57, 41.58, 44.60, 35.68, 37.69, 40.71]],
  ['25x6', 6, [35.20, 36.33, 39.03, 44.51, 45.64, 47.34, 39.86, 40.99, 42.69]],
  ['25x6', 8, [37.18, 39.19, 42.21, 46.49, 48.50, 51.52, 41.84, 43.85, 46.87]],
  ['30x5', 6, [35.25, 36.38, 38.08, 44.60, 45.73, 47.43, 39.93, 41.06, 42.76]],
  ['30x5', 8, [37.23, 39.24, 42.26, 46.58, 48.59, 51.61, 41.91, 43.92, 46.94]],
  ['30x6', 6, [41.72, 42.85, 44.55, 52.91, 54.04, 55.74, 47.31, 48.44, 50.14]],
  ['30x6', 8, [43.70, 45.71, 48.73, 54.89, 56.90, 59.92, 49.29, 51.30, 54.32]],
  ['32x5', 6, [37.44, 38.57, 40.27, 47.40, 48.53, 50.23, 42.42, 43.55, 45.25]],
  ['32x5', 8, [39.42, 41.43, 44.45, 49.38, 51.39, 54.41, 44.40, 46.41, 49.43]],
  ['32x6', 6, [44.34, 45.47, 47.17, 56.26, 57.39, 59.09, 50.30, 51.43, 53.13]],
  ['32x6', 8, [46.32, 48.33, 51.35, 58.24, 60.25, 63.27, 52.28, 54.29, 57.31]],
  ['40x5', 6, [46.15, 47.28, 48.98, 58.60, 59.73, 61.43, 52.38, 53.51, 55.21]],
  ['40x5', 8, [48.13, 50.14, 53.16, 60.58, 62.59, 65.61, 54.36, 56.37, 59.39]],
  ['40x6', 6, [54.78, 55.91, 57.61, 69.69, 70.82, 72.52, 62.23, 63.36, 65.06]],
  ['40x6', 8, [56.76, 58.77, 61.79, 71.67, 73.68, 76.70, 64.21, 66.22, 69.24]],
];

export const chartFlats = [...new Set(weightChart.map((r) => r[0]))];        // 25x5 … 40x6
export const chartBearingPitch = ['30', '35', '40'];
export const chartCrossPitch = ['50', '75', '100'];
export const galvAdd = { standard: 0.61, heavy: 0.91 };                       // kg per sq.m, from the chart note

// kg/m² for a chart combination (mild steel, uncoated), or null if not on the chart
export function chartWeight(flat, rod, bp, cp) {
  const row = weightChart.find((r) => r[0] === flat && r[1] === Number(rod));
  const col = weightPitches.indexOf(`${bp}x${cp}`);
  return row && col >= 0 ? row[2][col] : null;
}

// Compact JSON for the browser: { "25x5|6": [..9 values..], ... } + column keys
export const weightChartJson = () => JSON.stringify({
  cols: weightPitches,
  rows: Object.fromEntries(weightChart.map(([f, r, v]) => [`${f}|${r}`, v])),
  galv: galvAdd,
});
