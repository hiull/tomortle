// Vẽ & đoán: hai người chơi realtime. Một người chọn từ rồi vẽ, người kia đoán; đổi vai mỗi lượt.
import { pickWords, normalizeGuess, maskWord, scoreGuess, resolveDrawerTie, cleanPts } from './logic.js';

const TOTAL = 90, COLORS = ['#222222', '#ff5c8a', '#e53935', '#ff9800', '#43a047', '#1e88e5', '#8e44ad'], SIZES = [3, 7, 14];

export function start(root, api) {
  const ME = api.me.id, PA = api.partner.id, ch = api.channel();
  const S = { phase: 'lobby', round: 0, drawer: null, word: '', mask: '', left: TOTAL, streak: 0, pts: 0, words: [], used: new Set(), seen: 0, color: COLORS[0], size: SIZES[1], eraser: false };
  const sent = []; let gone = false, closed = false, hello = 0, tick = 0, cv = null, g = null;
  const send = p => { const m = Object.assign({ from: ME }, p); if (api.demo) sent.push(m); if (!closed) ch.send(m) };
  const here = () => api.demo ? !gone : Date.now() - S.seen < 7000;
  const vnd = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  /* ---- màn hình ---- */
  function lobby(msg = '') {
    S.phase = 'lobby'; stopTick();
    root.innerHTML = `<div class="card center"><p style="font-size:42px;margin:0">✏️</p>${msg ? `<p style="font-weight:700">${msg}</p>` : ''}<p>${vnd(api.partner.name)}: <b id="gHere"></b></p><p>Điểm: <b>${S.pts}</b> · Chuỗi đúng: <b>${S.streak}</b> · Kỷ lục: <b>${api.best('guess') ?? 0}</b></p>`
      + `<div class="row" style="justify-content:center;gap:8px"><button class="btn" id="gInvite">Rủ ${vnd(api.partner.name)}</button><button class="btn primary" id="gStart">Bắt đầu</button></div><p class="note">Một người chọn từ rồi vẽ, người kia đoán trong ${TOTAL} giây. Đoán nhanh thì nhiều điểm hơn.</p></div>`;
    root.querySelector('#gInvite').onclick = () => api.invite();
    root.querySelector('#gStart').onclick = () => newRound(ME);
    syncLobby();
  }
  function syncLobby() {
    const h = root.querySelector('#gHere'), b = root.querySelector('#gStart'); if (!h || !b) return;
    h.textContent = here() ? '🟢 đã vào' : '⚪ chưa vào'; b.disabled = !here();
  }
  function choose() {
    S.phase = 'choose'; S.words = pickWords(3, Math.random, S.used);
    root.innerHTML = `<div class="card center"><p style="font-weight:800">Chọn từ để vẽ</p><div class="agrid" style="grid-template-columns:1fr">${S.words.map((w, i) => `<button class="btn" data-word="${i}">${vnd(w)}</button>`).join('')}</div></div>`;
    root.querySelectorAll('[data-word]').forEach(b => b.onclick = () => pick(+b.dataset.word));
  }
  function waitWord() {
    S.phase = 'wait'; root.innerHTML = `<div class="card center"><p style="font-size:34px;margin:0">🤔</p><p>${vnd(api.partner.name)} đang chọn từ để vẽ…</p></div>`;
  }
  function board() {
    const drawer = S.drawer === ME;
    root.innerHTML = `<div class="card center"><div style="display:flex;justify-content:space-between;font-weight:800"><span id="gTime">${S.left}s</span><span id="gMask" style="letter-spacing:3px">${drawer ? vnd(S.word) : vnd(S.mask)}</span></div>`
      + `<canvas id="gCanvas" width="600" height="600" style="width:min(100%,340px);aspect-ratio:1;background:#fff;border:2px solid var(--line);border-radius:12px;touch-action:none;margin-top:8px"></canvas>`
      + (drawer ? `<div class="tools" id="gTools" style="margin-top:8px">${COLORS.map(c => `<button class="sw" data-c="${c}" style="background:${c}"></button>`).join('')}${SIZES.map(z => `<button class="sz" data-z="${z}"><i style="width:${z + 2}px;height:${z + 2}px"></i></button>`).join('')}<button class="btn small" id="gEr">🧽</button><button class="btn small" id="gClear">🗑️</button></div>`
        : `<div class="row" style="margin-top:8px;gap:6px"><input id="gIn" placeholder="Bạn đoán là gì?" style="flex:1" autocomplete="off"><button class="btn primary" id="gSend">Đoán</button></div>`)
      + `</div>`;
    cv = root.querySelector('#gCanvas'); g = cv.getContext('2d'); g.lineCap = g.lineJoin = 'round'; g.fillStyle = '#fff'; g.fillRect(0, 0, 600, 600);
    if (drawer) {
      let pts = [], on = false;
      const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height] };
      const flush = () => { if (pts.length > 2) send({ ev: 'stroke', pts, c: S.eraser ? '#ffffff' : S.color, w: S.size }); pts = [] };
      cv.addEventListener('pointerdown', e => { on = true; pts = pos(e); cv.setPointerCapture && cv.setPointerCapture(e.pointerId); e.preventDefault() });
      cv.addEventListener('pointermove', e => { if (!on) return; const [x, y] = pos(e), n = pts.length; paint({ pts: [pts[n - 2], pts[n - 1], x, y], c: S.eraser ? '#ffffff' : S.color, w: S.size }); pts.push(x, y); if (pts.length > 40) { const l = pts.slice(-2); flush(); pts = l } });
      const up = () => { on = false; flush() }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
      root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { S.color = b.dataset.c; S.eraser = false });
      root.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { S.size = +b.dataset.z });
      root.querySelector('#gEr').onclick = () => { S.eraser = !S.eraser };
      root.querySelector('#gClear').onclick = () => { clearBoard(); send({ ev: 'clear' }) };
    } else {
      const go = () => { const i = root.querySelector('#gIn'), t = i.value.trim(); if (!t) return; i.value = ''; send({ ev: 'guess', t }) };
      root.querySelector('#gSend').onclick = go; root.querySelector('#gIn').onkeydown = e => { if (e.key === 'Enter') go() };
    }
  }
  function result(ok, word, pts) {
    ok = !!ok; pts = cleanPts(pts); S.phase = 'result'; stopTick();
    if (ok) { S.streak++; S.pts += S.drawer === ME ? Math.round(pts / 2) : pts; api.saveBest('guess', S.streak) } else S.streak = 0;
    root.innerHTML = `<div class="card center"><p style="font-size:44px;margin:0">${ok ? '🎉' : '⏰'}</p><p style="font-weight:800;font-size:20px">${ok ? `Đoán đúng! +${pts}` : 'Hết giờ rồi!'}</p><p>Từ là: <b>${vnd(word)}</b></p><p>Điểm: <b>${S.pts}</b> · Chuỗi đúng: <b>${S.streak}</b></p><div class="row" style="justify-content:center"><button class="btn primary" id="gNext">Lượt tiếp (đổi vai)</button><button class="btn" id="gLobby">Nghỉ</button></div></div>`;
    root.querySelector('#gNext').onclick = () => newRound(S.drawer === ME ? PA : ME);
    root.querySelector('#gLobby').onclick = () => lobby();
  }

  /* ---- vẽ ---- */
  function paint(s) {
    if (!g) return; g.strokeStyle = s.c; g.lineWidth = s.w * 2; g.beginPath();
    const p = s.pts; g.moveTo(p[0] * 600, p[1] * 600);
    if (p.length === 2) g.lineTo(p[0] * 600 + .1, p[1] * 600); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i] * 600, p[i + 1] * 600);
    g.stroke();
  }
  function clearBoard() { if (g) { g.fillStyle = '#fff'; g.fillRect(0, 0, 600, 600) } }

  /* ---- luật ---- */
  function newRound(drawer, r = S.round + 1) {
    if (r <= S.round && S.phase !== 'lobby') return;
    S.round = r; S.drawer = drawer; S.word = ''; S.mask = ''; S.left = TOTAL;
    if (drawer === ME) { send({ ev: 'round', r, drawer }); choose() } else { send({ ev: 'round', r, drawer }); waitWord() }
  }
  function pick(i) {
    S.word = S.words[i]; S.used.add(S.word); S.mask = maskWord(S.word); S.left = TOTAL; S.phase = 'draw';
    send({ ev: 'word', mask: S.mask }); board(); startTick();
  }
  function startTick() {
    stopTick(); const t0 = Date.now();
    tick = setInterval(() => {
      S.left = Math.max(0, TOTAL - Math.floor((Date.now() - t0) / 1000));
      const el = root.querySelector('#gTime'); if (el) el.textContent = S.left + 's';
      if (S.drawer === ME) {
        if (S.left === 60 || S.left === 30) reveal();
        if (S.left <= 0) endRound(false);
      }
      if (!here()) leave();
    }, 1000);
  }
  const stopTick = () => { if (tick) { clearInterval(tick); tick = 0 } };
  function reveal() {
    const idx = [...S.word].map((c, i) => c !== ' ' && S.mask[i] === '_' ? i : -1).filter(i => i >= 0); if (!idx.length) return;
    const i = idx[Math.floor(Math.random() * idx.length)], a = [...S.mask]; a[i] = S.word[i]; S.mask = a.join('');
    send({ ev: 'mask', mask: S.mask });
  }
  function endRound(ok) {
    if (S.phase !== 'draw') return;
    const pts = ok ? scoreGuess(S.left, TOTAL) : 0; send({ ev: 'result', ok, word: S.word, pts }); result(ok, S.word, pts);
  }
  function leave() {
    if (S.phase === 'lobby') return;
    stopTick(); lobby(`${vnd(api.partner.name)} đã rời, ván kết thúc`);
  }

  /* ---- nhận tin ---- */
  ch.on(m => {
    if (closed || !m) return;
    switch (m.ev) {
      case 'hello': S.seen = Date.now(); if (S.phase === 'lobby') syncLobby(); break;
      case 'bye': leave(); break;
      case 'round':
        if (m.r === S.round && S.drawer === ME && m.drawer === PA && S.phase === 'choose' && resolveDrawerTie(ME, PA) === 'yield') { S.drawer = PA; waitWord(); break } // cả hai cùng bấm Bắt đầu
        if (m.r > S.round) { S.round = m.r; S.drawer = m.drawer; S.left = TOTAL; if (m.drawer === ME) choose(); else waitWord() } break;
      case 'word': if (S.drawer !== ME && S.phase !== 'draw') { S.mask = m.mask; S.phase = 'draw'; board(); startTick() } break;
      case 'mask': if (S.drawer !== ME) { S.mask = m.mask; const el = root.querySelector('#gMask'); if (el) el.textContent = m.mask } break;
      case 'stroke': if (S.drawer !== ME) paint(m); break;
      case 'clear': if (S.drawer !== ME) clearBoard(); break;
      case 'guess': if (S.drawer === ME && S.phase === 'draw' && normalizeGuess(m.t) === normalizeGuess(S.word)) endRound(true); break;
      case 'result': if (S.drawer !== ME && S.phase === 'draw') { S.pts += 0; result(m.ok, m.word, m.pts) } break;
    }
  });
  hello = setInterval(() => { send({ ev: 'hello' }); if (S.phase === 'lobby') syncLobby(); else if (!here()) leave() }, 2000); send({ ev: 'hello' });

  if (api.demo) window.__arcade.game = {
    sent: () => sent.slice(), word: () => S.word, closed: () => closed, timers: () => (hello ? 1 : 0) + (tick ? 1 : 0),
    draw: () => { send({ ev: 'stroke', pts: [.1, .1, .5, .5, .9, .2], c: '#222222', w: 7 }); paint({ pts: [.1, .1, .5, .5, .9, .2], c: '#222222', w: 7 }) },
    guessAs: t => { send({ ev: 'guess', t }); if (S.drawer === ME && S.phase === 'draw' && normalizeGuess(t) === normalizeGuess(S.word)) endRound(true) },
    partnerLeft: () => leave(), partnerGone: () => { gone = true },
  };
  const onHide = () => send({ ev: 'bye' }); addEventListener('pagehide', onHide);
  lobby();
  return () => { removeEventListener('pagehide', onHide); send({ ev: 'bye' }); closed = true; clearInterval(hello); hello = 0; stopTick(); try { ch.close() } catch (e) { } };
}
