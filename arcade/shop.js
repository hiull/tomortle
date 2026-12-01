// Siêu thị: ca làm 10 khách. Khách đưa một tờ tiền, bạn tính tổng giỏ hàng rồi chọn các tờ để thối đúng số tiền thừa.
import { NOTES, sumNotes, makeCustomer, changeNotes } from './logic.js';
import { ALL, COUNTERS, iconSvg } from '../market.js';

const POOL = ALL.filter(p => (COUNTERS[p.k]?.f || 99) <= 3 && p.p >= 1000 && p.p <= 500000); // hàng quầy siêu thị, giá vừa túi tiền
const VND = n => n.toLocaleString('vi-VN') + 'đ', CAP = 10, PATIENCE = 25;
const icon = e => e.startsWith('@') ? `<img src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(iconSvg(e.slice(1)))}" alt="" style="width:34px;height:34px">` : e;
const noteColor = { 1000: '#c9b99a', 2000: '#a8c4a2', 5000: '#9cc7e6', 10000: '#e6c97a', 20000: '#8fb8d8', 50000: '#e89aa8', 100000: '#8fd0a0', 200000: '#e08a7a', 500000: '#7fb3d9' };

export function start(root, api) {
  let timer = 0, dead = false;
  const S = { served: 0, correct: 0, lives: 3, over: false, cu: null, tray: [], pat: PATIENCE, msg: '' };

  function next() { S.cu = makeCustomer(POOL); S.tray = []; S.pat = PATIENCE; render() }
  function render() {
    if (S.over) return;
    const c = S.cu;
    root.innerHTML = `<div class="card center"><div style="display:flex;justify-content:space-between;font-weight:800"><span>${'❤️'.repeat(S.lives)}${'🖤'.repeat(3 - S.lives)}</span><span>Khách ${Math.min(CAP, S.served + 1)}/${CAP}</span><span>✅ ${S.correct}</span></div>`
      + `<div style="height:8px;background:#eee;border-radius:6px;margin:8px 0;overflow:hidden"><div id="sBar" style="height:100%;background:#ffb703;width:${S.pat / PATIENCE * 100}%"></div></div>`
      + `<p id="sMsg" style="min-height:22px;font-weight:700">${S.msg}</p>`
      + `<div style="text-align:left">${c.items.map(i => `<div style="display:flex;align-items:center;gap:8px;padding:3px 0"><span class="sIc" style="width:36px;text-align:center;font-size:24px">${icon(i.e)}</span><span style="flex:1">${i.n}</span><b>${VND(i.p)}</b></div>`).join('')}</div>`
      + `<p style="margin:8px 0">Tổng: <b>${VND(c.total)}</b> · Khách đưa: <b>${VND(c.paid)}</b></p><p style="font-weight:700">Thối lại bao nhiêu?</p>`
      + `<div id="sTray" style="min-height:44px;display:flex;flex-wrap:wrap;gap:4px;justify-content:center;padding:6px;border:2px dashed var(--line);border-radius:12px">${S.tray.map((n, i) => `<button data-tray="${i}" class="btn small" style="background:${noteColor[n]}">${n / 1000}k</button>`).join('')}</div>`
      + `<p>Đã thối: <b>${VND(sumNotes(S.tray))}</b></p>`
      + `<div class="agrid" style="grid-template-columns:repeat(5,1fr);gap:6px">${NOTES.map(n => `<button data-note="${n}" class="btn small" style="background:${noteColor[n]};color:#222">${n / 1000}k</button>`).join('')}</div>`
      + `<div class="row" style="justify-content:center;margin-top:10px"><button class="btn primary" id="sPay">Trả tiền thối</button></div></div>`;
    root.querySelectorAll('[data-note]').forEach(b => b.onclick = () => { S.tray.push(+b.dataset.note); render() });
    root.querySelectorAll('[data-tray]').forEach(b => b.onclick = () => { S.tray.splice(+b.dataset.tray, 1); render() });
    root.querySelector('#sPay').onclick = pay;
  }
  function done(ok, msg) {
    S.served++; if (ok) S.correct++; else S.lives--; S.msg = msg;
    if (S.lives <= 0 || S.served >= CAP) return finish();
    next();
  }
  function pay() {
    if (S.over) return;
    const got = sumNotes(S.tray), want = S.cu.change;
    if (got === want) done(true, '😊 Đúng rồi, cảm ơn bạn!');
    else done(false, `😕 Sai rồi: cần thối ${VND(want)}, bạn thối ${VND(got)}`);
  }
  function step(ms) {
    if (S.over) return;
    S.pat -= ms / 1000;
    const bar = root.querySelector('#sBar'); if (bar) bar.style.width = Math.max(0, S.pat / PATIENCE * 100) + '%';
    if (S.pat <= 0) done(false, '😠 Khách chờ lâu quá, bỏ đi mất!');
  }
  async function finish() {
    S.over = true; clearInterval(timer); timer = 0;
    const rec = await api.saveBest('shop', S.correct);
    if (dead) return;
    root.innerHTML = `<div class="card center"><h3>Ca làm kết thúc!</h3><p style="font-size:20px">Phục vụ đúng <b>${S.correct}</b>/${CAP} khách</p><p>${rec ? '🏆 Kỷ lục mới!' : 'Kỷ lục của bạn: ' + (api.best('shop') ?? '—') + ' khách'}</p><button class="btn primary" id="sAgain">Làm ca mới</button></div>`;
    root.querySelector('#sAgain').onclick = begin;
  }
  function begin() {
    Object.assign(S, { served: 0, correct: 0, lives: 3, over: false, tray: [], msg: '' }); next();
    clearInterval(timer); timer = setInterval(() => step(200), 200);
  }
  if (api.demo) window.__arcade.game = { customer: () => ({ total: S.cu.total, paid: S.cu.paid, change: S.cu.change }), step, state: () => ({ served: S.served, correct: S.correct, lives: S.lives, over: S.over }), timers: () => (timer ? 1 : 0) };
  begin();
  return () => { dead = true; clearInterval(timer); timer = 0 };
}
