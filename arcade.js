// Góc chơi: hub + khung nạp các trò trong arcade/<id>.js (mỗi trò export start(root, api) → hàm dọn).
import { GAMES, isNewRecord, fmtRecord, safeLoad } from './arcade/logic.js';
const Q = new URLSearchParams(location.search), DEMO = Q.has('demo');
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const root = $('#arcade');
let C = null, ctx = null, ME, PA;
function toast(m) { if (C) return C.toast(m); const t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2400) }
if (DEMO) {
  ME = { id: 'demo-a', name: 'Bạn', emoji: '🙂' }; PA = { id: 'demo-b', name: 'Molly', emoji: '🙂' };
  const h = document.createElement('header'); h.innerHTML = '<a class="btn small hback" href="./" style="text-decoration:none;color:inherit">‹ Nhà</a><div class="logo htitle" style="font-size:20px"><span>Góc chơi</span></div>';
  document.querySelector('.app').prepend(h);
} else {
  C = await import('./common.js'); C.header('Góc chơi'); ctx = await C.boot(); C.joinMain(ctx, 'arcade');
  ME = { id: ctx.me.id, name: ctx.myName, emoji: ctx.myProfile.emoji }; PA = { id: ctx.partnerId, name: ctx.partnerName, emoji: ctx.partnerProfile.emoji };
}
/* kỷ lục: { [khoá]: số } theo từng người */
const REC = { me: {}, partner: {} };
const rk = id => 'arcade-' + id;
let recsOk = true; // false khi lần đọc kỷ lục trên server thất bại: không được ghi đè
async function loadRecs() {
  if (DEMO) { for (const [w, u] of [['me', ME], ['partner', PA]]) { try { REC[w] = JSON.parse(localStorage.getItem('demo-' + rk(u.id)) || '{}') } catch (e) { REC[w] = {} } } return }
  const row = id => safeLoad(() => C.sb.from('shared_state').select('data').eq('key', rk(id)).maybeSingle());
  const [a, b] = await Promise.all([row(ME.id), row(PA.id)]);
  REC.me = a.data; REC.partner = b.data; recsOk = a.ok;
}
async function saveBest(key, value, lowerIsBetter = false) {
  if (!DEMO && !recsOk) { await loadRecs(); if (!recsOk) { toast('Mạng yếu nên chưa lưu được kỷ lục, thử lại sau nhé'); return false } }
  if (!isNewRecord(REC.me[key], value, lowerIsBetter)) return false;
  const other = REC.partner[key]; REC.me[key] = value;
  if (DEMO) localStorage.setItem('demo-' + rk(ME.id), JSON.stringify(REC.me)); else C.saveState(rk(ME.id), REC.me);
  toast(other != null && isNewRecord(other, value, lowerIsBetter) ? `🏆 Phá kỷ lục của ${PA.name} rồi!` : '🏆 Kỷ lục mới!');
  return true;
}
const best = (key, who = 'me') => (REC[who] || {})[key] ?? null;
async function photos() {
  if (DEMO || !C) return [];
  try {
    const { data } = await C.sb.from('album').select('path').order('taken_at', { ascending: false }).limit(24);
    const urls = await Promise.all((data || []).filter(r => /\.(jpe?g|png|webp|gif)$/i.test(r.path || '')).map(r => C.mediaUrl(r.path).catch(() => null)));
    return urls.filter(Boolean);
  } catch (e) { return [] }
}
/* kênh realtime của trò hai người: một sự kiện 'g' mang {ev,...}; demo dùng vòng lặp trong trang */
function channel() {
  const hs = [], deliver = p => hs.forEach(h => h(p));
  if (DEMO) { let closed = false; return { send: p => setTimeout(() => { if (!closed) deliver(JSON.parse(JSON.stringify(p))) }, 0), on: fn => hs.push(fn), close: () => { closed = true } } }
  const ch = C.featureChannel(ctx, 'guess');
  ch.on('broadcast', { event: 'g' }, ({ payload }) => deliver(payload)); ch.subscribe();
  return { send: p => ch.send({ type: 'broadcast', event: 'g', payload: p }), on: fn => hs.push(fn), close: () => { try { C.sb.removeChannel(ch) } catch (e) { } } };
}
/* cộng tiền vào ví chung (khoá market, cùng chỗ với room.html) */
async function walletAdd(n) {
  if (DEMO) { let W = {}; try { W = JSON.parse(localStorage.getItem('demo-market') || '{}') || {} } catch (e) { } W.budget = (W.budget ?? 500000) + n; localStorage.setItem('demo-market', JSON.stringify(W)); return W.budget }
  const W = Object.assign({ budget: 500000 }, await C.loadState('market', {}) || {}); W.budget = (W.budget ?? 500000) + n; await C.saveState('market', W); return W.budget;
}
const inviteP = () => DEMO ? toast('Đã rủ ' + PA.name + ' ♡') : C.invite(ctx, 'arcade', 'Vẽ & đoán');
const api = { demo: DEMO, me: ME, partner: PA, ctx, best, saveBest, walletAdd, toast, photos, channel, invite: inviteP, exit: () => exitGame() };
if (DEMO) window.__arcade = { api, id: '' };
let cleanup = null;
const demoQ = DEMO ? '&demo' : '';
function stop() { if (cleanup) { try { cleanup() } catch (e) { } cleanup = null } if (DEMO) { window.__arcade.id = ''; window.__arcade.game = null } }
function exitGame() { stop(); if (history.state && history.state.g) history.back(); else showHub() }
function card(g) {
  const rec = g.record ? `<div class="rec">${esc(ME.name)} ${fmtRecord(best(g.record.key), g.record.unit)} · ${esc(PA.name)} ${fmtRecord(best(g.record.key, 'partner'), g.record.unit)}</div>` : '';
  return `<button class="agame" data-game="${g.id}"><i>${g.emoji}</i><b>${esc(g.name)}</b><small>${esc(g.desc)}</small>${rec}</button>`;
}
function showHub() {
  stop();
  root.innerHTML = [['duo', 'Chơi cùng nhau'], ['solo', 'Chơi một mình']].map(([k, t]) => `<div class="card agrp"><h3>${t}</h3><div class="agrid">${GAMES.filter(g => g.group === k).map(card).join('')}</div></div>`).join('');
}
async function openGame(id) {
  stop();
  const g = GAMES.find(x => x.id === id); if (!g) return showHub();
  root.innerHTML = `<div class="abar"><button class="btn small" id="abBack">‹ Góc chơi</button><b>${g.emoji} ${esc(g.name)}</b></div><div id="agame"></div>`;
  $('#abBack').onclick = exitGame;
  let mod = null; try { mod = await import(`./arcade/${id}.js`) } catch (e) { }
  if (!mod || !mod.start) { $('#agame').innerHTML = '<div class="card center"><p>🚧 Sắp có nhé!</p></div>'; return }
  if (DEMO) window.__arcade.id = id;
  cleanup = mod.start($('#agame'), api) || null;
}
root.addEventListener('click', e => {
  const b = e.target.closest('[data-game]'); if (!b) return;
  const g = GAMES.find(x => x.id === b.dataset.game);
  if (g.href) { location.href = g.href; return }
  history.pushState({ g: g.id }, '', `?g=${g.id}${demoQ}`); openGame(g.id);
});
addEventListener('popstate', () => { const g = new URLSearchParams(location.search).get('g'); g ? openGame(g) : showHub() });
await loadRecs();
const g0 = Q.get('g'); if (g0) openGame(g0); else showHub();
if (DEMO && !window.__arcade.ready) window.__arcade.ready = true;
