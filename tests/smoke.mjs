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
