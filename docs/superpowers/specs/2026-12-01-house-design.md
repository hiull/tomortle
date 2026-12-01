# Nhà (thanh tab phòng) + 4 phòng mới

## Mục đích
Chủ app muốn gom phòng ngủ, bếp, ban công, skincare thành "một ngôi nhà" có thanh tab như TTTM, và thêm các phòng khác với chức năng riêng như nhà thật. Đi lại giữa các phòng trong nhà **không** hiện xe chạy.

## Mục tiêu
- Thanh tab "🏠 Nhà" ở đầu mọi phòng trong nhà, cùng kiểu `ftabs` của TTTM. Tab: Phòng ngủ, Phòng khách, Bếp, Phòng tắm, Phòng làm việc, Skincare, Ban công, Gara.
- 4 phòng mới (lựa chọn của mình, chủ app chưa chốt từng phòng):
  - 🛋️ Phòng khách (`living`): sofa đôi, TV mở `watch.html` ("Xem phim chung").
  - 🛁 Phòng tắm (`bath`): bồn tắm bong bóng, tắm xong có hiệu ứng thơm tho giống 🎒 (`freshT`).
  - 📚 Phòng làm việc (`office`): bàn học đôi mở `study.html`, góc nhạc lofi.
  - 🚗 Gara (`garage`): hiện chiếc xe đang chọn (`car-<id>`), rửa xe, "đi hẹn hò" (hiệu ứng + toast).
- Chuyển giữa hai phòng đều thuộc nhà: không loading xe, chuyển ngay (vẫn lưu vị trí). Đi ra ngoài (siêu thị, TTTM, nhà hàng) hoặc vào nhà từ ngoài: giữ loading xe như hiện nay.
- Cửa trên tường và mục "🗺️ Đi đâu" có đường vào các phòng mới.

## Không làm
- Không gộp cả nhà vào một khung vẽ, không viết lại lõi `room.html`.
- Không đổi dữ liệu đã lưu của phòng ngủ, bếp, ban công, skincare.
- Không thêm cơ chế mua bán trong nhà.

## Tránh (coi là thất bại)
- Mất đồ đạc hoặc vị trí đã lưu của phòng cũ.
- Tab hiện ở phòng không thuộc nhà (siêu thị, TTTM, nhà hàng).
- Chuyển phòng trong nhà vẫn chờ 1,2 giây.

## Ràng buộc
HTML/JS thuần, không build. Mỗi phòng mới là một `KIND` mới với khoá lưu `room-<kind>` (như `RK`). Tăng `CACHE` trong `sw.js`. Âm thanh tự tổng hợp. Tên món/đồ phải theo quy ước hiện có. Bài thử Playwright trong `tests/smoke.mjs`.

## Các cách đã cân nhắc
- **A. Thanh tab ở đầu mọi phòng, mỗi phòng vẫn là trang riêng (chọn, chủ app đã chọn):** an toàn, nhất quán với TTTM.
- B. Một khung vẽ cho cả nhà: mượt hơn, rủi ro cao.
- C. Dùng hệ thống tầng TTTM: gắn với giỏ hàng, sai mục đích.

## Giao cho người xây
Bố cục đồ đạc từng phòng, màu tường/sàn, các món đồ mới cần vẽ (sofa, bồn tắm, bàn học, giá xe…), câu thoại mèo/NPC, chi tiết hiệu ứng, cách `nav()` nhận biết hai phòng cùng nhà (đề xuất: đọc tham số `r` của URL đích).
