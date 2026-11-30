# Showroom ô tô (Tầng 7 TTTM) + màn hình loading xe chạy

## Mục đích
Chủ app muốn một tiệm xe ô tô showroom "như các store khác", và mỗi lần đổi phòng có màn hình loading với chiếc xe chạy ngang.

## Mục tiêu
- Thêm `mall7` · Tầng 7 · Showroom ô tô vào TTTM, theo đúng khung `mall6` (quầy, thang máy, thanh toán bằng ví, khách ảo, tab tầng).
- Quầy theo hãng: xe phổ thông, xe sang, xe thể thao, xe điện, xe máy & phân khối lớn, phụ kiện.
- Xe mua xong vào kho đồ như điện thoại.
- Mục "🗺️ Đi đâu" trong điện thoại có đường vào showroom.
- `nav()` (`room.html:1489`) hiện màn hình loading: xe chạy ngang đường, đèn pha, tiếng động cơ tự tổng hợp, khoảng 1,2 giây. Áp dụng cho mọi lần đổi phòng. Xe là xe người dùng đang sở hữu, chưa có thì xe mặc định.

## Không làm
- Không có xe chạy thật trong phòng, không lái xe. Xe trưng bày nằm trên bục.
- Không dùng ảnh hay âm thanh ngoài; xe vẽ bằng SVG/CSS, âm thanh tổng hợp.
- Không nhắc hãng/mẫu xe có bản quyền theo cách tái tạo logo: dùng tên hãng hư cấu.

## Tránh (coi là thất bại)
- Loading làm đổi phòng chậm thấy rõ, hoặc làm mất thao tác (nav vẫn phải lưu vị trí trước khi chuyển).
- Phá các tầng hiện có hoặc dữ liệu `market` đã lưu.

## Ràng buộc
HTML/JS thuần, không build. Tăng `CACHE` trong `sw.js`. Dữ liệu cửa hàng ở `market.js` (`MD`), thêm `mall7` vào `FLOORS`, `COUNTERS`, `floorOf`, `defMarket`, bản đồ điện thoại. Phiên bản `mv` của `mall7` cần để dữ liệu cũ không bị ghi đè.

## Các cách đã cân nhắc
- **A. Tầng 7 TTTM (chọn):** dùng lại khung `mall6`, ít code mới, ít lỗi.
- **B. Phòng riêng:** đẹp hơn nhưng phải làm lại bản đồ, thang máy, thanh toán, khách ảo; ít hàng hơn.

## Giao cho người xây
Số lượng và tên xe, giá, màu sàn/tường, bố cục quầy, hình xe SVG, thời lượng chính xác của loading (mục tiêu ~1,2 s, bỏ qua được khi DEMO), kiểm tra bằng Playwright ở `?demo`.
