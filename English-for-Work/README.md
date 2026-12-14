# English for Work
Ứng dụng riêng tư dùng React, TypeScript, Vinext và Cloudflare D1. Trang chính nằm ở app/page.tsx, giao diện ở app/globals.css và public/study.svg. app/seed.ts chứa 5 bài, 24 chủ đề và 10 câu đánh giá. Mỗi dòng bài gồm tên Việt, tên Anh, đoạn nghe, bản dịch, từ, IPA, nghĩa, câu hỏi, đáp án, phương án nhiễu, giải thích, mẫu viết, yêu cầu, cụm từ. Mở rộng bằng cách bổ sung dòng và cập nhật các giới hạn 5 bài, 20 hoạt động và nhóm tuần trong trang chính.

## Chạy cục bộ
Dùng Node 22.13 trở lên. Cài và chạy trong thư mục gốc.

    npm ci
    npm run build
    node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0001.sql
    npm run dev

Mở địa chỉ dev hiển thị. Để bật AI, sao chép .env.example sang .dev.vars, điền OPENAI_API_KEY phía máy chủ, khởi động lại và đăng nhập. Không commit khóa. Trên Sites cấu hình secret cùng tên, cho phép kết nối API OpenAI và triển khai lại. Có thể phát sinh phí API. Khi chưa có khóa, gia sư dùng mẫu cố định. Bản ghi không gửi đi.

## Triển khai
Dùng Sites cập nhật từ mã nguồn, giữ manifest .openai/hosting.json của dự án, binding DB và các migration trong drizzle. Khi nhân bản dùng ID mới. Build Worker bằng npm run build. Sites áp dụng migration khi xuất bản. Tạo file SQL đánh số mới nếu thay đổi schema.

## API và dữ liệu
app/api/route.ts nhận POST /api với JSON. Trường op nhận các giá trị sau.

- me trả name, data, ai. Khách dùng localStorage. 
- register và login nhận name, pw, trả name và data, đặt cookie HttpOnly 30 ngày. logout thu hồi phiên.
- save nhận data là toàn bộ tiến độ. Cần phiên hợp lệ. Tránh sửa đồng thời ở nhiều tab.
- ask nhận message tối đa 6000 ký tự sau khi đăng nhập. Trả answer. Giới hạn một lần mỗi 5 giây. Lỗi trả error.

drizzle/0001.sql là schema và migration. learners dùng name làm khóa chính, salt và hash PBKDF2, session đã băm, expires, last_ai và progress JSON chứa hồ sơ, lịch ôn, hoạt động, lượt làm và điểm. Không dùng các bảng phân tích riêng. Khách và tài khoản có dữ liệu riêng.

## Phạm vi và kiểm thử
Đã có tuần 1, bốn kỹ năng, đối chiếu mẫu, ghi và nghe lại, flashcard 1/3/7/14 ngày, cài đặt thời lượng, lịch, XP, mô phỏng 7 lượt theo từ khóa. Thời gian tính đến lúc nộp, tối đa 15 phút/lượt. Đã mở bảng điều khiển và bài nghe trên Chrome. Bài kiểm tra ngắn chỉ phân loại nội bộ.
Chưa có tuần 2–24, đủ thư viện 1500 từ và bộ bài nâng cao, CMS, nhập tài liệu, giao diện tiếng Anh, báo cáo nâng cao, tự động tạo giáo trình, nhận diện lời nói, chấm phát âm hay roleplay AI. Giọng đọc phụ thuộc thiết bị. Chưa thử micro vật lý, dịch vụ AI hoặc tải lớn. Trước khi mở công khai cần kiểm thử bảo mật, chống thử mật khẩu, khôi phục tài khoản và đồng bộ xung đột.
Kiểm thử cục bộ đạt kiểm tra TypeScript, build, migration D1 và trả lời đúng bài nghe rồi tải lại vẫn giữ 1/4 hoạt động và 10 XP ở chế độ khách. Chưa kiểm thử đăng ký và đăng nhập thực tế.
