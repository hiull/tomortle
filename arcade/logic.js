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
/* ---- Vẽ & đoán ---- */
export const WORDS = ['con mèo', 'con chó', 'con gà', 'con vịt', 'con heo', 'con bò', 'con trâu', 'con ngựa', 'con dê', 'con thỏ', 'con chuột', 'con rùa', 'con ếch', 'con cá', 'con tôm', 'con cua', 'con voi', 'con hổ', 'con sư tử', 'con khỉ', 'con gấu', 'hươu cao cổ', 'con ngựa vằn', 'con cá heo', 'con cá mập', 'con bướm', 'con ong', 'con kiến', 'con nhện', 'con rắn', 'con cá sấu', 'con chim', 'con cú mèo', 'con vẹt', 'con thiên nga', 'chim cánh cụt', 'con ốc sên', 'con bọ rùa', 'con mực', 'con bạch tuộc',
  'quả táo', 'quả chuối', 'quả cam', 'quả dưa hấu', 'quả xoài', 'quả dâu tây', 'quả nho', 'quả dứa', 'quả dừa', 'quả cà chua', 'củ cà rốt', 'củ khoai', 'bắp ngô', 'nấm', 'bánh mì', 'bánh chưng', 'bánh sinh nhật', 'kem', 'phở', 'bún chả', 'cơm tấm', 'trứng ốp la', 'pizza', 'hamburger', 'sushi', 'trà sữa', 'cà phê', 'kẹo mút', 'socola', 'bánh quy',
  'cái bàn', 'cái ghế', 'cái giường', 'cái tủ lạnh', 'cái quạt', 'cái đèn', 'cái ô', 'cái nón', 'đôi giày', 'cái áo', 'cái kính', 'đồng hồ', 'cái chìa khóa', 'cái kéo', 'cái bút', 'quyển sách', 'cái cặp', 'điện thoại', 'máy tính', 'tai nghe', 'máy ảnh', 'cái gương', 'cái chổi', 'cái xô', 'cái nồi', 'cái chén', 'đôi đũa', 'cái thìa', 'bàn chải', 'xà phòng',
  'xe đạp', 'xe máy', 'ô tô', 'xe buýt', 'máy bay', 'tàu hỏa', 'tàu thủy', 'xe tải', 'khinh khí cầu', 'tên lửa', 'ngôi nhà', 'cái cầu', 'ngọn hải đăng', 'tòa lâu đài', 'cái lều', 'ngọn núi', 'cái cây', 'bông hoa', 'mặt trời', 'mặt trăng', 'ngôi sao', 'đám mây', 'cầu vồng', 'bão tuyết', 'con sóng', 'ngọn lửa', 'cơn mưa', 'núi lửa',
  'đánh răng', 'ngủ trưa', 'nấu ăn', 'chơi game', 'đá bóng', 'bơi lội', 'nhảy dây', 'câu cá', 'chụp ảnh', 'gọi video', 'ôm nhau', 'hôn má', 'cầm tay', 'xem phim', 'đi dạo', 'tập yoga', 'hát karaoke', 'đọc sách', 'tưới cây', 'giặt đồ',
  'trái tim', 'bó hoa hồng', 'chiếc nhẫn', 'hộp quà', 'thiệp sinh nhật', 'bức thư tình', 'pháo hoa', 'bóng bay', 'cây thông noel', 'ông già noel', 'lồng đèn', 'cành đào', 'hà nội', 'đà lạt', 'biển', 'sân bay'];
export function pickWords(n, rnd = Math.random, used = new Set()) {
  let pool = WORDS.filter(w => !used.has(w)); if (pool.length < n) pool = WORDS.slice();
  const out = []; while (out.length < n) out.push(pool.splice(Math.min(pool.length - 1, Math.floor(rnd() * pool.length)), 1)[0]);
  return out;
}
export const normalizeGuess = s => String(s || '').toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '');
export function maskWord(word, revealed = []) {
  return [...word].map((ch, i) => ch === ' ' ? ' ' : revealed.includes(i) ? ch : '_').join('');
}
export const scoreGuess = (left, total) => Math.round(50 + 50 * Math.max(0, Math.min(1, left / total)));
/* ---- sửa sau review ---- */
export const resolveDrawerTie = (meId, paId) => meId < paId ? 'keep' : 'yield'; // hai người cùng bấm Bắt đầu: id nhỏ hơn giữ vai vẽ
export function cleanPts(v) { const n = Math.round(+v); return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : 0 } // điểm nhận từ máy kia: chỉ nhận số
export async function safeLoad(fetchRow) { // đọc kỷ lục; lỗi mạng thì ok=false để không ghi đè dữ liệu cũ
  try { const { data, error } = await fetchRow(); if (error) return { ok: false, data: {} }; return { ok: true, data: (data && data.data) || {} } }
  catch (e) { return { ok: false, data: {} } }
}
/* ---- trang chủ ---- */
export const gameHref = g => g.href || `arcade.html?g=${g.id}`;
export const HOME_TABS = ['today', 'touch', 'together', 'games', 'memo'];
export const homeTab = t => HOME_TABS.includes(t) ? t : t === 'send' ? 'touch' : 'today'; // 'send' cũ (đã gộp vào 'touch') và giá trị lạ không làm trống trang
