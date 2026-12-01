// Logic thuần của Góc chơi (không đụng DOM) để test bằng node.
// group: duo = chơi cùng nhau, solo = chơi một mình. record: kỷ lục hiện trên thẻ hub.
export const GAMES = [
  { id: 'caro', emoji: '⭕', name: 'Caro', desc: '5 quân liên tiếp là thắng', group: 'duo', href: 'games.html?g=caro' },
  { id: 'quiz', emoji: '💭', name: 'Hiểu nhau', desc: 'Ai hiểu ai hơn?', group: 'duo', href: 'games.html?g=quiz' },
  { id: 'cards', emoji: '🃏', name: 'Thẻ bài', desc: 'Rút thẻ cùng nhau', group: 'duo', href: 'games.html?g=cards' },
  { id: 'draw', emoji: '🎨', name: 'Vẽ cùng nhau', desc: 'Chung một tờ giấy', group: 'duo', href: 'draw.html' },
  { id: 'guess', emoji: '✏️', name: 'Vẽ & đoán', desc: 'Một người vẽ, một người đoán', group: 'duo', record: { key: 'guess', unit: 'lượt' } },
  { id: 'puzzle', emoji: '🧩', name: 'Xếp tranh', desc: 'Ghép lại tấm ảnh kỷ niệm', group: 'solo', record: { key: 'puzzle4', unit: 'giây', lowerIsBetter: true } },
  { id: 'fishing', emoji: '🎣', name: 'Câu cá', desc: 'Sưu tầm sổ cá', group: 'solo', record: { key: 'fishing', unit: 'loài' } },
  { id: 'delivery', emoji: '📦', name: 'Giao hàng', desc: 'Lái xe của bạn giao đơn', group: 'solo', record: { key: 'delivery', unit: 'đơn' } },
  { id: 'shop', emoji: '🛒', name: 'Siêu thị', desc: 'Tính tiền, thối tiền đúng', group: 'solo', record: { key: 'shop', unit: 'khách' } },
];
export function isNewRecord(old, value, lowerIsBetter = false) {
  if (old == null) return true;
  return lowerIsBetter ? value < old : value > old;
}
export function fmtRecord(v, unit) {
  if (v == null) return '—';
  return String(+(+v).toFixed(1)).replace('.', ',') + ' ' + unit;
}
/* ---- Xếp tranh ---- */
export const PUZZLE_SIZES = [3, 4, 5];
export const isSolved = a => a.every((v, i) => v === i);
export function swap(a, i, j) { const b = a.slice(); const t = b[i]; b[i] = b[j]; b[j] = t; return b }
export function shuffleSolvable(n, rnd = Math.random) { // đổi chỗ 2 mảnh nên hoán vị nào cũng giải được
  const a = Array.from({ length: n * n }, (_, i) => i);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t }
  return isSolved(a) ? swap(a, 0, 1) : a;
}
/* ---- Câu cá ---- */
export const FISH = [
  { id: 'boot', name: 'Ủng cũ', emoji: '🥾', rarity: 1 },
  { id: 'carp', name: 'Cá chép', emoji: '🐟', rarity: 1 },
  { id: 'ro', name: 'Cá rô', emoji: '🐟', rarity: 1 },
  { id: 'tilapia', name: 'Cá rô phi', emoji: '🐟', rarity: 1 },
  { id: 'snake', name: 'Cá lóc', emoji: '🐍', rarity: 2 },
  { id: 'shrimp', name: 'Tôm hùm đất', emoji: '🦞', rarity: 2 },
  { id: 'crab', name: 'Cua đồng', emoji: '🦀', rarity: 2 },
  { id: 'gold', name: 'Cá vàng', emoji: '🐠', rarity: 3 },
  { id: 'puffer', name: 'Cá nóc', emoji: '🐡', rarity: 3 },
  { id: 'squid', name: 'Mực ống', emoji: '🦑', rarity: 3 },
  { id: 'koi', name: 'Cá koi', emoji: '🎏', rarity: 4 },
  { id: 'turtle', name: 'Rùa nhỏ', emoji: '🐢', rarity: 4 },
  { id: 'dolphin', name: 'Cá heo', emoji: '🐬', rarity: 4 },
  { id: 'shark', name: 'Cá mập mini', emoji: '🦈', rarity: 5 },
  { id: 'octopus', name: 'Bạch tuộc', emoji: '🐙', rarity: 5 },
];
export function rollFish(rnd = Math.random) { // hiếm càng nhiều thì càng ít ra: trọng số (6 - độ hiếm)²
  const w = FISH.map(f => (6 - f.rarity) ** 2), total = w.reduce((a, b) => a + b, 0);
  let r = Math.min(rnd(), 0.999999) * total;
  for (let i = 0; i < FISH.length; i++) { r -= w[i]; if (r < 0) return FISH[i] }
  return FISH[FISH.length - 1];
}
export function catchProgress(pos, zoneStart, zoneEnd, dt, p) { // thanh kéo: trong vùng xanh thì đầy dần, ngoài vùng thì cạn dần
  const inside = pos >= zoneStart && pos <= zoneEnd;
  return Math.max(0, Math.min(1, p + (inside ? 0.35 : -0.25) * dt));
}
/* ---- Giao hàng ---- */
export const moveLane = (lane, dir) => Math.max(0, Math.min(2, lane + dir));
export const speedAt = d => Math.min(520, 220 + Math.max(0, d) * 0.06); // px/giây theo quãng đường (px)
export function spawnRow(rnd, level) { // luôn chừa ít nhất 1 làn đi được
  const row = ['', '', ''], ob = ['cone', 'cat', 'car'];
  const n = rnd() < Math.min(.85, .35 + level * .03) ? 2 : 1; // số vật cản
  const blocked = new Set(); while (blocked.size < n) blocked.add(Math.min(2, Math.floor(rnd() * 3)));
  for (const i of blocked) row[i] = ob[Math.min(2, Math.floor(rnd() * 3))];
  const free = [0, 1, 2].filter(i => !blocked.has(i));
  if (rnd() < .55) row[free[Math.min(free.length - 1, Math.floor(rnd() * free.length))]] = 'parcel';
  return row;
}
/* ---- Siêu thị ---- */
export const NOTES = [1000, 2000, 5000, 10000, 20000, 50000, 100000, 200000, 500000];
export const sumNotes = a => a.reduce((s, v) => s + v, 0);
export function payNote(total) { // tờ khách đưa: tờ nhỏ nhất đủ trả, quá 500k thì gộp các tờ 500k
  if (total > 500000) return Math.ceil(total / 500000) * 500000;
  return NOTES.find(n => n >= total) || 500000;
}
export function changeNotes(change) { // đổi ra ít tờ nhất (hệ mệnh giá chuẩn nên tham lam là tối ưu)
  const out = []; let r = change;
  for (let i = NOTES.length - 1; i >= 0; i--) while (r >= NOTES[i]) { out.push(NOTES[i]); r -= NOTES[i] }
  return out;
}
export function makeCustomer(products, rnd = Math.random) {
  const pool = products.slice(), n = Math.min(pool.length, 2 + Math.floor(rnd() * 4)), items = [];
  while (items.length < n) items.push(pool.splice(Math.min(pool.length - 1, Math.floor(rnd() * pool.length)), 1)[0]);
  const total = Math.ceil(sumNotes(items.map(i => i.p)) / 1000) * 1000, paid = payNote(total);
  return { items, total, paid, change: paid - total };
}
