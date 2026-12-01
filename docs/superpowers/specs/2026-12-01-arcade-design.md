# Góc chơi (arcade) — thiết kế

## Ý định
Hai người muốn thêm minigame vào app ngoài (không đặt trong điện thoại ở phòng chung). Chọn 5 trò: Vẽ & đoán, Xếp tranh, Giao hàng, Câu cá, Siêu thị. Trước khi thêm, dọn lại trang chủ vì mục "Làm cùng nhau" đã 10 ô lẫn lộn và game bị tách ở nhiều nơi.

## Mục tiêu / không-mục tiêu
- Mục tiêu: một chỗ duy nhất để tìm mọi trò; 5 trò chơi được, đẹp trên điện thoại, có kỷ lục của cả hai người; Giao hàng dùng xe đã mua, Siêu thị dùng giá hàng thật của game.
- Không làm: xu/thưởng tiền/kinh tế game; chuyển 5 trò trong điện thoại phòng chung; bảng xếp hạng ngoài hai người; âm thanh phức tạp.
- Phản mục tiêu: làm hỏng link cũ (games.html, draw.html, link mời đang chia sẻ).

## Cách làm đã chọn (A)
Một trang hub `arcade.html`, mỗi trò là một mô-đun riêng `arcade/<id>.js` nạp khi mở (`?g=<id>`). Đã loại: B (mỗi trò một trang + 5 ô trang chủ, lặp code khung), C (nhét tab vào games.html, 8 tab một file dài).

## Dọn trang chủ
- Mục "Làm cùng nhau": bỏ 2 ô "Game đôi" và "Vẽ cùng nhau", thêm 1 ô "🎮 Góc chơi"; gộp "Ngủ cùng" vào "Gọi video" (2 ô cùng trỏ call.html) → còn 8 ô.
- Hub chia nhóm **Chơi cùng nhau**: Caro, Hiểu nhau, Thẻ bài (mở games.html?t=…), Vẽ cùng nhau (draw.html), Vẽ & đoán (mới). **Chơi một mình**: Xếp tranh, Giao hàng, Câu cá, Siêu thị. Mỗi thẻ hiện kỷ lục của hai người.
- games.html, draw.html giữ nguyên chức năng và link.

## Khung chung
- `arcade/<id>.js` export `start(root, api)`; `api` = { ctx, me, partner, best(game), saveBest(game, value, higherIsBetter), toast, exit }. Kỷ lục lưu theo người bằng `loadState/saveState` (khoá 'arcade'), thông báo khi phá kỷ lục người kia (như trò điện thoại).
- Logic thuần (bảng cá, tính tiền thối, xáo mảnh ghép giải được, từ vựng) tách vào `arcade/logic.js` để test bằng node; phần vẽ/DOM test bằng Playwright.
- Cache service worker thêm file mới, tăng CACHE.

## Năm trò (luật đề xuất, chỉnh được)
1. **Vẽ & đoán** (2 người, realtime qua `featureChannel(ctx,'guess')`): người vẽ chọn 1 trong 3 từ (~150 từ tiếng Việt: con vật, đồ ăn, đồ vật, hành động), vẽ trên canvas, nét gửi sang máy kia; người đoán gõ đáp án, có gợi ý số chữ và lộ dần chữ cái; 90 giây/lượt, đổi vai mỗi lượt; đoán đúng → cả hai được điểm (đoán nhanh nhiều điểm hơn). Kỷ lục = chuỗi lượt đoán đúng liên tiếp tốt nhất. Mời qua `invite`.
2. **Xếp tranh** (1 người): ảnh từ Album chung hoặc tranh có sẵn (nếu album trống); lưới 3×3, 4×4, 5×5; chạm 2 mảnh để đổi chỗ; đếm lượt và thời gian; kỷ lục = thời gian nhanh nhất theo cỡ lưới.
3. **Giao hàng** (1 người): runner 3 làn, vuốt/chạm trái-phải, xe lấy từ xe đang chọn (`car-<id>`, `cartype-<id>`, `carPngUrl`; mặc định sedan đỏ); nhặt gói hàng, né nón/mèo/xe khác, giao đến nhà ở mỗi mốc quãng đường; 3 mạng, tốc độ tăng dần; kỷ lục = số đơn giao được.
4. **Câu cá** (1 người): chạm thả câu, chờ phao động, chạm đúng lúc để cắn câu rồi giữ để kéo thanh vào vùng xanh; ~14 loài theo độ hiếm (cá rô, chép, koi, cá vàng, cá nóc, cá heo, rùa… cả ủng cũ); "Sổ cá" lưu loài đã câu; kỷ lục = số loài đã sưu tầm, kèm cá hiếm nhất.
5. **Siêu thị** (1 người): ca làm 10 khách; mỗi khách có giỏ hàng (món và giá lấy từ market.js, chỉ quầy rẻ của siêu thị), đưa một tờ tiền; người chơi chọn các tờ tiền để trả đúng tiền thối trước khi khách hết kiên nhẫn; sai/chậm mất tim (3 tim); kỷ lục = số khách phục vụ đúng.

## Việc để người làm quyết (đánh dấu là lựa chọn của tôi)
Màu và hình cụ thể, độ khó/tốc độ, danh sách từ/cá chi tiết, thứ tự các thẻ trong hub, kích thước canvas.
