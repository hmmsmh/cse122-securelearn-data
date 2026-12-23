# Đề cương dự án SecureLearn

Hệ thống hỗ trợ giảng dạy và học tập môn An toàn thông tin. Đề BTL-24, học phần CSE122 Phát triển ứng dụng Web cơ bản, lớp 67ANM01, nhóm ĐáTan: Trần Xuân Bách, Vũ Gia Huy, Đinh Hải Anh.

## Ngữ cảnh

An toàn thông tin dạy cách bảo vệ dữ liệu, nhận ra tấn công, hiểu mật mã và xác thực. Phần lớn diễn ra ở chỗ mắt không thấy: một câu truy vấn bị ghép sai, một phiên đăng nhập bị lấy đi. Chỉ đọc lý thuyết thì khó biết chuyện gì xảy ra ở bước nào, và khi gặp email lừa đảo thật vẫn bấm.

## Vấn đề và mục tiêu

| Vấn đề trong đề | Mục tiêu | SecureLearn giải quyết bằng | Xem ở màn |
| --- | --- | --- | --- |
| **P1.** Khó hình dung diễn biến một cuộc tấn công | O4 | Mô phỏng từng bước có mũi tên, tiến lùi được, hiện cùng lúc việc kẻ tấn công làm và cách phòng thủ. Bật phòng thủ thì thấy cuộc tấn công dừng đúng bước nào. | 5, 2, 1 |
| **P2.** Nhận thức bảo mật còn yếu | O4 | Email, tin nhắn, mã QR giả lập như thật. Sinh viên chọn An toàn, Nghi ngờ hoặc Nguy hiểm, rồi thấy từng dấu hiệu được ghim ngay trên thư. | 6 |
| **P3.** Mã hóa và xác thực trừu tượng, dễ nhầm | O4 | Tự tay mã hóa, băm, ký, đo mật khẩu. Thấy ngay kết quả đổi khi sửa một chữ. | 7, 8 |
| **P4.** Giảng viên khó giao và chấm nhất quán | O3, O5 | Câu hỏi có sẵn đáp án và giải thích, chấm tự động trước, giảng viên cho điểm và nhận xét sau. Báo cáo chỉ ra dấu hiệu cả lớp hay bỏ sót. | 9, 10, 11, 12, 13 |

O1 (hành trình rõ ràng) và O2 (đủ giao diện từng vai trò) thể hiện ở [ba luồng đầu-cuối và 24 màn hình](screen-list.md). O6 (ý tưởng AI) là phần tùy chọn, TASK-06. O7 (Trello, Git) ở [phân công](team-assignment.md).

## Vai trò

| Vai trò | Làm được gì |
| --- | --- |
| Khách | Xem giới thiệu khóa học, xem mô phỏng mẫu, góp ý chủ đề, đăng ký |
| Sinh viên | Học bài giảng, chạy mô phỏng, làm bài nhận thức, thực hành mã hóa, xem điểm và tiến độ |
| Giảng viên | Dựng tình huống, soạn câu hỏi và bài giảng, chấm bài, phân tích lớp |
| Quản trị viên | Duyệt tài khoản, cấu hình tình huống mẫu, chương trình học, quyền truy cập, xử lý góp ý |

## Năm cách truyền đạt kiến thức

Đề yêu cầu tối thiểu ba cách gắn với môn học.

1. **Mô phỏng tấn công và phòng thủ từng bước** (màn 5): bốn tình huống SQL injection, phishing, brute-force, XSS. Mỗi tình huống có nhiều dữ liệu đầu vào và một biện pháp phòng thủ bật tắt được.
2. **Bài nhận thức theo tình huống** (màn 6): quyết định trước, giải thích sau, chỉ đúng chỗ đáng ngờ.
3. **Phòng thí nghiệm mã hóa và xác thực** (màn 7): Caesar, RSA số nhỏ, hàm băm, chữ ký số, cây mật khẩu, ma trận xác thực.
4. **Thẻ ghi nhớ và đố nhanh 60 giây** (màn 8): ôn thuật ngữ như CIA, đối xứng, bất đối xứng.
5. **Checklist và quy trình sáu bước xử lý sự cố** (màn 8): biến kiến thức thành việc phải làm.

## Phạm vi

| Bắt buộc | Nên có | Có thì tốt |
| --- | --- | --- |
| 4 vai trò, 24 màn hình, điều hướng xuyên suốt | Biểu đồ, thông báo nổi, đủ trạng thái tải, rỗng, lỗi | Ba khối AI mô phỏng (TASK-06) |
| CRUD có trạng thái, tìm kiếm, lọc, kiểm tra biểu mẫu | Chế độ tối và sáng, thành phần dùng lại | Trang bài giảng riêng (TASK-36) |
| Mock API kèm `db.json`, co giãn trên điện thoại | Giảm chuyển động | Sửa chính sách mật khẩu (TASK-37) |

**Không làm:** máy chủ thật, tấn công thật, thu thập dữ liệu người dùng. Tên miền trong bài là `.example` và `.test`. Đăng nhập và phân quyền chạy ở trình duyệt để học giao diện, không dùng để bảo vệ dữ liệu thật.

## Lựa chọn kỹ thuật

| Chọn | Vì sao |
| --- | --- |
| HTML, CSS, JavaScript thuần, ES module | Đúng nội dung môn học, ai cũng giải thích được từng dòng, không cần bước build |
| Mock API hai nguồn: JSON Server và LocalStorage | JSON Server cho thấy lệnh GET, POST, PATCH thật; LocalStorage để trang demo trên GitHub Pages vẫn chạy |
| Biến CSS cho màu, chữ, khoảng cách | Đổi sáng tối một chỗ, ba người làm vẫn ra một giao diện |
| Một lớp `js/api.js` đứng giữa | Đổi nguồn dữ liệu không phải sửa trang nào |

## Rủi ro

| Rủi ro | Cách phòng |
| --- | --- |
| Thời gian ngắn, 24 màn trong bốn ngày | Khung, dữ liệu, mockup có sẵn. Phần dùng chung xong trước. Ngày 29 để dự phòng |
| AI viết code mà người làm không hiểu | Vòng B bắt buộc trả lời câu hỏi, video có thay đổi tại chỗ, luyện làm lại ngày 29 |
| Sửa trùng tệp chung | Mỗi tệp chung có một chủ, xem [phân công](team-assignment.md#tệp-dùng-chung) |
| Trang dạy XSS lại dính XSS | Mọi dữ liệu qua `escapeHtml()`, người duyệt PR thử dán thẻ `<script>` |
