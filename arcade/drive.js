// Sân tập lái: thi sa hình nhìn từ trên xuống. Xe là xe bạn đang chọn (màu car-<id>).
// Bài thi: thắt dây · dừng nhường người đi bộ · đèn giao thông · zigzag · dừng & khởi hành ngang dốc · qua đường sắt · ghép xe vào ô · tăng tốc · về đích.
// 100 điểm, lỗi trừ điểm, từ 80 điểm là đạt. Trục y của sân đi lên (y giảm dần), xuất phát ở y 3800.
import { roadCx, roadHw, BAY, inBay, onRoad, carCorners, kmh, DRIVE_PASS } from './logic.js';

const W = 360, H = 380, START = 3800, FINISH = 200;
const ST = { walk: 3450, light: 3100, zig0: 2800, zig1: 2200, hill0: 2030, hill1: 1930, rail0: 1585, rail1: 1625, park: 1205, fast0: 800, fast1: 480 };
const STEPS = [
  [START + 1, '🔒 Thắt dây an toàn rồi đạp ga xuất phát'],
  [ST.walk, '🚸 Dừng hẳn trước vạch nhường người đi bộ'],
  [ST.light, '🚦 Đèn đỏ thì dừng, đèn xanh mới đi'],
  [ST.zig0, '〰️ Đường zigzag: đi chậm, không chạm vạch'],
  [ST.hill0 + 60, '⛰️ Dừng trong vùng dốc rồi khởi hành, không để xe trôi'],
  [ST.rail1 + 80, '🛤️ Qua đường sắt, không dừng trên ray'],
  [BAY.y1 + 80, '🅿️ Ghép xe vào ô vàng bên phải, dừng hẳn 1 giây'],
  [ST.fast0, '⚡ Tăng tốc lên trên 24 km/h trong đoạn này'],
  [FINISH + 120, '🏁 Về đích!'],
];

export function start(root, api) {
  let hex = '#e53935';
  try { hex = localStorage.getItem('car-' + api.me.id) || hex } catch (e) { }
  root.innerHTML = `<div class="card center"><div id="vHud" style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:4px;font-size:14px"></div>`
    + `<div id="vTask" style="font-size:13px;min-height:18px;margin-bottom:6px"></div>`
    + `<div style="position:relative;width:min(100%,380px);margin:0 auto"><canvas id="vCanvas" width="${W}" height="${H}" style="width:100%;border-radius:14px;touch-action:none;display:block;background:#7cb86a"></canvas><div id="vOver"></div></div>`
    + `<div id="vCtl" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:8px;touch-action:none;user-select:none;-webkit-user-select:none">`
    + `<button class="btn" data-k="left">◀</button><button class="btn" data-k="right">▶</button><button class="btn" data-k="gear" id="vGear">D</button><button class="btn" data-k="brake">🛑 Phanh</button><button class="btn primary" data-k="gas">⛽ Ga</button></div>`
    + `<div style="display:flex;gap:6px;margin-top:6px"><button class="btn small" id="vBelt">🔒 Thắt dây</button><button class="btn small" id="vRestart">↺ Thi lại</button></div>`
    + `<p class="note">Giữ ◀ ▶ để đánh lái · giữ ⛽ ga · 🛑 phanh · D/R đổi số tiến/lùi. Bàn phím: mũi tên, Space phanh, R đổi số.</p></div>`;
  const cv = root.querySelector('#vCanvas'), g = cv.getContext('2d'), hud = root.querySelector('#vHud'), task = root.querySelector('#vTask'), over = root.querySelector('#vOver');
  const ctl = { left: false, right: false, gas: false, brake: false };
  const S = {};
  let raf = 0, dead = false, last = 0;
  function reset() {
    Object.assign(S, {
      x: 180, y: START, a: 0, v: 0, steer: 0, gear: 1, belt: false, score: 100, t: 0, log: [], over: false, cool: 0,
      walkStop: false, walkDone: false, lightDone: false, light: Math.random() < .5 ? 'red' : 'green', lightT: 3 + Math.random() * 3,
      hillStop: false, hillDone: false, hillY: 0, hillWait: 0, railDone: false, parkT: 0, parked: false, parkDone: false, fastMax: 0, fastDone: false, beltWarn: false, finished: false, slowT: 0,
    });
    over.innerHTML = ''; root.querySelector('#vGear').textContent = 'D'; root.querySelector('#vBelt').textContent = '🔒 Thắt dây'; hudUpdate(); draw();
  }
  const front = () => [S.x + Math.sin(S.a) * 23, S.y - Math.cos(S.a) * 23];
  function pen(n, why) { S.score = Math.max(0, S.score - n); S.log.unshift(`-${n} ${why}`); api.toast(`⚠️ -${n} điểm: ${why}`); try { navigator.vibrate && navigator.vibrate(60) } catch (e) { } hudUpdate() }
  function ok(msg) { S.log.unshift('✓ ' + msg); hudUpdate() }
  function hudUpdate() {
    const tt = Math.floor(S.t), step = STEPS.filter(s => S.y < s[0]).pop() || STEPS[0];
    hud.innerHTML = `<span>🎯 ${S.score} điểm</span><span>⏱️ ${Math.floor(tt / 60)}:${String(tt % 60).padStart(2, '0')}</span><span>🚗 ${kmh(S.v)} km/h ${S.gear < 0 ? '· R' : ''}</span>`;
    task.innerHTML = step[1] + (S.log[0] ? ` <small style="opacity:.7">· ${S.log[0]}</small>` : '');
  }
  function step(ms) {
    if (S.over) return;
    const dt = ms / 1000; S.t += dt; S.cool = Math.max(0, S.cool - dt);
    // điều khiển
    const target = ctl.left ? -1 : ctl.right ? 1 : 0; S.steer += (target - S.steer) * Math.min(1, dt * 6);
    if (ctl.gas && !S.belt && !S.beltWarn) { S.beltWarn = true; pen(5, 'Chưa thắt dây an toàn') }
    const onHill = S.y < ST.hill0 + 40 && S.y > ST.hill1 - 30;
    if (ctl.brake) S.v -= Math.sign(S.v) * Math.min(Math.abs(S.v), 420 * dt);
    else if (ctl.gas) S.v += S.gear * 150 * dt;
    else if (onHill) S.v -= 26 * dt; // trên dốc không giữ phanh/ga thì xe trôi lùi
    else S.v -= Math.sign(S.v) * Math.min(Math.abs(S.v), 60 * dt);
    S.v = Math.max(-90, Math.min(260, S.v));
    const L = 44, turn = S.v * Math.tan(S.steer * 0.55) / L;
    const nx = S.x + Math.sin(S.a) * S.v * dt, ny = S.y - Math.cos(S.a) * S.v * dt, na = S.a + turn * dt;
    const corners = carCorners(nx, ny, na);
    if (corners.every(([x, y]) => onRoad(x, y))) { S.x = nx; S.y = ny; S.a = na }
    else { S.v = 0; if (S.cool <= 0) { S.cool = 1.5; pen(5, 'Xe chạm vạch / lên lề') } }
    if (S.y > START + 40) { S.y = START + 40; S.v = 0 }
    const [, fy] = front(), stopped = Math.abs(S.v) < 3;
    // 1. dừng nhường người đi bộ
    if (!S.walkDone) { if (stopped && fy > ST.walk && fy < ST.walk + 90) S.walkStop = true; if (fy < ST.walk) { S.walkDone = true; S.walkStop ? ok('Dừng nhường người đi bộ') : pen(5, 'Không dừng trước vạch người đi bộ') } }
    // 2. đèn giao thông (đổi màu theo nhịp, chỉ khi xe tới gần)
    if (!S.lightDone) {
      if (fy < ST.light + 420) { S.lightT -= dt; if (S.lightT <= 0) { S.light = S.light === 'red' ? 'green' : 'red'; S.lightT = S.light === 'red' ? 4 : 5 } }
      if (fy < ST.light) { S.lightDone = true; S.light === 'red' ? pen(10, 'Vượt đèn đỏ') : ok('Qua đèn xanh') }
    }
    // 4. dốc: dừng trong vùng, sau đó trôi lùi quá 40 là lỗi, quá 30 giây chưa đi là lỗi
    if (!S.hillDone) {
      if (stopped && fy < ST.hill0 && fy > ST.hill1 && !S.hillStop) { S.hillStop = true; S.hillY = S.y; S.hillWait = 0 }
      if (S.hillStop) { S.hillWait += dt; if (S.y - S.hillY > 40 && S.cool <= 0) { S.cool = 2; S.hillY = S.y; pen(5, 'Xe trôi lùi trên dốc') } if (S.hillWait > 30 && S.cool <= 0) { S.cool = 99; pen(5, 'Quá 30 giây chưa khởi hành') } }
      if (fy < ST.hill1 - 30) { S.hillDone = true; S.hillStop ? ok('Khởi hành ngang dốc') : pen(5, 'Không dừng ở vùng dốc') }
    }
    // 5. đường sắt
    if (!S.railDone) { const cs = carCorners(S.x, S.y, S.a); if (stopped && S.v === 0 && ctl.brake && cs.some(([, y]) => y > ST.rail0 && y < ST.rail1)) { S.railDone = true; pen(5, 'Dừng xe trên đường ray') } if (fy < ST.rail0 - 60) { S.railDone = true; ok('Qua đường sắt') } }
    // 6. ghép xe: cả 4 góc trong ô, dừng hẳn 1 giây
    if (!S.parkDone) {
      if (inBay(carCorners(S.x, S.y, S.a)) && stopped) { S.parkT += dt; if (S.parkT > 1) { S.parkDone = true; S.parked = true; ok('Ghép xe vào ô'); api.toast(Math.abs(Math.abs(((S.a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) - Math.PI * 1.5)) < .5 ? '🅿️ Lùi chuồng chuẩn như sách!' : '🅿️ Ghép xe xong, giờ ra đường đi tiếp nhé') } } else S.parkT = 0;
      if (fy < BAY.y0 - 140) { S.parkDone = true; pen(5, 'Bỏ qua bài ghép xe') }
    }
    // 7. tăng tốc
    if (!S.fastDone) { if (fy < ST.fast0 && fy > ST.fast1) S.fastMax = Math.max(S.fastMax, kmh(S.v)); if (fy < ST.fast1) { S.fastDone = true; S.fastMax >= 24 ? ok('Tăng tốc ' + S.fastMax + ' km/h') : pen(5, 'Không tăng tốc đủ 24 km/h') } }
    // về đích
    if (fy < FINISH) return finish();
    if (S.t > 300 && !S.slowT) { S.slowT = 1; pen(5, 'Quá 5 phút') }
    if (Math.floor(S.t * 4) !== Math.floor((S.t - dt) * 4)) hudUpdate();
  }
  async function finish() {
    S.over = true; S.finished = true; cancelAnimationFrame(raf); raf = 0; draw();
    const pass = S.score >= DRIVE_PASS;
    if (pass) try { const k = 'license-' + api.me.id, old = JSON.parse(localStorage.getItem(k) || 'null'); if (!old || old.score < S.score) localStorage.setItem(k, JSON.stringify({ score: S.score, at: Date.now() })) } catch (e) { }
    const rec = await api.saveBest('drive', S.score);
    if (dead) return;
    over.innerHTML = `<div style="position:absolute;inset:0;background:rgba(0,0,0,.62);border-radius:14px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:14px;text-align:center"><b style="font-size:24px">${pass ? '🎉 ĐẠT' : '😢 Chưa đạt'}</b><span style="font-size:20px">${S.score}/100 điểm</span>`
      + `<span style="font-size:13px;opacity:.9">${pass ? 'Chúc mừng! Bằng lái Tomortle đã về tay 🪪 · treo ở 🚗 Gara' : 'Cần từ ' + DRIVE_PASS + ' điểm, tập thêm chút nữa nha'}${rec ? ' · 🏆 Kỷ lục mới!' : ''}</span>`
      + `<div style="font-size:12px;max-height:120px;overflow:auto;text-align:left">${S.log.slice().reverse().map(l => '<div>' + l + '</div>').join('')}</div><button class="btn primary" id="vRetry">Thi lại</button></div>`;
    over.querySelector('#vRetry').onclick = begin;
  }
  /* ---------- vẽ ---------- */
  function draw() {
    const cam = S.y - H * 0.62, sy = y => y - cam;
    g.fillStyle = '#7cb86a'; g.fillRect(0, 0, W, H);
    // mặt đường theo từng dải 8px
    for (let y = Math.floor(cam / 8) * 8; y < cam + H + 8; y += 8) {
      if (y > START + 120 || y < FINISH - 160) continue;
      const cx = roadCx(y), hw = roadHw(y), hill = y < ST.hill0 + 40 && y > ST.hill1 - 30;
      g.fillStyle = hill ? '#8d8178' : '#6f7479'; g.fillRect(cx - hw, sy(y), hw * 2, 9);
      g.fillStyle = '#fff'; g.fillRect(cx - hw, sy(y), 3, 9); g.fillRect(cx + hw - 3, sy(y), 3, 9);
      if (y % 48 < 24 && !(y > ST.zig1 && y < ST.zig0)) { g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(cx - 1.5, sy(y), 3, 9) }
    }
    // ô ghép xe
    g.fillStyle = '#6f7479'; g.fillRect(BAY.x0 - 4, sy(BAY.y0), BAY.x1 - BAY.x0 + 4, BAY.y1 - BAY.y0);
    g.strokeStyle = S.parked ? '#69f0ae' : '#ffd600'; g.lineWidth = 3; g.strokeRect(BAY.x0, sy(BAY.y0), BAY.x1 - BAY.x0, BAY.y1 - BAY.y0);
    label('P', (BAY.x0 + BAY.x1) / 2, sy((BAY.y0 + BAY.y1) / 2) + 8, 26, 'rgba(255,214,0,.6)');
    // vạch người đi bộ
    for (let i = 0; i < 7; i++) { g.fillStyle = '#fff'; g.fillRect(126 + i * 16, sy(ST.walk - 46), 9, 38) }
    g.fillRect(122, sy(ST.walk) - 3, 116, 5); label('DỪNG', 180, sy(ST.walk) + 22, 14, '#fff'); emoji('🚶', 104, sy(ST.walk - 28), 20);
    // đèn giao thông
    g.fillRect(122, sy(ST.light) - 3, 116, 5); g.fillStyle = '#263238'; g.fillRect(250, sy(ST.light) - 60, 22, 46);
    circle(261, sy(ST.light) - 48, 7, S.light === 'red' ? '#ff1744' : '#4a1c1c'); circle(261, sy(ST.light) - 27, 7, S.light === 'green' ? '#00e676' : '#173d26');
    // dốc, đường sắt, tăng tốc, đích
    label('⛰️ DỐC', 180, sy(ST.hill0) - 6, 13, '#fff'); g.fillStyle = '#fff'; g.fillRect(122, sy(ST.hill0) - 2, 116, 3); g.fillRect(122, sy(ST.hill1) - 2, 116, 3);
    g.fillStyle = '#5d4037'; for (let x = 112; x < 250; x += 12) g.fillRect(x, sy(ST.rail1), 6, ST.rail0 - ST.rail1 + 40);
    g.fillStyle = '#b0bec5'; g.fillRect(100, sy(ST.rail1) + 8, 160, 4); g.fillRect(100, sy(ST.rail1) + 28, 160, 4); emoji('🚧', 96, sy(ST.rail1) - 8, 18);
    label('⚡ TĂNG TỐC', 180, sy(ST.fast0) + 16, 13, '#ffd600'); g.fillStyle = '#ffd600'; g.fillRect(122, sy(ST.fast0) - 2, 116, 3); g.fillRect(122, sy(ST.fast1) - 2, 116, 3);
    for (let i = 0; i < 14; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#212121' : '#fff'; g.fillRect(124 + i * 8.3, sy(FINISH) - 16 + j * 8, 8.3, 8) }
    label('XUẤT PHÁT', 180, sy(START) + 40, 12, '#fff');
    // cây hai bên
    for (let y = Math.floor(cam / 140) * 140; y < cam + H; y += 140) { emoji('🌳', 28 + (y / 140 % 2) * 14, sy(y), 22); emoji(y % 280 ? '🌲' : '🏠', 330 - (y / 140 % 2) * 12, sy(y + 50), 22) }
    // xe
    g.save(); g.translate(S.x, sy(S.y)); g.rotate(S.a);
    g.fillStyle = 'rgba(0,0,0,.25)'; rrect(-12, -21, 26, 46, 7); g.fill();
    for (const [wx, wy, st] of [[-13, -14, 1], [13, -14, 1], [-13, 14, 0], [13, 14, 0]]) { g.save(); g.translate(wx, wy); if (st) g.rotate(S.steer * .5); g.fillStyle = '#212121'; g.fillRect(-3, -6, 6, 12); g.restore() }
    g.fillStyle = hex; rrect(-12, -23, 24, 46, 7); g.fill(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.5; g.stroke();
    g.fillStyle = '#9fd3ff'; rrect(-9, -13, 18, 9, 3); g.fill(); g.fillStyle = '#7fb0d6'; rrect(-9, 9, 18, 6, 2); g.fill();
    g.fillStyle = '#fff59d'; g.fillRect(-10, -23, 5, 3); g.fillRect(5, -23, 5, 3);
    g.fillStyle = ctl.brake ? '#ff1744' : '#b71c1c'; g.fillRect(-10, 21, 5, 2.5); g.fillRect(5, 21, 5, 2.5);
    if (S.gear < 0) { g.fillStyle = '#fff'; g.fillRect(-2, 21, 4, 2.5) }
    g.restore();
  }
  const circle = (x, y, r, c) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill() };
  const rrect = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath() };
  function label(t, x, y, size, c) { g.font = `800 ${size}px sans-serif`; g.textAlign = 'center'; g.fillStyle = c; g.fillText(t, x, y) }
  function emoji(e, x, y, size) { g.font = size + 'px serif'; g.textAlign = 'center'; g.fillText(e, x, y) }
  function loop(now) {
    if (dead || S.over) return;
    const ms = Math.min(50, now - (last || now)); last = now; step(ms); draw(); raf = requestAnimationFrame(loop);
  }
  function begin() { reset(); last = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop) }
  /* ---------- điều khiển: giữ nút ---------- */
  const pad = root.querySelector('#vCtl');
  const press = (k, on) => { if (k === 'gear') { if (on && Math.abs(S.v) < 5) { S.gear = -S.gear; root.querySelector('#vGear').textContent = S.gear > 0 ? 'D' : 'R'; hudUpdate() } else if (on) api.toast('Dừng xe rồi mới đổi số nha') } else if (k in ctl) ctl[k] = on };
  pad.addEventListener('pointerdown', e => { const b = e.target.closest('[data-k]'); if (!b) return; e.preventDefault(); try { b.setPointerCapture(e.pointerId) } catch (x) { } press(b.dataset.k, true) });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(ev, e => { const b = e.target.closest('[data-k]'); if (b && b.dataset.k !== 'gear') press(b.dataset.k, false) });
  pad.addEventListener('contextmenu', e => e.preventDefault());
  root.querySelector('#vBelt').onclick = () => { S.belt = !S.belt; root.querySelector('#vBelt').textContent = S.belt ? '✅ Đã thắt dây' : '🔒 Thắt dây'; hudUpdate() };
  root.querySelector('#vRestart').onclick = begin;
  const KEYS = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'gas', ' ': 'brake', ArrowDown: 'brake' };
  const onKey = e => { const k = KEYS[e.key]; if (k) { e.preventDefault(); ctl[k] = e.type === 'keydown' } else if (e.type === 'keydown' && (e.key === 'r' || e.key === 'R')) press('gear', true) };
  addEventListener('keydown', onKey); addEventListener('keyup', onKey);
  if (api.demo) window.__arcade.game = { step, ctl, state: () => ({ ...S, log: S.log.slice() }), set: o => Object.assign(S, o), belt: () => root.querySelector('#vBelt').click(), timers: () => (raf ? 1 : 0) };
  begin();
  return () => { dead = true; cancelAnimationFrame(raf); raf = 0; removeEventListener('keydown', onKey); removeEventListener('keyup', onKey) };
}
