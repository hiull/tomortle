import { createRequire } from 'node:module';
import assert from 'node:assert';
const { chromium, devices } = createRequire(import.meta.url)('playwright');
const BASE = process.env.BASE || 'http://localhost:8765/';
const browser = await chromium.launch();
const errs = [];
async function open(path, ctxOpts = {}) {
  const ctx = await browser.newContext({ ...devices['iPhone 14'], ...ctxOpts });
  const page = await ctx.newPage();
  page.on('pageerror', e => errs.push(path + ': ' + e.message));
  await page.goto(BASE + path);
  await page.waitForTimeout(2000);
  return page;
}
const cases = {
  async mall7Opens() {
    const p = await open('room.html?r=mall7&demo');
    const t = await p.evaluate(() => document.querySelector('.ftabs')?.textContent || '');
    assert(t.includes('T7'), 'ftabs thiếu T7: ' + t);
    assert(t.includes('Showroom'), 'ftabs thiếu nhãn Showroom: ' + t);
  },
  async buyCar() {
    const p = await open('room.html?r=mall7&demo');
    await p.evaluate(() => { window.__dbg.shop('carcheap'); window.__dbg.cash(1e12); });
    const ico = await p.evaluate(() => [...document.querySelectorAll('#shopG button img.ico')].map(i => decodeURIComponent(i.src)).join('|'));
    assert(ico.includes('<svg') && ico.includes('<circle'), 'icon xe không phải SVG xe: ' + ico.slice(0, 120));
    await p.click('#shopG button');
    await p.evaluate(() => window.__dbg.pay());
    await p.waitForFunction(() => Object.keys(localStorage).some(k => k.startsWith('car-')), null, { timeout: 15000 });
    const r = await p.evaluate(() => {
      const k = Object.keys(localStorage).find(x => x.startsWith('car-'));
      const cl = JSON.parse(localStorage.getItem('demo-closet') || '{}');
      return { col: localStorage.getItem(k), w: Object.values(cl).flat().map(x => x.w).filter(w => /^car:/.test(w)) };
    });
    assert(/^#?[0-9a-f]{6}$/i.test(r.col), 'màu xe: ' + r.col);
    assert(r.w.length === 1, 'closet thiếu xe: ' + JSON.stringify(r));
  },
  async loadingOverlay() {
    const p = await open('room.html?r=mall6&demo&loadms=1200');
    await p.evaluate(() => { window.__dbg.nav('room.html?r=mall7&demo&loadms=1200'); window.__dbg.nav('room.html?r=mall7&demo&loadms=1200'); });
    await p.waitForTimeout(300);
    const n = await p.evaluate(() => document.querySelectorAll('#carLoad').length);
    assert.equal(n, 1, 'số lớp phủ #carLoad');
    assert(p.url().includes('r=mall6'), 'chuyển trang quá sớm: ' + p.url());
    const svg = await p.evaluate(() => document.querySelector('#carLoad svg')?.outerHTML || '');
    assert(svg.includes('<circle'), 'không có xe trong loading');
    await p.waitForURL(/r=mall7/, { timeout: 4000 });
    await p.goBack();
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#carLoad').length), 0, 'lớp phủ còn sau khi Back');
  },
  async loadingReducedMotion() {
    const p = await open('room.html?r=mall6&demo&loadms=1200', { reducedMotion: 'reduce' });
    await p.evaluate(() => window.__dbg.nav('room.html?r=mall7&demo&loadms=1200'));
    await p.waitForURL(/r=mall7/, { timeout: 900 });
  },
  async mall6StillOpens() {
    const p = await open('room.html?r=mall6&demo');
    const t = await p.evaluate(() => document.querySelector('.ftabs')?.textContent || '');
    assert(t.includes('T6') && t.includes('T7'), 'tab T6/T7: ' + t);
  },
};
const only = process.argv[2];
let fail = 0;
for (const [n, f] of Object.entries(cases)) {
  if (only && only !== n) continue;
  const before = errs.length;
  try { await f(); if (errs.length > before) throw new Error('pageerror: ' + errs.slice(before).join(' | ')); console.log('PASS', n); }
  catch (e) { fail++; console.log('FAIL', n, '-', e.message); }
}
await browser.close();
process.exit(fail ? 1 : 0);
