// Kiểm tra bắt buộc SAU mỗi lần git push origin main:
// 1. Chờ GitHub Pages cập nhật sw.js đúng phiên bản CACHE vừa sửa.
// 2. Mở trực tiếp trang thật trên hiull.github.io/tomortle bằng Playwright (iPhone 14, ?demo), đảm bảo 0 lỗi trang & 0 lỗi 404/500 nội bộ.
// Cách gọi: node tests/verify-live.mjs [đường-dẫn-thêm, vd: "room.html?r=mall18&demo"]
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import assert from 'node:assert';

const LIVE = process.env.LIVE_URL || 'https://hiull.github.io/tomortle/';
const swLocal = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const m = swLocal.match(/const\s+CACHE\s*=\s*'([^']+)'/);
assert(m, 'Không đọc được CACHE trong sw.js');
const expectedCache = m[1];

const { chromium, devices } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices['iPhone 14'] });
const page = await ctx.newPage();

let deployed = false;
for (let i = 0; i < 24; i++) {
  try {
    const res = await page.request.get(`${LIVE}sw.js?_=${Date.now()}`, { headers: { 'cache-control': 'no-cache' } });
    const txt = await res.text();
    if (txt.includes(`'${expectedCache}'`)) { deployed = true; break; }
  } catch (e) {}
  if (i === 0) console.log(`Đang chờ GitHub Pages lên bản ${expectedCache}...`);
  await new Promise(r => setTimeout(r, 5000));
}
assert(deployed, `Quá 120s nhưng GitHub Pages chưa lên bản ${expectedCache}`);

const extra = process.argv.slice(2);
const targets = ['room.html?demo', ...extra.filter(x => x !== 'room.html?demo')];
const errs = [];
const badHttp = [];

page.on('pageerror', e => errs.push(`${page.url()}: ${e.message}`));
page.on('response', r => {
  if (r.url().startsWith(LIVE) && r.status() >= 400) badHttp.push(`${r.status()} ${r.url()}`);
});

for (const path of targets) {
  await page.goto(LIVE + path, { waitUntil: 'domcontentloaded', timeout: 25000 });
  if (path.startsWith('room.html')) {
    await page.waitForFunction(() => window.__room && window.__dbg, null, { timeout: 20000 });
  } else if (path.startsWith('arcade.html')) {
    await page.waitForFunction(() => window.__arcade, null, { timeout: 20000 });
  }
  await page.waitForTimeout(500);
}

await browser.close();
assert.deepEqual(badHttp, [], 'Lỗi tải file trên GitHub Pages: ' + badHttp.join(', '));
assert.deepEqual(errs, [], 'Lỗi JS trên trang thật GitHub Pages: ' + errs.join('; '));
console.log(`LIVE OK: ${expectedCache} (${targets.join(', ')})`);
