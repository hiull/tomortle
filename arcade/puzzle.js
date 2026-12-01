// Xếp tranh: ghép lại tấm ảnh bằng cách chạm 2 mảnh để đổi chỗ.
import { PUZZLE_SIZES, shuffleSolvable, isSolved, swap } from './logic.js';
import { fmtRecord } from './logic.js';

const SCENES = [
  { g: ['#ffd1a9', '#ff8fab'], e: [['🌅', .5, .3, 150], ['🏠', .25, .72, 90], ['🌳', .78, .7, 100], ['🐦', .72, .18, 50]] },
  { g: ['#bfe3ff', '#7dd3a8'], e: [['☁️', .25, .2, 90], ['🚲', .5, .62, 120], ['🌷', .15, .82, 60], ['🦋', .8, .35, 60]] },
  { g: ['#2b2d6e', '#8e6bbf'], e: [['🌙', .7, .22, 120], ['⭐', .2, .15, 60], ['🏰', .4, .68, 150], ['🦉', .85, .75, 70]] },
  { g: ['#fff3b0', '#ffb3c6'], e: [['🍰', .5, .5, 170], ['🍓', .2, .25, 70], ['🕯️', .8, .2, 70], ['💗', .75, .8, 80]] },
  { g: ['#a8e6cf', '#56c596'], e: [['🐢', .35, .65, 140], ['🌊', .8, .8, 90], ['🐚', .15, .85, 60], ['☀️', .75, .2, 100]] },
];

function sceneUrl(k) {
  const s = SCENES[k % SCENES.length], c = document.createElement('canvas'); c.width = c.height = 600;
  const g = c.getContext('2d'), grad = g.createLinearGradient(0, 0, 0, 600); grad.addColorStop(0, s.g[0]); grad.addColorStop(1, s.g[1]);
  g.fillStyle = grad; g.fillRect(0, 0, 600, 600);
  g.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 6; i++) g.fillRect(0, i * 100 + 20, 600, 14);
  g.fillStyle = '#000'; g.textAlign = 'center'; g.textBaseline = 'middle'; // emoji vẽ đậm, không dính độ mờ của các sọc nền
  for (const [e, x, y, sz] of s.e) { g.font = `${sz}px serif`; g.fillText(e, x * 600, y * 600) }
  return c.toDataURL('image/png');
}
const loadable = url => new Promise(ok => { const im = new Image(); const t = setTimeout(() => ok(false), 4000); im.onload = () => { clearTimeout(t); ok(true) }; im.onerror = () => { clearTimeout(t); ok(false) }; im.src = url });
async function pickPicture(api) {
  try {
    const ps = await api.photos();
    if (ps.length) { const u = ps[Math.floor(Math.random() * ps.length)]; if (await loadable(u)) return u }
  } catch (e) { }
  return sceneUrl(Math.floor(Math.random() * SCENES.length));
}

export function start(root, api) {
  let timer = 0, dead = false;
  const st = { n: 0, order: [], sel: -1, moves: 0, t0: 0, pic: '', done: false };
  const stopTimer = () => { if (timer) { clearInterval(timer); timer = 0 } };
  const secs = () => Math.round((Date.now() - st.t0) / 100) / 10;

  function menu() {
    stopTimer(); st.done = false;
    root.innerHTML = `<div class="card center"><p>Chọn cỡ tranh</p><div class="agrid">${PUZZLE_SIZES.map(n => `<button class="agame" data-size="${n}"><i>${n}×${n}</i><small>Kỷ lục: ${fmtRecord(api.best('puzzle' + n), 'giây')}</small></button>`).join('')}</div></div>`;
    root.querySelectorAll('[data-size]').forEach(b => b.onclick = () => begin(+b.dataset.size));
  }
  async function begin(n) {
    st.n = n; st.order = shuffleSolvable(n); st.sel = -1; st.moves = 0; st.done = false;
    root.innerHTML = '<div class="card center"><p>Đang chuẩn bị tranh…</p></div>';
    st.pic = await pickPicture(api); if (dead) return;
    st.t0 = Date.now(); render();
    stopTimer(); timer = setInterval(tick, 200);
  }
  function tick() { const el = root.querySelector('#pzTime'); if (el && !st.done) el.textContent = fmtRecord(secs(), 'giây') }
  function render() {
    const n = st.n, size = 100 / n;
    root.innerHTML = `<div class="card center"><div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:8px"><span id="pzTime">0,0 giây</span><span id="pzMoves">${st.moves} lượt</span></div>`
      + `<div id="pzBoard" style="display:grid;grid-template-columns:repeat(${n},1fr);gap:2px;width:min(100%,380px);aspect-ratio:1;margin:0 auto;touch-action:none">`
      + st.order.map((t, p) => `<div data-piece="${p}" style="aspect-ratio:1;border-radius:6px;background-image:url('${st.pic}');background-size:${n * 100}% ${n * 100}%;background-position:${(t % n) / (n - 1) * 100}% ${Math.floor(t / n) / (n - 1) * 100}%;cursor:pointer;outline:${p === st.sel ? '3px solid #ff5c8a' : '1px solid rgba(0,0,0,.15)'};outline-offset:-2px"></div>`).join('')
      + `</div><p class="note">Chạm 2 mảnh để đổi chỗ</p><div class="row" style="justify-content:center"><button class="btn small" id="pzMenu">Đổi cỡ</button></div></div>`;
    root.querySelectorAll('[data-piece]').forEach(d => d.onclick = () => tap(+d.dataset.piece));
    root.querySelector('#pzMenu').onclick = menu;
  }
  function tap(p) {
    if (st.done) return;
    if (st.sel < 0) { st.sel = p; render(); return }
    if (st.sel === p) { st.sel = -1; render(); return }
    st.order = swap(st.order, st.sel, p); st.sel = -1; st.moves++;
    render();
    if (isSolved(st.order)) finish();
  }
  async function finish() {
    st.done = true; stopTimer();
    const s = secs(), rec = await api.saveBest('puzzle' + st.n, s, true);
    const card = root.querySelector('.card'); if (!card) return;
    card.insertAdjacentHTML('afterbegin', `<div style="font-weight:800;font-size:20px;margin-bottom:8px">Xong rồi! 🎉<br><small>${fmtRecord(s, 'giây')} · ${st.moves} lượt${rec ? ' · 🏆 Kỷ lục mới!' : ''}</small></div>`);
    card.querySelector('#pzMenu').textContent = 'Chơi lại';
  }
  if (api.demo) window.__arcade.game = { moves: () => st.moves, solve: () => { st.order = st.order.map((_, i) => i); render(); finish() } };
  menu();
  return () => { dead = true; stopTimer() };
}
