# English for Work v2 — Seasonal Arcade

Giữ nguyên dữ liệu và tính năng của bản gốc. app/page.tsx tải public/seasonal.css và public/seasonal.js khi chạy ở trình duyệt. Không đổi database, API hoặc migration.

- Auto theme theo múi giờ Asia/Ho_Chi_Minh: Noel 1–26/12, năm mới 27/12–7/1, Halloween 18–31/10, Quốc khánh 25/8–3/9, Women’s Day 1–8/3. Tết: 14 ngày trước đến 7 ngày sau mùng 1; bảng ngày 2026–2030, cập nhật trong autoTheme() khi cần. Các mốc là lịch trang trí, không phải lịch nghỉ chính thức.
- Có thể chọn Classic, 6 chủ đề lễ hội hoặc Auto bất cứ lúc nào. Hỗ trợ dark mode và giảm chuyển động theo cài đặt thiết bị.
- 5 trò chơi: Word Sprint, Sentence Builder, Listening Detective, Office Quest, Memory Match; thử thách 5 câu mỗi ngày và ôn câu sai. Dữ liệu câu hỏi có sẵn, không gọi AI; audio phụ thuộc giọng đọc trình duyệt.
- XP trò chơi, huy hiệu, kỷ lục, lựa chọn theme và lỗi sai dùng localStorage key `efw-seasonal-v2`, tách khỏi tiến độ bài học. Không đồng bộ theo tài khoản hoặc thiết bị; dữ liệu dùng chung giữa các tài khoản trên một trình duyệt. Không thay đổi khóa tiến độ cũ.
- Bản GitHub Pages không có backend, đăng nhập máy chủ hoặc AI thật. Bản source giữ backend cũ và yêu cầu cấu hình như README.md.
- Kiểm thử: cú pháp JS qua node --check. Kiểm thử giao diện và tương tác bản Pages bằng Chromium với HTML nạp trực tiếp và localStorage mô phỏng vì môi trường kiểm thử chặn điều hướng HTTP/file. Chưa xác minh âm thanh thiết bị, micro, lưu trữ thật sau tải lại hoặc build/deploy backend.
