// Câu cá: thả câu → chờ phao động → giật đúng lúc → giữ để kéo thanh vào vùng xanh. Sưu tầm "Sổ cá".
import { FISH, rollFish, catchProgress } from './logic.js';

export function start(root, api) {
  const KEY = 'arcade-fish-' + api.me.id;
  const timers = new Set(); let raf = 0, dead = false;
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn() }, ms); timers.add(t); return t };
  const clearTimers = () => { timers.forEach(clearTimeout); timers.clear(); if (raf) { cancelAnimationFrame(raf); raf = 0 } };
  let book = []; try { book = JSON.parse(localStorage.getItem(KEY) || '[]').filter(id => FISH.some(f => f.id === id)) } catch (e) { }
  const st = { phase: 'idle', fish: null, p: .3, pos: .5, hold: false, zc: .5, zt: 0, biteT: 0 };

  function view(html, extra = '') {
    root.innerHTML = `<div class="card center" style="background:linear-gradient(#bfe3ff 0,#bfe3ff 38%,#4aa3d8 38%,#2b6f9e 100%);color:#fff;min-height:330px;position:relative;overflow:hidden">${html}</div>${extra}`;
  }
  const bar = () => `<div class="row" style="justify-content:center;margin-top:10px"><button class="btn small" id="fBook">📖 Sổ cá (${book.length}/${FISH.length})</button></div>`;

  function idle(msg = 'Chạm "Thả câu" để bắt đầu') {
    clearTimers(); st.phase = 'idle';
    view(`<div style="font-size:54px;margin-top:40px">🎣</div><p style="font-weight:700">${msg}</p><div style="height:70px"></div><button class="btn primary" id="fCast">Thả câu</button>`, bar());
    root.querySelector('#fCast').onclick = cast; root.querySelector('#fBook').onclick = showBook;
  }
  function cast() {
    clearTimers(); st.phase = 'wait'; st.fish = rollFish();
    view(`<div style="font-size:54px;margin-top:20px">🎣</div><div id="fBob" style="font-size:34px;margin-top:60px;transition:transform .2s">🔴</div><p id="fMsg" style="font-weight:700">Đợi phao động…</p><button class="btn primary" id="fReel" style="margin-top:12px">Giật cần!</button>`, bar());
    root.querySelector('#fReel').onclick = reelClick; root.querySelector('#fBook').onclick = showBook;
    later(bite, 1000 + Math.random() * 3000);
  }
  function bite() {
    if (st.phase !== 'wait') return;
    st.phase = 'bite'; const b = root.querySelector('#fBob'), m = root.querySelector('#fMsg');
    if (b) b.style.transform = 'translateY(14px) scale(1.3)'; if (m) m.textContent = 'Cá cắn rồi! Giật đi!';
    try { navigator.vibrate && navigator.vibrate(60) } catch (e) { }
    st.biteT = later(() => { if (st.phase === 'bite') idle('Chậm quá, cá chạy mất rồi 🐟💨') }, 1000);
  }
  function reelClick() {
    if (st.phase === 'wait') return idle('Cá chạy mất! Giật sớm quá 🐟💨');
    if (st.phase === 'bite') { clearTimeout(st.biteT); reelStart() }
  }
  function reelStart() {
    st.phase = 'reel'; st.p = .3; st.pos = .5; st.zc = .5; st.hold = false; st.zt = 0;
    view(`<p style="font-weight:700;margin:6px 0">Giữ nút để kéo thanh vào vùng xanh!</p><div style="display:flex;gap:16px;justify-content:center;align-items:flex-end"><div id="fTrack" style="position:relative;width:46px;height:220px;background:rgba(255,255,255,.25);border-radius:12px;overflow:hidden"><div id="fZone" style="position:absolute;left:0;right:0;background:#43d17a;opacity:.85;border-radius:8px"></div><div id="fMark" style="position:absolute;left:4px;right:4px;height:14px;background:#fff;border-radius:7px"></div></div><div style="width:14px;height:220px;background:rgba(255,255,255,.25);border-radius:8px;position:relative;overflow:hidden"><div id="fProg" style="position:absolute;left:0;right:0;bottom:0;background:#ffd84a"></div></div></div><button class="btn primary" id="fHold" style="margin-top:12px;touch-action:none">Giữ để kéo</button>`, bar());
    const h = root.querySelector('#fHold');
    const on = e => { e.preventDefault(); st.hold = true }, off = () => { st.hold = false };
    h.addEventListener('pointerdown', on); h.addEventListener('pointerup', off); h.addEventListener('pointerleave', off); h.addEventListener('pointercancel', off);
    root.querySelector('#fBook').onclick = showBook;
    let last = performance.now();
    const loop = now => {
      if (dead || st.phase !== 'reel') return;
      const dt = Math.min(.05, (now - last) / 1000); last = now; st.zt += dt;
      st.zc = .5 + .32 * Math.sin(st.zt * 1.6 + st.fish.rarity) * (.6 + .08 * st.fish.rarity);
      st.pos = Math.max(0, Math.min(1, st.pos + (st.hold ? .9 : -.7) * dt));
      const zs = st.zc - .13, ze = st.zc + .13;
      st.p = catchProgress(st.pos, zs, ze, dt, st.p);
      const z = root.querySelector('#fZone'), m = root.querySelector('#fMark'), pr = root.querySelector('#fProg');
      if (z) { z.style.bottom = (zs * 100) + '%'; z.style.height = '26%' } if (m) m.style.bottom = `calc(${st.pos * 100}% - 7px)`; if (pr) pr.style.height = (st.p * 100) + '%';
      if (st.p >= 1) return caught();
      if (st.p <= 0) return idle('Đứt dây rồi! 🪢 Thử lại nhé');
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  }
  async function caught() {
    clearTimers(); st.phase = 'result'; const f = st.fish, isNew = !book.includes(f.id);
    if (isNew) { book.push(f.id); try { localStorage.setItem(KEY, JSON.stringify(book)) } catch (e) { } }
    const rec = await api.saveBest('fishing', book.length);
    view(`<div id="fResult" style="margin-top:36px"><div style="font-size:70px">${f.emoji}</div><p style="font-weight:800;font-size:20px;margin:6px 0">${f.name}</p><p>${'⭐'.repeat(f.rarity)}${isNew ? '<br><b>✨ Loài mới!</b>' : ''}${rec ? '<br>🏆 Kỷ lục: ' + book.length + ' loài' : ''}</p></div><button class="btn primary" id="fCast" style="margin-top:18px">Câu tiếp</button>`, bar());
    root.querySelector('#fCast').onclick = cast; root.querySelector('#fBook').onclick = showBook;
  }
  function showBook() {
    clearTimers(); st.phase = 'book';
    root.innerHTML = `<div class="card center"><h3>📖 Sổ cá <small>${book.length}/${FISH.length}</small></h3><div class="agrid" style="grid-template-columns:repeat(3,1fr)">${FISH.map(f => { const has = book.includes(f.id); return `<div data-fish="${f.id}" class="agame" style="${has ? '' : 'opacity:.45'}"><i>${has ? f.emoji : '❔'}</i><small>${has ? f.name : '???'}</small><small>${has ? '⭐'.repeat(f.rarity) : ''}</small></div>` }).join('')}</div><div class="row" style="justify-content:center;margin-top:12px"><button class="btn primary" id="fBack">Quay lại câu</button></div></div>`;
    root.querySelector('#fBack').onclick = () => idle();
  }
  if (api.demo) window.__arcade.game = {
    cheat: () => { if (st.phase !== 'wait' && st.phase !== 'bite') cast(); st.fish = rollFish(); caught() }, book: () => book.slice(), timers: () => timers.size + (raf ? 1 : 0),
  };
  idle();
  return () => { dead = true; clearTimers() };
}
