// Đường đua vô tận: phố đêm 3 làn nhìn từ sau xe. Vuốt trái/phải đổi làn, vuốt lên nhảy (qua 🚧 rào thấp), vuốt xuống đáp nhanh.
// Xe tải cao thì phải né. Dốc nhảy tự bật lên cao. Nhặt xu, 🧲 hút xu, 🛡️ khiên đỡ 1 lần, ⚡ nhân đôi xu. Đâm là hết lượt.
import { runSpeed, project, runRow, LOW, coinPay } from './logic.js';

const W = 360, H = 480, HOR = 130, SPAWN_Z = 1400, ROW_GAP = 260, JUMP_T = 0.75;

export function start(root, api) {
  let hex = '#e53935';
  try { hex = localStorage.getItem('car-' + api.me.id) || hex } catch (e) { }
  root.innerHTML = `<div class="card center"><div id="rHud" style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:6px;font-size:14px"></div>`
    + `<div style="position:relative;width:min(100%,380px);margin:0 auto"><canvas id="rCanvas" width="${W}" height="${H}" style="width:100%;border-radius:14px;touch-action:none;display:block;background:#1a1035"></canvas><div id="rOver"></div></div>`
    + `<p class="note">Vuốt ⬅️ ➡️ đổi làn · vuốt ⬆️ nhảy qua rào thấp · vuốt ⬇️ đáp nhanh · xe tải 🚛 thì phải né. Bàn phím: mũi tên.</p></div>`;
  const cv = root.querySelector('#rCanvas'), g = cv.getContext('2d'), hud = root.querySelector('#rHud'), over = root.querySelector('#rOver');
  const S = {};
  let raf = 0, dead = false, last = 0;
  function reset() {
    Object.assign(S, { lane: 1, lx: 0, dist: 0, coins: 0, objs: [], next: 300, jump: 0, jumpH: 0, over: false, shield: 0, magnet: 0, x2: 0, level: 0, crash: null, t: 0, jumpT: 1, jumpMax: 0 });
    over.innerHTML = ''; hudUpdate(); draw();
  }
  const score = () => Math.floor(S.dist / 10) + S.coins * 10;
  function hudUpdate() { hud.innerHTML = `<span>🏁 ${score()} điểm</span><span>🪙 ${S.coins}</span><span>${S.shield ? '🛡️' : ''}${S.magnet > 0 ? '🧲' : ''}${S.x2 > 0 ? '⚡' : ''}</span>` }
  function spawn() {
    const row = runRow(Math.random, S.level);
    row.forEach((t, lane) => {
      if (!t) return;
      if (t === 'coins') { for (let k = 0; k < 5; k++) S.objs.push({ t: 'coin', lane, z: SPAWN_Z + k * 45 }) }
      else if (t === 'ramp') { S.objs.push({ t: 'ramp', lane, z: SPAWN_Z }); for (let k = 0; k < 4; k++) S.objs.push({ t: 'coin', lane, z: SPAWN_Z + 70 + k * 50, air: 1 }) }
      else S.objs.push({ t, lane, z: SPAWN_Z });
    });
  }
  function step(ms) {
    if (S.over) return;
    const dt = ms / 1000, v = runSpeed(S.dist);
    S.t += dt; S.dist += v * dt; S.level = Math.floor(S.dist / 4000);
    S.lx += (S.lane - 1 - S.lx) * Math.min(1, dt * 12);
    if (S.jump > 0) { S.jump = Math.max(0, S.jump - dt); const p = 1 - S.jump / S.jumpT; S.jumpH = Math.sin(p * Math.PI) * S.jumpMax } else S.jumpH = 0;
    S.magnet = Math.max(0, S.magnet - dt); S.x2 = Math.max(0, S.x2 - dt);
    S.next -= v * dt; if (S.next <= 0) { S.next += ROW_GAP; spawn() }
    for (const o of S.objs) o.z -= v * dt;
    const air = S.jumpH > 18;
    for (const o of S.objs) {
      if (o.dead) continue;
      if (o.t === 'coin' && S.magnet > 0 && o.z < 120 && o.z > -20) { o.dead = true; gain(); continue }
      if (Math.abs(o.z) > 34 || o.lane !== S.lane) continue;
      if (Math.abs(S.lx - (S.lane - 1)) > .45) continue; // đang chuyển làn giữa chừng thì chưa tính
      if (o.t === 'coin') { if (!o.air || air) { o.dead = true; gain() } continue }
      if (o.t === 'ramp') { o.dead = true; jump(1.15, 120); continue }
      if (o.t === 'magnet') { o.dead = true; S.magnet = 8; api.toast('🧲 Hút xu 8 giây!'); continue }
      if (o.t === 'shield') { o.dead = true; S.shield = 1; api.toast('🛡️ Có khiên, đỡ được 1 lần va chạm'); hudUpdate(); continue }
      if (o.t === 'x2') { o.dead = true; S.x2 = 10; api.toast('⚡ Nhân đôi xu 10 giây!'); continue }
      if (LOW.has(o.t) && air) continue;
      o.dead = true;
      if (S.shield) { S.shield = 0; hudUpdate(); api.toast('🛡️ Khiên vỡ, may quá!'); buzz(40); continue }
      S.crash = o.t; return finish();
    }
    S.objs = S.objs.filter(o => !o.dead && o.z > -80);
    if (Math.floor(S.t * 4) !== Math.floor((S.t - dt) * 4)) hudUpdate();
  }
  function gain() { S.coins += S.x2 > 0 ? 2 : 1; try { ping() } catch (e) { } }
  function jump(t = JUMP_T, h = 70) { if (S.jump > 0 && h <= S.jumpMax) return; S.jumpT = t; S.jump = t; S.jumpMax = h }
  async function finish() {
    S.over = true; cancelAnimationFrame(raf); raf = 0; draw(); buzz(120);
    const sc = score(), rec = await api.saveBest('runner', sc);
    const d = new Date(), dk = 'runner-pay-' + api.me.id + '-' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    let paid = 0; try { paid = +localStorage.getItem(dk) || 0 } catch (e) { }
    const pay = coinPay(S.coins, paid);
    if (pay > 0) { try { localStorage.setItem(dk, paid + pay) } catch (e) { } try { await api.walletAdd(pay) } catch (e) { } }
    if (dead) return;
    const why = { truck: 'Đâm vào xe tải 🚛', barrier: 'Tông rào chắn 🚧', cone: 'Cán phải cọc 🔶' }[S.crash] || 'Va chạm';
    over.innerHTML = `<div style="position:absolute;inset:0;background:rgba(10,5,30,.7);border-radius:14px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px"><b style="font-size:22px">${why}</b><span style="font-size:20px">${sc} điểm · 🪙 ${S.coins} xu</span><span>${Math.floor(S.dist / 10)} m${rec ? ' · 🏆 Kỷ lục mới!' : ''}</span><span style="font-size:13px">${pay > 0 ? '💰 +' + pay.toLocaleString('vi-VN') + 'đ vào ví chung' : S.coins ? '💰 Hôm nay đổi xu đủ 100.000đ rồi' : ''}</span><button class="btn primary" id="rRetry">Chạy lại</button></div>`;
    over.querySelector('#rRetry').onclick = begin;
  }
  /* ---------- âm thanh tự tổng hợp ---------- */
  let AC = null;
  function tone(f, d, type = 'sine', vol = .05) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), gg = AC.createGain(); o.type = type; o.frequency.value = f; gg.gain.setValueAtTime(vol, AC.currentTime); gg.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + d); o.connect(gg).connect(AC.destination); o.start(); o.stop(AC.currentTime + d) } catch (e) { } }
  const ping = () => tone(1320 + Math.random() * 200, .08, 'triangle', .035);
  const buzz = ms => { tone(90, ms / 400, 'sawtooth', .06); try { navigator.vibrate && navigator.vibrate(ms) } catch (e) { } };
  /* ---------- vẽ ---------- */
  const laneX = (l, p) => W / 2 + l * 118 * p; // l = -1..1
  function draw() {
    const sky = g.createLinearGradient(0, 0, 0, HOR); sky.addColorStop(0, '#120a2e'); sky.addColorStop(1, '#5b2a86');
    g.fillStyle = sky; g.fillRect(0, 0, W, HOR);
    // nhà cao tầng đèn neon phía xa
    for (let i = 0; i < 9; i++) { const bx = i * 42 - ((S.dist * .02) % 42), bh = 40 + ((i * 37) % 60); g.fillStyle = '#2b1b4f'; g.fillRect(bx, HOR - bh, 34, bh); g.fillStyle = i % 2 ? '#ff4fd8' : '#33e1ff'; for (let k = 0; k < 4; k++) g.fillRect(bx + 6 + (k % 2) * 14, HOR - bh + 8 + Math.floor(k / 2) * 14, 6, 6) }
    g.fillStyle = '#20163d'; g.fillRect(0, HOR, W, H - HOR);
    // mặt đường hình thang
    const top = project(SPAWN_Z, HOR, H), bot = project(0, HOR, H);
    g.fillStyle = '#2e2e3a'; g.beginPath(); g.moveTo(laneX(-1.6, top.p), HOR); g.lineTo(laneX(1.6, top.p), HOR); g.lineTo(laneX(1.6, 1.3), H); g.lineTo(laneX(-1.6, 1.3), H); g.closePath(); g.fill();
    // vạch kẻ chạy
    for (let z = -((S.dist) % 120); z < SPAWN_Z; z += 120) {
      const a = project(z, HOR, H), b = project(z + 55, HOR, H);
      for (const l of [-.5, .5]) { g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 3 * a.p + .5; g.beginPath(); g.moveTo(laneX(l, a.p), a.y); g.lineTo(laneX(l, b.p), b.y); g.stroke() }
      for (const l of [-1.55, 1.55]) { g.strokeStyle = Math.floor((z + S.dist) / 120) % 2 ? '#ff4fd8' : '#33e1ff'; g.lineWidth = 5 * a.p + .5; g.beginPath(); g.moveTo(laneX(l, a.p), a.y); g.lineTo(laneX(l, b.p), b.y); g.stroke() }
    }
    // vật thể: xa vẽ trước
    const L = S.objs.filter(o => !o.dead && o.z > -60).sort((a, b) => b.z - a.z);
    for (const o of L) {
      const pr = project(o.z, HOR, H), x = laneX(o.lane - 1, pr.p), y = pr.y, s = pr.p;
      if (o.t === 'coin') { const yy = y - (o.air ? 80 : 22) * s, r = 11 * s + 1, sq = Math.abs(Math.sin(S.t * 6 + o.z)); g.fillStyle = '#ffd600'; g.beginPath(); g.ellipse(x, yy, r * sq + 1, r, 0, 0, 7); g.fill(); g.strokeStyle = '#ff8f00'; g.lineWidth = 1.5 * s + .3; g.stroke() }
      else if (o.t === 'truck') { const w = 100 * s, h = 120 * s; g.fillStyle = '#eceff1'; g.fillRect(x - w / 2, y - h, w, h * .78); g.fillStyle = '#ef5350'; g.fillRect(x - w / 2, y - h * .25, w, h * .22); g.fillStyle = '#212121'; g.fillRect(x - w * .45, y - h * .05, w * .2, h * .08); g.fillRect(x + w * .25, y - h * .05, w * .2, h * .08); g.fillStyle = '#ff1744'; g.fillRect(x - w / 2 + 3 * s, y - h * .3, 8 * s, 6 * s); g.fillRect(x + w / 2 - 11 * s, y - h * .3, 8 * s, 6 * s); g.fillStyle = '#90a4ae'; g.font = `800 ${13 * s + 1}px sans-serif`; g.textAlign = 'center'; g.fillText('TOMORTLE', x, y - h * .55) }
      else if (o.t === 'barrier') { const w = 96 * s, h = 34 * s; for (let k = 0; k < 6; k++) { g.fillStyle = k % 2 ? '#fff' : '#ff6d00'; g.fillRect(x - w / 2 + k * w / 6, y - h, w / 6, h * .45) } g.fillStyle = '#9e9e9e'; g.fillRect(x - w / 2 + 4 * s, y - h * .55, 5 * s, h * .55); g.fillRect(x + w / 2 - 9 * s, y - h * .55, 5 * s, h * .55) }
      else if (o.t === 'cone') { for (const dx of [-28, 0, 28]) { const cx = x + dx * s; g.fillStyle = '#ff6d00'; g.beginPath(); g.moveTo(cx, y - 34 * s); g.lineTo(cx - 10 * s, y); g.lineTo(cx + 10 * s, y); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.fillRect(cx - 6 * s, y - 18 * s, 12 * s, 4 * s) } }
      else if (o.t === 'ramp') { const w = 92 * s, h = 26 * s; g.fillStyle = '#00e5ff'; g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.lineTo(x + w * .42, y - h); g.lineTo(x - w * .42, y - h); g.closePath(); g.fill(); g.fillStyle = '#004d57'; g.font = `800 ${12 * s + 1}px sans-serif`; g.textAlign = 'center'; g.fillText('▲▲', x, y - h * .3) }
      else { g.font = `${34 * s + 4}px serif`; g.textAlign = 'center'; g.fillText({ magnet: '🧲', shield: '🛡️', x2: '⚡' }[o.t] || '❓', x, y - 18 * s) }
    }
    drawCar(W / 2 + S.lx * 118, H - 40 - S.jumpH);
  }
  function drawCar(x, y) {
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(x, H - 34, 52 - S.jumpH * .15, 10, 0, 0, 7); g.fill();
    const tilt = (S.lane - 1 - S.lx) * .25; g.save(); g.translate(x, y); g.rotate(tilt);
    g.fillStyle = '#111'; g.fillRect(-46, -8, 16, 18); g.fillRect(30, -8, 16, 18);
    rrect(-48, -42, 96, 46, 12); g.fillStyle = hex; g.fill();
    rrect(-34, -66, 68, 30, 10); g.fill(); g.fillStyle = 'rgba(20,30,60,.85)'; rrect(-28, -61, 56, 20, 6); g.fill();
    g.fillStyle = '#ff1744'; rrect(-44, -30, 18, 8, 3); g.fill(); rrect(26, -30, 18, 8, 3); g.fill();
    g.fillStyle = 'rgba(255,23,68,.25)'; g.beginPath(); g.ellipse(-35, -26, 22, 10, 0, 0, 7); g.ellipse(35, -26, 22, 10, 0, 0, 7); g.fill();
    g.fillStyle = '#fafafa'; rrect(-14, -18, 28, 9, 2); g.fill(); g.fillStyle = '#212121'; g.font = '800 7px sans-serif'; g.textAlign = 'center'; g.fillText('T×M', 0, -11);
    if (S.shield) { g.strokeStyle = 'rgba(51,225,255,.8)'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, -28, 62, 48, 0, 0, 7); g.stroke() }
    g.restore();
  }
  function rrect(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath() }
  function loop(now) {
    if (dead || S.over) return;
    const ms = Math.min(50, now - (last || now)); last = now; step(ms); draw(); raf = requestAnimationFrame(loop);
  }
  function begin() { reset(); last = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop) }
  /* ---------- điều khiển ---------- */
  const move = d => { if (!S.over) S.lane = Math.max(0, Math.min(2, S.lane + d)) };
  const act = k => { if (S.over) return; if (k === 'left') move(-1); else if (k === 'right') move(1); else if (k === 'up') jump(); else if (k === 'down' && S.jump > 0) { S.jump = Math.min(S.jump, .12) } };
  let px = 0, py = 0;
  cv.addEventListener('pointerdown', e => { px = e.clientX; py = e.clientY; e.preventDefault() });
  cv.addEventListener('pointerup', e => {
    const dx = e.clientX - px, dy = e.clientY - py;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) { const r = cv.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width; return act(fx < .33 ? 'left' : fx > .67 ? 'right' : 'up') } // chạm: trái/phải đổi làn, giữa nhảy
    act(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down'));
  });
  const onKey = e => { const k = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', ' ': 'up' }[e.key]; if (k) { e.preventDefault(); act(k) } };
  addEventListener('keydown', onKey);
  if (api.demo) window.__arcade.game = { step, act, state: () => ({ lane: S.lane, coins: S.coins, dist: S.dist, over: S.over, crash: S.crash, jumpH: S.jumpH, shield: S.shield, n: S.objs.length }), put: o => S.objs.push(o), clear: () => { S.objs = []; S.next = 1e9 }, timers: () => (raf ? 1 : 0) };
  begin();
  return () => { dead = true; cancelAnimationFrame(raf); raf = 0; removeEventListener('keydown', onKey); try { AC && AC.close() } catch (e) { } };
}
