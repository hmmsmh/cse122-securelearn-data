# Khai báo sử dụng AI

Đề yêu cầu khai: công cụ, prompt chính, phần AI sinh, phần tự chỉnh sửa, lỗi gặp phải, cách kiểm chứng, điều học được, tính năng mô phỏng và tính năng thật.

## 1. Phần khung dự án (23/12/2026)

Khung này do AI dựng theo yêu cầu của Vũ Gia Huy, trước khi cả nhóm bắt đầu viết màn hình của mình.

| Mục | Khai báo |
| --- | --- |
| Công cụ | Claude Code |
| Prompt chính (rút gọn) | “Phân tích thật kỹ file đề tài, bám thật sát. Tạo repo GitHub, trang Trello phân công, trang Figma. Phân công cho từng người và cho prompt AI cụ thể để từng người dùng agent khác đóng góp làm.” Sau đó: “Tóm gọn công việc, mỗi người 3 đến 5 task, kèm hướng dẫn cụ thể từng bước.” |
| AI sinh ra | Khung thư mục, `css/style.css`, `css/responsive.css`, `js/main.js`, `js/api.js`, `js/modules/ui.js`, `auth.js`, `validate.js`, dữ liệu mẫu trong `db.json` và `assets/data`, 24 trang khung (mới có tiêu đề, chưa có nội dung), mockup, wireframe, bản vẽ, tài liệu trong `docs`, hướng dẫn từng bước, bộ prompt |
| Để trống cho nhóm | Nội dung 24 màn hình; sáu tệp trong `js/modules` chỉ có bản tạm: `attack-sim.js`, `awareness.js`, `password-strength.js`, `charts.js`, `lesson-view.js`, `account-review.js` |
| Nhóm quyết định | Lớp vỏ đen đỏ, phân vai Bách SV1, Huy SV2, Hải Anh SV3, hạn nộp, mỗi người 3 đến 5 việc |
| Nhóm tự sửa trong khung | Chưa có. Ai sửa thì ghi vào bảng của mình ở mục 2 |

**Mockup làm thế nào.** AI viết từng màn bằng HTML và CSS, chuyển vào [Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr) bằng công cụ nhập HTML của Figma, rồi sắp xếp và đặt tên khung bằng script. Chữ và khung trong Figma chỉnh sửa được. Ảnh trong `design/mockups` chụp từ cùng bản HTML đó, wireframe cũng rút ra từ đó. Thành viên phải mở khung của mình trong Figma, tự sửa và nhớ lý do trước khi viết mã.

**Lỗi đã gặp và cách sửa**

| Lỗi | Nguyên nhân | Đã sửa |
| --- | --- | --- |
| Đánh dấu 5 thông báo cùng lúc, chỉ 1 cái được lưu | Các lệnh ghi LocalStorage chạy song song, lệnh sau ghi đè lệnh trước | Xếp hàng các lần ghi trong `editTable` của `js/api.js` |
| Trang 404 trên GitHub Pages mất CSS khi địa chỉ sai nằm sâu nhiều cấp | Đường dẫn tương đối tính từ địa chỉ sai | Đặt thẻ `base` khi chạy trên `github.io` |
| Thông báo nổi mất màu, icon trong nút bị phóng to | Bộ chọn CSS quá rộng, đè lên lớp khác | Thu hẹp bộ chọn `.toast` và `.state > .icon` |
| JSON Server thỉnh thoảng báo “Failed to fetch” khi ghi liên tiếp | Cờ `--watch` làm máy chủ tự khởi động lại mỗi lần dữ liệu đổi | Bỏ cờ đó trong lệnh `npm start` |
| Trong Figma, khối đỏ che mất dòng lệnh ở khung 01 (máy tính, điện thoại) và 02 (điện thoại) | Đoạn tô màu bị ngắt làm hai dòng, công cụ nhập hiểu sai vị trí | Sửa CSS và ảnh mockup. Khung trong Figma chưa sửa, thuộc TASK-02 |
| Trong Figma, khung 22 lặp một dòng thông báo | Bản vẽ tự thêm dòng đã có sẵn trong dữ liệu mẫu | Sửa bản vẽ và ảnh mockup. Khung trong Figma chưa sửa, thuộc TASK-05 |
| Khung mô phỏng tràn ngang ở 360px | Cột đặt cứng 400px | Bố cục riêng cho màn hẹp |

**Đã kiểm chứng**

- `npm run check`: HTML hợp lệ, đường dẫn đúng, dữ liệu không trùng mã.
- Chạy bằng Chromium với cả hai nguồn dữ liệu: đăng nhập, chặn sai vai trò, tạo, sửa, tìm kiếm, sắp xếp, ghi đồng thời.
- Xem ảnh chụp cả 24 mockup ở máy tính và điện thoại.
- Mọi lệnh Git và npm trong ba tệp việc và trong hướng dẫn chung: chạy thử theo đúng lịch trên ba bản tải mới với một kho giả, gồm cả lúc xung đột và lúc lỡ commit trên `dev`. Các đoạn dán vào Console cũng đã chạy thử.

**Chưa kiểm chứng**

- Firefox, Edge, Safari, điện thoại thật, trình đọc màn hình. Phần này thuộc TASK-07.
- Các lệnh trong hướng dẫn mới chạy trên Linux, chưa chạy trên Windows và máy Mac.
- Sau khi nhập vào Figma mới xem lại kỹ phần Khách và Sinh viên. Các phần khác mỗi người xem khung của mình khi bắt đầu từng màn.

## 2. Phần của từng thành viên

Mỗi người tự điền trước khi mở PR, mỗi việc một dòng, viết bằng lời của mình. Câu hỏi gợi ý có trong [prompt khai báo](prompts/README.md#khai-báo-dùng-ai).

Ví dụ một dòng đủ ý: *TASK-02; ChatGPT; prompt dựng màn 01, 02, 03; AI viết biểu mẫu góp ý và danh sách; tôi viết lại bộ đếm ký tự và đổi luật lý do thành 20 ký tự; lỗi: bấm hai lần tạo hai góp ý; kiểm chứng: thử `?state=error`, dán thẻ `<b>`; học được: khóa nút trong lúc chờ.*

### Trần Xuân Bách

| Công việc | Công cụ | Prompt chính | AI sinh phần nào | Tự sửa phần nào | Lỗi gặp phải | Cách kiểm chứng | Điều học được |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TASK-04 |  |  |  |  |  |  |  |
| TASK-02 |  |  |  |  |  |  |  |
| TASK-09 |  |  |  |  |  |  |  |
| TASK-03 |  |  |  |  |  |  |  |

### Vũ Gia Huy

| Công việc | Công cụ | Prompt chính | AI sinh phần nào | Tự sửa phần nào | Lỗi gặp phải | Cách kiểm chứng | Điều học được |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TASK-05 | Claude Code | “Bạn hoàn thành phần việc của tôi (Huy) trong hôm nay”, làm theo mô tả TASK-05 trong [tệp việc của Huy](prompts/SV2-vu-gia-huy.md#task-05) | Toàn bộ mã: tình huống 5 trong `db.json`; HTML, CSS, JavaScript của màn 22 |  | Nút “Mở” bị kéo cao theo hàng, khác mockup. Sửa bằng `align-self: start` | AI chạy Chromium tự động trên JSON Server và LocalStorage: mọi mục Tự thử, 360 đến 1440px, tối và sáng, `?state=`, chỉ dùng bàn phím, liên kết lạ, tiêu đề chứa thẻ HTML, axe-core. Kiểm tra khóa ngoài của cả `db.json` |  |
| TASK-10 | Claude Code | “Bạn hoàn thành phần việc của tôi (Huy) trong hôm nay”, làm theo mô tả TASK-10 trong [tệp việc của Huy](prompts/SV2-vu-gia-huy.md#task-10) | Toàn bộ mã: HTML, CSS, JavaScript của màn 04 và 07; hai module `lesson-view.js`, `password-strength.js` |  | Thông báo lỗi bị hộp thoại bài giảng che mất, chuyển vào trong hộp. Trên điện thoại, số mũ 10<sup>21</sup> bị tách khỏi số 10 vì ô bảng xếp theo hàng ngang, nên bảng ít cột giữ nguyên dạng bảng | AI chạy Chromium tự động trên JSON Server và LocalStorage: mọi mục Tự thử, 360 đến 1440px, tối và sáng, `?state=`, `?lab=`, bàn phím, ghi lỗi, dữ liệu chứa thẻ HTML, axe-core. So mã băm “abc” với giá trị chuẩn, tính tay RSA chữ H (8 → 17 → 8) |  |
| TASK-11 | Claude Code | “Bạn hoàn thành phần việc của tôi (Huy) trong hôm nay”, làm theo mô tả TASK-11 trong [tệp việc của Huy](prompts/SV2-vu-gia-huy.md#task-11) | Toàn bộ mã: HTML, CSS, JavaScript của màn 10 và 11 |  | Đổi chỗ các bước mô phỏng thì số “Dừng ở bước” đứng yên, phòng thủ chặn nhầm bước. Sửa để số đi theo đúng bước đó. Khung xem trước trôi mất khi cuộn form, vì ô lưới giãn hết cột. Sửa bằng `align-self: start` | AI chạy Chromium tự động trên JSON Server và LocalStorage: mọi mục Tự thử, 320 đến 1440px, tối và sáng, `?state=`, `?question=`, bàn phím, lưu lỗi, dán thẻ script, axe-core. Mở rồi lưu lại 10 bài giảng, nội dung không đổi. Chưa thử cùng mô phỏng và hộp thư của TASK-04, hiện là bản tạm |  |
| TASK-12 | Claude Code | “Bạn hoàn thành phần việc của tôi (Huy) trong hôm nay”, làm theo mô tả TASK-12 trong [tệp việc của Huy](prompts/SV2-vu-gia-huy.md#task-12) | Toàn bộ mã: HTML, CSS, JavaScript của màn 12, 19 và 20; hai chỗ sửa nhỏ trong `api.js` và `validate.js` |  | Bấm đúp nút “Lưu và chấm bài tiếp” thì lần bấm thứ hai rơi vào biểu mẫu của bài kế tiếp và hiện ba lỗi. Sửa bằng cách bỏ qua lần bấm lặp (`event.detail > 1`). Màn 12 ở 1100px bị tràn ngang 5px, màn 20 ở 820px bị cắt chữ trong ô Vai trò và Lớp, nên màn hẹp xếp thành một cột | AI chạy Chromium tự động trên JSON Server và LocalStorage: mọi mục Tự thử, 340 đến 1440px, tối và sáng, `?state=`, `?submission=`, bàn phím, lưu lỗi, bấm đúp, tên chứa thẻ HTML, axe-core. Tua giả đồng hồ để thử mã hết hạn sau 2 phút. Mật khẩu mới thử bằng hàm `signIn()`, vì biểu mẫu đăng nhập của TASK-09 chưa có |  |
| TASK-07 |  |  |  |  |  |  |  |

### Đinh Hải Anh

| Công việc | Công cụ | Prompt chính | AI sinh phần nào | Tự sửa phần nào | Lỗi gặp phải | Cách kiểm chứng | Điều học được |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TASK-01 |  |  |  |  |  |  |  |
| TASK-13 |  |  |  |  |  |  |  |
| TASK-14 |  |  |  |  |  |  |  |
| TASK-08 |  |  |  |  |  |  |  |

## 3. Mô phỏng và thật

| Tính năng | Mô phỏng hay thật | Ghi chú |
| --- | --- | --- |
| Đăng nhập, khóa tạm, mã xác nhận | Mô phỏng | Kiểm tra ở trình duyệt. Hệ thống thật làm ở máy chủ |
| Phân quyền theo vai trò và tính năng | Mô phỏng | Người biết dùng DevTools vượt qua được |
| Lưu dữ liệu | Mô phỏng | JSON Server hoặc LocalStorage, không có cơ sở dữ liệu thật |
| Tấn công SQL injection, XSS, phishing, brute-force | Mô phỏng | Chỉ hiện chữ theo kịch bản, không có mã nào chạy |
| Chấm điểm tự động bài nhận thức | Thật, theo đáp án | Đáp án nằm ở trình duyệt nên không dùng cho thi cử |
| Hàm băm SHA-256, chữ ký số ECDSA | Thật | Dùng `crypto.subtle` của trình duyệt |
| Caesar, RSA số nhỏ | Thật về phép tính | Khóa quá nhỏ, chỉ để học |
| Khối AI (TASK-06, tùy chọn) | Mô phỏng | Chạy theo quy tắc, không gọi AI |
