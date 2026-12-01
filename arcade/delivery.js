// Giao hàng: lái chiếc xe bạn đã mua trên đường 3 làn, nhặt gói hàng, né vật cản, đủ 3 gói thì qua cổng giao hàng.
import { moveLane, speedAt, spawnRow } from './logic.js';
import { carPngUrl } from '../car.js';

const W = 360, H = 400, LANES = [250, 320, 385], CAR_X = 80, ROW_GAP = 250;
const OB = { cone: '🚧', cat: '🐈', car: '🚙', parcel: '📦' };

export function start(root, api) {
  let hex = '#e53935', type = 'sedan';
  try { hex = localStorage.getItem('car-' + api.me.id) || hex; type = localStorage.getItem('cartype-' + api.me.id) || type } catch (e) { }
  root.innerHTML = `<div class="card center"><div id="dHud" style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:6px"></div>`
    + `<div style="position:relative;width:min(100%,380px);margin:0 auto"><canvas id="dCanvas" width="${W}" height="${H}" style="width:100%;border-radius:14px;touch-action:none;display:block"></canvas><div id="dOver"></div></div>`
    + `<p class="note">Vuốt lên/xuống (hoặc chạm nửa trên/dưới) để đổi làn · nhặt 📦 đủ 3 gói rồi đi vào cổng 🏠</p><img id="dCar" alt="" style="display:none" src="${carPngUrl(hex, type)}"></div>`;
  const cv = root.querySelector('#dCanvas'), g = cv.getContext('2d'), img = root.querySelector('#dCar'), hud = root.querySelector('#dHud'), over = root.querySelector('#dOver');
  const S = {};
  let raf = 0, dead = false, last = 0;
  function reset() { Object.assign(S, { lane: 1, dist: 0, nextRow: 300, objs: [], lives: 3, parcels: 0, delivered: 0, inv: 0, over: false, gate: false, level: 0 }); over.innerHTML = ''; draw(); hudUpdate() }
  const hudUpdate = () => { hud.innerHTML = `<span>${'❤️'.repeat(S.lives)}${'🖤'.repeat(3 - S.lives)}</span><span>📦 ${S.parcels}/3</span><span>🏠 ${S.delivered} đơn</span>` };
  function step(ms) {
    if (S.over) return;
    const dt = ms / 1000, v = speedAt(S.dist);
    S.dist += v * dt; S.inv = Math.max(0, S.inv - dt); S.level = Math.floor(S.dist / 1500);
    S.nextRow -= v * dt;
    if (S.nextRow <= 0) {
      S.nextRow += ROW_GAP;
      if (S.parcels >= 3 && !S.gate) { S.gate = true; S.objs.push({ t: 'gate', lane: Math.floor(Math.random() * 3), x: W + 50 }) }
      else spawnRow(Math.random, S.level).forEach((c, lane) => { if (c) S.objs.push({ t: c, lane, x: W + 50 }) });
    }
    for (const o of S.objs) o.x -= v * dt;
    for (const o of S.objs) {
      if (o.dead) continue;
      if (o.t === 'gate' && o.x < -40) { o.dead = true; S.gate = false; continue } // lỡ cổng: giữ gói, cổng sẽ quay lại
      if (o.lane !== S.lane || Math.abs(o.x - CAR_X) > 36) continue;
      o.dead = true;
      if (o.t === 'parcel') { S.parcels = Math.min(3, S.parcels + 1); hudUpdate() }
      else if (o.t === 'gate') { S.gate = false; S.parcels -= 3; S.delivered++; hudUpdate(); api.toast('📦 Giao thành công!') }
      else if (S.inv <= 0) { S.lives--; S.inv = 1.2; hudUpdate(); try { navigator.vibrate && navigator.vibrate(80) } catch (e) { }; if (S.lives <= 0) return finish() }
    }
    S.objs = S.objs.filter(o => !o.dead && o.x > -60);
  }
  async function finish() {
    S.over = true; cancelAnimationFrame(raf); raf = 0; draw();
    const rec = await api.saveBest('delivery', S.delivered);
    if (dead) return;
    over.innerHTML = `<div style="position:absolute;inset:0;background:rgba(0,0,0,.55);border-radius:14px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px"><b style="font-size:22px">Hết giờ giao!</b><span>Bạn giao được ${S.delivered} đơn${rec ? ' · 🏆 Kỷ lục mới!' : ''}</span><button class="btn primary" id="dRetry">Chơi lại</button></div>`;
    over.querySelector('#dRetry').onclick = begin;
  }
  function draw() {
    const sky = g.createLinearGradient(0, 0, 0, 190); sky.addColorStop(0, '#bfe3ff'); sky.addColorStop(1, '#e8f6ff');
    g.fillStyle = sky; g.fillRect(0, 0, W, 190); g.fillStyle = "#7a8a99"; g.fillRect(0, 190, W, H - 190);
    g.fillStyle = '#9bd18b'; g.fillRect(0, 172, W, 18);
    g.strokeStyle = '#fff'; g.lineWidth = 3; g.setLineDash([26, 30]); g.lineDashOffset = S.dist % 56;
    for (const y of [286, 352]) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke() } g.setLineDash([]);
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '42px serif'; g.fillStyle = '#000';
    for (const o of S.objs) {
      const y = LANES[o.lane];
      if (o.t === 'gate') { g.font = '56px serif'; g.fillText('🏠', o.x, y - 20); g.font = '18px sans-serif'; g.fillText('GIAO', o.x, y + 8); g.font = '42px serif' }
      else g.fillText(OB[o.t], o.x, y - 6);
    }
    if (img.complete && img.naturalWidth && (S.inv <= 0 || Math.floor(S.inv * 10) % 2)) g.drawImage(img, CAR_X - 55, LANES[S.lane] - 103, 110, 110);
  }
  function loop(now) {
    if (dead || S.over) return;
    const ms = Math.min(50, now - (last || now)); last = now; step(ms); draw(); raf = requestAnimationFrame(loop);
  }
  function begin() { reset(); last = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop) }
  const move = d => { if (!S.over) { S.lane = moveLane(S.lane, d); draw() } };
  let px = 0, py = 0;
  cv.addEventListener('pointerdown', e => { px = e.clientX; py = e.clientY; e.preventDefault() });
  cv.addEventListener('pointerup', e => {
    const dy = e.clientY - py;
    if (Math.abs(dy) > 24) return move(dy < 0 ? -1 : 1);
    const r = cv.getBoundingClientRect(); move(e.clientY < r.top + r.height * .6 ? -1 : 1);
  });
  const onKey = e => { if (e.key === 'ArrowUp') move(-1); else if (e.key === 'ArrowDown') move(1) };
  addEventListener('keydown', onKey);
  if (api.demo) window.__arcade.game = { step, state: () => ({ lane: S.lane, lives: S.lives, delivered: S.delivered, parcels: S.parcels, over: S.over }), timers: () => (raf ? 1 : 0) };
  begin();
  return () => { dead = true; cancelAnimationFrame(raf); raf = 0; removeEventListener('keydown', onKey) };
}
