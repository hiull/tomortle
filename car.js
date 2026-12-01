// Hình xe SVG (nhìn ngang) dùng chung cho icon cửa hàng, kho đồ, gara và màn hình loading.
// 12 kiểu hoạt hình viền đen (nhìn chéo 3/4, quay đầu sang phải): xem carTypeOf để biết xe nào ra kiểu nào.
export const CAR_TYPES = ['sedan', 'suv', 'pickup', 'sport', 'super', 'roadster', 'limo', 'ev', 'classic', 'van', 'moto', 'scooter'];
const norm = c => { c = String(c || '').replace('#', ''); if (c.length === 3) c = c.replace(/./g, x => x + x); return /^[0-9a-f]{6}$/i.test(c) ? '#' + c : '#e53935' };
function shade(hex, f) { const n = parseInt(hex.slice(1), 16), r = (n >> 16) * (1 - f) | 0, g = (n >> 8 & 255) * (1 - f) | 0, b = (n & 255) * (1 - f) | 0; return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1) }
export function carTypeOf(name) {
  const n = String(name || '');
  // hãng hư cấu của game
  if (/Zoomy/i.test(n)) return 'scooter';
  if (/Velox/i.test(n)) return 'sport';
  if (/Volta/i.test(n)) return 'ev';
  if (/Aurelia/i.test(n)) return /SUV/i.test(n) ? 'suv' : 'limo';
  if (/Sunny/i.test(n)) return /Pickup/i.test(n) ? 'pickup' : /Camper/i.test(n) ? 'van' : /Off-road|Family|SUV/i.test(n) ? 'suv' : 'sedan';
  // xe thật: xe máy → điện → limousine → van → bán tải → SUV → siêu xe → mui trần → cổ → thể thao → sedan
  if (/Vespa|Super Cub|Lambretta|SH ?\d|Lead|Vision|Air Blade|Scooter/i.test(n)) return 'scooter';
  if (/Ducati|Harley|Yamaha|Kawasaki|Ninja|Triumph|Royal Enfield|Hayabusa|MV Agusta|Gold Wing|Fireblade|Brough|BMW R \d/i.test(n)) return 'moto';
  if (/Tesla|Taycan|Ioniq|\bi7\b|Rimac|Nevera|EQS|Kia EV9|Spectre|Cybertruck/i.test(n)) return 'ev';
  if (/Maybach|S-Class|S Class|Phantom|Mulsanne|Silver Ghost|540K|Limousine/i.test(n)) return 'limo';
  if (/Kombi|Camper|Sprinter|Transit|Hiace|Carnival|Alphard|Vellfire|Minivan|MPV|\bVan\b/i.test(n)) return 'van';
  if (/Raptor|F-150|Hilux|Ranger|Pickup|Hummer EV|Silverado|Ram 1500|Cybertruck/i.test(n)) return 'pickup';
  if (/SUV|Land Cruiser|G63|G-Class|Urus|Cullinan|Defender|Range Rover|Wrangler|Escalade|Navigator|Tahoe|Palisade|Cayenne|\bX7\b|Willys|Jeep|Off-road|Bentayga|Purosangue|Lexus LX|Prado/i.test(n)) return 'suv';
  if (/Lamborghini|McLaren|918|Koenigsegg|Bugatti|Pagani|Valkyrie|P1 |Ford GT|AMG One|SSC|Czinger|Gordon Murray|Zenvo|Hennessey|Countach|Miura|Huracán|Revuelto|Aventador|\bR8\b|NSX|LFA|Senna|Speedtail|Evija|Ferrari (F40|F50|Enzo|LaFerrari|SF90|296|812|Roma)|Chiron|Veyron/i.test(n)) return 'super';
  if (/MX-5|Miata|Roadster|Spider|Spyder|Cabrio|Convertible|Boxster|Z4|SLK|SL \d|Gullwing|300SL|Cobra|Sports 800|Elise|F-Type|Barchetta|Daytona SP/i.test(n)) return 'roadster';
  if (/Beetle|2CV|Mini Cooper|\bMini\b|Fiat 500|Cinquecento|Citro|Isetta|Quattrocento|Model T|Classic|E-Type|DB5|Bel Air|Thunderbird|Karmann|Panda|Deux Chevaux|356|550|Mustang 1964|Rolls-Royce Silver|Packard|Bentley Blower|Blower/i.test(n)) return 'classic';
  if (/Ferrari|Porsche (911|718|Cayman)|Supra|GT-R|Skyline|Corvette|Camaro|Mustang|Challenger|Viper|Alpine|Lotus|2000GT|Type R|WRX|Evolution|RX-7|\bM3\b|\bM1\b|Quattro|Giulia|Alfa Romeo|AMG GT|240Z|GTO|AE86|Continental GT|DB12|MC20|DeLorean|Genesis X|Charger|Civic Type|Impreza|Lancer Evo|S2000|Silvia|GTR|Cayman/i.test(n)) return 'sport';
  return 'sedan';
}
// ---- hình xe: ảnh hoạt hình cars/<kiểu>-<màu>.png dựng sẵn cho bảng màu CAR_COLORS, xe quay đầu sang phải, khung 64x64, bánh chạm y≈60
export const CAR_COLORS = ['e53935', '1e88e5', 'fafafa', '212121', 'fdd835', '43a047', '8e24aa', '90a4ae', 'ff7043', 'ec407a', '00acc1', '6d4c41', '1a237e', 'c9a227'];
// màu lạ lấy màu gần nhất trong bảng
export function carPngUrl(hex, type = 'sedan') {
  const t = CAR_TYPES.includes(type) ? type : 'sedan', a = norm(hex).slice(1), n = parseInt(a, 16);
  let best = CAR_COLORS[0], bd = 1e9;
  for (const c of CAR_COLORS) { const m = parseInt(c, 16), d = ((n >> 16) - (m >> 16)) ** 2 + ((n >> 8 & 255) - (m >> 8 & 255)) ** 2 + ((n & 255) - (m & 255)) ** 2; if (d < bd) { bd = d; best = c } }
  return `cars/${t}-${best}.png`;
}
export const carSvgInner = (hex, type) => `<image href="${carPngUrl(hex, type)}" width="64" height="64"/>`; // chỉ dùng khi svg nằm trực tiếp trong trang
export const carIconSvg = (hex, type) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${carSvgInner(hex, type)}</svg>`;
