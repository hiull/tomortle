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
