import * as MD from '../market.js';
import assert from 'node:assert';
const ks=['carcheap','carlux','carsport','carev','moto','caracc'];
for(const k of ks){assert(MD.COUNTERS[k]?.f===10,k+' f');assert(MD.PROD[k]?.length>=6,k+' prod')}
assert.equal(MD.FLOORS.mall7.s,'T7'); assert.equal(MD.FLOORS.mall7.b,'mall');
for(const k of ks.slice(0,5))for(const p of MD.PROD[k]){assert(/^@car\/[0-9a-f]{6}/i.test(p[0]));assert(/^car:#[0-9a-f]{6}:/i.test(p[4]));assert(p[2]>0)}
console.log('data ok');
// --- niche & xa xỉ ---
import { NICHE } from '../niche.js';
const names = new Map();
for (const k of Object.keys(MD.COUNTERS)) {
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
import { readFileSync } from 'node:fs';
const dupe = MD.ALL.map(p => p.n).filter((n, i, a) => a.indexOf(n) !== i); assert.deepEqual(dupe, [], 'tên món trùng giữa các quầy: ' + dupe);
assert(Array.isArray(MD.MSEGS) && MD.MSEGS.length >= 4, 'thiếu MSEGS');
const ms = MD.MSEGS.filter(s => s[0] !== 'all'); for (let i = 1; i < ms.length; i++) assert.equal(ms[i][2], ms[i - 1][3], 'MSEGS hở/chồng');
const byName = n => MD.ALL.find(p => p.n === n);
for (const [n, re] of [["Chanel N°5 L'Eau Parfum 200ml", /^scent:#/], ['Creed Aventus 100ml', /^scent:#/], ['YSL Rouge Pur Couture The Slim Set', /^lip:#/], ['Dior Rouge Dior Forever Mini Set', /^lip:#/]]) assert(re.test(byName(n)?.w || ''), 'thiếu hiệu ứng w cho ' + n);
assert.equal((readFileSync(new URL('../room.html', import.meta.url), 'utf8').match(/location\.href\s*=/g) || []).length, 1, 'còn location.href ngoài nav()');
console.log('audit ok');
// --- nhiều kiểu xe ---
import { carSvgInner, carTypeOf } from '../car.js';
const TYPES = ['sedan', 'suv', 'sport', 'limo', 'ev', 'moto'];
assert.equal(new Set(TYPES.map(t => carSvgInner('e53935', t))).size, 6, '6 kiểu xe phải khác nhau');
assert.equal(carSvgInner('e53935'), carSvgInner('e53935', 'sedan'), 'mặc định là sedan');
for (const [n, t] of [['Velox GT Coupe Đỏ', 'sport'], ['Zoomy Scooter 125 Đỏ', 'moto'], ['Aurelia Royal SUV Đen', 'suv'], ['Aurelia S Class Đen', 'limo'], ['Sunny City 1.5 Trắng', 'sedan'], ['Sunny Off-road 4x4 Rally Edition', 'suv'], ['Volta E1 Mini Xanh', 'ev'], ['Xe lạ', 'sedan']]) assert.equal(carTypeOf(n), t, n);
for (const p of MD.ALL.filter(p => /^car:/.test(p.w || ''))) assert(p.e.endsWith('/' + carTypeOf(p.n)), 'icon thiếu kiểu xe: ' + p.n + ' ' + p.e);
console.log('car types ok');
// --- nhãn "người ấy đang ở đâu" cho mọi phòng ---
const src = readFileSync(new URL('../room.html', import.meta.url), 'utf8');
for (const k of ['room-living', 'room-bath', 'room-office', 'room-garage', 'room-spa', 'room-mall6', 'room-mall7']) assert(src.includes("'" + k + "':'đang"), 'thiếu nhãn trạng thái ' + k);
console.log('status labels ok');
