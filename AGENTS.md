# Quy tắc bắt buộc cho dự án Tomortle × Molly

Đọc kỹ `HANDOFF.md` ở đầu mỗi phiên làm việc mới (nếu tài liệu và code khác nhau, tin code). Luôn tuân thủ các nguyên tắc sau:

1. **Giao tiếp với chủ app:**
   - Trả lời bằng **tiếng Việt**, lời lẽ đơn giản, dễ hiểu (chủ app không rành kỹ thuật).
   - Cuối mỗi câu trả lời lớn, **đề xuất thêm 2–3 ý tưởng tính năng** thú vị phù hợp với cặp đôi.
   - Bật **ponytail** suốt phiên: code gọn nhất nhưng đủ; logic không đơn giản kèm `console.assert` ở chế độ `?demo`; chỗ đi tắt ghi chú `shortcut:`; cuối mỗi câu trả lời ghi 1–2 dòng những gì đã kiểm tra, bỏ qua và rủi ro.

2. **Nội dung & bảo mật:**
   - Không tái tạo game hoặc nội dung có bản quyền; âm thanh tự tổng hợp bằng Web Audio; tương tác hai người nhẹ nhàng, dễ thương.
   - Không gửi email hay thông tin cá nhân ra dịch vụ bên ngoài.
   - Trong `room.html` không dùng `location.href =` ngoài hàm `nav()`, không đặt `await` nối tiếp ở cấp cao nhất chặn sự kiện chạm, và khai báo hằng dùng trong `frame()` trước `requestAnimationFrame`.

3. **Triển khai & kiểm tra BẮT BUỘC (Trước VÀ Sau mỗi lần Push):**
   - Mỗi lần sửa file app: tăng `CACHE` trong `sw.js` (và tăng `?v=` nếu sửa `app.css`).
   - **Trước khi push:** Chạy `node tests/data.mjs` và kiểm tra tính năng vừa sửa bằng Playwright trên máy chủ tại chỗ (`python -m http.server 8765`, mở trang với `?demo`, đảm bảo 0 lỗi trang).
   - **Push thẳng lên `main`:** `git push origin main`.
   - **BẮT BUỘC kiểm tra SAU mỗi lần push:** Ngay sau khi `git push origin main` thành công, luôn chạy:
     ```powershell
     node tests/verify-live.mjs "<trang-vừa-sửa, vd: room.html?r=mall18&demo>"
     ```
     để chờ GitHub Pages build xong bản `CACHE` mới và mở trực tiếp trang web thật `https://hiull.github.io/tomortle/` kiểm tra không có lỗi JS hay lỗi tải file (404/500) trước khi báo hoàn tất cho chủ app.
