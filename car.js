// Hình xe SVG (nhìn ngang) dùng chung cho icon cửa hàng, kho đồ và màn hình loading.
const norm = c => { c = String(c || '').replace('#', ''); if (c.length === 3) c = c.replace(/./g, x => x + x); return /^[0-9a-f]{6}$/i.test(c) ? '#' + c : '#e53935' };
function shade(hex, f) { const n = parseInt(hex.slice(1), 16), r = (n >> 16) * (1 - f) | 0, g = (n >> 8 & 255) * (1 - f) | 0, b = (n & 255) * (1 - f) | 0; return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1) }
export function carSvgInner(hex) {
  const a = norm(hex), d = shade(a, .3);
  return `<ellipse cx="32" cy="52" rx="26" ry="3" fill="#000" opacity=".15"/>`
    + `<path d="M6 44v-8q0-4 4-5l8-2 8-10q2-2 6-2h10q4 0 6 3l7 9 6 2q3 1 3 5v8z" fill="${a}" stroke="${d}" stroke-width="2" stroke-linejoin="round"/>`
    + `<path d="M24 29l5-8h9l6 8z" fill="#cfe9f7" stroke="${d}" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<rect x="55" y="34" width="4" height="4" rx="1" fill="#fff59d"/><rect x="5" y="35" width="3" height="4" rx="1" fill="#ef5350"/>`
    + `<circle cx="18" cy="45" r="7" fill="#212121"/><circle cx="18" cy="45" r="3" fill="#b0bec5"/>`
    + `<circle cx="47" cy="45" r="7" fill="#212121"/><circle cx="47" cy="45" r="3" fill="#b0bec5"/>`;
}
export const carIconSvg = hex => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${carSvgInner(hex)}</svg>`;
