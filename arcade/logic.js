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
