// Cross-section icons for steel sections (inline SVG, currentColor)
const P = {
  ibeam: '<path d="M6 6h36v6H27v24h15v6H6v-6h15V12H6z"/>',
  channel: '<path d="M10 6h28v6H17v24h21v6H10z"/>',
  angle: '<path d="M8 6h7v29h27v7H8z"/>',
  flat: '<rect x="4" y="19" width="40" height="10" rx="1"/>',
  round: '<circle cx="24" cy="24" r="17"/>',
  square: '<rect x="8" y="8" width="32" height="32" rx="1"/>',
  pipe: '<path fill-rule="evenodd" d="M24 5a19 19 0 1 1 0 38 19 19 0 0 1 0-38zm0 6a13 13 0 1 0 0 26 13 13 0 0 0 0-26z"/>',
  tube: '<path fill-rule="evenodd" d="M6 6h36v36H6zm6 6v24h24V12z"/>',
  plate: '<rect x="3" y="20" width="42" height="7" rx="1"/>',
  chequered: '<path d="M3 22h42v7H3z"/><path d="M8 16l3 4H5zm10 0l3 4h-6zm10 0l3 4h-6zm10 0l3 4h-6z"/>',
  coil: '<path fill-rule="evenodd" d="M24 4a20 20 0 1 1 0 40 20 20 0 0 1 0-40zm0 9a11 11 0 1 0 0 22 11 11 0 0 0 0-22z"/><path d="M24 17a7 7 0 1 1 0 14 7 7 0 0 1 0-14z" opacity=".35"/>',
};
export const profileIcon = (k) => `<svg class="profile-icon" viewBox="0 0 48 48" aria-hidden="true">${P[k] || P.square}</svg>`;
