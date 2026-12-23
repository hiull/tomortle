import { createRequire } from 'node:module';
import assert from 'node:assert';
const { chromium, devices } = createRequire(import.meta.url)('playwright');
const BASE = process.env.BASE || 'http://localhost:8765/';
const browser = await chromium.launch();
const errs = [];
async function open(path, ctxOpts = {}, init, ready = () => window.__room) {
  const ctx = await browser.newContext({ ...devices['iPhone 14'], ...ctxOpts });
  if (init) await ctx.addInitScript(init);
  const page = await ctx.newPage();
  page.on('pageerror', e => { if (/room\.html|arcade\.html/.test(page.url())) errs.push(path + ': ' + e.message); }); // trang khác (watch.html…) cần mạng thật, bỏ qua
  await page.goto(BASE + path);
  await page.waitForFunction(ready, null, { timeout: 15000 }).catch(() => {}); // module chạy xong
  await page.waitForTimeout(800);
  return page;
}
const cases = {
  async arcadeScrollAndPresence() {
    const s = await open('arcade.html?g=shop&demo', {}, undefined, () => window.__arcade && window.__arcade.id === 'shop' && window.__arcade.game);
    assert.notEqual(await s.evaluate(() => getComputedStyle(document.querySelector('#agame')).touchAction), 'none', 'khung trò không được chặn cuộn (Siêu thị dài hơn màn hình)');
    const p = await open('arcade.html?g=guess&demo', {}, undefined, () => window.__arcade && window.__arcade.id === 'guess' && window.__arcade.game);
    await p.waitForFunction(() => document.querySelector('#gStart') && !document.querySelector('#gStart').disabled);
    await p.$eval('#gStart', e => e.click()); await p.waitForSelector('[data-word]');
    await p.evaluate(() => window.__arcade.game.partnerGone()); // máy kia mất kết nối khi mới đang chọn từ
    await p.waitForFunction(() => document.body.innerText.includes('đã rời') && document.querySelector('#gStart'), null, { timeout: 5000 });
  },
  async arcadeBackFlow() {
    const p = await open('arcade.html?demo', {}, undefined, () => window.__arcade);
    for (const id of ['puzzle', 'fishing', 'delivery', 'shop', 'guess', 'drive', 'runner']) {
      await p.click(`[data-game=${id}]`); await p.waitForFunction(i => window.__arcade.id === i && window.__arcade.game, id, { timeout: 4000 });
      await p.click('#abBack'); await p.waitForSelector('[data-game]', { timeout: 3000 });
      assert(!p.url().includes('g='), 'nút ‹ phải về hub: ' + p.url());
      assert.equal(await p.evaluate(() => window.__arcade.game || null), null, id + ': phải dọn game khi thoát');
    }
    assert.equal(await p.evaluate(() => document.querySelector('.hback').getAttribute('href')), './', 'nút ‹ Nhà phải về trang chủ, không vào phòng chung');
  },
  async arcadeGuess() {
    const p = await open('arcade.html?g=guess&demo', {}, undefined, () => window.__arcade && window.__arcade.id === 'guess' && window.__arcade.game);
    const tap = sel => p.$eval(sel, e => e.click()); // nút nằm dưới lớp nhắc cài app nên bấm bằng DOM
    await p.waitForFunction(() => document.querySelector('#gStart') && !document.querySelector('#gStart').disabled, null, { timeout: 4000 }); // demo: đối phương coi như có mặt
    await p.evaluate(() => { window.__g = window.__arcade.game });
    await tap('#gStart');
    assert.equal(await p.evaluate(() => document.querySelectorAll('#agame [data-word]').length), 3, 'phải có 3 từ để chọn');
    await tap('#agame [data-word="0"]');
    await p.waitForSelector('#gCanvas'); assert(await p.evaluate(() => !!document.querySelector('#gTime')), 'thiếu đồng hồ');
    await p.evaluate(() => window.__g.draw());
    assert(await p.evaluate(() => window.__g.sent().some(m => m.ev === 'stroke')), 'nét vẽ phải được gửi sang máy kia');
    const w = await p.evaluate(() => window.__g.word());
    await p.evaluate(() => window.__g.guessAs('zzzz sai'));
    assert(!(await p.evaluate(() => document.body.innerText.includes('Đoán đúng'))), 'đoán sai không được báo đúng');
    await p.evaluate(t => window.__g.guessAs(t), w.toUpperCase());
    await p.waitForFunction(() => document.body.innerText.includes('Đoán đúng'), null, { timeout: 3000 });
    assert.equal(await p.evaluate(() => window.__arcade.api.best('guess')), 1, 'chuỗi đúng phải được lưu');
    await p.evaluate(() => window.__g.partnerLeft());
    await p.waitForFunction(() => document.body.innerText.includes('đã rời') && document.querySelector('#gStart'), null, { timeout: 3000 });
    await p.evaluate(() => window.__arcade.api.exit()); await p.waitForTimeout(300);
    assert.equal(await p.evaluate(() => window.__arcade.game), null, 'thoát phải dọn game');
    assert.equal(await p.evaluate(() => window.__g.closed()), true, 'thoát phải đóng kênh');
    assert.equal(await p.evaluate(() => window.__g.timers()), 0, 'còn timer sau khi thoát');
  },
  async arcadeShop() {
    const p = await open('arcade.html?g=shop&demo', {}, undefined, () => window.__arcade && window.__arcade.id === 'shop' && window.__arcade.game);
    assert((await p.evaluate(() => [...document.querySelectorAll('#agame .sIc')].every(e => e.innerHTML.trim().length > 0))), 'icon món trống');
    const cu = await p.evaluate(() => window.__arcade.game.customer());
    assert(cu.paid >= cu.total && cu.change === cu.paid - cu.total, 'khách lỗi ' + JSON.stringify(cu));
    const notes = await p.evaluate(async c => (await import('/arcade/logic.js')).changeNotes(c), cu.change);
    const tap = sel => p.$eval(sel, e => e.click()); // nút nằm dưới lớp nhắc cài app nên bấm bằng DOM
    for (const n of notes) await tap(`#agame [data-note="${n}"]`);
    await tap("#sPay");
    let s = await p.evaluate(() => window.__arcade.game.state());
    assert.equal(s.correct, 1, 'thối đúng phải được tính: ' + JSON.stringify(s)); assert.equal(s.lives, 3); assert.equal(s.served, 1);
    await tap("#sPay"); // khay trống = sai (trừ khi khách vừa đủ tiền)
    s = await p.evaluate(() => window.__arcade.game.state());
    assert(s.served === 2 && (s.lives === 2 || s.correct === 2), 'đưa sai phải mất tim: ' + JSON.stringify(s));
    await p.evaluate(() => { const g = window.__arcade.game; for (let i = 0; i < 2000 && !g.state().over; i++) g.step(1000) }); // hết kiên nhẫn dần
    s = await p.evaluate(() => window.__arcade.game.state());
    assert(s.over, 'ca làm phải kết thúc: ' + JSON.stringify(s));
    assert(await p.evaluate(() => document.body.innerText.includes('Ca làm kết thúc')), 'thiếu màn kết quả');
    assert.equal(typeof await p.evaluate(() => window.__arcade.api.best('shop')), 'number', 'chưa lưu kỷ lục');
    await p.evaluate(() => window.__arcade.api.exit()); await p.waitForTimeout(300);
    assert.equal(await p.evaluate(() => window.__arcade.game), null, 'thoát phải dọn game');
  },
  async arcadeDelivery() {
    const ready = () => window.__arcade && window.__arcade.id === 'delivery' && window.__arcade.game;
    const a = await open('arcade.html?g=delivery&demo', {}, () => { localStorage.setItem('car-demo-a', '#1e88e5'); localStorage.setItem('cartype-demo-a', 'sport'); }, ready);
    assert((await a.evaluate(() => document.querySelector('#dCar')?.src || '')).endsWith('cars/sport-1e88e5.png'), 'sai ảnh xe đã chọn');
    const b = await open('arcade.html?g=delivery&demo', {}, undefined, ready);
    assert((await b.evaluate(() => document.querySelector('#dCar')?.src || '')).endsWith('cars/sedan-e53935.png'), 'mặc định phải là sedan đỏ');
    const c = await open('arcade.html?g=delivery&demo', {}, () => { localStorage.setItem('car-demo-a', 'zzz'); localStorage.setItem('cartype-demo-a', 'xyz'); }, ready);
    assert(/cars\/sedan-[0-9a-f]{6}\.png$/.test(await c.evaluate(() => document.querySelector('#dCar')?.src || '')), 'dữ liệu xe hỏng phải rơi về sedan');
    const l0 = await b.evaluate(() => window.__arcade.game.state().lane);
    await b.keyboard.press('ArrowUp');
    assert.equal(await b.evaluate(() => window.__arcade.game.state().lane), l0 - 1, 'phím lên phải đổi làn');
    await b.evaluate(() => { const cv = document.querySelector('#dCanvas'); const r = cv.getBoundingClientRect(); const x = r.left + 50; cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: x, clientY: r.top + 200, pointerId: 1, bubbles: true })); cv.dispatchEvent(new PointerEvent('pointerup', { clientX: x, clientY: r.top + 300, pointerId: 1, bubbles: true })); });
    assert.equal(await b.evaluate(() => window.__arcade.game.state().lane), l0, 'vuốt xuống phải đổi làn xuống');
    await b.evaluate(() => { const g = window.__arcade.game; for (let i = 0; i < 6000 && !g.state().over; i++) g.step(16) });
    const s = await b.evaluate(() => window.__arcade.game.state());
    assert(s.over && s.lives === 0, 'đứng yên phải thua: ' + JSON.stringify(s));
    assert(await b.evaluate(() => document.body.innerText.includes('Hết giờ giao')), 'thiếu màn kết thúc');
    assert.equal(await b.evaluate(() => document.scrollingElement.scrollTop), 0, 'trang không được cuộn');
    await b.evaluate(() => window.__arcade.api.exit()); await b.waitForTimeout(300);
    assert.equal(await b.evaluate(() => window.__arcade.game), null, 'thoát phải dọn game');
  },
  async arcadeFishing() {
    const p = await open('arcade.html?g=fishing&demo', {}, undefined, () => window.__arcade && window.__arcade.id === 'fishing');
    await p.click('#fCast');
    await p.click('#fReel'); // giật cần quá sớm, chưa có cá cắn
    assert(await p.evaluate(() => document.body.innerText.includes('Cá chạy mất')), 'giật sớm phải thấy "Cá chạy mất"');
    await p.click('#fCast');
    await p.evaluate(() => window.__arcade.game.cheat());
    await p.waitForSelector('#fResult', { timeout: 3000 });
    assert((await p.evaluate(() => document.querySelector('#fResult').innerText)).length > 3, 'popup cá trống');
    assert(await p.evaluate(() => window.__arcade.game.book().length) >= 1, 'sổ cá trống');
    assert(await p.evaluate(() => window.__arcade.api.best('fishing')) >= 1, 'chưa lưu kỷ lục');
    await p.click('#fBook');
    assert((await p.evaluate(() => document.querySelectorAll('#agame [data-fish]').length)) >= 14, 'sổ cá thiếu ô loài');
    await p.evaluate(() => window.__arcade.api.exit()); await p.waitForTimeout(300);
    assert.equal(await p.evaluate(() => window.__arcade.game), null, 'thoát phải dọn game');
  },
  async arcadePuzzle() {
    const p = await open('arcade.html?g=puzzle&demo', {}, undefined, () => window.__arcade && window.__arcade.id === 'puzzle');
    await p.click('[data-size="3"]');
    assert.equal(await p.evaluate(() => document.querySelectorAll('#agame [data-piece]').length), 9, 'số mảnh 3x3');
    assert(await p.evaluate(() => [...document.querySelectorAll('#agame canvas')].every(c => c.width > 0)), 'canvas tranh trống');
    const m0 = await p.evaluate(() => window.__arcade.game.moves());
    await p.click('#agame [data-piece="0"]'); await p.click('#agame [data-piece="1"]');
    assert.equal(await p.evaluate(() => window.__arcade.game.moves()), m0 + 1, 'chạm 2 mảnh phải tăng lượt');
    await p.evaluate(() => window.__arcade.game.solve());
    assert(await p.evaluate(() => document.body.innerText.includes('Xong rồi')), 'thiếu màn thắng');
    const b = await p.evaluate(() => window.__arcade.api.best('puzzle3'));
    assert(typeof b === 'number' && b >= 0, 'chưa lưu kỷ lục: ' + b);
    await p.evaluate(() => window.__arcade.api.exit()); await p.waitForTimeout(300);
    assert.equal(await p.evaluate(() => window.__arcade.game), null, 'thoát phải dọn game');
  },
  async arcadeHub() {
    const p = await open('arcade.html?demo', {}, undefined, () => window.__arcade);
    const txt = await p.evaluate(() => document.body.innerText);
    assert(txt.includes('Chơi cùng nhau') && txt.includes('Chơi một mình'), 'thiếu nhóm: ' + txt.slice(0, 120));
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-game]').length), 11, 'số thẻ game');
    assert.equal(await p.evaluate(() => document.querySelector('.hback')?.getAttribute('href')), './', 'nút ‹ phải về trang Nhà');
    assert.equal(await p.evaluate(() => window.__arcade.api.saveBest('x', 5)), true);
    assert.equal(await p.evaluate(() => window.__arcade.api.best('x')), 5);
    assert.equal(await p.evaluate(() => window.__arcade.api.saveBest('x', 3)), false, 'thấp hơn không phải kỷ lục');
    await p.click('[data-game=fishing]');
    await p.waitForTimeout(400);
    assert(p.url().includes('g=fishing'), 'url: ' + p.url());
    await p.waitForSelector('#fCast', { timeout: 3000 }); // mô-đun trò được nạp vào khung
    await p.evaluate(() => { history.replaceState({ g: 'zzz' }, '', '?g=zzz&demo'); }); // id lạ phải rơi về hub, không lỗi
    await p.evaluate(() => dispatchEvent(new PopStateEvent('popstate')));
    await p.waitForSelector('[data-game]', { timeout: 3000 });
    await p.evaluate(() => { history.replaceState({}, '', '?g=fishing&demo'); });
    await p.goBack(); await p.waitForTimeout(300);
    assert(!p.url().includes('g='), 'Back phải về hub: ' + p.url());
  },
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
    assert(/cars\/[a-z]+-[0-9a-f]{6}\.png/.test(ico), 'icon xe không phải ảnh xe: ' + ico.slice(0, 120));
    await p.waitForFunction(() => [...document.querySelectorAll('#shopG button img.ico')].every(i => i.complete && i.naturalWidth > 0), null, { timeout: 8000 }).catch(() => assert.fail('ảnh xe không tải được'));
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
    await p.waitForFunction(() => (document.querySelector('#toast')?.innerText || '').includes('Mở túi'), null, { timeout: 8000 });
    assert(!(await p.evaluate(() => document.querySelector('#toast')?.innerText || '')).includes('phòng thử đồ'), 'toast mua xe còn nói phòng thử đồ');
    await p.evaluate(() => window.__dbg.avatar());
    assert(!(await p.evaluate(() => document.querySelector('#avCloset').innerHTML)).includes('Sunny'), 'tủ Thay đồ còn hiện xe');
    await p.evaluate(() => window.__dbg.bag());
    await p.evaluate(() => document.querySelector('[data-bt="other"]').click());
    const bag = await p.evaluate(() => document.querySelector('#bagL').textContent);
    assert(bag.includes('Sunny') && bag.includes('Chọn xe'), 'xe không hiện trong 🎒 Khác: ' + bag.slice(0, 120));
  },
  async carColorSync() {
    const p = await open('room.html?r=mall7&demo');
    const id = await p.evaluate(() => window.__dbg.id());
    const set = (cl, cached) => p.evaluate(([id, cl, cached]) => {
      localStorage.setItem('demo-closet', JSON.stringify({ [id]: cl }));
      cached ? localStorage.setItem('car-' + id, cached) : localStorage.removeItem('car-' + id);
    }, [id, cl, cached]);
    const car = (hex, n) => ({ n, e: '@car/' + hex + '/' + hex, w: 'car:#' + hex + ':' + n });
    const read = () => p.evaluate(id => localStorage.getItem('car-' + id), id);
    await set([car('1e88e5', 'Xe A')], null); await p.reload(); await p.waitForTimeout(1500);
    assert.equal(await read(), '#1e88e5', 'xe mua hộ trên máy khác không cập nhật màu');
    await set([car('1e88e5', 'Xe A'), car('43a047', 'Xe B')], '#1e88e5'); await p.reload(); await p.waitForTimeout(1500);
    assert.equal(await read(), '#1e88e5', 'xe đã chọn bị ghi đè');
    await set([], '#1e88e5'); await p.reload(); await p.waitForTimeout(1500);
    assert.equal(await read(), null, 'xe đã tặng đi vẫn còn màu');
  },
  async bigBillNoOneTapTopup() {
    const p = await open('room.html?r=mall7&demo');
    await p.evaluate(() => { window.__dbg.shop('carlux'); window.__dbg.cash(1e6); });
    await p.click('#shopG button'); await p.evaluate(() => window.__dbg.pay()); await p.waitForTimeout(800);
    assert(!(await p.evaluate(() => document.querySelector('#toast')?.innerText || '')).includes('Nạp ví'), 'hoá đơn lớn vẫn có nút nạp ví một chạm');
  },
  async smallBillKeepsTopup() {
    const p = await open('room.html?r=mall7&demo');
    await p.evaluate(() => { window.__dbg.shop('caracc'); window.__dbg.cash(0); });
    await p.click('#shopG button[data-n="Móc khoá hình xe"]'); await p.evaluate(() => window.__dbg.pay()); await p.waitForTimeout(800);
    assert((await p.evaluate(() => document.querySelector('#toast')?.innerText || '')).includes('Nạp ví'), 'hoá đơn nhỏ mất nút nạp ví');
  },
  async marketHasPriceFilter() {
    const p = await open('room.html?r=market&demo');
    await p.evaluate(() => window.__dbg.shop('veg'));
    const r = await p.evaluate(() => ({ d: getComputedStyle(document.querySelector('#shopSeg')).display, n: document.querySelectorAll('#shopSeg button').length }));
    assert(r.d !== 'none' && r.n >= 4, 'chợ chưa có bộ lọc giá: ' + JSON.stringify(r));
  },
  async dealerNotBeauty() {
    const p = await open('room.html?r=mall7&demo');
    const roles = await p.evaluate(() => window.__dbg.roles());
    assert(roles.includes('dealer') && !roles.includes('advisor'), 'tầng 7 vẫn có advisor: ' + roles);
  },
  async loadingOverlay() {
    const p = await open('room.html?r=mall6&demo&loadms=1200');
    await p.evaluate(() => { window.__dbg.nav('room.html?r=mall7&demo&loadms=1200'); window.__dbg.nav('room.html?r=mall7&demo&loadms=1200'); });
    await p.waitForTimeout(300);
    const n = await p.evaluate(() => document.querySelectorAll('#carLoad').length);
    assert.equal(n, 1, 'số lớp phủ #carLoad');
    assert(p.url().includes('r=mall6'), 'chuyển trang quá sớm: ' + p.url());
    const svg = await p.evaluate(() => document.querySelector('#carLoad svg')?.outerHTML || '');
    assert(/cars\/[a-z]+-[0-9a-f]{6}\.png/.test(svg), 'không có xe trong loading');
    await p.waitForURL(/r=mall7/, { timeout: 4000 });
    await p.waitForSelector('#carLoad', { timeout: 2000 }); // trang mới dựng lại xe ngay, không có khoảng trắng
    assert(await p.evaluate(() => !!document.querySelector('#carLoad .cl-car img')), 'trang mới thiếu xe tiếp nối');
    await p.waitForFunction(() => !document.getElementById('carLoad'), null, { timeout: 5000 }); // phòng sẵn sàng + xe chạy xong thì mở màn
    await p.goBack();
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#carLoad').length), 0, 'lớp phủ còn sau khi Back');
  },
  async loadingReducedMotion() {
    const p = await open('room.html?r=mall6&demo&loadms=1200', { reducedMotion: 'reduce' });
    await p.evaluate(() => window.__dbg.nav('room.html?r=mall7&demo&loadms=1200'));
    await p.waitForURL(/r=mall7/, { timeout: 900 });
  },
  async homeTabs() {
    for (const r of ['room', 'living', 'kitchen', 'bath', 'office', 'spa', 'balcony', 'garage']) {
      const p = await open('room.html?' + (r === 'room' ? '' : 'r=' + r + '&') + 'demo');
      const t = await p.evaluate(() => [...document.querySelectorAll('#roomTabs .ftabs button')].map(b => b.dataset.r + (b.classList.contains('on') ? '*' : '')));
      assert.equal(t.length, 10, r + ' số tab: ' + t);
      assert(t.includes(r + '*'), r + ' không có tab đang chọn: ' + t);
      assert.equal(await p.evaluate(() => document.querySelectorAll('#dock button').length), 10, r + ' dock (Nhà, Thủy cung, Safari, Công viên, Đảo biển, Siêu thị, TTTM, Nhà hàng, Workshop, Gym)');
    }
    for (const r of ['mall7', 'market']) {
      const p = await open('room.html?r=' + r + '&demo');
      assert.equal(await p.evaluate(() => document.querySelectorAll('#roomTabs button[data-r="living"]').length), 0, r + ' không được có tab nhà');
    }
  },
  async homeKeepsData() {
    const seed = () => localStorage.setItem('demo-room-kitchen', JSON.stringify({ v: 1, kind: 'kitchen', wall: { c: '#fff1e6', p: 'gingham' }, floor: { c: '#f6f0e8', p: 'tiles' }, light: true, music: true, rain: false, items: [{ id: 'a1', t: 'stove', x: 0, y: 0, r: 0, c: '#fdf6f0' }, { id: 'a2', t: 'fridge', x: 3, y: 0, r: 0, c: '#fdf6f0' }, { id: 'a3', t: 'vase', x: 7, y: 7, r: 0, c: '#ffafcc' }], walls: [{ id: 'w1', t: 'door', w: 'B', p: 5 }], pet: null, plant: { w: 0, at: 0, by: null } }));
    const p = await open('room.html?r=kitchen&demo', {}, seed);
    assert.deepEqual(await p.evaluate(() => window.__dbg.items()), ['stove', 'fridge', 'vase'], 'tab ghi đè dữ liệu bếp cũ');
  },
  async homeNavQuick() {
    const p = await open('room.html?r=kitchen&demo&loadms=1200');
    await p.evaluate(() => window.__dbg.nav('room.html?r=living&demo&loadms=1200'));
    await p.waitForTimeout(300);
    assert(p.url().includes('r=living'), 'chuyển trong nhà vẫn chờ: ' + p.url());
    assert.equal(await p.evaluate(() => document.querySelectorAll('#carLoad').length), 0, 'trong nhà không được có xe chạy');
    const q = await open('room.html?demo&loadms=1200');
    await q.evaluate(() => window.__dbg.nav('room.html?r=mall7&demo&loadms=1200'));
    await q.waitForTimeout(300);
    assert.equal(await q.evaluate(() => document.querySelectorAll('#carLoad').length), 1, 'ra ngoài phải có xe chạy');
    const w = await open('room.html?r=kitchen&demo&loadms=1200');
    await w.evaluate(() => window.__dbg.nav('watch.html?demo&loadms=1200'));
    await w.waitForTimeout(300);
    assert.equal(await w.evaluate(() => document.querySelectorAll('#carLoad').length), 1, 'sang trang khác phải có xe chạy');
  },
  async livingBath() {
    const l = await open('room.html?r=living&demo');
    const li = await l.evaluate(() => window.__dbg.items());
    assert(li.includes('tv') && li.includes('sofa') && !li.includes('bed'), 'phòng khách sai đồ (phải có tv, sofa, không có giường): ' + li);
    const b = await open('room.html?r=bath&demo');
    const bi = await b.evaluate(() => window.__dbg.items());
    assert(bi.includes('bathtub') && bi.includes('basin'), 'phòng tắm thiếu bồn: ' + bi);
    await b.evaluate(() => window.__dbg.bathe());
    await b.waitForTimeout(300);
    assert(await b.evaluate(() => (window.__dbg.av().freshT || 0) > Date.now()), 'tắm xong chưa có hiệu ứng thơm tho');
  },
  async officeGarage() {
    const o = await open('room.html?r=office&demo');
    const oi = await o.evaluate(() => window.__dbg.items());
    assert(oi.filter(t => t === 'desk').length >= 2 && !oi.includes('bed'), 'phòng làm việc sai đồ: ' + oi);
    const g = await open('room.html?r=garage&demo', {}, () => localStorage.removeItem('car-x'));
    const gi = await g.evaluate(() => window.__dbg.items());
    assert(gi.includes('carpark') && gi.includes('washbucket'), 'gara thiếu đồ: ' + gi);
    await g.waitForFunction(() => window.__dbg.carImgOk(), null, { timeout: 5000 }); // xe ở gara phải vẽ được ngay cả khi market.js không được nạp
    await g.evaluate(() => window.__dbg.washCar());
    assert((await g.evaluate(() => document.querySelector('#toast')?.innerText || '')).includes('Xe sạch bóng'), 'rửa xe không có toast');
  },
  async mapRooms() {
    const p = await open('room.html?demo');
    const m = await p.evaluate(() => window.__dbg.mapRooms());
    for (const k of ['room', 'living', 'kitchen', 'bath', 'office', 'spa', 'balcony', 'garage', 'market', 'mall', 'mall7', 'mall8', 'mall9', 'mall10', 'mall11', 'gym', 'resto']) assert(m.includes(k), 'bản đồ thiếu ' + k + ': ' + m);
  },
  async carTypes() {
    const init = () => { localStorage.setItem('car-x', '#1e88e5'); };
    const p = await open('room.html?r=kitchen&demo&loadms=1200');
    const id = await p.evaluate(() => window.__dbg.id());
    await p.evaluate(id => { localStorage.setItem('demo-closet', JSON.stringify({ [id]: [{ n: 'Zoomy Scooter 125 Xanh', e: '@car/1e88e5/1e88e5/scooter', w: 'car:#1e88e5:Zoomy Scooter 125' }] })); localStorage.setItem('car-' + id, '#1e88e5'); localStorage.setItem('cartype-' + id, 'scooter'); }, id);
    await p.evaluate(() => window.__dbg.nav('room.html?r=mall7&demo&loadms=1200'));
    await p.waitForTimeout(300);
    assert.equal(await p.evaluate(() => document.querySelector('#carLoad .cl-car')?.dataset.t), 'scooter', 'loading không dùng kiểu xe đã chọn');
    const q = await open('room.html?r=mall7&demo');
    await q.evaluate(() => { window.__dbg.shop('carsport'); window.__dbg.cash(1e13); });
    await q.click('#shopG button'); await q.evaluate(() => window.__dbg.pay());
    await q.waitForFunction(() => Object.keys(localStorage).some(k => k.startsWith('cartype-')), null, { timeout: 15000 });
    assert.equal(await q.evaluate(() => localStorage.getItem(Object.keys(localStorage).find(k => k.startsWith('cartype-')))), 'sport', 'mua xe Velox phải ra kiểu sport');
  },
  async showroomFamous() {
    const p = await open('room.html?r=mall7&demo');
    const it = await p.evaluate(() => window.__dbg.items());
    for (const k of ['carjp', 'carde', 'caruk', 'carus', 'carclassic', 'carhyper', 'carcheap', 'moto', 'checkout', 'lift']) assert(it.includes(k), 'showroom thiếu ' + k + ': ' + it);
    assert(await p.evaluate(() => window.__dbg.reach(5, 5)), 'không đi tới được quầy thu ngân (đồ chặn lối)');
    assert(await p.evaluate(() => window.__dbg.reach(0, 6)), 'không đi tới được thang máy');
    await p.evaluate(() => { window.__dbg.shop('carde'); window.__dbg.cash(1e13); });
    const txt = await p.evaluate(() => document.querySelector('#shopG').innerText);
    assert(txt.includes('Mercedes-Benz G63 AMG') && txt.includes('Porsche 911'), 'quầy xe Đức thiếu xe nổi tiếng: ' + txt.slice(0, 120));
  },
  async mallNewFloors() {
    const p = await open('room.html?r=mall8&demo');
    const t = await p.evaluate(() => document.querySelector('.ftabs')?.textContent || '');
    for (const f of ['T8', 'T9', 'T10', 'T11', 'T12', 'T7']) assert(t.includes(f), 'ftabs thiếu ' + f + ': ' + t);
    const it = await p.evaluate(() => window.__dbg.items());
    for (const k of ['books', 'toys', 'blindbox', 'petshop', 'gamezone', 'checkout', 'lift']) assert(it.includes(k), 'T8 thiếu ' + k);
    assert(await p.evaluate(() => window.__dbg.reach(5, 5)), 'T8 không tới được quầy thu ngân');
    for (const [k, need] of [['mall9', 'furni'], ['mall10', 'cinema'], ['mall11', 'jewelry'], ['mall12', 'homewall']]) { const q = await open('room.html?r=' + k + '&demo'); const i2 = await q.evaluate(() => window.__dbg.items()); assert(i2.includes(need), k + ' thiếu ' + need + ': ' + i2); assert(await q.evaluate(() => window.__dbg.reach(5, 5)), k + ' không tới được thu ngân') }
  },
  async mallBuyAndUse() {
    const buy = async (floor, counter, name) => {
      const p = await open('room.html?r=' + floor + '&demo');
      await p.evaluate(() => window.__dbg.cash(1e9)); await p.evaluate(k => window.__dbg.shop(k), counter);
      const ok = await p.evaluate(n => { const b = [...document.querySelectorAll('#shopG button')].find(x => x.innerText.includes(n)); if (b) b.click(); return !!b }, name);
      assert(ok, 'không thấy món ' + name);
      await p.evaluate(() => window.__dbg.pay()); await p.waitForTimeout(400);
      return p;
    };
    const p = await buy('mall8', 'blindbox', 'Blind box Thỏ Mây');
    await p.waitForFunction(() => JSON.stringify(JSON.parse(localStorage.getItem('demo-closet') || '{}')).includes('Blind box Thỏ Mây'), null, { timeout: 15000 });
    await p.evaluate(() => window.__dbg.bag()); await p.evaluate(() => document.querySelector('[data-bt="other"]').click());
    await p.evaluate(() => [...document.querySelectorAll('#bagL .cl')].find(r => r.innerText.includes('Blind box')).querySelector('[data-use]').click());
    await p.waitForFunction(() => /fig:bunny/.test(localStorage.getItem('demo-closet') || ''), null, { timeout: 5000 }).catch(() => assert.fail('mở blind box không ra tượng'));
    assert(!/Blind box Thỏ Mây/.test(await p.evaluate(() => localStorage.getItem('demo-closet'))), 'mở xong hộp phải mất');
    const f = await buy('mall10', 'milktea', 'Trà sữa trân châu đường đen');
    await f.waitForFunction(() => (localStorage.getItem('demo-pantry') || '').includes('Trà sữa trân châu đường đen'), null, { timeout: 15000 }).catch(() => assert.fail('đồ khu ẩm thực phải vào tủ lạnh'));
    assert(!(await f.evaluate(() => localStorage.getItem('demo-closet') || '')).includes('Trà sữa trân châu'), 'đồ ăn không được vào tủ đồ');
    const s = await buy('mall9', 'furni', 'Sofa hồng phấn 2 chỗ');
    await s.waitForFunction(() => (localStorage.getItem('demo-closet') || '').includes('Sofa hồng phấn'), null, { timeout: 15000 });
    const l = s; await l.goto(BASE + 'room.html?r=living&demo'); await l.waitForFunction(() => window.__room); await l.waitForTimeout(800); // cùng trình duyệt để giữ tủ đồ
    const n0 = await l.evaluate(() => window.__dbg.items().filter(t => t === 'sofa').length);
    await l.evaluate(() => window.__dbg.bag()); await l.evaluate(() => document.querySelector('[data-bt="other"]').click());
    await l.evaluate(() => [...document.querySelectorAll('#bagL .cl')].find(r => r.innerText.includes('Sofa hồng')).querySelector('[data-use]').click());
    await l.waitForTimeout(500);
    assert.equal(await l.evaluate(() => window.__dbg.items().filter(t => t === 'sofa').length), n0 + 1, 'sofa mua về phải đặt được vào phòng khách');
  },
  async decorStore() {
    const p = await open('room.html?r=mall12&demo');
    await p.evaluate(() => window.__dbg.cash(1e10));
    for (const [k, n] of [['homewall', 'Tranh biển hoàng hôn'], ['homeliving', 'Ghế bành nhung hồng'], ['homexmas', 'Cây thông Noel 1m8 có đèn']]) {
      await p.evaluate(k => window.__dbg.shop(k), k);
      assert(await p.evaluate(n => { const b = [...document.querySelectorAll('#shopG button')].find(x => x.innerText.includes(n)); if (b) b.click(); return !!b }, n), 'không thấy ' + n);
    }
    await p.evaluate(() => window.__dbg.pay());
    await p.waitForFunction(() => (localStorage.getItem('demo-closet') || '').includes('Cây thông Noel 1m8'), null, { timeout: 20000 });
    await p.goto(BASE + 'room.html?r=living&demo'); await p.waitForFunction(() => window.__room); await p.waitForTimeout(800);
    const w0 = await p.evaluate(() => window.__room.R.walls.length), i0 = await p.evaluate(() => window.__dbg.items().length);
    for (const n of ['Tranh biển', 'Ghế bành nhung', 'Cây thông Noel']) {
      await p.evaluate(() => window.__dbg.bag()); await p.evaluate(() => document.querySelector('[data-bt="other"]').click());
      await p.evaluate(n => [...document.querySelectorAll('#bagL .cl')].find(r => r.innerText.includes(n)).querySelector('[data-use]').click(), n);
      await p.waitForTimeout(400);
    }
    const r = await p.evaluate(() => ({ walls: window.__room.R.walls.map(w => w.t), items: window.__dbg.items() }));
    assert.equal(r.walls.length, w0 + 1, 'tranh phải treo lên tường'); assert(r.walls.includes('painting'));
    assert(r.items.includes('armchair') && r.items.includes('xmastree') && r.items.length === i0 + 2, 'ghế bành + cây thông phải đặt vào phòng: ' + r.items);
  },
  async workshopMake() {
    const p = await open('room.html?r=workshop&demo');
    assert.equal((await p.evaluate(() => window.__dbg.items())).filter(t => t === 'wstation').length, 12, 'phải có 12 bàn workshop');
    for (const [x, y] of [[0, 1], [3, 4], [6, 6]]) assert(await p.evaluate(([x, y]) => window.__dbg.reach(x, y), [x, y]), 'lối đi bị chặn ở ' + x + ',' + y);
    await p.evaluate(() => localStorage.setItem('demo-market', JSON.stringify({ budget: 1e7 }))); // phòng workshop đọc ví từ khoá market
    const make = async k => {
      await p.evaluate(k => window.__dbg.ws(k), k); await p.click('#infoB [data-wsc="#90caf9"]').catch(() => { });
      await p.$eval('#infoB [data-wsgo]', e => e.click()); await p.waitForSelector('#infoB [data-wstap]');
      for (let i = 0; i < 20; i++) { const b = await p.$('#infoB [data-wstap]'); if (!b) break; await p.$eval('#infoB [data-wstap]', e => e.click()); await p.waitForTimeout(30) }
      await p.waitForFunction(() => !document.querySelector('#infoB [data-wstap]'), null, { timeout: 4000 });
    };
    await make('bracelet');
    await p.waitForFunction(() => (localStorage.getItem('demo-closet') || '').includes('Vòng tay'), null, { timeout: 5000 });
    const cl = await p.evaluate(() => JSON.parse(localStorage.getItem('demo-closet')));
    assert.equal(Object.values(cl).flat().filter(x => /^Vòng tay/.test(x.n) && x.w === 'brace:#90caf9').length, 2, 'vòng đôi: mình 1, người ấy 1 ' + JSON.stringify(cl));
    await make('cake');
    await p.waitForFunction(() => (localStorage.getItem('demo-pantry') || '').includes('Bánh kem'), null, { timeout: 5000 }).catch(() => assert.fail('bánh tự làm phải vào tủ lạnh'));
    const W = await p.evaluate(() => JSON.parse(localStorage.getItem('demo-market')).budget);
    assert.equal(W, 1e7 - 120000 - 300000, 'học phí phải trừ ví: ' + W);
  },
  async dailyJobs() {
    const p = await open('room.html?r=mall10&demo&job=zzz');
    const ids = await p.evaluate(() => window.__dbg.jobsToday());
    assert.equal(ids.length, 6, 'mỗi ngày 6 việc');
    await p.evaluate(() => window.__dbg.cash(0));
    await p.evaluate(() => window.__dbg.job('milktea'));
    await p.$eval('#infoB [data-jgo]', e => e.click());
    for (let r = 0; r < 8; r++) { await p.waitForSelector('#infoB [data-jpick]'); await p.evaluate(() => { const want = document.querySelector('#jobBox div[style*="font-size:54px"]').textContent; [...document.querySelectorAll('#infoB [data-jpick]')].find(b => b.dataset.jpick === want).click() }); await p.waitForTimeout(320) }
    await p.waitForFunction(() => document.querySelector('#infoT').textContent.includes('Hết ca'), null, { timeout: 4000 });
    assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('demo-market')).budget), 120000, 'đúng 8/8 phải nhận đủ lương');
    await p.evaluate(() => window.__dbg.job('milktea'));
    assert(!(await p.evaluate(() => document.querySelector('#infoB').innerHTML.includes('data-jgo'))), 'một việc chỉ làm 1 ca/ngày');
  },
  async plus11() {
    const p = await open('room.html?r=living&demo', {}, () => { localStorage.setItem('demo-market', JSON.stringify({ budget: 9e6 })) }, () => window.__plus);
    p.on('dialog', d => d.accept());
    const { ME, PA } = await p.evaluate(() => ({ ME: window.__plus.ME, PA: window.__plus.PA }));
    const ls = k => p.evaluate(k => JSON.parse(localStorage.getItem('demo-' + k) || 'null'), k);
    const bud = async () => (await ls('market')).budget;
    // 1 · Lịch Advent (chỉ chạy trong tháng 12)
    if (new Date().getMonth() === 11) {
      const b0 = await bud(); await p.evaluate(() => window.__plus.advOpen(1)); assert.equal(await bud(), b0 + 50000, 'ô 1 lì xì 50k');
      await p.evaluate(() => window.__plus.advOpen(1)); assert.equal(await bud(), b0 + 50000, 'một ô chỉ mở 1 lần');
      await p.evaluate(() => window.__plus.advOpen(2)); assert((await ls('closet'))[ME].some(x => x.n === 'Tượng Người Tuyết' && /^fig:/.test(x.w)), 'ô 2 tặng tượng');
      assert(!(await p.evaluate(() => window.__plus.advCan(25))), 'không có ô 25');
    }
    // 3 · đổi quà Noel: gói món trong túi, quà của người ấy chưa mở được trước 24/12
    await p.evaluate(([ME, PA, y]) => { localStorage.setItem('demo-closet', JSON.stringify({ [ME]: [{ n: 'Gấu bông', e: '🧸', w: 'toy:bear', at: 1 }] })); localStorage.setItem('demo-xgift-' + y, JSON.stringify({ [PA]: { n: 'Nhẫn bạc', e: '💍', w: 'ring:#ccc', at: 1 } })) }, [ME, PA, new Date().getFullYear()]);
    await p.evaluate(() => window.__plus.xgWrap(0));
    const xg = await ls('xgift-' + new Date().getFullYear());
    assert.equal(xg[ME].n, 'Gấu bông', 'quà đã gói'); assert(!(await ls('closet'))[ME].some(x => x.n === 'Gấu bông'), 'gói rồi thì rời túi đồ');
    await p.evaluate(() => window.__plus.xgOpen());
    const xg2 = await ls('xgift-' + new Date().getFullYear()), d = new Date();
    assert.equal(!!xg2[PA].opened, d.getMonth() === 11 && d.getDate() >= 24, 'quà chỉ mở từ đêm 24/12');
    // 5 · rạp chung: thả cảm xúc hiện trên màn
    await p.evaluate(() => window.__plus.openCinema()); await p.click('[data-cine="😂"]');
    assert((await p.evaluate(() => window.__plus.CINE.fx.length)) > 0, 'cảm xúc phải hiện trên màn phim');
    await p.evaluate(() => document.querySelector('#mInfo').classList.remove('on'));
    // 6 · thử thách gym tuần: đủ 5 buổi mỗi người → huy chương cho cả hai
    await p.evaluate(([ME, PA]) => localStorage.setItem('demo-gym-week', JSON.stringify({ wk: window.__plus.weekKey(), [ME]: 4, [PA]: 5 })), [ME, PA]);
    await p.evaluate(() => window.__plus.gymWeekAdd());
    const gw = await ls('gym-week'), cl = await ls('closet');
    assert(gw.medal && gw[ME] === 5, 'tuần đủ thì nhận huy chương');
    assert(cl[ME].some(x => x.w === 'wall:medal') && cl[PA].some(x => x.w === 'wall:medal'), 'cả hai có huy chương');
    // 7 · nâng cấp nhà: mua sân vườn bằng ví
    const b1 = await bud(); await p.evaluate(() => { localStorage.setItem('demo-house-up', '{}'); window.nav0 = 1 });
    await p.evaluate(() => window.__plus.houseBuy('garden'));
    assert.equal(await bud(), b1 - 3000000, 'trừ 3 triệu'); assert((await ls('house-up')).garden, 'đã mở sân vườn');
    await p.waitForURL(/r=garden/, { timeout: 5000 });
    await p.waitForFunction(() => window.__plus, null, { timeout: 15000 });
    // 11 · heo đất
    await p.evaluate(() => localStorage.setItem('demo-piggy', JSON.stringify({ goals: [{ id: 'g1', n: 'Mua sofa', e: '🛋️', target: 300000, saved: 0, log: [] }] })));
    const b2 = await bud(); await p.evaluate(() => window.__plus.heoAct('heoadd', 'g1', 200000)); await p.evaluate(() => window.__plus.heoAct('heoadd', 'g1', 200000));
    assert.equal((await ls('piggy')).goals[0].saved, 300000, 'góp không vượt mục tiêu'); assert.equal(await bud(), b2 - 300000, 'tiền góp trừ từ ví');
    await p.evaluate(() => window.__plus.heoAct('heobreak', 'g1')); assert.equal(await bud(), b2, 'đập heo trả tiền về ví'); assert((await ls('piggy')).goals[0].used, 'heo đã đập');
    // 9 · kỷ niệm có ảnh
    await p.evaluate(() => window.__plus.kyAdd('🧪', 'thử'));
    const ky = await p.evaluate(ME => JSON.parse(localStorage.getItem('ky-' + ME)), ME);
    assert(ky[0].t === 'thử' && ky.some(k => /^data:image\/jpeg/.test(k.img)), 'kỷ niệm phải có ảnh chụp phòng');
    // 8 · thú cưng từ phòng ngủ chạy sang phòng khác
    await p.evaluate(() => { const r = JSON.parse(localStorage.getItem('demo-room') || 'null') || {}; r.pet = { k: 'cat', n: 'Mochi', fed: Date.now(), love: 0 }; if (!r.items) delete r.items; localStorage.setItem('demo-room', JSON.stringify(r)) });
    const q = p; await p.goto(BASE + 'room.html?r=kitchen&demo'); await p.waitForFunction(() => window.__plus, null, { timeout: 15000 });
    await q.waitForTimeout(500);
    assert.equal(await q.evaluate(() => window.__room.R.pet && window.__room.R.pet.visit && window.__room.R.pet.n), 'Mochi', 'bé phải theo sang bếp');
    // 10 · thăng chức
    assert.deepEqual(await q.evaluate(() => [1, 2, 3, 6, 12].map(window.__plus.jobLvl)), [1, 1, 2, 3, 5]);
    // 2 · app điện thoại mới mở không lỗi
    for (const [a, t] of [['xmas', 'Đổi quà Noel'], ['heo', 'Heo đất'], ['house', 'Sân vườn'], ['fit', 'Thử thách'], ['ky', 'Kỷ niệm']]) assert((await q.evaluate(a => window.__plus.phone(a), a)).includes(t), 'app ' + a + ' phải hiện ' + t);
  },
  async tetPianoPet() {
    const p = await open('room.html?r=kitchen&demo&season=tet', {}, () => { localStorage.setItem('demo-market', JSON.stringify({ budget: 1e6 })) }, () => window.__plus3);
    const { ME, PA } = await p.evaluate(() => ({ ME: window.__plus.ME, PA: window.__plus.PA }));
    const bud = () => p.evaluate(() => JSON.parse(localStorage.getItem('demo-market')).budget);
    // hái lộc 1 lần/ngày
    const b0 = await bud(); await p.evaluate(() => window.__plus3.haiLoc()); const b1 = await bud();
    assert(b1 > b0, 'hái lộc phải có tiền'); await p.evaluate(() => window.__plus3.haiLoc()); assert.equal(await bud(), b1, 'mỗi ngày hái 1 lần');
    // lì xì: gửi 1 lần/năm, mở bao của người ấy vào ví
    await p.evaluate(() => window.__plus3.lixiSend(1)); await p.evaluate(() => window.__plus3.lixiSend(2));
    const y = await p.evaluate(() => { const d = new Date(); return d.getMonth() < 6 ? d.getFullYear() : d.getFullYear() + 1 });
    const L = await p.evaluate(y => JSON.parse(localStorage.getItem('demo-lixi-' + y)), y);
    assert(/Tiền vô/.test(L[ME].wish), 'giữ lời chúc gửi đầu tiên');
    await p.evaluate(([y, PA]) => { const L = JSON.parse(localStorage.getItem('demo-lixi-' + y)); L[PA] = { wish: 'Chúc', at: 1 }; localStorage.setItem('demo-lixi-' + y, JSON.stringify(L)) }, [y, PA]);
    const b2 = await bud(); await p.evaluate(() => window.__plus3.lixiOpen());
    const amt = await p.evaluate(([y, PA]) => JSON.parse(localStorage.getItem('demo-lixi-' + y))[PA].amt, [y, PA]);
    assert(amt >= 100000 && (await bud()) === b2 + amt, 'lì xì vào ví chung');
    // gói bánh chưng → bánh lên bàn ăn
    await p.evaluate(() => window.__plus3.openBanhChung());
    for (let i = 0; i < 40; i++) { if (!(await p.$('#bchBox [data-bch]'))) break; await p.$eval('#bchBox [data-bch]', e => e.click()); await p.waitForTimeout(20) }
    await p.waitForFunction(() => (JSON.parse(localStorage.getItem('demo-pantry') || '{}').dishes || []).some(d => d.n === 'Bánh chưng'), null, { timeout: 4000 }).catch(() => assert.fail('bánh chưng phải lên bàn ăn'));
    // pháo hoa chỉ ở ban công / sân vườn
    await p.evaluate(() => window.__plus3.fireworks()); await p.waitForTimeout(300);
    assert.equal(await p.evaluate(() => window.__plus3.FW.length), 0, 'bếp không bắn pháo hoa');
    await p.goto(BASE + 'room.html?r=balcony&demo&season=tet'); await p.waitForFunction(() => window.__plus3, null, { timeout: 15000 });
    await p.evaluate(() => window.__plus3.fireworks()); await p.waitForTimeout(300);
    assert((await p.evaluate(() => window.__plus3.FW.length)) > 0, 'ban công bắn được pháo hoa');
    // đàn piano
    await p.evaluate(() => window.__plus3.openPiano());
    assert.equal(await p.evaluate(() => document.querySelectorAll('#pianoBox [data-pk]').length), 18, '10 phím trắng + 7 phím đen + nút bài mẫu');
    await p.dispatchEvent('#pianoBox [data-pk="262"]', 'pointerdown');
    // thú cưng lớn dần
    assert.deepEqual(await p.evaluate(() => [window.__plus3.petStage({ since: Date.now(), love: 0 }), window.__plus3.petStage({ since: Date.now() - 4 * 864e5, love: 0 }), window.__plus3.petStage({ since: Date.now() - 20 * 864e5, love: 0 })]), [0, 1, 2]);
  },
  async suggestions6() {
    // robot dọn nhà, bằng lái ở gara, kệ tượng, tập gym x2
    const id = 'me-demo';
    const l = await open('room.html?r=living&demo', {}, () => { localStorage.setItem('robot-me-demo', '1'); localStorage.setItem('license-me-demo', JSON.stringify({ score: 90, at: Date.now() })); localStorage.setItem('figs-me-demo', JSON.stringify(['🐰', '🦊'])) });
    assert((await l.evaluate(() => window.__dbg.roles())).includes('robot'), 'robot đã mua phải chạy ở phòng khách');
    await l.goto(BASE + 'room.html?r=garage&demo'); await l.waitForFunction(() => window.__room); await l.waitForTimeout(600);
    assert((await l.evaluate(() => window.__dbg.walls())).includes('license'), 'bằng lái phải treo ở gara');
    await l.goto(BASE + 'room.html?demo'); await l.waitForFunction(() => window.__room); await l.waitForTimeout(600);
    assert((await l.evaluate(() => window.__dbg.items())).includes('figshelf'), 'kệ tượng phải có ở phòng ngủ');
    await l.goto(BASE + 'room.html?r=gym&demo'); await l.waitForFunction(() => window.__room); await l.waitForTimeout(600);
    await l.evaluate(() => window.__dbg.invite()); await l.waitForTimeout(300);
    await l.evaluate(() => window.__dbg.workout('yoga')); await l.waitForTimeout(3300);
    const g = await l.evaluate(id => JSON.parse(localStorage.getItem('demo-gym-' + id) || '{}'), id);
    assert.equal(g.xp, 100, 'tập cùng nhau phải x2 điểm: ' + JSON.stringify(g)); assert.equal(g.kcal, 50);
    // xu đường đua vào ví
    const r = await open('arcade.html?g=runner&demo', {}, () => localStorage.setItem('demo-market', JSON.stringify({ budget: 1000 })), () => window.__arcade && window.__arcade.game);
    await r.evaluate(() => { const G = window.__arcade.game; G.clear(); for (let k = 0; k < 4; k++) G.put({ t: 'coin', lane: 1, z: 80 + k * 40 }); G.put({ t: 'truck', lane: 1, z: 400 }); for (let i = 0; i < 80 && !G.state().over; i++) G.step(20) });
    await r.waitForFunction(() => document.querySelector('#rRetry'), null, { timeout: 3000 });
    assert.equal(await r.evaluate(() => JSON.parse(localStorage.getItem('demo-market')).budget), 1000 + 4 * 500, 'xu phải đổi ra ví chung');
  },
  async gymWorkout() {
    const p = await open('room.html?r=gym&demo');
    const it = await p.evaluate(() => window.__dbg.items());
    for (const k of ['treadmill', 'dumbbell', 'benchpress', 'punchbag', 'gymbike', 'yogamat']) assert(it.includes(k), 'gym thiếu ' + k);
    assert.deepEqual(await p.evaluate(() => window.__dbg.roles()), ['coach', 'gymrat']);
    await p.evaluate(() => window.__dbg.workout('run')); await p.waitForTimeout(3300);
    const g = await p.evaluate(id => JSON.parse(localStorage.getItem('demo-gym-' + id) || '{}'), await p.evaluate(() => window.__dbg.id()));
    assert(g.xp === 120 && g.kcal === 120 && g.streak === 1, 'tập xong chưa lưu: ' + JSON.stringify(g));
    assert((await p.evaluate(() => document.querySelector('#toast').innerText)).includes('kcal'), 'thiếu toast kcal');
  },
  async arcadeDrive() {
    const p = await open('arcade.html?g=drive&demo', {}, undefined, () => window.__arcade && window.__arcade.game);
    const r = await p.evaluate(() => { const G = window.__arcade.game; G.ctl.gas = true; for (let i = 0; i < 20; i++) G.step(40); const a = G.state(); return { v: a.v, score: a.score } });
    assert(r.v > 0 && r.score === 95, 'đạp ga khi chưa thắt dây phải -5 và xe chạy: ' + JSON.stringify(r));
    const r2 = await p.evaluate(() => { const G = window.__arcade.game; G.ctl.gas = false; G.set({ y: 3560, v: 120 }); for (let i = 0; i < 60; i++) G.step(40); return G.state() });
    assert(r2.walkDone && r2.score === 90, 'không dừng trước vạch người đi bộ phải -5: ' + r2.score);
    const r3 = await p.evaluate(() => { const G = window.__arcade.game; G.ctl.gas = false; G.set({ x: 20, v: 0 }); G.ctl.gas = true; for (let i = 0; i < 10; i++) G.step(40); return G.state() });
    assert(r3.x === 20 || r3.score < 90, 'xe ngoài đường không được chạy bình thường');
    await p.evaluate(() => window.__arcade.api.exit()); await p.waitForTimeout(200);
    assert.equal(await p.evaluate(() => window.__arcade.game), null, 'thoát phải dọn game');
  },
  async arcadeRunner() {
    const p = await open('arcade.html?g=runner&demo', {}, undefined, () => window.__arcade && window.__arcade.game);
    const r = await p.evaluate(() => { const G = window.__arcade.game; G.clear(); for (let k = 0; k < 3; k++) G.put({ t: 'coin', lane: 1, z: 100 + k * 40 }); G.put({ t: 'truck', lane: 1, z: 600 }); for (let i = 0; i < 40; i++) G.step(20); const a = G.state(); G.act('right'); for (let i = 0; i < 100; i++) G.step(20); const b = G.state(); G.put({ t: 'truck', lane: 2, z: 200 }); for (let i = 0; i < 60 && !G.state().over; i++) G.step(20); return [a, b, G.state()] });
    assert.equal(r[0].coins, 3, 'nhặt xu'); assert(!r[1].over && r[1].lane === 2, 'đổi làn né xe tải'); assert(r[2].over && r[2].crash === 'truck', 'đâm xe tải phải hết lượt');
    await p.waitForFunction(() => document.querySelector('#rRetry'), null, { timeout: 3000 });
    assert(await p.evaluate(() => window.__arcade.api.best('runner')) > 0, 'chưa lưu kỷ lục');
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
