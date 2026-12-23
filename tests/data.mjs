import { readFileSync } from 'node:fs';
import * as MD from '../market.js';
import assert from 'node:assert';
const ks=['carcheap','carlux','carsport','carev','moto','caracc'];
for(const k of ks){assert(MD.COUNTERS[k]?.f===10,k+' f');assert(MD.PROD[k]?.length>=6,k+' prod')}
assert.equal(MD.FLOORS.mall7.s,'T7'); assert.equal(MD.FLOORS.mall7.b,'mall');
for(const k of ks.slice(0,5))for(const p of MD.PROD[k]){assert(/^@car\/[0-9a-f]{6}/i.test(p[0]));assert(/^car:#[0-9a-f]{6}:/i.test(p[4]));assert(p[2]>0)}
console.log('data ok');
// --- niche & xa xỉ ---
import { NICHE } from '../niche.js';
import { PLUS_COUNTERS } from '../mallplus.js';
const names = new Map();
for (const k of Object.keys(MD.COUNTERS).filter(k => !PLUS_COUNTERS[k])) { // tầng 8-11 có sẵn hàng xa xỉ trong mallplus.js
  assert(NICHE[k]?.length >= 6, 'thiếu hàng niche ở quầy ' + k);
  const hi = Math.max(...NICHE[k].map(p => p[2]));
  assert(hi > Math.max(...(MD.PROD[k].filter(p => !NICHE[k].includes(p)).map(p => p[2]))) * 0.99 || hi >= 1e6, 'không có món xa xỉ ở ' + k);
  for (const p of NICHE[k]) { assert(p[2] > 0 && p[1], k + ' món lỗi'); assert(!names.has(p[1]), 'trùng tên ' + p[1] + ' (' + names.get(p[1]) + ',' + k + ')'); names.set(p[1], k); assert(MD.PROD[k].includes(p) || MD.PROD[k].some(q => q[1] === p[1]), k + ' chưa gộp vào PROD: ' + p[1]) }
}
const all = MD.ALL.map(p => p.n); const seen = new Set(); for (const n of all) { if (names.has(n)) { assert(!seen.has(n), 'trùng tên trong ALL: ' + n); seen.add(n) } }
for (const k of Object.keys(NICHE)) assert(MD.COUNTERS[k], 'NICHE có quầy lạ ' + k);
console.log('niche ok');
// --- nhà hàng + phân khúc ---
import { RESTO_NICHE } from '../niche.js';
for (const [k, list] of Object.entries(RESTO_NICHE)) { assert(MD.RESTO_MENU[k], 'menu lạ ' + k); assert(list.length >= 4, k + ' ít món'); for (const p of list) assert(MD.RESTO_MENU[k].items.some(q => q[1] === p[1]), 'chưa gộp vào menu: ' + p[1]) }
assert.deepEqual(Object.keys(RESTO_NICHE).sort(), Object.keys(MD.RESTO_MENU).sort(), 'mỗi nhóm menu cần món niche');
const seg = MD.SEGS.filter(s => s[0] !== 'all'); for (let i = 1; i < seg.length; i++) assert.equal(seg[i][2], seg[i - 1][3], 'SEGS hở/chồng ở ' + seg[i][0]);
assert(seg.at(-1)[3] >= 1e12 && seg.some(s => s[0] === 'ultra'), 'thiếu phân khúc siêu xa xỉ');
console.log('resto+segs ok');
// --- audit: tên duy nhất, phân khúc chợ, hiệu ứng mỹ phẩm, không còn location.href ngoài nav ---
//
const dupe = MD.ALL.map(p => p.n).filter((n, i, a) => a.indexOf(n) !== i); assert.deepEqual(dupe, [], 'tên món trùng giữa các quầy: ' + dupe);
assert(Array.isArray(MD.MSEGS) && MD.MSEGS.length >= 4, 'thiếu MSEGS');
const ms = MD.MSEGS.filter(s => s[0] !== 'all'); for (let i = 1; i < ms.length; i++) assert.equal(ms[i][2], ms[i - 1][3], 'MSEGS hở/chồng');
const byName = n => MD.ALL.find(p => p.n === n);
for (const [n, re] of [["Chanel N°5 L'Eau Parfum 200ml", /^scent:#/], ['Creed Aventus 100ml', /^scent:#/], ['YSL Rouge Pur Couture The Slim Set', /^lip:#/], ['Dior Rouge Dior Forever Mini Set', /^lip:#/]]) assert(re.test(byName(n)?.w || ''), 'thiếu hiệu ứng w cho ' + n);
assert.equal((readFileSync(new URL('../room.html', import.meta.url), 'utf8').match(/location\.href\s*=/g) || []).length, 1, 'còn location.href ngoài nav()');
console.log('audit ok');
// --- nhiều kiểu xe ---
import { carSvgInner, carTypeOf, CAR_TYPES } from '../car.js';
const TYPES = CAR_TYPES;
assert.equal(new Set(TYPES.map(t => carSvgInner('e53935', t))).size, TYPES.length, 'các kiểu xe phải khác nhau');
assert.equal(carSvgInner('e53935'), carSvgInner('e53935', 'sedan'), 'mặc định là sedan');
for (const [n, t] of [['Velox GT Coupe Đỏ', 'sport'], ['Zoomy Scooter 125 Đỏ', 'scooter'], ['Aurelia Royal SUV Đen', 'suv'], ['Aurelia S Class Đen', 'limo'], ['Sunny City 1.5 Trắng', 'sedan'], ['Sunny Off-road 4x4 Rally Edition', 'suv'], ['Volta E1 Mini Xanh', 'ev'], ['Xe lạ', 'sedan']]) assert.equal(carTypeOf(n), t, n);
for (const p of MD.ALL.filter(p => /^car:/.test(p.w || ''))) assert(p.e.endsWith('/' + carTypeOf(p.n)), 'icon thiếu kiểu xe: ' + p.n + ' ' + p.e);
console.log('car types ok');
// --- nhãn "người ấy đang ở đâu" cho mọi phòng ---
const src = readFileSync(new URL('../room.html', import.meta.url), 'utf8');
for (const k of ['room-living', 'room-bath', 'room-office', 'room-garage', 'room-spa', 'room-mall6', 'room-mall7']) assert(src.includes("'" + k + "':'đang"), 'thiếu nhãn trạng thái ' + k);
console.log('status labels ok');
// --- xe nổi tiếng + hàng niche đợt 2 ---
import { FAMOUS, EXTRA } from '../famous.js';
const NEWC = ['carjp', 'carde', 'caruk', 'carus', 'carclassic', 'carhyper'];
for (const k of NEWC) { assert(MD.COUNTERS[k]?.f === 10, 'quầy xe mới thiếu ' + k); assert(FAMOUS[k]?.length >= 10, k + ' ít xe'); assert(MD.PROD[k].length >= 10, k + ' PROD ít') }
assert(FAMOUS.moto.length >= 10, 'xe máy nổi tiếng ít');
for (const k of [...NEWC, 'moto']) for (const p of MD.PROD[k].filter(p => FAMOUS[k].some(f => f[1] === p[1]))) { assert(/^car:#[0-9a-f]{6}:/i.test(p[4]), k + ' xe thiếu w: ' + p[1]); assert(p[0].endsWith('/' + carTypeOf(p[1])), 'icon sai kiểu ' + p[1]) }
for (const [n, t] of [['Ferrari SF90 Stradale Đỏ', 'super'], ['Lamborghini Urus Vàng', 'suv'], ['Rolls-Royce Phantom Đen', 'limo'], ['Rolls-Royce Cullinan Trắng', 'suv'], ['Porsche Taycan Turbo S', 'ev'], ['Tesla Model S Plaid', 'ev'], ['Ducati Panigale V4', 'moto'], ['Harley-Davidson Fat Boy', 'moto'], ['Mercedes-Maybach S680', 'limo'], ['Toyota Camry 2.5Q', 'sedan'], ['Mercedes-Benz G63 AMG', 'suv'], ['Ford Mustang GT', 'sport'], ['Toyota Land Cruiser 300', 'suv'], ['Honda Civic Type R', 'sport'], ['Citroën 2CV', 'classic']]) assert.equal(carTypeOf(n), t, n);
for (const k of Object.keys(EXTRA)) { assert(MD.COUNTERS[k], 'EXTRA quầy lạ ' + k); assert(EXTRA[k].length >= 3, k + ' EXTRA ít') }
for (const k of Object.keys(MD.COUNTERS).filter(k => !NEWC.includes(k) && !/^car|^moto$/.test(k) && !PLUS_COUNTERS[k])) assert(EXTRA[k]?.length >= 3, 'thiếu hàng đợt 2 ở ' + k);
for (const k of Object.keys(EXTRA)) for (const p of EXTRA[k]) assert(MD.PROD[k].some(q => q[1] === p[1]), 'EXTRA chưa gộp: ' + p[1]);
const all2 = MD.ALL.map(p => p.n); assert.equal(new Set(all2).size, all2.length, 'tên món trùng sau đợt 2');
console.log('famous ok');
// --- xe hoạt hình: ảnh dựng sẵn cars/<kiểu>-<màu>.png
import { existsSync } from 'node:fs';
import { CAR_COLORS, carPngUrl } from '../car.js';
for (const t of TYPES) for (const c of CAR_COLORS) assert(existsSync(new URL('../' + carPngUrl(c, t), import.meta.url)), 'thiếu ảnh ' + t + ' ' + c);
assert.equal(carPngUrl('#e53935', 'sedan'), 'cars/sedan-e53935.png'); assert.equal(carPngUrl('e63a36', 'moto'), 'cars/moto-e53935.png', 'màu lạ lấy màu gần nhất'); assert.equal(carPngUrl('e53935', 'xyz'), 'cars/sedan-e53935.png');
for (const p of MD.ALL.filter(p => /^car:/.test(p.w || ''))) { const [, h, , ty] = p.e.slice(1).split('/'); assert(CAR_COLORS.includes(h.toLowerCase()), 'màu xe ngoài bảng: ' + p.n + ' ' + h) }
console.log('car looks ok');
// --- Góc chơi: khung hub ---
import { GAMES, isNewRecord, fmtRecord } from '../arcade/logic.js';
assert.equal(isNewRecord(null, 5), true); assert.equal(isNewRecord(10, 12), true); assert.equal(isNewRecord(10, 10), false);
assert.equal(isNewRecord(10, 12, true), false); assert.equal(isNewRecord(12, 10, true), true); assert.equal(isNewRecord(undefined, 0, true), true);
assert.equal(fmtRecord(null, 'giây'), '—'); assert.equal(fmtRecord(12.5, 'giây'), '12,5 giây'); assert.equal(fmtRecord(7, 'lượt'), '7 lượt');
assert.equal(new Set(GAMES.map(g => g.id)).size, GAMES.length, 'id game trùng');
for (const id of ['caro', 'quiz', 'cards', 'draw', 'guess', 'puzzle', 'fishing', 'delivery', 'shop']) assert(GAMES.some(g => g.id === id), 'thiếu game ' + id);
for (const g of GAMES.filter(g => g.group === 'duo' && g.id !== 'guess')) assert(g.href, g.id + ' thiếu href');
console.log('arcade hub ok');
// --- Xếp tranh ---
import { shuffleSolvable, isSolved, swap, PUZZLE_SIZES } from '../arcade/logic.js';
assert.deepEqual(PUZZLE_SIZES, [3, 4, 5]);
for (const n of PUZZLE_SIZES) { let k = 7; const r = () => (k = (k * 9301 + 49297) % 233280) / 233280; const a = shuffleSolvable(n, r); assert.deepEqual([...a].sort((x, y) => x - y), Array.from({ length: n * n }, (_, i) => i)); assert.equal(isSolved(a), false); assert.equal(shuffleSolvable(n, () => 0).length, n * n); assert.equal(isSolved(shuffleSolvable(n, () => 0)), false, 'rnd=0 vẫn phải xáo') }
assert.equal(isSolved([0, 1, 2, 3]), true); const o = [0, 1, 2]; assert.deepEqual(swap(o, 0, 2), [2, 1, 0]); assert.deepEqual(o, [0, 1, 2]);
console.log('puzzle logic ok');
// --- Câu cá ---
import { FISH, rollFish, catchProgress } from '../arcade/logic.js';
assert(FISH.length >= 14 && new Set(FISH.map(f => f.id)).size === FISH.length, 'FISH thiếu/trùng id');
assert(FISH.filter(f => f.rarity >= 4).length >= 3, 'cần ít nhất 3 loài hiếm');
assert(FISH.some(f => f.name === 'Ủng cũ' && f.rarity === 1));
for (const f of FISH) assert(f.name && f.emoji && f.rarity >= 1 && f.rarity <= 5, 'cá lỗi ' + f.id);
assert(FISH.includes(rollFish(() => 0)) && FISH.includes(rollFish(() => 0.999999)));
{ const c = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < 20000; i++) c[rollFish().rarity]++; assert(c[1] > c[4] && c[4] > c[5], 'tỉ lệ hiếm sai ' + c) }
assert(catchProgress(.5, .4, .6, .1, .5) > .5); assert(catchProgress(.9, .4, .6, .1, .5) < .5);
assert.equal(catchProgress(.5, .4, .6, 100, .5), 1); assert.equal(catchProgress(.9, .4, .6, 100, .5), 0);
console.log('fishing logic ok');
// --- Giao hàng ---
import { moveLane, speedAt, spawnRow } from '../arcade/logic.js';
assert.equal(moveLane(0, -1), 0); assert.equal(moveLane(2, 1), 2); assert.equal(moveLane(1, 1), 2); assert.equal(moveLane(1, -1), 0);
assert.equal(speedAt(0), 220); assert.equal(speedAt(1e9), 520);
{ let prev = 0; for (let d = 0; d <= 5000; d += 50) { const s = speedAt(d); assert(s >= prev, 'speedAt không đơn điệu'); prev = s } }
{ let k = 11; const r = () => (k = (k * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 2000; i++) { const row = spawnRow(r, i % 21); assert.equal(row.length, 3); assert(row.some(c => c === '' || c === 'parcel'), 'hàng chặn cả 3 làn: ' + row); for (const c of row) assert(['', 'parcel', 'cone', 'cat', 'car'].includes(c)) } }
console.log('delivery logic ok');
// --- Siêu thị ---
import { NOTES, payNote, sumNotes, makeCustomer, changeNotes } from '../arcade/logic.js';
assert.equal(payNote(1000), 1000); assert.equal(payNote(12000), 20000); assert.equal(payNote(499000), 500000); assert.equal(payNote(600000), 1000000);
for (let c = 0; c <= 499000; c += 1000) assert.equal(sumNotes(changeNotes(c)), c, 'thối sai ' + c);
assert.deepEqual(changeNotes(0), []); assert.deepEqual(changeNotes(7000), [5000, 2000]);
{ const prods = Array.from({ length: 30 }, (_, i) => ({ n: 'sp' + i, e: '🍎', p: 3500 + i * 7300 }));
  let k = 5; const r = () => (k = (k * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 500; i++) { const c = makeCustomer(prods, r); assert(c.items.length >= 2 && c.items.length <= 5, 'số món'); assert.equal(c.total % 1000, 0); assert(c.paid >= c.total); assert.equal(c.change, c.paid - c.total); assert(c.change >= 0); assert.equal(new Set(c.items.map(x => x.n)).size, c.items.length, 'món trùng') } }
assert(NOTES.includes(500000));
console.log('shop logic ok');
// --- Vẽ & đoán ---
import { WORDS, pickWords, normalizeGuess, maskWord, scoreGuess } from '../arcade/logic.js';
assert(WORDS.length >= 150 && new Set(WORDS).size === WORDS.length, 'WORDS thiếu/trùng: ' + WORDS.length);
assert(WORDS.every(w => w === w.trim() && w.length >= 2 && w.split(' ').length <= 3), 'từ sai định dạng');
assert.equal(new Set(pickWords(3)).size, 3);
assert.deepEqual(new Set(pickWords(3, Math.random, new Set(WORDS.slice(0, -3)))), new Set(WORDS.slice(-3)));
assert.equal(pickWords(3, Math.random, new Set(WORDS)).length, 3, 'dùng hết từ vẫn phải ra 3 từ');
assert.equal(normalizeGuess('  Con  Mèo '), 'conmeo'); assert.equal(normalizeGuess('ĐÀ LẠT'), 'dalat'); assert.equal(normalizeGuess('đà lạt'), normalizeGuess('DA LAT'));
assert.equal(maskWord('con mèo', [0]), 'c__ ___'); assert.equal(maskWord('cá', []), '__'); assert.equal(maskWord('cá', [0, 1]), 'cá');
assert.equal(scoreGuess(90, 90), 100); assert.equal(scoreGuess(0, 90), 50); assert(scoreGuess(60, 90) > scoreGuess(30, 90));
console.log('guess logic ok');
// --- sửa sau review cuối ---
import { resolveDrawerTie, safeLoad, cleanPts } from '../arcade/logic.js';
assert.equal(resolveDrawerTie('a', 'b'), 'keep'); assert.equal(resolveDrawerTie('b', 'a'), 'yield');
assert.equal(cleanPts('<img src=x onerror=1>'), 0); assert.equal(cleanPts(72.6), 73); assert.equal(cleanPts(1e9), 100); assert.equal(cleanPts(-5), 0); assert.equal(cleanPts(undefined), 0);
assert.deepEqual(await safeLoad(async () => ({ data: null, error: { message: 'x' } })), { ok: false, data: {} });
assert.deepEqual(await safeLoad(async () => { throw new Error('net') }), { ok: false, data: {} });
assert.deepEqual(await safeLoad(async () => ({ data: null, error: null })), { ok: true, data: {} });
assert.deepEqual(await safeLoad(async () => ({ data: { data: { a: 1 } }, error: null })), { ok: true, data: { a: 1 } });
console.log('review fixes logic ok');
// --- Trang chủ: gộp tab Chạm + Gửi gắm, tab Game riêng ---
//
import { gameHref, homeTab } from '../arcade/logic.js';
{
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const bar = [...html.match(/<nav class="tabbar"[\s\S]*?<\/nav>/)[0].matchAll(/data-t="(\w+)"/g)].map(m => m[1]);
  assert.deepEqual(bar, ['today', 'touch', 'together', 'games', 'memo'], 'thanh tab sai: ' + bar);
  const used = new Set([...html.matchAll(/class="card"[^>]*data-tab="(\w+)"/g)].map(m => m[1]));
  for (const t of used) assert(bar.includes(t), 'card thuộc tab không có trên thanh: ' + t);
  assert(!html.includes('data-tab="send"') && !html.includes('data-t="send"'), 'còn tab send');
  for (const t of bar) assert(used.has(t), 'tab rỗng: ' + t);
  assert(!/<a class="tile" href="arcade\.html"/.test(html), 'ô Góc chơi phải chuyển sang tab Game');
  assert(html.includes('id="gamesDuo"') && html.includes('id="gamesSolo"'));
  const css = readFileSync(new URL('../app.css', import.meta.url), 'utf8');
  assert(css.includes('[data-on="games"] [data-tab="games"]') && !css.includes('data-on="send"'), 'css tab games');
}
assert.equal(gameHref(GAMES.find(g => g.id === 'caro')), 'games.html?g=caro'); assert.equal(gameHref(GAMES.find(g => g.id === 'fishing')), 'arcade.html?g=fishing'); assert.equal(gameHref(GAMES.find(g => g.id === 'draw')), 'draw.html');
assert.equal(homeTab('send'), 'touch'); assert.equal(homeTab('games'), 'games'); assert.equal(homeTab('zzz'), 'today'); assert.equal(homeTab(null), 'today');
console.log('home tabs ok');
// --- điện thoại đời mới (cập nhật 12/2026) ---
{
  const have = k => new Set(MD.PROD[k].map(p => (p[4] || '').split(':').slice(2).join(':')));
  const want = { apple: ['iPhone 17e'], samsung: ['Galaxy S26 Ultra', 'Galaxy S26+', 'Galaxy S26', 'Galaxy S25 FE'], cnphone: ['Xiaomi 17 Pro Max', 'Xiaomi 17 Ultra', 'Xiaomi 17', 'OPPO Find X9 Pro', 'OPPO Find X9', 'vivo X300 Pro', 'vivo X300', 'OnePlus 15', 'realme GT 8 Pro', 'POCO F8 Pro', 'Redmi Note 15 Pro+', 'Pixel 10a', 'Honor Magic V6'] };
  for (const [k, ms] of Object.entries(want)) for (const m of ms) assert(have(k).has(m), 'thiếu điện thoại ' + m + ' ở quầy ' + k);
  for (const k of Object.keys(want)) for (const p of MD.PROD[k]) if ((p[4] || '').startsWith('phone:')) { assert(/^@phone\/[0-9a-f]{6}\/.+/.test(p[0]), 'icon sai: ' + p[1]); assert(/^phone:#[0-9a-f]{6}:.+/.test(p[4]), 'w sai: ' + p[1]); assert(p[2] >= 1e5, 'giá sai: ' + p[1]) }
  const names = MD.ALL.map(p => p.n); assert.equal(new Set(names).size, names.length, 'tên sản phẩm trùng: ' + names.filter((n, i) => names.indexOf(n) !== i).slice(0, 3));
}
console.log('new phones ok');
// --- điện thoại ra mắt nửa cuối 2026 ---
{
  const have = k => new Set(MD.PROD[k].map(p => (p[4] || '').split(':').slice(2).join(':')));
  const want = { apple: ['iPhone 18 Pro', 'iPhone 18 Pro Max'], samsung: ['Galaxy Z Fold8 Ultra', 'Galaxy Z Fold8', 'Galaxy Z Flip8'], cnphone: ['Pixel 11', 'Pixel 11 Pro', 'Pixel 11 Pro XL', 'Pixel 11 Pro Fold', 'Xiaomi 18 Pro', 'Xiaomi 18 Pro Max', 'vivo X500 Pro Max'] };
  for (const [k, ms] of Object.entries(want)) for (const m of ms) assert(have(k).has(m), 'thiếu điện thoại ' + m + ' ở quầy ' + k);
  const price = m => MD.ALL.find(p => (p.w || '').endsWith(':' + m)).p;
  assert(price('iPhone 18 Pro Max') > price('iPhone 18 Pro') && price('iPhone 18 Pro') > price('iPhone 17 Pro'), 'giá iPhone 18 phải cao hơn đời trước');
  assert(price('Galaxy Z Fold8 Ultra') > price('Galaxy Z Fold8'));
}
console.log('2026 H2 phones ok');
// --- TTTM tầng 8-11: mua được, dùng được ---
import { PLUS_FLOORS, PLUS_PROD, PLUS_LAYOUT, BLIND } from '../mallplus.js';
{
  assert.deepEqual(Object.keys(PLUS_FLOORS), ['mall8', 'mall9', 'mall10', 'mall11', 'mall12', 'mall13', 'mall14', 'mall15', 'mall16', 'mall17', 'mall18', 'mall19', 'mall20', 'mall21', 'mall22']);
  for (const [k, f] of Object.entries(PLUS_FLOORS)) { assert.equal(MD.FLOORS[k].b, 'mall', k + ' phải thuộc TTTM'); assert.equal(f.s, 'T' + k.slice(4)) }
  const fl = { 11: 'mall8', 12: 'mall9', 13: 'mall10', 14: 'mall11', 15: 'mall12', 16: 'mall13', 17: 'mall14', 18: 'mall15', 19: 'mall16', 20: 'mall17', 21: 'mall18', 22: 'mall19', 23: 'mall20', 24: 'mall21', 25: 'mall22' };
  for (const [k, c] of Object.entries(PLUS_COUNTERS)) { assert(fl[c.f], k + ' tầng lạ'); assert(PLUS_PROD[k]?.length >= 7, k + ' ít hàng'); assert(PLUS_LAYOUT[fl[c.f]].some(r => r[0] === k), k + ' chưa đặt lên tầng') }
  const USE = /^(wall|book|stat|toy|blind|fig|pet|home|appl|kit|sleep|gym|med|top|bot|shoe|acc|ring|neck|brace|watch|bag|scent|nail|lip):/;
  for (const [k, list] of Object.entries(PLUS_PROD)) for (const p of list) {
    assert(p[2] > 0 && p[1], k + ' món lỗi');
    if (PLUS_COUNTERS[k].food) assert(!p[4], 'đồ ăn không cần w: ' + p[1]); else assert(USE.test(p[4]), 'món chưa dùng được (thiếu w): ' + p[1]);
    if (/^blind:/.test(p[4])) assert(BLIND[p[4].slice(6)], 'dòng blind box lạ ' + p[1]);
  }
  const src = readFileSync(new URL('../room.html', import.meta.url), 'utf8');
  for (const p of Object.values(PLUS_PROD).flat()) { const m = /^home:(\w+)/.exec(p[4] || ''); if (m) assert(new RegExp('\\n ' + m[1] + ':\\{n:').test(src), 'đồ nội thất không có trong CAT: ' + m[1]) }
  { const wc = src.match(/const WCAT=\{(.*?)\};/)[1]; for (const p of Object.values(PLUS_PROD).flat()) { const m = /^wall:(\w+)/.exec(p[4] || ''); if (m) assert(wc.includes(m[1] + ':{n:'), 'đồ treo tường không có trong WCAT: ' + m[1]) } }
  assert(PLUS_PROD.homeliving.length + PLUS_PROD.homewall.length >= 20, 'cửa hàng nội thất ít hàng');
  for (const k of Object.keys(PLUS_FLOORS)) assert(src.includes("'room-" + k + "':'đang"), 'thiếu nhãn trạng thái ' + k);
  for (const t of ['gamezone', 'cinema', 'clawmachine', 'photostudio', 'wishfountain', 'aquatunnel', 'icerink', 'petplayground', 'ferriswheel', 'weddingarch']) assert(src.includes(' ' + t + ':{n:'), 'thiếu quầy đặc biệt ' + t);
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (const f of ['./mallplus.js', './arcade/drive.js', './arcade/runner.js']) assert(sw.includes("'" + f + "'"), 'sw.js thiếu ' + f);
}
console.log('mall 8-11 ok');
// --- Sân tập lái + Đường đua vô tận ---
import { roadCx, roadHw, onRoad, inBay, carCorners, BAY, project, runRow, runSpeed, LOW } from '../arcade/logic.js';
{
  for (const id of ['drive', 'runner']) assert(GAMES.find(g => g.id === id)?.record, 'thiếu game ' + id);
  for (let y = 100; y < 3900; y += 10) { assert(onRoad(roadCx(y), y), 'tim đường phải đi được ở y ' + y); assert(!onRoad(roadCx(y) + roadHw(y) + 30, y) || (y > BAY.y0 && y < BAY.y1), 'ngoài lề phải là cỏ ở y ' + y) }
  assert(inBay(carCorners((BAY.x0 + BAY.x1) / 2, (BAY.y0 + BAY.y1) / 2, Math.PI / 2)), 'xe nằm ngang phải vừa ô ghép');
  assert(!inBay(carCorners(180, 1205, 0)), 'xe trên đường không tính là đã ghép');
  assert(project(0).p === 1 && project(1000).p < 0.2 && project(1000).y < project(100).y, 'phối cảnh');
  assert(runSpeed(1e9) <= 900 && runSpeed(0) > 0);
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 2000; i++) { const r = runRow(rnd, i % 30); assert(r.some(x => !x || !['truck', 'barrier', 'cone', 'ramp'].includes(x)), 'hàng chặn kín 3 làn') }
  assert(LOW.has('barrier') && !LOW.has('truck'), 'xe tải không nhảy qua được');
}
console.log('drive+runner logic ok');
import { coinPay } from '../arcade/logic.js';
assert.equal(coinPay(10, 0), 5000); assert.equal(coinPay(1000, 0), 100000); assert.equal(coinPay(50, 90000), 10000); assert.equal(coinPay(5, 100000), 0);
console.log('coin pay ok');
// --- Cập nhật Quý 4/2026: điện thoại mới + TTTM Tầng 13 ---
{
  const have = k => new Set(MD.PROD[k].map(p => (p[4] || '').split(':').slice(2).join(':')));
  const wantQ4 = {
    apple: ['iPhone Duo', 'iPhone 18', 'iPhone 18 Air'],
    samsung: ['Galaxy S26 FE', 'Galaxy Z Flip8 FE', 'Galaxy A57'],
    cnphone: ['Xiaomi 18', 'OnePlus 16', 'Huawei Mate 90 Pro', 'Huawei Mate 90 Pro Max', 'Huawei Mate 90 RS', 'Huawei Mate 90 Air', 'Honor Magic 9 Pro Max', 'Honor Magic 9 Pro', 'OPPO Find X10 Pro', 'OPPO Reno15', 'vivo X400 Pro', 'iQOO 15 Ultra', 'Redmi K90 Pro', 'Nothing Phone (4)'],
  };
  for (const [k, ms] of Object.entries(wantQ4)) for (const m of ms) assert(have(k).has(m), 'thiếu điện thoại Q4/2026: ' + m);
  for (const k of ['smartwear', 'smarthome', 'desksetup', 'travel', 'musicgear', 'winter26']) {
    assert.equal(MD.COUNTERS[k]?.f, 16, 'quầy T13 thiếu ' + k);
    assert(MD.PROD[k].length >= 8, 'quầy T13 ít hàng ' + k);
  }
}
console.log('2026 Q4 update ok');
// --- Đại mở rộng TTTM Tầng 14-18, Blind Box mới & 3 máy tương tác ---
{
  for (const b of ['ocean', 'zodiac', 'cafe', 'garden']) assert.equal(BLIND[b]?.length, 6, 'BLIND thiếu ' + b);
  for (const f of ['mall14', 'mall15', 'mall16', 'mall17', 'mall18']) {
    assert(MD.FLOORS[f]?.b === 'mall', 'thiếu tầng ' + f);
    assert(PLUS_LAYOUT[f]?.length >= 10, 'layout tầng ' + f + ' thiếu đồ');
  }
}
console.log('mega mall 14-18 ok');
// --- Đợt 2 Wonderland Tầng 19-22, 11 bộ Blind Box (66 bé) & Ốp lưng điện thoại ---
{
  assert.equal(Object.keys(BLIND).length, 11, 'phải đủ 11 bộ BLIND');
  for (const b of ['pets', 'winter']) assert.equal(BLIND[b]?.length, 6, 'BLIND thiếu ' + b);
  for (const f of ['mall19', 'mall20', 'mall21', 'mall22']) {
    assert(MD.FLOORS[f]?.b === 'mall', 'thiếu tầng ' + f);
    assert(PLUS_LAYOUT[f]?.length >= 9, 'layout tầng ' + f + ' thiếu đồ');
  }
  const cases = MD.PROD.phoneacc.filter(p => /^pcase:#[0-9a-f]{6}:/i.test(p[4] || ''));
  assert(cases.length >= 8, 'thiếu ốp lưng gắn được: ' + cases.length);
}
console.log('wonderland 19-22 + pcase + dex ok');
// --- Đại Thủy Cung 5 Khu (Grand Oceanarium) ---
{
  const src = readFileSync(new URL('../room.html', import.meta.url), 'utf8');
  for (const r of ['aqua', 'aquajelly', 'aquapenguin', 'aquacoral', 'aquashow']) {
    assert(src.includes("'room-" + r + "':'đang"), 'thiếu nhãn trạng thái thủy cung ' + r);
  }
  for (const t of ['glassfloor', 'feeddeck', 'aquaboard', 'jellypillar', 'penguinpool', 'touchpool', 'minisub', 'dolphinpool']) {
    assert(src.includes(' ' + t + ':{n:'), 'thiếu khu trưng bày thủy cung trong CAT: ' + t);
  }
  assert(src.includes('const AQUA_SPECIES=['), 'thiếu sổ sinh vật biển AQUA_SPECIES');
}
console.log('grand oceanarium 5 zones ok');
// --- Mẫu phòng (template) ---
{
  const src = readFileSync(new URL('../room.html', import.meta.url), 'utf8');
  assert(src.includes('const ROOM_TPL=[') && src.includes('data-t="tpl"') && src.includes('id="dTpl"'), 'thiếu tab Mẫu phòng');
  assert((src.match(/\{e:'[^']+',n:'[^']+',d:'/g) || []).length >= 8, 'cần ít nhất 8 mẫu phòng');
}
console.log('room templates ok');
// --- Sở Thú Safari & Khu Cắm Trại Đêm Sao (5 Khu) ---
{
  const src = readFileSync(new URL('../room.html', import.meta.url), 'utf8');
  for (const r of ['safari', 'safaripanda', 'safariflamingo', 'safarikoala', 'safaricamp']) {
    assert(src.includes("'room-" + r + "':'đang"), 'thiếu nhãn trạng thái safari ' + r);
  }
  for (const t of ['jeepcar', 'giraffedeck', 'safariboard', 'bamboogrove', 'redpandatree', 'flamingolake', 'swanboat', 'koalatree', 'kangaroodeck', 'glamptent', 'campfire']) {
    assert(src.includes(' ' + t + ':{n:'), 'thiếu khu Safari trong CAT: ' + t);
  }
  assert(src.includes('const SAFARI_SPECIES=['), 'thiếu sổ loài Safari SAFARI_SPECIES');
}
console.log('safari 5 zones ok');
// --- Công Viên Giải Trí (5 khu) & Resort Đảo Biển (5 khu) ---
{
  const src = readFileSync(new URL('../room.html', import.meta.url), 'utf8');
  for (const r of ['park', 'parkcarousel', 'parkhaunted', 'parkbooth', 'parkfirework', 'island', 'islandvilla', 'islandkayak', 'islandbbq', 'islandlantern']) {
    assert(src.includes("'room-" + r + "':'đang"), 'thiếu nhãn trạng thái ' + r);
  }
  for (const t of ['coaster', 'cottoncart', 'parkboard', 'carousel', 'balloonarch', 'hauntedgate', 'pumpkincart', 'dartbooth', 'bumpercar', 'castlestage', 'beachbed', 'bottlebeach', 'islandboard', 'waterbed', 'overwaternet', 'coconutbar', 'kayakdock', 'surfboard', 'seafoodbbq', 'lanternpier']) {
    assert(src.includes(' ' + t + ':{n:'), 'thiếu mô hình trong CAT: ' + t);
  }
}
console.log('theme park + island resort 10 zones ok');
