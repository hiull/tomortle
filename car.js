// Hình xe SVG (nhìn ngang) dùng chung cho icon cửa hàng, kho đồ, gara và màn hình loading.
// 6 kiểu: sedan · suv · sport · limo · ev · moto (xem carTypeOf để biết xe nào ra kiểu nào).
export const CAR_TYPES = ['sedan', 'suv', 'sport', 'limo', 'ev', 'moto'];
const norm = c => { c = String(c || '').replace('#', ''); if (c.length === 3) c = c.replace(/./g, x => x + x); return /^[0-9a-f]{6}$/i.test(c) ? '#' + c : '#e53935' };
function shade(hex, f) { const n = parseInt(hex.slice(1), 16), r = (n >> 16) * (1 - f) | 0, g = (n >> 8 & 255) * (1 - f) | 0, b = (n & 255) * (1 - f) | 0; return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1) }
export function carTypeOf(name) {
  const n = String(name || '');
  // hãng hư cấu của game
  if (/Zoomy/i.test(n)) return 'moto';
  if (/Velox/i.test(n)) return 'sport';
  if (/Volta/i.test(n)) return 'ev';
  if (/Aurelia/i.test(n)) return /SUV/i.test(n) ? 'suv' : 'limo';
  if (/Sunny/i.test(n)) return /Off-road|Pickup|Camper|Family|SUV/i.test(n) ? 'suv' : 'sedan';
  // xe nổi tiếng thật: xe máy → điện → limousine → SUV/bán tải → thể thao → còn lại là sedan
  if (/Ducati|Harley|Yamaha|Kawasaki|Ninja|Vespa|Triumph|Royal Enfield|Hayabusa|MV Agusta|Super Cub|Gold Wing|Fireblade|Brough|BMW R \d/i.test(n)) return 'moto';
  if (/Tesla|Taycan|Ioniq|\bi7\b|Rimac|Nevera|EQS|Hummer EV|Kia EV9|Spectre/i.test(n)) return 'ev';
  if (/Maybach|S-Class|S Class|Phantom|Mulsanne|Silver Ghost|540K|Limousine/i.test(n)) return 'limo';
  if (/SUV|Land Cruiser|G63|G-Class|Urus|Cullinan|Defender|Range Rover|Raptor|F-150|Wrangler|Escalade|Navigator|Tahoe|Palisade|Cayenne|\bX7\b|Kombi|Willys|Jeep|Off-road|Pickup|Camper/i.test(n)) return 'suv';
  if (/Ferrari|Lamborghini|McLaren|Porsche (911|918|356|550)|Supra|GT-R|Skyline|NSX|Corvette|Camaro|Mustang|Challenger|Viper|Cobra|\bR8\b|Huracán|Revuelto|Countach|Miura|Alpine|Lotus|2000GT|Type R|WRX|Evolution|MX-5|RX-7|\bM3\b|\bM1\b|Quattro|Giulia|Alfa Romeo|Pagani|Koenigsegg|Bugatti|Valkyrie|P1 |Ford GT|AMG GT|AMG One|SSC|Czinger|Gordon Murray|Zenvo|Hennessey|E-Type|GTO|300SL|Gullwing|240Z|LFA|Sports 800|AE86|Senna|Daytona|Continental GT|DB12|DB5|MC20|F-Type|DeLorean|Genesis X|Evija/i.test(n)) return 'sport';
  return 'sedan';
}
const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#212121"/><circle cx="${x}" cy="${y}" r="${(r * .43).toFixed(1)}" fill="#b0bec5"/>`;
const shadow = `<ellipse cx="32" cy="53" rx="27" ry="3" fill="#000" opacity=".15"/>`;
export function carSvgInner(hex, type = 'sedan') {
  const a = norm(hex), d = shade(a, .3), body = (path) => `<path d="${path}" fill="${a}" stroke="${d}" stroke-width="2" stroke-linejoin="round"/>`, win = (path) => `<path d="${path}" fill="#cfe9f7" stroke="${d}" stroke-width="1.5" stroke-linejoin="round"/>`;
  const head = (x, y) => `<rect x="${x}" y="${y}" width="4" height="4" rx="1" fill="#fff59d"/>`, tail = (x, y) => `<rect x="${x}" y="${y}" width="3" height="4" rx="1" fill="#ef5350"/>`;
  switch (type) {
    case 'suv':
      return shadow + body('M5 47v-13q0-5 4-6l7-2 4-10q1-3 5-3h19q4 0 5 3l5 10 6 2q3 1 3 6v13z') + win('M22 28l3-8h8v8zM36 28v-8h8l4 8z') + `<rect x="21" y="13" width="26" height="2.5" rx="1" fill="${d}"/>` + head(57, 34) + tail(4, 35) + wheel(18, 46, 8) + wheel(47, 46, 8);
    case 'sport':
      return shadow + body('M3 46v-5q0-3 3-4l15-4 11-7q3-2 8-2h7q4 0 6 3l8 9 4 1q3 1 3 4v5z') + win('M30 33l8-6h7l7 6z') + `<rect x="3" y="30" width="10" height="2.5" rx="1" fill="${d}"/><rect x="5" y="32" width="2" height="5" fill="${d}"/>` + head(58, 38) + tail(3, 40) + wheel(17, 46, 7) + wheel(48, 46, 7);
    case 'limo':
      return shadow + body('M1 46v-9q0-3 3-4l10-2 8-7q2-2 6-2h26q4 0 6 3l5 7 3 1q3 1 3 4v9z') + win('M20 31l6-6h8v6zM36 31v-6h8v6zM46 31v-6h4l5 6z') + head(59, 37) + tail(1, 37) + wheel(14, 46, 7) + wheel(52, 46, 7);
    case 'ev':
      return shadow + body('M6 46v-9q0-5 5-6l9-3 9-8q2-2 6-2h8q5 0 7 3l6 8 4 2q3 1 3 5v10z') + win('M25 29l6-6h9l6 6z') + `<path d="M38 36l-4 6h3l-1 5 5-7h-3z" fill="#fdd835" stroke="${d}" stroke-width=".8"/><rect x="50" y="35" width="7" height="2" rx="1" fill="#80deea"/>` + tail(5, 36) + wheel(18, 46, 7) + wheel(47, 46, 7);
    case 'moto':
      return shadow + wheel(14, 45, 9) + wheel(50, 45, 9) + `<path d="M14 45l12-14h14l10 14" fill="none" stroke="${d}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` + body('M24 29q2-7 10-7h6q3 0 3 3v6H25q-2 0-1-2z') + `<rect x="18" y="26" width="12" height="4" rx="2" fill="#37474f"/><path d="M42 30l6-6h6M48 24l-3-5" fill="none" stroke="#37474f" stroke-width="2.5" stroke-linecap="round"/>` + head(55, 24);
    default:
      return shadow + body('M6 44v-8q0-4 4-5l8-2 8-10q2-2 6-2h10q4 0 6 3l7 9 6 2q3 1 3 5v8z') + win('M24 29l5-8h9l6 8z') + head(55, 34) + tail(5, 35) + wheel(18, 45, 7) + wheel(47, 45, 7);
  }
}
export const carIconSvg = (hex, type) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${carSvgInner(hex, type)}</svg>`;
