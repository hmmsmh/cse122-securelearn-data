# Prompt cho Trần Xuân Bách (SV1)

Bạn là trưởng nhóm, phụ trách vai trò Khách và Sinh viên, hai máy chạy mô phỏng và bài nhận thức, đăng nhập, đăng ký, co giãn toàn dự án.

Đọc [cách dùng](README.md) một lần trước khi bắt đầu. Mỗi việc đi theo hai vòng: vòng A dựng nháp, vòng B hiểu và cải thiện. Chưa trả lời được các câu hỏi ở vòng B thì chưa quay video.

**Luồng đầu-cuối bạn phải tự giảng được:** Khách thành sinh viên, học mô phỏng rồi nộp bài. Các bước ở [docs/screen-list.md](../screen-list.md#luong-sv1).

**Duyệt PR:** Vũ Gia Huy duyệt cho bạn. Bạn duyệt cho Đinh Hải Anh.

## Thứ tự làm

| Hạn (12/2026) | Mã | Việc | Nhánh | Video |
| --- | --- | --- | --- | --- |
| 24/12 | TASK-00 | Khởi động: vào đủ 3 nơi và mở PR đầu tiên | `feature/task-00-<ten-ban>` | – |
| 24/12 | [TASK-02](#task-02) | HTML role 1: HTML ngữ nghĩa cho 3 trang Khách | `feature/task-02-html-khach` | – |
| 24/12 | [TASK-27](#task-27) | Đăng nhập | `feature/task-27-login` | `SV1-07-login.mp4` |
| 25/12 | [TASK-04](#task-04) | JS mô phỏng tấn công + bài nhận thức | `feature/task-04-js-mo-phong` | – |
| 25/12 | [TASK-15](#task-15) | Attack Simulation | `feature/task-15-student-attack-sim` | `SV1-04-student-attack-sim.mp4` |
| 26/12 | [TASK-12](#task-12) | Xem mô phỏng mẫu | `feature/task-12-visitor-attack-preview` | `SV1-02-visitor-attack-preview.mp4` |
| 26/12 | [TASK-13](#task-13) | Góp ý chủ đề | `feature/task-13-visitor-topic-feedback` | `SV1-03-visitor-topic-feedback.mp4` |
| 26/12 | [TASK-16](#task-16) | Security Awareness | `feature/task-16-student-security-awareness` | `SV1-05-student-security-awareness.mp4` |
| 27/12 | [TASK-11](#task-11) | Trang chủ | `feature/task-11-index` | `SV1-01-index.mp4` |
| 27/12 | [TASK-18](#task-18) | Phòng thủ & checklist | `feature/task-18-student-defense-guide` | `SV1-06-student-defense-guide.mp4` |
| 27/12 | [TASK-28](#task-28) | Đăng ký | `feature/task-28-register` | `SV1-08-register.mp4` |
| 28/12 | [TASK-03](#task-03) | Responsive CSS toàn dự án | `feature/task-03-responsive` | – |
| 29/12 | TASK-09 | Luyện bảo vệ: “làm lại được” | – | – |
| 30/12 | TASK-10 | Nộp bài trên LMS | – | – |

---

<a id="task-02"></a>

## TASK-02 · HTML role 1: HTML ngữ nghĩa cho 3 trang Khách

| | |
| --- | --- |
| Tệp | `index.html`, `pages/visitor/*` |
| Hạn | 24/12/2026 |
| Nhánh | `feature/task-02-html-khach` |

Dựng HTML ngữ nghĩa cho index, visitor-attack-preview, visitor-topic-feedback trước, chưa cần CSS riêng và JS. Hai bạn còn lại xem PR này để đặt landmark, tiêu đề, nhãn biểu mẫu cùng một kiểu.

**Vòng A**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-02, HTML role 1: HTML ngữ nghĩa cho 3 trang Khách
Dựng HTML ngữ nghĩa cho ba trang Khách trước khi viết CSS và JavaScript. Hai bạn còn lại đọc PR này để làm cùng một kiểu.
Nhánh: feature/task-02-html-khach, tạo từ dev.

CHỈ ĐƯỢC SỬA
- index.html
- pages/visitor/visitor-attack-preview.html
- pages/visitor/visitor-topic-feedback.html

CÁCH LÀM
1. Chỉ viết HTML trong <main>. Chưa viết CSS riêng, chưa viết JavaScript.
2. Đọc ba ảnh 01, 02, 03 trong design/mockups/desktop rồi chọn thẻ cho từng khối: section có tiêu đề, form, fieldset, legend, label, ul, ol, button, a.
3. Phần nào sẽ do JavaScript vẽ thì để một <div id="…"> rỗng và một dòng chú thích ngắn nói rõ sẽ vẽ gì.
4. Form góp ý: mỗi ô có label, id, name, aria-describedby và <p class="field-error">.
5. Sau mỗi trang, liệt kê các thẻ đã chọn và lý do, để tôi đọc cho nhóm.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- npm run check không báo lỗi.
- Tắt CSS trong DevTools, trang vẫn đọc được theo đúng thứ tự.
- Mỗi trang đúng một h1, tiêu đề không nhảy cấp.

Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B**

```text
TASK-02 gần xong. Giúp tôi kiểm tra xem mình có hiểu thật không.

1. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét:
   - Khi nào dùng section, article, div?
   - Vì sao nút “Xem thử mô phỏng” là thẻ a còn “Gửi góp ý” là button?
   - aria-describedby giúp ai và giúp thế nào?
2. Chỉ ra 3 chỗ còn yếu trong phần tôi vừa làm. Chưa sửa, để tôi chọn.
3. Tóm tắt giúp tôi những gì đã đổi để viết mô tả PR. Tôi tự viết phần vì sao.
```

**Commit gợi ý**

- `feat: HTML ngữ nghĩa cho trang chủ`
- `feat: HTML ngữ nghĩa cho trang xem thử và trang góp ý`

---

<a id="task-27"></a>

## TASK-27 · Đăng nhập

| | |
| --- | --- |
| Tệp chính | `login.html` |
| Hạn | 24/12/2026 |
| Nhánh | `feature/task-27-login` |
| Mockup | [máy tính 17](../../design/mockups/desktop/17-login.png), [máy tính 17b](../../design/mockups/desktop/17b-login-tam-khoa.png), [điện thoại 17](../../design/mockups/mobile/17-login.png), [wireframe 17](../../design/mockups/wireframe/17-login.png) |
| Cần có trước | Không |
| Người duyệt PR | Vũ Gia Huy |
| Video | `SV1-07-login.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-27, màn hình Đăng nhập
- Người dùng: mọi vai trò. Họ cần: vào đúng vai trò.
- Nhiệm vụ: Đăng nhập, khóa tạm sau 5 lần sai.
- Vì sao có màn này: O1 (hành trình người dùng rõ ràng).
- CRUD: R.
- Nhánh: feature/task-27-login, tạo từ dev.

CHỈ ĐƯỢC SỬA
- login.html
- css/pages/login.css
- js/pages/login.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/auth.js
- js/modules/validate.js

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/17-login.png
- design/mockups/desktop/17b-login-tam-khoa.png
- design/mockups/mobile/17-login.png
- design/mockups/wireframe/17-login.png

GIAO DIỆN
1. Cột hẹp .narrow ở giữa trang: tiêu đề, ô Email, ô Mật khẩu có nút con mắt để hiện hoặc ẩn, nút chính “Đăng nhập”, liên kết “Quên mật khẩu?” cùng hàng.
2. Khối “Vào nhanh để xem thử” giữ lại ba nút data-demo đang có, đặt dưới form.
3. Dòng cuối “Chưa có tài khoản? Đăng ký”.
4. Trạng thái tạm khóa xem ảnh 17b: .callout đỏ đếm ngược, nút Đăng nhập bị khóa.

DỮ LIỆU
- Đăng nhập bằng signIn(email, password). Hàm này ném lỗi có sẵn câu thông báo cho sai mật khẩu, chờ duyệt, bị từ chối, bị vô hiệu hóa: hiện đúng error.message trong .callout.
- Thành công thì chuyển tới nextPage(user).

TƯƠNG TÁC
- Sai 5 lần liên tiếp thì khóa 30 giây. Lưu { fails, until } vào localStorage khóa securelearn.login để tải lại trang vẫn còn khóa.
- Đồng hồ đếm ngược từng giây bằng setInterval, hết giờ thì mở lại nút và đặt fails về 0.
- Đăng nhập đúng thì xóa bộ đếm.
- Đã có phiên thì vào thẳng nextPage(currentUser()), không hiện form.

TRẠNG THÁI PHẢI CÓ
- Thành công: chuyển trang.
- Lỗi: sai email hoặc mật khẩu, không nói sai phần nào.
- Đang chờ, bị từ chối, vô hiệu hóa: câu thông báo lấy từ auth.js.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- sv@securelearn.test với SecureLearn@2026 vào đúng bảng điều khiển sinh viên.
- dat@securelearn.test báo đang chờ duyệt, test123@ báo bị từ chối, yen@ báo vô hiệu hóa.
- Sai 5 lần thì khóa, tải lại trang vẫn đếm tiếp.
- Mở một trang sinh viên khi chưa đăng nhập, đăng nhập xong quay lại đúng trang đó.
- login.html?next=https://example.com vẫn chỉ đưa về bảng điều khiển của mình.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-27 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/login.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao chỉ báo chung “Sai email hoặc mật khẩu”?
   - Khóa tạm ở trình duyệt có chặn được kẻ dò mật khẩu thật không? Hệ thống thật khóa ở đâu?
   - sessionStorage và localStorage khác nhau thế nào, vì sao phiên dùng sessionStorage?
   - Open redirect là gì và nextPage() chặn ra sao?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Đổi số lần sai cho phép từ 5 xuống 3, tải lại, gõ sai 3 lần để thấy trang khóa.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Thêm ô “Nhớ email này” và điền sẵn email ở lần sau.
- Đổi thời gian khóa tăng dần: 30 giây, 60 giây, 120 giây.
- Thêm trạng thái “Đang kiểm tra…” trên nút trong lúc chờ.

**Commit gợi ý**

- `feat: dựng form đăng nhập và báo lỗi theo trạng thái tài khoản`
- `feat: khóa tạm 30 giây sau 5 lần đăng nhập sai`
- `style: trang đăng nhập trên điện thoại`

---

<a id="task-04"></a>

## TASK-04 · JS mô phỏng tấn công + bài nhận thức

| | |
| --- | --- |
| Tệp | `js/modules/attack-sim.js`, `js/modules/awareness.js` |
| Hạn | 25/12/2026 |
| Nhánh | `feature/task-04-js-mo-phong` |

Viết hai máy chạy dùng chung, tách khỏi giao diện từng trang. TASK-12, 15, 20 dùng attack-sim.js, TASK-16 dùng awareness.js.

**Nên làm trước: tự dựng phần lõi, AI chỉ hướng dẫn**

```text
Đừng viết toàn bộ. Hãy là mentor hướng dẫn tôi từng bước viết createSimulation() từ con số không: biến trạng thái, hàm goTo, rồi mới tới phần vẽ.
- Mỗi lần chỉ giao một bước nhỏ, chờ tôi dán code rồi nhận xét.
- Tôi bí thì gợi ý bằng câu hỏi trước. Vẫn bí mới đưa một đoạn code tối đa 10 dòng.
- Xong hết thì hỏi tôi 5 câu để kiểm tra tôi có hiểu thật không.
```

**Vòng A**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-04, JS mô phỏng tấn công + bài nhận thức
Viết hai máy chạy dùng chung: mô phỏng tấn công và bài nhận thức. Làm xong việc này trước, vì TASK-12, 15, 16, 20, 21, 22 đều chờ.
Nhánh: feature/task-04-js-mo-phong, tạo từ dev.

CHỈ ĐƯỢC SỬA
- js/modules/attack-sim.js
- css/pages/attack-sim.css
- js/modules/awareness.js
- css/pages/awareness.css

ĐỌC TRƯỚC
- design/mockups/desktop/05-student-attack-sim.png
- design/mockups/desktop/05b-student-attack-sim-da-chan.png
- design/mockups/desktop/06b-student-security-awareness-da-tra-loi.png
- design/mockups/mobile/05-student-attack-sim.png
- db.json (attackScenarios, awarenessQuestions)

CÁCH LÀM
1. Đọc phần chú thích đầu hai tệp module: tên hàm, tham số và kết quả trả về phải giữ nguyên.
2. createSimulation vẽ trong container theo thứ tự: tiêu đề “3/5 Tên bước” và nút Từ đầu; sơ đồ các nút (scenario.nodes) nối bằng đường thẳng; khung “Máy đang thấy”; khối kết quả nếu có; hai làn .lanes gồm Kẻ tấn công (step.attack) và Phòng thủ (step.defense); hàng điều khiển Bước trước, các ô số bước, Bước tiếp, Tự chạy.
3. Mũi tên đi từ step.from tới step.to. Có thể đi ngược chiều hoặc đi qua nhiều nút. Đoạn đang chạy màu đỏ đậm, đoạn đã đi qua đỏ nhạt, đoạn chưa tới nét đứt.
4. Bị chặn: vẽ một vạch trắng đứng trước đầu mũi tên, khóa nút Bước tiếp và các ô số phía sau.
5. Tự chạy: mỗi bước 2,5 giây, dừng khi có kết quả hoặc khi gọi stop(). Người dùng bấm nút nào thì tự chạy dừng.
6. Tôn trọng prefers-reduced-motion và thuộc tính data-motion="reduce" trên thẻ html: bỏ hiệu ứng, vẫn đổi bước.
7. Tên bước đặt trong vùng aria-live="polite" để trình đọc màn hình đọc khi đổi bước.
8. Dưới 768px sơ đồ xếp dọc, mũi tên chỉ xuống.
9. renderMessage vẽ theo question.channel: email có khung thư đủ người gửi, địa chỉ, tiêu đề, nội dung, liên kết; message, app, phone là khung tin nhắn hoặc thông báo; qr, usb, web là khung mô tả. Khung luôn nền sáng vì đây là thứ đến từ bên ngoài.
10. Liên kết trong thư là <button> có dáng liên kết, không phải thẻ a thật. Rê chuột, chọn bằng bàn phím hoặc nhấn giữ thì hiện question.linkUrl ở thanh dưới cùng.
11. reveal = true: ghim số 1, 2, 3 vào đúng chỗ signals.at. Hai dấu hiệu cùng chỗ thì hai số đứng cạnh nhau.
12. Làm theo thứ tự: attack-sim.js phần đổi bước, phần sơ đồ, phần bị chặn, phần tự chạy; rồi awareness.js. Xong mỗi phần dừng lại để tôi chạy thử.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Trong Console của trang student-attack-sim: tạo mô phỏng, gọi next(), prev(), goTo(4), state() trả về đúng.
- Đủ bốn kết quả: running, success, blocked, safe.
- Tình huống 4 với đầu vào b và c: không có mã nào chạy, khung bị chặn hiện &lt; và &gt;.
- Tình huống 2, bước có from và to cách nhau hai nút: mũi tên vẫn đúng.
- Câu hỏi 12 có hai dấu hiệu cùng ở body: thấy cả hai số.

Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B**

```text
Bản nháp TASK-04 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/modules/attack-sim.js và js/modules/awareness.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Biến index thay đổi ở những chỗ nào? Vì sao chỉ goTo() được sửa index?
   - Khi nào result là safe thay vì success?
   - setInterval bị quên dọn thì gây lỗi gì?
   - Vì sao phải escapeHtml hai lần với {escaped}?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Commit gợi ý**

- `feat: mô phỏng tiến lùi từng bước với sơ đồ và hai làn`
- `feat: chặn đúng bước khi bật phòng thủ và thêm tự chạy`
- `feat: vẽ email, tin nhắn giả lập và ghim dấu hiệu lừa đảo`
- `style: sơ đồ mô phỏng xếp dọc trên điện thoại`

---

<a id="task-15"></a>

## TASK-15 · Attack Simulation

| | |
| --- | --- |
| Tệp chính | `pages/student/student-attack-sim.html` |
| Hạn | 25/12/2026 |
| Nhánh | `feature/task-15-student-attack-sim` |
| Mockup | [máy tính 05](../../design/mockups/desktop/05-student-attack-sim.png), [máy tính 05 nền sáng](../../design/mockups/desktop/05-student-attack-sim-nen-sang.png), [máy tính 05b](../../design/mockups/desktop/05b-student-attack-sim-da-chan.png), [điện thoại 05](../../design/mockups/mobile/05-student-attack-sim.png), [wireframe 05](../../design/mockups/wireframe/05-student-attack-sim.png) |
| Cần có trước | TASK-04 (`js/modules/attack-sim.js`, `js/modules/awareness.js`). Chưa xong thì dùng bản tạm trong tệp, tên hàm không đổi |
| Người duyệt PR | Vũ Gia Huy |
| Video | `SV1-04-student-attack-sim.mp4` |

**Nên làm trước: tự dựng phần lõi, AI chỉ hướng dẫn**

```text
Đừng viết toàn bộ. Hãy là mentor hướng dẫn tôi từng bước dựng kịch bản mô phỏng một cuộc tấn công SQL injection theo từng bước, có tiến, lùi và điểm bị chặn.
- Mỗi lần chỉ giao một bước nhỏ, chờ tôi dán code rồi nhận xét.
- Tôi bí thì gợi ý bằng câu hỏi trước. Vẫn bí mới đưa một đoạn code tối đa 10 dòng.
- Xong hết thì hỏi tôi 5 câu để kiểm tra tôi có hiểu thật không.
```

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-15, màn hình Attack Simulation
- Người dùng: Sinh viên. Họ cần: hiểu tấn công / phòng thủ.
- Nhiệm vụ: Xem mô phỏng từng bước, chọn dữ liệu đầu vào.
- Vì sao có màn này: P1 (khó hình dung diễn biến một cuộc tấn công). Mục tiêu dự án: O4 (mô phỏng từng bước và bài nhận thức tương tác).
- CRUD: C/R.
- Nhánh: feature/task-15-student-attack-sim, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/student/student-attack-sim.html
- css/pages/student-attack-sim.css
- js/pages/student-attack-sim.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/attack-sim.js
- css/pages/attack-sim.css
- js/modules/auth.js

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/05-student-attack-sim.png
- design/mockups/desktop/05-student-attack-sim-nen-sang.png
- design/mockups/desktop/05b-student-attack-sim-da-chan.png
- design/mockups/mobile/05-student-attack-sim.png
- design/mockups/wireframe/05-student-attack-sim.png

GIAO DIỆN
1. Hàng trên cùng: 4 ô chọn tình huống, mỗi ô có loại tấn công, tên, và “Đã chạy N lượt” hoặc mức độ. Ô đang chọn có vạch đỏ dưới đáy.
2. Cột trái là khung mô phỏng do createSimulation() vẽ. Ngay dưới khung là nút “Lưu lượt chạy”, chỉ hiện khi đã có kết quả.
3. Cột phải rộng 320px: nhóm radio .choice chọn dữ liệu đầu vào (nhãn, giá trị chữ mono, ghi chú khi được chọn), công tắc “Bật <tên biện pháp>” kèm gợi ý, rồi khối “Lượt chạy của tôi”.
4. Dưới 1024px cột phải xuống dưới khung mô phỏng.

DỮ LIỆU
- Tình huống: api.list('attackScenarios', { where: { status: 'published' }, sort: 'id' }).
- Lượt chạy: api.list('progress', { where: { userId, kind: 'attackSim' }, sort: '-updatedAt' }).
- Lưu: api.create('progress', { userId, kind: 'attackSim', refId: scenario.id, status: 'completed', detail: { inputId, controlOn, result }, updatedAt }).

TƯƠNG TÁC
- Đổi tình huống: chọn lại đầu vào đầu tiên, tắt phòng thủ, về bước 1.
- Đổi đầu vào hoặc bật tắt phòng thủ: gọi stop() rồi tạo lại mô phỏng và đi tới đúng bước đang xem.
- onChange nhận state, trang dùng result để hiện nút lưu.
- Địa chỉ ?scenario=3 mở thẳng tình huống 3. Mã không tồn tại hoặc đang tắt thì hiện .callout vàng và mở tình huống đầu tiên.
- Phím mũi tên trái phải đổi bước khi con trỏ đang ở trong khung mô phỏng.

TRẠNG THÁI PHẢI CÓ
- Đang tải: khung giữ chỗ. Rỗng: “Chưa có tình huống nào đang mở”, nút sang bài giảng. Lỗi: nút Thử lại.
- Vô hiệu hóa: tình huống trong địa chỉ đang bị tắt. Hoàn thành: kết quả bị chặn, bị tấn công hoặc an toàn.
- Thành công: toast “Đã lưu lượt chạy”, danh sách bên phải có thêm dòng.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Tình huống 1, đầu vào b, tắt phòng thủ: chạy đủ 5 bước, kết quả “Bị tấn công”.
- Cùng đầu vào, bật Prepared Statement: dừng ở bước 3, có vạch trắng chặn mũi tên, nút Bước tiếp bị khóa.
- Đầu vào a: kết quả an toàn. Tình huống 2 đầu vào a dừng ở bước 2.
- Tình huống 4 đầu vào b: thẻ script hiện như chữ, không có gì chạy.
- Lưu xong tải lại trang, lượt chạy vẫn còn và ô tình huống ghi thêm một lượt.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-15 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/student-attack-sim.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Máy trạng thái của mô phỏng gồm những biến nào? Biến nào quyết định kết quả?
   - Vì sao tách attack-sim.js khỏi trang này?
   - Vì sao tình huống 4 không được dùng innerHTML với input.value?
   - Prepared Statement, xác thực hai lớp, mã hóa đầu ra, khóa FIDO2: mỗi thứ chặn ở bước nào và vì sao ở đúng bước đó?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm chip lọc theo loại tấn công phía trên hàng tình huống. Phần này cố ý chưa có trong mockup để dành cho video và buổi bảo vệ.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Làm lại chip lọc loại tấn công từ đầu, không nhìn code cũ.
- Đổi khối “Lượt chạy của tôi” thành bảng có cột Tình huống, Phòng thủ, Kết quả.
- Đổi tốc độ tự chạy và thêm nút Tạm dừng.
- Xử lý khi API trả về danh sách rỗng.

**Commit gợi ý**

- `feat: chọn tình huống, dữ liệu đầu vào và bật phòng thủ`
- `feat: lưu lượt chạy mô phỏng vào tiến độ`
- `style: khung mô phỏng một cột dưới 1024px`

---

<a id="task-12"></a>

## TASK-12 · Xem mô phỏng mẫu

| | |
| --- | --- |
| Tệp chính | `pages/visitor/visitor-attack-preview.html` |
| Hạn | 26/12/2026 |
| Nhánh | `feature/task-12-visitor-attack-preview` |
| Mockup | [máy tính 02](../../design/mockups/desktop/02-visitor-attack-preview.png), [điện thoại 02](../../design/mockups/mobile/02-visitor-attack-preview.png), [wireframe 02](../../design/mockups/wireframe/02-visitor-attack-preview.png) |
| Cần có trước | TASK-04 (`js/modules/attack-sim.js`, `js/modules/awareness.js`). Chưa xong thì dùng bản tạm trong tệp, tên hàm không đổi |
| Người duyệt PR | Vũ Gia Huy |
| Video | `SV1-02-visitor-attack-preview.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-12, màn hình Xem mô phỏng mẫu
- Người dùng: Khách. Họ cần: xem thử mô phỏng.
- Nhiệm vụ: Xem minh họa một cuộc tấn công phishing / brute-force.
- Vì sao có màn này: P1 (khó hình dung diễn biến một cuộc tấn công). Mục tiêu dự án: O4 (mô phỏng từng bước và bài nhận thức tương tác).
- CRUD: R.
- Nhánh: feature/task-12-visitor-attack-preview, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/visitor/visitor-attack-preview.html
- css/pages/visitor-attack-preview.css
- js/pages/visitor-attack-preview.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/attack-sim.js
- css/pages/attack-sim.css

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/02-visitor-attack-preview.png
- design/mockups/mobile/02-visitor-attack-preview.png
- design/mockups/wireframe/02-visitor-attack-preview.png

GIAO DIỆN
1. Tab cho từng mô phỏng mẫu, dưới là khung mô phỏng do createSimulation() vẽ, rộng hết trang.
2. Khối cuối mời đăng ký: “Muốn tự đổi dữ liệu đầu vào và bật phòng thủ?”, nút tới register.html.
3. Khách chỉ xem đường đi của cuộc tấn công: không có ô chọn dữ liệu, không có công tắc phòng thủ.

DỮ LIỆU
- api.list('attackScenarios', { where: { status: 'published', isPublicSample: true }, sort: 'id' }).

TƯƠNG TÁC
- Tạo mô phỏng với inputId 'b' (đầu vào nguy hiểm), defense false.
- Đổi tab thì gọi stop() của mô phỏng cũ trước khi tạo cái mới, và ghi ?scenario=<id> lên địa chỉ bằng history.replaceState.
- Tới bước cuối thì hiện .callout: cuộc tấn công thành công, đăng ký để thử bật phòng thủ.
- Tab dùng được bằng phím mũi tên trái phải.

TRẠNG THÁI PHẢI CÓ
- Đang tải và lỗi như mẫu chung.
- Rỗng: “Quản trị viên chưa mở mô phỏng mẫu nào”, nút về trang chủ.
- Hoàn thành: đi hết 5 bước.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Thấy đúng hai tab: Email giả mạo ngân hàng, Dò mật khẩu tài khoản sinh viên.
- Bấm Tự chạy rồi đổi tab giữa chừng: tab mới không bị nhảy bước.
- Vào quyền quản trị, tắt “Cho khách xem” của một tình huống, tải lại trang này thì tab đó mất (sau khi TASK-26 xong).
- Mở ?scenario=3 vào thẳng tab thứ hai.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-12 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/visitor-attack-preview.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Trang này và student-attack-sim dùng chung phần nào, khác phần nào?
   - Nếu quên gọi stop() khi đổi tab thì lỗi gì xảy ra?
   - Vì sao dùng replaceState mà không dùng location.href?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm số bước vào nhãn tab, ví dụ “Email giả mạo ngân hàng (5 bước)”.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Đổi tab thành ô chọn (select) khi màn hình nhỏ hơn 480px.
- Thêm bộ lọc theo mức độ Cơ bản, Trung bình.
- Xử lý khi không có mô phỏng mẫu nào.

**Commit gợi ý**

- `feat: trang xem thử mô phỏng cho khách`
- `feat: mở đúng mô phỏng theo địa chỉ`
- `style: tab mô phỏng mẫu trên điện thoại`

---

<a id="task-13"></a>

## TASK-13 · Góp ý chủ đề

| | |
| --- | --- |
| Tệp chính | `pages/visitor/visitor-topic-feedback.html` |
| Hạn | 26/12/2026 |
| Nhánh | `feature/task-13-visitor-topic-feedback` |
| Mockup | [máy tính 03](../../design/mockups/desktop/03-visitor-topic-feedback.png), [điện thoại 03](../../design/mockups/mobile/03-visitor-topic-feedback.png), [wireframe 03](../../design/mockups/wireframe/03-visitor-topic-feedback.png) |
| Cần có trước | Không |
| Người duyệt PR | Vũ Gia Huy |
| Video | `SV1-03-visitor-topic-feedback.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-13, màn hình Góp ý chủ đề
- Người dùng: Khách. Họ cần: đề xuất chủ đề.
- Nhiệm vụ: Đề xuất chủ đề bảo mật cần bổ sung, xem trạng thái góp ý.
- Vì sao có màn này: P2 (nhận thức bảo mật còn yếu). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
- CRUD: C/R.
- Nhánh: feature/task-13-visitor-topic-feedback, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/visitor/visitor-topic-feedback.html
- css/pages/visitor-topic-feedback.css
- js/pages/visitor-topic-feedback.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/validate.js

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/03-visitor-topic-feedback.png
- design/mockups/mobile/03-visitor-topic-feedback.png
- design/mockups/wireframe/03-visitor-topic-feedback.png

GIAO DIỆN
1. Hai cột .split: trái là form, phải là 3 bước “Sau khi gửi”.
2. Form: Tên của bạn (không bắt buộc), Loại tấn công (select), Chủ đề, Vì sao cần chủ đề này (có đếm ký tự), nút “Gửi góp ý”.
3. Bên dưới: “Góp ý gần đây”, chip lọc Tất cả, Đang chờ, Đã duyệt, Bị từ chối. Mỗi dòng có chủ đề, người gửi, thời gian, câu trả lời của quản trị viên (reply) và nhãn trạng thái.

DỮ LIỆU
- Danh sách: api.list('topicFeedbacks', { sort: '-createdAt' }).
- Tạo: api.create('topicFeedbacks', { name: name || 'Khách', topic, attackType, reason, status: 'pending', reply: '' }).
- Báo cho quản trị viên: api.create('notifications', { userId: 1, title: 'Góp ý chủ đề mới', body: topic, link: 'pages/admin/admin-scenario-config.html', read: false }).

TƯƠNG TÁC
- Luật: loại tấn công bắt buộc; chủ đề 5 đến 80 ký tự; lý do 20 đến 300 ký tự; tên tối đa 40.
- Bộ đếm “54/300 ký tự” đổi theo từng phím.
- Gửi xong: toast, xóa form, dòng mới hiện trên cùng với nhãn Đang chờ.
- Khóa nút trong lúc gửi. Gửi lỗi thì giữ nguyên chữ đã gõ.

TRẠNG THÁI PHẢI CÓ
- Tải, rỗng, lỗi cho danh sách.
- Thành công: toast và dòng mới. Đang chờ, bị từ chối: nhãn trong danh sách.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác và kiểm tra dữ liệu nhập.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Lý do 19 ký tự bị báo lỗi ngay dưới ô, con trỏ nhảy vào ô sai đầu tiên.
- Gửi chủ đề <b>test</b>: danh sách hiện đúng các dấu < >, không in đậm.
- Bấm nút gửi hai lần thật nhanh chỉ tạo một góp ý.
- Lọc “Bị từ chối” thấy góp ý về Wi-Fi hàng xóm kèm lý do.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-13 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/visitor-topic-feedback.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao kiểm tra ở trình duyệt vẫn cần dù máy chủ thật cũng kiểm tra?
   - checkForm() tìm ô sai đầu tiên bằng cách nào?
   - Bấm hai lần mà không khóa nút thì điều gì xảy ra?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm một lựa chọn “Mã độc tống tiền” vào ô Loại tấn công, gửi thử một góp ý với loại đó.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Thêm ô Email không bắt buộc, có kiểm tra định dạng.
- Thêm bộ lọc theo loại tấn công.
- Đổi danh sách góp ý thành lưới thẻ hai cột.

**Commit gợi ý**

- `feat: form góp ý chủ đề có kiểm tra dữ liệu`
- `feat: danh sách góp ý và lọc theo trạng thái`
- `style: trang góp ý trên điện thoại`

---

<a id="task-16"></a>

## TASK-16 · Security Awareness

| | |
| --- | --- |
| Tệp chính | `pages/student/student-security-awareness.html` |
| Hạn | 26/12/2026 |
| Nhánh | `feature/task-16-student-security-awareness` |
| Mockup | [máy tính 06](../../design/mockups/desktop/06-student-security-awareness.png), [máy tính 06 nền sáng](../../design/mockups/desktop/06-student-security-awareness-nen-sang.png), [máy tính 06b](../../design/mockups/desktop/06b-student-security-awareness-da-tra-loi.png), [máy tính 06c](../../design/mockups/desktop/06c-student-security-awareness-ket-qua.png), [điện thoại 06](../../design/mockups/mobile/06-student-security-awareness.png), [wireframe 06](../../design/mockups/wireframe/06-student-security-awareness.png) |
| Cần có trước | TASK-04 (`js/modules/attack-sim.js`, `js/modules/awareness.js`). Chưa xong thì dùng bản tạm trong tệp, tên hàm không đổi |
| Người duyệt PR | Vũ Gia Huy |
| Video | `SV1-05-student-security-awareness.mp4` |

**Nên làm trước: tự dựng phần lõi, AI chỉ hướng dẫn**

```text
Đừng viết toàn bộ. Hãy là mentor hướng dẫn tôi từng bước dựng một bài nhận thức: đưa email giả lập, chọn an toàn, nghi ngờ hoặc nguy hiểm, rồi chỉ ra từng dấu hiệu.
- Mỗi lần chỉ giao một bước nhỏ, chờ tôi dán code rồi nhận xét.
- Tôi bí thì gợi ý bằng câu hỏi trước. Vẫn bí mới đưa một đoạn code tối đa 10 dòng.
- Xong hết thì hỏi tôi 5 câu để kiểm tra tôi có hiểu thật không.
```

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-16, màn hình Security Awareness
- Người dùng: Sinh viên. Họ cần: tăng nhận thức bảo mật.
- Nhiệm vụ: Nhận diện email / liên kết lừa đảo, nộp bài.
- Vì sao có màn này: P2 (nhận thức bảo mật còn yếu). Mục tiêu dự án: O4 (mô phỏng từng bước và bài nhận thức tương tác).
- CRUD: C/R/U — Nộp.
- Nhánh: feature/task-16-student-security-awareness, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/student/student-security-awareness.html
- css/pages/student-security-awareness.css
- js/pages/student-security-awareness.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/awareness.js
- css/pages/awareness.css
- js/modules/auth.js
- js/modules/validate.js

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/06-student-security-awareness.png
- design/mockups/desktop/06-student-security-awareness-nen-sang.png
- design/mockups/desktop/06b-student-security-awareness-da-tra-loi.png
- design/mockups/desktop/06c-student-security-awareness-ket-qua.png
- design/mockups/mobile/06-student-security-awareness.png
- design/mockups/wireframe/06-student-security-awareness.png

GIAO DIỆN
1. Góc trên bên phải: ô chọn bộ câu hỏi theo chương. Dưới là “Tình huống 2 trong 6” với các vạch tiến độ (xanh đúng, đỏ sai, trắng đang làm).
2. Cột trái: tình huống do renderMessage() vẽ như email hoặc tin nhắn thật. Cột phải: ba lựa chọn An toàn, Nghi ngờ, Nguy hiểm và nút “Chốt đáp án”.
3. Sau khi chốt (ảnh 06b): khối kết luận, danh sách dấu hiệu đánh số trùng với số ghim trên thư, khối xanh “Nên làm”, nút “Tình huống tiếp theo”.
4. Hết bài (ảnh 06c): danh sách từng câu đúng sai, điểm tự động, ô “Gặp ngoài đời, bạn sẽ làm gì?” và nút “Nộp bài”.

DỮ LIỆU
- Câu hỏi: api.list('awarenessQuestions', { where: { chapterId, status: 'published' }, sort: 'id' }).
- Bài đã nộp: api.list('submissions', { where: { studentId, chapterId } }).
- Nộp: api.create('submissions', { studentId, chapterId, title, answers, autoScore, score: null, feedback: '', status: 'pending', gradedBy: null, gradedAt: null, reflection, submittedAt }). answers và autoScore lấy từ gradeAnswers().
- Báo giảng viên: tạo notifications cho userId của giảng viên phụ trách (courses.teacherId), link tới pages/teacher/teacher-grading.html.

TƯƠNG TÁC
- Phải chọn rồi mới bấm được Chốt đáp án. Chốt rồi không đổi được.
- Lưu nháp sau mỗi câu vào localStorage khóa securelearn.awareness.<userId>.<chapterId>, tải lại trang vẫn làm tiếp. Nộp xong thì xóa nháp.
- Ô cảm nhận bắt buộc, tối thiểu 20 ký tự.
- Chương đang có bài Đang chờ: hiện trạng thái bài đó và nút “Hủy bài nộp” (setStatus cancelled, hỏi lại bằng confirmBox), không cho nộp bài thứ hai.
- Bài đã chấm thì hiện điểm, nhận xét và nút “Làm lại”.

TRẠNG THÁI PHẢI CÓ
- Tải; rỗng: “Chương này chưa có câu hỏi”; lỗi khi nộp: giữ nguyên đáp án.
- Đang chờ, hoàn thành (đã chấm), đã hủy.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác và kiểm tra dữ liệu nhập.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Chương 4 có 6 tình huống. Trả lời đúng 5 câu thì điểm tự động là 8,3.
- Tải lại trang ở câu 3, bài vẫn ở câu 3 với các đáp án cũ.
- Nộp xong, vào vai giảng viên thấy bài trong trang Chấm bài.
- Hủy bài rồi nộp lại được.
- Địa chỉ thật của liên kết trong thư không bấm đi đâu được, chỉ hiện chữ.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-16 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/student-security-awareness.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao chấm ở trình duyệt chỉ dùng được cho mô phỏng? Người làm bài gian lận bằng cách nào?
   - signals.at nối dấu hiệu với vị trí trên thư ra sao?
   - Vì sao có mức “Nghi ngờ” mà không chỉ có đúng hoặc sai?
   - Bản nháp để ở localStorage có rủi ro gì trên máy dùng chung?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Đổi thứ tự hoặc thêm một dấu hiệu cho câu số 2 trong db.json, thêm ?reset=1 vào địa chỉ rồi chạy lại để thấy số ghim đổi.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Thêm bộ lọc theo kênh: email, tin nhắn, mã QR, cuộc gọi.
- Thêm đồng hồ đếm giờ 30 giây cho mỗi tình huống.
- Thêm nút “Bỏ qua, quay lại sau”.
- Xử lý chương không có câu hỏi.

**Commit gợi ý**

- `feat: làm bài nhận thức từng tình huống kèm giải thích`
- `feat: lưu nháp, nộp bài và hủy bài khi chưa chấm`
- `fix: kiểm tra ô cảm nhận trước khi nộp bài nhận thức`

---

<a id="task-11"></a>

## TASK-11 · Trang chủ

| | |
| --- | --- |
| Tệp chính | `index.html` |
| Hạn | 27/12/2026 |
| Nhánh | `feature/task-11-index` |
| Mockup | [máy tính 01](../../design/mockups/desktop/01-index.png), [điện thoại 01](../../design/mockups/mobile/01-index.png), [wireframe 01](../../design/mockups/wireframe/01-index.png) |
| Cần có trước | Không |
| Người duyệt PR | Vũ Gia Huy |
| Video | `SV1-01-index.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-11, màn hình Trang chủ
- Người dùng: Khách. Họ cần: giới thiệu & xem thử.
- Nhiệm vụ: Xem khóa học, các module tấn công / nhận thức / mã hóa.
- Vì sao có màn này: P1 (khó hình dung diễn biến một cuộc tấn công); P2 (nhận thức bảo mật còn yếu); P3 (mã hóa và xác thực trừu tượng, dễ nhầm). Mục tiêu dự án: O1 (hành trình người dùng rõ ràng).
- CRUD: R.
- Nhánh: feature/task-11-index, tạo từ dev.

CHỈ ĐƯỢC SỬA
- index.html
- css/pages/index.css
- js/pages/index.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/auth.js

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/01-index.png
- design/mockups/mobile/01-index.png
- design/mockups/wireframe/01-index.png

GIAO DIỆN
1. Khối mở đầu hai cột. Trái: h1, câu dẫn, nút chính “Xem thử mô phỏng” (visitor-attack-preview) và nút phụ “Đăng ký học” (register). Đã đăng nhập thì nút phụ thành “Vào học”, trỏ tới HOME[role].
2. Phải: khối demo “Ô đăng nhập của một trang web” có công tắc Phòng thủ, ô Tên đăng nhập gõ được thật, khung “Máy đang thấy” và một .callout kết luận.
3. “Ba phần thực hành”: ba cột ngăn bằng đường kẻ, mỗi cột có icon, tên, một câu mô tả, số lượng đếm từ dữ liệu.
4. “Khóa An toàn thông tin”: mỗi chương một dòng gồm số thứ tự, tên, tóm tắt, liên kết tới phần thực hành hợp với chapters.module.
5. Khối cuối mời góp ý chủ đề, rồi <footer class="footer">.

DỮ LIỆU
- Khóa học: api.get('courses', 1). Chương: api.list('chapters', { where: { courseId: 1, status: 'published' }, sort: 'order' }).
- Đếm bản ghi published của lessons, attackScenarios, awarenessQuestions, cryptoLabs. Không viết cứng con số.

TƯƠNG TÁC
- Gõ tới đâu, khung “Máy đang thấy” đổi tới đó (sự kiện input).
- Tắt phòng thủ: SELECT * FROM users WHERE password = '…' AND username = '<chữ vừa gõ>', phần vừa gõ bọc trong <mark>. Bật phòng thủ: câu lệnh dùng dấu ?, giá trị nằm riêng ở dòng dưới.
- Kết luận khi tắt phòng thủ có ba trường hợp: điều kiện luôn đúng (đỏ, “Vào được mà không cần mật khẩu”); có dấu nháy nhưng chưa thành điều kiện (vàng, “Câu lệnh bị lỗi cú pháp”); còn lại (không tô màu, “Máy chủ kiểm tra mật khẩu như bình thường”). Bật phòng thủ thì luôn xanh.
- Nhận ra điều kiện luôn đúng bằng một hàm nhỏ isAlwaysTrue(text) so khớp chữ. Không chạy SQL thật.

TRẠNG THÁI PHẢI CÓ
- Khối chương có đủ tải, rỗng, lỗi.
- Khối mở đầu không cần dữ liệu nên vẫn dùng được khi API lỗi.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Gõ ' OR '1'='1 rồi ' OR 1=1 -- đều ra kết luận đỏ. Bật phòng thủ thì xanh.
- Gõ <img src=x onerror=alert(1)> chỉ thấy chữ, không có hộp thoại nào bật lên.
- ?state=error: khối chương báo lỗi, khối demo vẫn chạy.
- Đăng nhập rồi quay lại trang chủ: nút phụ là “Vào học”.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-11 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/index.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao Prepared Statement chặn được, còn chặn ký tự ở trình duyệt thì không đủ?
   - Sự kiện input khác change thế nào, vì sao ở đây cần input?
   - Nếu gán thẳng chữ người dùng gõ vào innerHTML thì chuyện gì xảy ra?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Đổi giá trị mặc định của ô demo từ ' OR '1'='1 sang ' OR 1=1 -- , tải lại và giải thích vì sao kết luận không đổi.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Thêm chip lọc chương theo phần thực hành.
- Đổi “Ba phần thực hành” từ ba cột thành ba thẻ .card.
- Thêm nhãn “Đã học xong” cho chương mà người đăng nhập đã học hết bài.

**Commit gợi ý**

- `feat: dựng trang chủ với ô demo SQL injection`
- `feat: lấy chương và số lượng bài từ mock API`
- `style: trang chủ trên điện thoại`

---

<a id="task-18"></a>

## TASK-18 · Phòng thủ & checklist

| | |
| --- | --- |
| Tệp chính | `pages/student/student-defense-guide.html` |
| Hạn | 27/12/2026 |
| Nhánh | `feature/task-18-student-defense-guide` |
| Mockup | [máy tính 08](../../design/mockups/desktop/08-student-defense-guide.png), [máy tính 08b](../../design/mockups/desktop/08b-student-defense-guide-the-ghi-nho.png), [điện thoại 08](../../design/mockups/mobile/08-student-defense-guide.png), [wireframe 08](../../design/mockups/wireframe/08-student-defense-guide.png) |
| Cần có trước | Không |
| Người duyệt PR | Vũ Gia Huy |
| Video | `SV1-06-student-defense-guide.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-18, màn hình Phòng thủ & checklist
- Người dùng: Sinh viên. Họ cần: nắm cách phòng thủ.
- Nhiệm vụ: Checklist phòng thủ, quy trình ứng phó sự cố, flashcard + đố nhanh.
- Vì sao có màn này: P1 (khó hình dung diễn biến một cuộc tấn công); P3 (mã hóa và xác thực trừu tượng, dễ nhầm). Mục tiêu dự án: O4 (mô phỏng từng bước và bài nhận thức tương tác).
- CRUD: R.
- Nhánh: feature/task-18-student-defense-guide, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/student/student-defense-guide.html
- css/pages/student-defense-guide.css
- js/pages/student-defense-guide.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- assets/data/defense-guide.json
- assets/data/flashcards.json
- js/modules/auth.js

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/08-student-defense-guide.png
- design/mockups/desktop/08b-student-defense-guide-the-ghi-nho.png
- design/mockups/mobile/08-student-defense-guide.png
- design/mockups/wireframe/08-student-defense-guide.png

GIAO DIỆN
1. Ba tab: Checklist, Thẻ ghi nhớ, Đố nhanh.
2. Checklist: chip chọn loại tấn công, “3/5 việc”, thanh tiến độ, danh sách ô tích. Cột phải: 6 bước xử lý sự cố đánh số.
3. Thẻ ghi nhớ (ảnh 08b): chip chọn nhóm, “Thẻ 4 trong 5”, thẻ lớn ở giữa, ba nút Lật thẻ, Chưa nhớ, Đã nhớ. Cột phải: lời mời chơi đố nhanh và kỷ lục.
4. Đố nhanh: định nghĩa ở trên, 4 thuật ngữ để chọn, đồng hồ 60 giây, điểm hiện tại.

DỮ LIỆU
- loadData('defense-guide') trả về { checklists, incidentSteps }. loadData('flashcards') trả về 14 thẻ { id, term, definition, group }.
- Dấu tích: localStorage khóa securelearn.checklist.<userId>. Kỷ lục: securelearn.quiz.<userId>. Đây là sở thích cá nhân nên không qua api.

TƯƠNG TÁC
- Tích một ô thì thanh tiến độ đổi ngay, tải lại vẫn còn.
- Lật thẻ bằng nút hoặc phím cách. “Chưa nhớ” đưa thẻ xuống cuối hàng, “Đã nhớ” bỏ thẻ khỏi hàng. Hết hàng thì báo hoàn thành và cho học lại.
- Đố nhanh: mỗi câu lấy 1 thẻ đúng và 3 thẻ sai ngẫu nhiên, trộn thứ tự. Đúng được 1 điểm, sai thì tô đáp án đúng rồi sang câu sau. Hết 60 giây thì dừng.
- ?tab=flash hoặc ?tab=quiz mở thẳng tab đó.

TRẠNG THÁI PHẢI CÓ
- Tải và lỗi khi đọc hai tệp dữ liệu. Rỗng: nhóm không có thẻ nào.
- Hoàn thành: tích đủ checklist, nhớ hết thẻ, hết giờ đố nhanh.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Tích 3 ô của Phishing, sang SQL Injection rồi quay lại: vẫn 3/5.
- Nhóm Mật mã có 5 thẻ, bấm Đã nhớ 5 lần thì hiện hoàn thành.
- Trong đố nhanh, không bao giờ có hai lựa chọn trùng nhau.
- Đổi tab khi đang chơi thì đồng hồ dừng.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-18 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/student-defense-guide.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Thuật toán trộn mảng (Fisher–Yates) chạy thế nào? Vì sao không dùng sort(() => Math.random() - 0.5)?
   - Vì sao phải clearInterval khi đổi tab?
   - Vì sao 6 bước xử lý sự cố để Ngăn chặn trước Loại bỏ?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Đổi thời gian đố nhanh từ 60 xuống 20 giây, chạy lại một lượt.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Thêm một thẻ ghi nhớ mới vào flashcards.json và thấy số thẻ của nhóm tăng.
- Đổi checklist thành bảng có cột Việc, Trạng thái.
- Thêm nút “Bỏ tích tất cả” có hỏi lại.

**Commit gợi ý**

- `feat: checklist phòng thủ và quy trình xử lý sự cố`
- `feat: thẻ ghi nhớ và đố nhanh 60 giây`
- `style: trang phòng thủ trên điện thoại`

---

<a id="task-28"></a>

## TASK-28 · Đăng ký

| | |
| --- | --- |
| Tệp chính | `register.html` |
| Hạn | 27/12/2026 |
| Nhánh | `feature/task-28-register` |
| Mockup | [máy tính 18](../../design/mockups/desktop/18-register.png), [điện thoại 18](../../design/mockups/mobile/18-register.png), [wireframe 18](../../design/mockups/wireframe/18-register.png) |
| Cần có trước | TASK-17 (`js/modules/password-strength.js`). Chưa xong thì dùng bản tạm trong tệp, tên hàm không đổi |
| Người duyệt PR | Vũ Gia Huy |
| Video | `SV1-08-register.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-28, màn hình Đăng ký
- Người dùng: mọi vai trò. Họ cần: tạo tài khoản.
- Nhiệm vụ: Đăng ký tài khoản sinh viên, đo độ mạnh mật khẩu, chờ duyệt.
- Vì sao có màn này: P2 (nhận thức bảo mật còn yếu). Mục tiêu dự án: O1 (hành trình người dùng rõ ràng).
- CRUD: C.
- Nhánh: feature/task-28-register, tạo từ dev.

CHỈ ĐƯỢC SỬA
- register.html
- css/pages/register.css
- js/pages/register.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/auth.js
- js/modules/validate.js
- js/modules/password-strength.js
- assets/data/common-passwords.json

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/18-register.png
- design/mockups/mobile/18-register.png
- design/mockups/wireframe/18-register.png

GIAO DIỆN
1. Cột hẹp .narrow: Họ và tên, Email, Lớp (select), Mật khẩu có nút hiện ẩn, thước đo độ mạnh kèm danh sách tiêu chí, Nhập lại mật khẩu, ô đồng ý “Tôi chỉ dùng kiến thức trong khóa để phòng thủ.”, nút “Gửi đăng ký”.
2. Dòng cuối “Đã có tài khoản? Đăng nhập”.
3. Gửi xong: thay cả form bằng .callout vàng báo tài khoản đang chờ duyệt và nút về trang đăng nhập.

DỮ LIỆU
- Chính sách: api.list('passwordPolicies', { where: { status: 'active' } }), lấy bản ghi đầu. Danh sách phổ biến: loadData('common-passwords').
- Lớp: lấy các className khác nhau từ users, bỏ giá trị rỗng.
- Kiểm tra email trùng: api.list('users', { where: { email } }) với email đã trim và viết thường.
- Tạo: api.create('users', { name, email, role: 'student', className, status: 'pending', ...(await hashPassword(password)) }).
- Báo quản trị viên: tạo notifications cho userId 1, link tới pages/admin/admin-user-management.html.

TƯƠNG TÁC
- Gõ mật khẩu tới đâu, renderStrength() vẽ lại tới đó.
- Phải đạt đủ tiêu chí của chính sách mới gửi được.
- Nhập lại mật khẩu dùng luật sameAs.
- Email trùng: báo lỗi ngay dưới ô Email.

TRẠNG THÁI PHẢI CÓ
- Lỗi: từng ô và lỗi khi gửi. Đang chờ: màn hình sau khi gửi.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác và kiểm tra dữ liệu nhập.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Mật khẩu matkhau123 bị báo nằm trong danh sách phổ biến.
- Đăng ký xong, đăng nhập bằng tài khoản đó thấy câu “đang chờ quản trị viên duyệt”.
- Vào vai quản trị viên thấy tài khoản mới trong Quản lý người dùng.
- Mở db trong localStorage: không có mật khẩu gốc, chỉ có salt và passwordHash.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-28 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/register.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Muối (salt) giải quyết vấn đề gì? Hai người trùng mật khẩu thì passwordHash có giống nhau không?
   - Vì sao hệ thống thật dùng bcrypt hoặc Argon2 thay cho SHA-256?
   - Báo “Email đã được dùng” có làm lộ thông tin không? Cách xử lý khác là gì?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm một ô bắt buộc mới, ví dụ “Bạn biết khóa học qua đâu?”, có luật kiểm tra và thông báo lỗi.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Thêm ô số điện thoại có kiểm tra 10 chữ số.
- Đổi ô chọn lớp thành nhóm .choice.
- Thêm nút gợi ý một cụm mật khẩu dài.

**Commit gợi ý**

- `feat: form đăng ký và đo độ mạnh mật khẩu`
- `feat: tạo tài khoản ở trạng thái chờ duyệt`
- `fix: báo lỗi khi email đã được dùng`

---

<a id="task-03"></a>

## TASK-03 · Responsive CSS toàn dự án

| | |
| --- | --- |
| Tệp | `css/responsive.css` |
| Hạn | 28/12/2026 |
| Nhánh | `feature/task-03-responsive` |

Rà cả 24 màn hình ở 360, 768, 1024, 1440px sau khi các trang đã vào dev. Phần dùng chung sửa ở responsive.css, phần riêng báo chủ trang.

**Vòng A**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-03, Responsive CSS toàn dự án
Rà co giãn cho cả 24 trang sau khi các trang đã vào dev.
Nhánh: feature/task-03-responsive, tạo từ dev.

CHỈ ĐƯỢC SỬA
- css/responsive.css

CÁCH LÀM
1. Tôi sẽ gửi ảnh chụp từng trang ở 360, 768, 1024, 1440px. Với mỗi ảnh, chỉ ra chỗ tràn, chữ bị cắt, nút quá nhỏ, khoảng trống lạ.
2. Lỗi do thành phần dùng chung thì sửa trong css/responsive.css. Lỗi riêng của một trang thì chỉ ghi lại tên trang, chỗ lỗi, cách sửa để tôi báo chủ trang.
3. Không dùng !important, không thêm mốc mới ngoài 1024, 768, 480.
4. Kết quả là một bảng: trang, chiều rộng, lỗi, tệp cần sửa, người sửa.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Không trang nào cuộn ngang ở 360px.
- Bảng thành thẻ ở dưới 768px và có tên cột.
- Menu trượt mở, đóng, thoát bằng phím Esc.
- Nút và liên kết trong menu cao tối thiểu 44px.

Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B**

```text
TASK-03 gần xong. Giúp tôi kiểm tra xem mình có hiểu thật không.

1. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét:
   - Vì sao dự án dùng max-width (desktop trước) chứ không phải min-width?
   - minmax(0, 1fr) khác 1fr ở chỗ nào? Vì sao nó chặn được tràn ngang?
   - Bảng đổi thành thẻ nhờ những thuộc tính CSS nào?
2. Chỉ ra 3 chỗ còn yếu trong phần tôi vừa làm. Chưa sửa, để tôi chọn.
3. Tóm tắt giúp tôi những gì đã đổi để viết mô tả PR. Tôi tự viết phần vì sao.
```

**Commit gợi ý**

- `style: sửa tràn ngang ở 360px cho thành phần dùng chung`
- `style: nút và bảng dễ bấm hơn trên điện thoại`

---

<a id="task-06"></a>

## TASK-06 · (Tùy chọn) AI-2: Giải thích một tình huống tấn công

Chỉ làm khi 16 màn hình bắt buộc đã xong. Nhánh `feature/task-06-ai-2`, đặt trong màn `student-security-awareness`.

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-06, AI-2 Giải thích một tình huống tấn công, một khối nhỏ trong màn student-security-awareness.
Đây là AI mô phỏng: JavaScript chạy theo quy tắc, dữ liệu từ JSON. Không gọi LLM thật, không cần khóa API. Trên giao diện ghi rõ "Bản mô phỏng, trả lời theo quy tắc có sẵn".

TỆP
- js/modules/ai-explainer.js (tệp mới)
- assets/data/ai-2.json (tệp mới, nếu cần bảng luật)
- ba tệp của màn student-security-awareness

NHẬP
Đoạn mô tả tình huống, ví dụ “email nhận việc yêu cầu nhập mật khẩu”, từ 20 đến 500 ký tự.

XỬ LÝ
Bảng dấu hiệu trong JSON: mỗi dấu hiệu có các cụm từ cần tìm, mức nguy hiểm, lời giải thích, cách phòng thủ. Tìm cụm từ (bỏ dấu bằng fold()), cộng điểm, xếp loại An toàn, Nghi ngờ, Nguy hiểm.

LUỒNG BẮT BUỘC
Nhập → Kiểm tra → Đang xử lý (giả lập 800ms) → Kết quả → Giải thích → Chấp nhận, Sửa hoặc Từ chối → Lưu

KHI AI KHÔNG CHẮC
- Dưới 20 ký tự là không đủ dữ liệu. Chỉ khớp một dấu hiệu yếu là không chắc chắn, mời mô tả thêm.
- Lỗi: thêm ?state=error vào địa chỉ thì hiện lỗi và cho thử lại.
- Người dùng luôn có đủ: Chỉnh sửa, Thử lại, Bỏ qua, Báo cáo, Dùng thủ công.

LƯU
api.create('aiTutorLogs', { userId, feature, input, output, decision }) với decision là accepted, edited, rejected hoặc reported. Người dùng xóa được nhật ký của mình bằng api.remove('aiTutorLogs', id).

THỨ TỰ LÀM, dừng sau mỗi phần
1. Hàm xử lý thuần, không đụng DOM, kèm 5 ví dụ vào và ra.
2. Giao diện và đủ trạng thái.
3. Lưu, xóa nhật ký.
```
