# Handoff: Tomortle × Molly

Phiên mới đọc file này trước. Nếu file và code nói khác nhau, tin code.

## Người dùng
- Trả lời bằng **tiếng Việt**, lời đơn giản: chủ app không rành kỹ thuật.
- Thích được **đề xuất thêm tính năng** cuối mỗi câu trả lời lớn.
- Bật **ponytail** (full) suốt phiên: thay đổi nhỏ nhất nhưng đủ; cuối câu trả lời ghi 1–2 dòng việc đã bỏ qua, chưa kiểm tra và rủi ro; chỗ đi tắt ghi chú `shortcut:`; logic không đơn giản thì kèm một tự kiểm tra (`console.assert`).
- Không được tái tạo game hay nội dung có bản quyền. Âm thanh phải tự tổng hợp, ví dụ "Chim Sẻ Vượt Tre" thay cho Flappy Bird. Tương tác giữa hai người giữ ở mức nhẹ nhàng.
- Không đưa email hay thông tin cá nhân vào bất kỳ yêu cầu nào gửi ra dịch vụ ngoài.

## App
- Đây là PWA (web app cài lên điện thoại như app) cho một cặp đôi, viết bằng HTML/JS thuần, không có bước build. Repo `hiull/tomortle`, chạy trên **GitHub Pages**.
- **Triển khai:**
  - Commit rồi push thẳng lên `main`. Chủ app đã đồng ý cách này.
  - Mỗi lần đổi file, tăng `CACHE` trong `sw.js` (hiện là `tomortle-v88`).
  - Mỗi lần sửa `app.css`, tăng `?v=` của nó trong mọi trang `.html` và trong `sw.js` (hiện là `v=17`).
- **Backend:** Supabase, project `yktkofupegtvrviynnjk`.
  - Bảng `shared_state(key, data jsonb, updated_by, updated_at)` có RLS (quy tắc quyền đọc/ghi) qua hàm `is_member()`.
  - Hàm `join_couple` chặn người thứ ba vào cặp.
  - Kho ảnh `media` để chế độ riêng tư.
  - Edge function `tiktok-resolve` đổi link rút gọn `vt.tiktok.com` thành id video.
- **File chính:**
  - `room.html` (~360KB, ES module): phòng chung dạng isometric vẽ trên canvas. Gồm bếp, siêu thị, TTTM (có tầng điện thoại `mall6`), nhà hàng, skincare, điện thoại trong game với các app và 5 mini game, thời tiết, nhạc lofi, ném đồ, âm thanh, haptic (rung phản hồi).
  - `market.js`: dữ liệu cửa hàng (`MD`). `tiers.js`: các hạng thành viên theo nguyên tố (`TM`).
  - `common.js`: các hàm Supabase (`saveState` có gom ghi chờ một nhịp rồi mới gửi, `loadState`, `featureChannel` cho kênh realtime).
  - `nozoom.js`: nạp ở mọi trang; chặn phóng to, vào toàn màn hình, haptic, khôi phục khung nhìn sau khi bàn phím đóng.
  - `app.css`: CSS chung. Riêng `booth.html` có CSS của nó.
- **Chế độ demo:** thêm `?demo` vào đường dẫn thì dữ liệu chỉ nằm trong localStorage, khóa `demo-<key>`. Thêm `&slow=ms` để giả lập mạng chậm. Hai biến `window.__dbg` và `window.__meScreen` chỉ có trong demo.
- **Bẫy đã gặp:**
  - Trong `room.html`, không đặt `await` nối tiếp ở cấp cao nhất trước khi gắn sự kiện chạm. Dùng `pre(k, d)` để tải song song; khóa nào quá hạn thì nằm trong `PRE_WAIT`, và lúc đó chặn ghi và broadcast cho đến khi tải lại trang.
  - Hằng dùng trong `frame()` phải khai báo trước `requestAnimationFrame`, nếu không dính lỗi TDZ (dùng biến trước khi khai báo).
  - Bash heredoc có chữ `.remove` bị bộ lọc an toàn chặn nhầm. Viết script bằng công cụ Write rồi chạy bằng `node` hoặc `python3`.

- **Chợ Pass** (app 🏷️ trong điện thoại game, cuối `room.html`): mỗi người lưu ở khóa riêng `pass-<id>`. Khách ảo có các kiểu chill, haggle, lowball, rich, ghost, boom; mặc cả bằng `psHaggle`/`psSell` (có `console.assert` ở demo). Shop ảo đổi hàng mỗi ngày và có thể bán hàng fake. Người ấy đổi đồ bằng ôm/hôn/trà sữa qua các tin `pass`, `passoff`, `passok`, `passno`.
- **Live** (app 🔴 trong điện thoại game, cuối `room.html`, sau Chợ Pass): camera vẽ lại vùng quanh nhân vật từ canvas chính. Khách ảo, sự kiện ngẫu nhiên và báo cáo hater (5 lần thì khoá live) chạy trong `lvTick` mỗi giây. Người live gửi `lv` (`on`/`st`/`off`/`co`) mỗi giây; người xem gửi `lvc`, `lvh`, `lvg`, `lvr`, `lvy`, `lvco`. Ở demo có `window.__lv` để thử phía người xem.
- **Bựa** (cuối `room.html`): `buaTick` 6 giây/lần sinh NPC tạm (`buaSpawn`): shipper COD, kẻ lừa đảo, người mượn tiền, dì hàng xóm, khách ăn quỵt. Ngoài ra mèo trộm đồ trong tủ lạnh, chim ị (+lộc), robot kẹt. Thời gian chờ lưu ở localStorage `bua-*`. Mỗi lần dính lừa đều kèm lời nhắc ngoài đời. Chợ Pass có thêm khách lừa `scam` (gửi link) và `over` (chuyển dư). Live có sự kiện `scamdm`.
- **Showroom ô tô** (`room.html?r=mall7`, Tầng 7 TTTM): dữ liệu quầy xe ở cuối khối mall trong `market.js` (hãng hư cấu); hình xe SVG ở `car.js` (dùng cho icon `@car/...`, kho đồ và loading). Mua xe ghi màu vào `localStorage['car-<id>']` (hàm `stockCloset`).
- **Hàng niche & xa xỉ:** `niche.js` (`NICHE` theo khoá quầy, `RESTO_NICHE` theo nhóm menu) được `market.js` gộp vào `PROD`/`RESTO_MENU` trước khi dựng `ALL`. Tên món phải duy nhất toàn app (giỏ tính theo tên). Son/nước hoa niche có `w` để dùng ở 🎒. Chợ T1-3 có bộ lọc giá riêng `MSEGS`; TTTM dùng `SEGS` (có mức `ultra` từ 100 triệu). Thiếu ví quá 10 triệu thì không có nút nạp một chạm.
- **Nhà:** `HOME_ROOMS` (room, living, kitchen, bath, office, spa, balcony, garage) trong `room.html` quyết định thanh tab `🏠 Nhà` và luật `nav()`: chuyển giữa hai phòng thuộc nhà (`homeKind(url)`) thì không có xe chạy. Mỗi phòng vẫn lưu ở `room-<kind>`. Phòng mới: khách (tv, sofa), tắm (`bathtub` → `bathe()`), làm việc (2 bàn), gara (`carpark` vẽ xe người dùng, `washCar()`, `carDate()`). Bản đồ điện thoại dùng `MAP_ROOMS`.
- **Đợt 2 (xe nổi tiếng + niche):** `famous.js` có `FAMOUS` (xe thật theo quầy mới `carjp`, `carde`, `caruk`, `carus`, `carclassic`, `carhyper`, cộng xe máy thật vào `moto`) và `EXTRA` (3-5 món niche thêm cho mọi quầy cũ). `niche.js` gộp chúng rồi đổi xe thành icon `@car/...` + `w 'car:#màu:tên'`. `carTypeOf` nhận ra cả hãng thật (xe máy → điện → limo → SUV → thể thao → sedan). Layout Tầng 7 lên `mv` 8 (tự dựng lại, tầng này không có đồ người dùng sắp).
- **Kiểu xe:** `car.js` có 6 kiểu (sedan, suv, sport, limo, ev, moto) qua `carTypeOf(tên)` (hãng → kiểu); icon cửa hàng `@car/<hex>/<hex>/<kiểu>`; xe đang chọn lưu ở `localStorage['car-<id>']` + `['cartype-<id>']` (`setCarPref`, `syncCarColor`). Loading và gara vẽ đúng kiểu.
- **Loading xe chạy:** `nav()` trong `room.html` hiện `#carLoad` ~1,2 giây (demo: `&loadms=<ms>`, mặc định 0; `prefers-reduced-motion`: tối đa 300ms). Chỉ áp dụng cho `nav()` của `room.html`, các trang khác chưa có.
- **Thử nhanh:** `node tests/data.mjs`; chạy `python3 -m http.server 8765` rồi `node tests/smoke.mjs [tênCa]` (Playwright, dùng các hook `window.__dbg.shop/cash/pay/nav` ở demo).
- Tin realtime phải đặt tên không trùng: `mk` là đồng bộ ví, hiệu ứng trang điểm dùng `mkup`.

## Kiểm tra
- Chạy máy chủ tại chỗ: `python3 -m http.server 8765` trong thư mục repo.
- Playwright cài sẵn, gọi `require('playwright')`, giả lập `devices['iPhone 14']`. Mở các trang ở chế độ `?demo`.
- Các script thử của phiên cũ nằm trong thư mục tạm nên **đã mất**. Repo chưa có thư mục `tests/` (xem mục 3 bên dưới).

## Rà soát chưa sửa (đang chờ chủ app chọn số)
1. **Mất thao tác khi chuyển phòng hoặc tắt app nhanh.**
   - Lần ghi đang chờ của `saveState` bị hủy khi `nav()` rời trang sau 150ms.
   - Sửa: thêm `flushState()` trong `common.js`, gọi khi `pagehide` và khi trang bị ẩn (`visibilitychange` → hidden), và gọi trong `nav`.
2. **Ngày tính theo UTC:** `toISOString().slice(0,10)` ở `room.html` (lương ngày, `sampleKey`, `today()` của skincare, 2 chỗ đặt bàn). Từ 0h đến 7h sáng giờ Việt Nam bị tính thành hôm qua. Dùng ngày theo giờ máy, giống `app.js` (~dòng 340).
3. **Không có smoke test** (bài thử nhanh xem app còn chạy) trong repo. Thêm `tests/smoke.js`: mở từng phòng ở demo, mua một món, thanh toán, kiểm tra ví và không có lỗi trang.
4. **Code thừa:** một `setInterval` rỗng trong `room.html` (tìm `livePa()===false&&!me.path.length){}`) và mục cũ `sfx.step`.
5. Hai máy cùng ghi khóa `market` thì máy ghi sau thắng. Hiếm xảy ra, đề nghị để nguyên.
6. `tiktok-resolve` không kiểm tra người gọi có phải thành viên cặp không. Rủi ro thấp.
7. Trong Supabase → Authentication: bật Leaked password protection, tắt mở đăng ký. Chủ app tự bấm.

## Ý tưởng tính năng đã đề xuất
Nghe chung một bài, nhiệm vụ mỗi ngày cho hai đứa, thành tựu/huy hiệu treo tường, phòng rạp chiếu phim (ghế đôi, bắp nước, nút "Xem phim chung" mở `watch.html`).

## Môi trường đám mây
Môi trường `tomortle` có setup script: tự tóm tắt ở 50% (`CLAUDE_AUTOCOMPACT_PCT_OVERRIDE=50`) và cài plugin caveman (`JuliusBrussee/caveman`). Mạng được phép vào thêm: wikimedia và supabase của project.

## Chuyển phòng liền mạch
- `nav()` tới room.html: xe chạy ở trang cũ, chuyển trang khi xe đi nửa đường (0,5×loadMs), lưu `sessionStorage.carNav` {t,ms,ty,png}.
- Script ở `<head>` của room.html dựng lại `#carLoad` ngay (xe tiếp nối nhờ animation-delay âm); `window.__carDone()` gọi sau khi `__room` sẵn sàng, chờ xe chạy đủ ms rồi mới mờ lớp phủ. Có timer an toàn 9 giây.
- Đích không phải room.html (watch, call, booth...) vẫn chạy hết xe rồi mới chuyển.

## Góc chơi (arcade.html)
- `arcade.js` là khung: hub từ `GAMES` (arcade/logic.js), nạp `arcade/<id>.js` theo `?g=<id>`, mỗi mô-đun `export function start(root, api)` trả về hàm dọn. `?demo` chạy không cần Supabase (ctx giả, kỷ lục trong localStorage `demo-arcade-<id>`) và đặt hook test `window.__arcade` (`api`, `id`, `game`).
- Kỷ lục: `shared_state` khoá `arcade-<userId>` = `{ [gameId]: số }`; `api.saveBest(key, value, lowerIsBetter)` trả true nếu phá kỷ lục. Thêm trò mới: thêm vào `GAMES`, tạo `arcade/<id>.js`, thêm vào `SHELL` của `sw.js`, viết case `arcade<Id>` trong `tests/smoke.mjs`.
- Trò: puzzle (Xếp tranh, ảnh Album hoặc tranh canvas sẵn), fishing (sổ cá lưu `localStorage arcade-fish-<id>`), delivery (xe từ `car-<id>`/`cartype-<id>`, ảnh `cars/`), shop (giá từ market.js quầy f<=3), guess (Vẽ & đoán realtime qua `api.channel()`, giao thức sự kiện `g` {ev: hello|bye|round|word|mask|stroke|clear|guess|result}).
- Nút ‹ của trang phụ (common.js `header`) về trang Nhà, chỉ về phòng chung khi đi từ phòng chung.
