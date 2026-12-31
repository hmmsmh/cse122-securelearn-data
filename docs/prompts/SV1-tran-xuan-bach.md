# Việc của Trần Xuân Bách

Trưởng nhóm. Phụ trách vai trò Khách và Sinh viên, hai máy chạy mô phỏng và bài nhận thức, đăng nhập, đăng ký, co giãn toàn dự án.

Mở agent trong thư mục dự án rồi gõ một câu là đủ. Phần đặc tả bên dưới viết cho agent đọc, bạn không phải làm theo từng dòng.

| Bạn muốn | Gõ |
| --- | --- |
| Làm hết việc của mình | `Tôi là Bách. Làm hết việc của tôi.` |
| Làm một việc | `Làm TASK-04` |
| Nhận xét PR của Hải Anh | `Tôi là Bách. Duyệt PR giúp tôi.` |
| Kiểm tra mình đã hiểu | `Hỏi tôi TASK-04` |

Những câu khác: [Câu lệnh cho agent](README.md). Chưa cài gì thì xem [lần đầu](../huong-dan.md#cai-may).

| Hạn | Việc | Màn hình |
| --- | --- | --- |
| 22:00 ngày 25/12 | [TASK-04](#task-04) JS mô phỏng tấn công và bài nhận thức | 05, 06 |
| 22:00 ngày 26/12 | [TASK-02](#task-02) HTML role 1: ba màn Khách | 01, 02, 03 |
| 22:00 ngày 27/12 | [TASK-09](#task-09) Đăng nhập, đăng ký, phòng thủ | 17, 18, 08 |
| 12:00 ngày 28/12 | [TASK-03](#task-03) Responsive CSS toàn dự án | – |

Khi bảo vệ, Bách phải tự chạy và giảng được trọn [luồng “Khách thành sinh viên, học mô phỏng rồi nộp bài”](../screen-list.md#luong-sv1).

---

<a id="task-04"></a>

## TASK-04 · JS mô phỏng tấn công và bài nhận thức

Gõ cho agent: `Làm TASK-04`

Viết hai máy chạy dùng chung và hai màn chính của đề tài. Đây là việc nặng nhất nên có hai ngày.

| | |
| --- | --- |
| Hạn | 22:00 ngày 25/12/2026 |
| Nhánh | `feature/task-04-mo-phong-nhan-thuc` |
| Màn hình | [05 Attack Simulation](#man-05), [06 Security Awareness](#man-06) |
| Cần có trước | Không |
| Ai dùng lại | TASK-02 (Bách), TASK-11 (Huy), TASK-12 (Huy) |
| Người duyệt PR | Vũ Gia Huy |
| Trello | [thẻ TASK-04](https://trello.com/c/7Dudt3pa) |

### Máy chạy mô phỏng

Hàm `createSimulation` vẽ và điều khiển một cuộc tấn công. Ba màn 02, 05, 10 cùng gọi, nên tên hàm, tham số và kết quả trả về phải giữ đúng như chú thích đầu tệp.

- **Tệp:** `js/modules/attack-sim.js`, `css/pages/attack-sim.css`
- **Đọc trước:** `db.json` (attackScenarios), `js/modules/ui.js`, `css/style.css`, `js/pages/teacher-attack-scenario-build.js` (màn 10 đang gọi hàm này)
- **Mockup:** [máy tính 05](../../design/mockups/desktop/05-student-attack-sim.png), [bị chặn 05b](../../design/mockups/desktop/05b-student-attack-sim-da-chan.png), [điện thoại 05](../../design/mockups/mobile/05-student-attack-sim.png)

**Cách làm**

1. Vẽ trong container theo thứ tự: tiêu đề “3/5 Tên bước” và nút Từ đầu; sơ đồ các nút (scenario.nodes) nối bằng đường thẳng; khung “Máy đang thấy”; khối kết quả nếu có; hai làn .lanes gồm Kẻ tấn công (step.attack) và Phòng thủ (step.defense); hàng điều khiển Bước trước, các ô số bước, Bước tiếp, Tự chạy.
2. Mũi tên đi từ step.from tới step.to. Có thể đi ngược chiều hoặc đi qua nhiều nút. Đoạn đang chạy màu đỏ đậm, đoạn đã đi qua đỏ nhạt, đoạn chưa tới nét đứt.
3. Bị chặn: vẽ một vạch trắng đứng trước đầu mũi tên, khóa nút Bước tiếp và các ô số phía sau.
4. Tự chạy: mỗi bước 2,5 giây, dừng khi có kết quả hoặc khi gọi stop(). Người dùng bấm nút nào thì tự chạy dừng.
5. Tôn trọng prefers-reduced-motion và thuộc tính data-motion="reduce" trên thẻ html: bỏ hiệu ứng, vẫn đổi bước.
6. Tên bước đặt trong vùng aria-live="polite" để trình đọc màn hình đọc khi đổi bước.
7. Dưới 768px sơ đồ xếp dọc, mũi tên chỉ xuống.
8. Thứ tự nên làm: đổi bước, sơ đồ và hai làn, bị chặn, tự chạy, điện thoại.

**Phải thử được**

- `next()`, `prev()`, `goTo(4)`: hình đổi theo, `state()` trả về đúng bước. Gọi thẳng hàm bằng `page.evaluate` với `import()` tới tệp này.
- Đủ bốn kết quả: đang chạy, tấn công thành công (tắt phòng thủ), bị chặn (bật phòng thủ), an toàn (đầu vào a).
- Tình huống 4 với đầu vào b và c: không có mã nào chạy, khung bị chặn hiện `&lt;` và `&gt;`.
- Tình huống 2, bước có điểm đầu và điểm cuối cách nhau hai nút: mũi tên vẫn đúng.
- Ở 360px sơ đồ xếp dọc, không tràn ngang.
- Phần xem trước ở màn 10 chạy được với bản thật này.

**Commit gợi ý:** `feat: mô phỏng tiến lùi từng bước với sơ đồ và hai làn`, `feat: chặn đúng bước khi bật phòng thủ và thêm tự chạy`, `style: sơ đồ mô phỏng xếp dọc trên điện thoại`

**Câu hỏi**

- Biến index thay đổi ở những chỗ nào? Vì sao chỉ goTo() được sửa index?
- Khi nào result là safe thay vì success?
- setInterval bị quên dọn thì gây lỗi gì?
- Vì sao phải escapeHtml hai lần với {escaped}?

<a id="man-05"></a>

### Màn 05 · Attack Simulation

- **Người dùng:** Sinh viên. Hiểu tấn công / phòng thủ: xem mô phỏng từng bước, chọn dữ liệu đầu vào. CRUD: C/R.
- **Vì sao có màn này:** P1 (khó hình dung diễn biến một cuộc tấn công) → O4 (mô phỏng từng bước và bài nhận thức tương tác).
- **Tệp:** `pages/student/student-attack-sim.html`, `css/pages/student-attack-sim.css`, `js/pages/student-attack-sim.js`
- **Dùng lại:** `js/modules/attack-sim.js`, `css/pages/attack-sim.css`, `js/modules/auth.js`
- **Mockup:** [máy tính 05](../../design/mockups/desktop/05-student-attack-sim.png), [máy tính 05 nền sáng](../../design/mockups/desktop/05-student-attack-sim-nen-sang.png), [máy tính 05b](../../design/mockups/desktop/05b-student-attack-sim-da-chan.png), [điện thoại 05](../../design/mockups/mobile/05-student-attack-sim.png), [wireframe 05](../../design/mockups/wireframe/05-student-attack-sim.png)

**Giao diện**

1. Hàng trên cùng: 4 ô chọn tình huống, mỗi ô có loại tấn công, tên, và “Đã chạy N lượt” hoặc mức độ. Ô đang chọn có vạch đỏ dưới đáy.
2. Cột trái là khung mô phỏng do createSimulation() vẽ. Ngay dưới khung là nút “Lưu lượt chạy”, chỉ hiện khi đã có kết quả.
3. Cột phải rộng 320px: nhóm radio .choice chọn dữ liệu đầu vào (nhãn, giá trị chữ mono, ghi chú khi được chọn), công tắc “Bật `<tên biện pháp>`” kèm gợi ý, rồi khối “Lượt chạy của tôi”.
4. Dưới 1024px cột phải xuống dưới khung mô phỏng.

**Dữ liệu**

- Tình huống: api.list('attackScenarios', { where: { status: 'published' }, sort: 'id' }).
- Lượt chạy: api.list('progress', { where: { userId, kind: 'attackSim' }, sort: '-updatedAt' }).
- Lưu: api.create('progress', { userId, kind: 'attackSim', refId: scenario.id, status: 'completed', detail: { inputId, controlOn, result }, updatedAt }).

**Tương tác**

- Đổi tình huống: chọn lại đầu vào đầu tiên, tắt phòng thủ, về bước 1.
- Đổi đầu vào hoặc bật tắt phòng thủ: gọi stop() rồi tạo lại mô phỏng và đi tới đúng bước đang xem.
- onChange nhận state, trang dùng result để hiện nút lưu.
- Địa chỉ `?scenario=3` mở thẳng tình huống 3. Mã không tồn tại hoặc đang tắt thì hiện .callout vàng và mở tình huống đầu tiên.
- Phím mũi tên trái phải đổi bước khi con trỏ đang ở trong khung mô phỏng.

**Trạng thái phải có**

- Đang tải: khung giữ chỗ. Rỗng: “Chưa có tình huống nào đang mở”, nút sang bài giảng. Lỗi: nút Thử lại.
- Vô hiệu hóa: tình huống trong địa chỉ đang bị tắt. Hoàn thành: kết quả bị chặn, bị tấn công hoặc an toàn.
- Thành công: toast “Đã lưu lượt chạy”, danh sách bên phải có thêm dòng.

**Phải thử được, viết thành `tests/student-attack-sim.spec.mjs`**

- Tình huống 1, đầu vào b, tắt phòng thủ: chạy đủ 5 bước, kết quả “Bị tấn công”.
- Cùng đầu vào, bật Prepared Statement: dừng ở bước 3, có vạch trắng chặn mũi tên, nút Bước tiếp bị khóa.
- Đầu vào a: kết quả an toàn. Tình huống 2 đầu vào a dừng ở bước 2.
- Tình huống 4 đầu vào b: thẻ script hiện như chữ, không có gì chạy.
- Lưu xong tải lại trang, lượt chạy vẫn còn và ô tình huống ghi thêm một lượt.

**Commit gợi ý:** `feat: chọn tình huống, dữ liệu đầu vào và bật phòng thủ`, `feat: lưu lượt chạy mô phỏng vào tiến độ`, `style: khung mô phỏng một cột dưới 1024px`

**Câu hỏi**

- Máy trạng thái của mô phỏng gồm những biến nào? Biến nào quyết định kết quả?
- Vì sao tách attack-sim.js khỏi trang này?
- Vì sao tình huống 4 không được dùng innerHTML với input.value?
- Prepared Statement, xác thực hai lớp, mã hóa đầu ra, khóa FIDO2: mỗi thứ chặn ở bước nào và vì sao ở đúng bước đó?

### Khung bài nhận thức

Hàm `renderMessage` vẽ email, tin nhắn giả lập và `gradeAnswers` chấm điểm. Ba màn 06, 11, 12 cùng gọi, nên tên hàm, tham số và kết quả trả về phải giữ đúng như chú thích đầu tệp.

- **Tệp:** `js/modules/awareness.js`, `css/pages/awareness.css`
- **Đọc trước:** `db.json` (awarenessQuestions), `js/modules/ui.js`, `css/style.css`, `js/pages/teacher-exercise-build.js` và js/pages/teacher-grading.js (hai màn đang gọi hàm này)
- **Mockup:** [máy tính 06](../../design/mockups/desktop/06-student-security-awareness.png), [đã trả lời 06b](../../design/mockups/desktop/06b-student-security-awareness-da-tra-loi.png), [điện thoại 06](../../design/mockups/mobile/06-student-security-awareness.png)

**Cách làm**

1. renderMessage vẽ theo question.channel: email có khung thư đủ người gửi, địa chỉ, tiêu đề, nội dung, liên kết; message, app, phone là khung tin nhắn hoặc thông báo; qr, usb, web là khung mô tả. Khung luôn nền sáng vì đây là thứ đến từ bên ngoài.
2. Liên kết trong thư là `<button>` có dáng liên kết, không phải thẻ a thật. Rê chuột, chọn bằng bàn phím hoặc nhấn giữ thì hiện question.linkUrl ở thanh dưới cùng.
3. reveal = true: ghim số 1, 2, 3 vào đúng chỗ signals.at. Hai dấu hiệu cùng chỗ thì hai số đứng cạnh nhau.
4. gradeAnswers đã chạy đúng, giữ nguyên.
5. Thứ tự nên làm: email, liên kết, các kênh còn lại, ghim số.

**Phải thử được**

- Câu 2 (email) đủ người gửi, địa chỉ, tiêu đề, nội dung, liên kết; rê chuột vào liên kết thì hiện địa chỉ thật, bấm không đi đâu.
- Câu 12 có hai dấu hiệu cùng nằm ở nội dung: thấy cả hai số.
- Câu 5 (mã QR), 7 (ứng dụng), 13 (cuộc gọi), 14 (USB) vẽ đúng kiểu của mình.
- Đổi sang chế độ sáng: khung thư vẫn đọc rõ.
- Màn 11 và 12 hiện đúng thư với bản thật này.

**Commit gợi ý:** `feat: vẽ email, tin nhắn giả lập và ghim dấu hiệu lừa đảo`, `style: khung thư trên điện thoại`

**Câu hỏi**

- Vì sao liên kết trong thư là button mà không phải thẻ a?
- signals.at có mấy giá trị, mỗi giá trị ghim vào đâu?
- gradeAnswers tính điểm thế nào? 5 trên 6 câu đúng ra bao nhiêu?
- Vì sao khung thư luôn nền sáng dù trang đang tối?

<a id="man-06"></a>

### Màn 06 · Security Awareness

- **Người dùng:** Sinh viên. Tăng nhận thức bảo mật: nhận diện email / liên kết lừa đảo, nộp bài. CRUD: C/R/U — Nộp.
- **Vì sao có màn này:** P2 (nhận thức bảo mật còn yếu) → O4 (mô phỏng từng bước và bài nhận thức tương tác).
- **Tệp:** `pages/student/student-security-awareness.html`, `css/pages/student-security-awareness.css`, `js/pages/student-security-awareness.js`
- **Dùng lại:** `js/modules/awareness.js`, `css/pages/awareness.css`, `js/modules/auth.js`, `js/modules/validate.js`
- **Mockup:** [máy tính 06](../../design/mockups/desktop/06-student-security-awareness.png), [máy tính 06 nền sáng](../../design/mockups/desktop/06-student-security-awareness-nen-sang.png), [máy tính 06b](../../design/mockups/desktop/06b-student-security-awareness-da-tra-loi.png), [máy tính 06c](../../design/mockups/desktop/06c-student-security-awareness-ket-qua.png), [điện thoại 06](../../design/mockups/mobile/06-student-security-awareness.png), [wireframe 06](../../design/mockups/wireframe/06-student-security-awareness.png)

**Giao diện**

1. Góc trên bên phải: ô chọn bộ câu hỏi theo chương. Dưới là “Tình huống 2 trong 6” với các vạch tiến độ (xanh đúng, đỏ sai, trắng đang làm).
2. Cột trái: tình huống do renderMessage() vẽ như email hoặc tin nhắn thật. Cột phải: ba lựa chọn An toàn, Nghi ngờ, Nguy hiểm và nút “Chốt đáp án”.
3. Sau khi chốt (ảnh 06b): khối kết luận, danh sách dấu hiệu đánh số trùng với số ghim trên thư, khối xanh “Nên làm”, nút “Tình huống tiếp theo”.
4. Hết bài (ảnh 06c): danh sách từng câu đúng sai, điểm tự động, ô “Gặp ngoài đời, bạn sẽ làm gì?” và nút “Nộp bài”.

**Dữ liệu**

- Câu hỏi: api.list('awarenessQuestions', { where: { chapterId, status: 'published' }, sort: 'id' }).
- Bài đã nộp: api.list('submissions', { where: { studentId, chapterId } }).
- Nộp: api.create('submissions', { studentId, chapterId, title, answers, autoScore, score: null, feedback: '', status: 'pending', gradedBy: null, gradedAt: null, reflection, submittedAt }). answers và autoScore lấy từ gradeAnswers().
- Báo giảng viên: tạo notifications cho userId của giảng viên phụ trách (courses.teacherId), link tới pages/teacher/teacher-grading.html.

**Tương tác**

- Phải chọn rồi mới bấm được Chốt đáp án. Chốt rồi không đổi được.
- Lưu nháp sau mỗi câu vào localStorage khóa securelearn.awareness.`<userId>`.`<chapterId>`, tải lại trang vẫn làm tiếp. Nộp xong thì xóa nháp.
- Ô cảm nhận bắt buộc, tối thiểu 20 ký tự.
- Chương đang có bài Đang chờ: hiện trạng thái bài đó và nút “Hủy bài nộp” (setStatus cancelled, hỏi lại bằng confirmBox), không cho nộp bài thứ hai.
- Bài đã chấm thì hiện điểm, nhận xét và nút “Làm lại”.

**Trạng thái phải có**

- Tải; rỗng: “Chương này chưa có câu hỏi”; lỗi khi nộp: giữ nguyên đáp án.
- Đang chờ, hoàn thành (đã chấm), đã hủy.

**Phải thử được, viết thành `tests/student-security-awareness.spec.mjs`**

- Chương 4 có 6 tình huống. Trả lời đúng 5 câu thì điểm tự động là 8,3.
- Tải lại trang ở câu 3, bài vẫn ở câu 3 với các đáp án cũ.
- Nộp xong, vào vai giảng viên thấy bài trong trang Chấm bài.
- Hủy bài rồi nộp lại được.
- Địa chỉ thật của liên kết trong thư không bấm đi đâu được, chỉ hiện chữ.

**Commit gợi ý:** `feat: làm bài nhận thức từng tình huống kèm giải thích`, `feat: lưu nháp, nộp bài và hủy bài khi chưa chấm`, `fix: kiểm tra ô cảm nhận trước khi nộp bài nhận thức`

**Câu hỏi**

- Vì sao chấm ở trình duyệt chỉ dùng được cho mô phỏng? Người làm bài gian lận bằng cách nào?
- signals.at nối dấu hiệu với vị trí trên thư ra sao?
- Vì sao có mức “Nghi ngờ” mà không chỉ có đúng hoặc sai?
- Bản nháp để ở localStorage có rủi ro gì trên máy dùng chung?

---

<a id="task-02"></a>

## TASK-02 · HTML role 1: ba màn Khách

Gõ cho agent: `Làm TASK-02`

Ba màn người chưa đăng nhập nhìn thấy đầu tiên. Dựng HTML ngữ nghĩa trước, rồi mới tới dữ liệu, tương tác, CSS.

| | |
| --- | --- |
| Hạn | 22:00 ngày 26/12/2026 |
| Nhánh | `feature/task-02-trang-khach` |
| Màn hình | [01 Trang chủ](#man-01), [02 Xem mô phỏng mẫu](#man-02), [03 Góp ý chủ đề](#man-03) |
| Cần có trước | Không phải chờ. `js/modules/attack-sim.js` do TASK-04 (Bách) viết, chưa có thì bản tạm vẫn chạy được |
| Người duyệt PR | Vũ Gia Huy |
| Trello | [thẻ TASK-02](https://trello.com/c/5GKWI7aE) |

<a id="man-01"></a>

### Màn 01 · Trang chủ

- **Người dùng:** Khách. Giới thiệu & xem thử: xem khóa học, các module tấn công / nhận thức / mã hóa. CRUD: R.
- **Vì sao có màn này:** P1 (khó hình dung diễn biến một cuộc tấn công); P2 (nhận thức bảo mật còn yếu); P3 (mã hóa và xác thực trừu tượng, dễ nhầm) → O1 (hành trình người dùng rõ ràng).
- **Tệp:** `index.html`, `css/pages/index.css`, `js/pages/index.js`
- **Dùng lại:** `js/modules/auth.js`
- **Mockup:** [máy tính 01](../../design/mockups/desktop/01-index.png), [điện thoại 01](../../design/mockups/mobile/01-index.png), [wireframe 01](../../design/mockups/wireframe/01-index.png)

**Giao diện**

1. Khối mở đầu cao hết màn hình, nền là luồng dữ liệu vẽ bằng `js/modules/data-stream.js`: h1, câu dẫn, nút chính “Xem thử mô phỏng” (visitor-attack-preview) và nút phụ “Đăng ký học” (register). Đã đăng nhập thì nút phụ thành “Vào học”, trỏ tới HOME[role]. Đáy khối có ba con số đếm từ dữ liệu và nút “Dừng nền”.
2. Khối “Thử ngay”: trái là lời dẫn, phải là demo “Ô đăng nhập của một trang web” có công tắc Phòng thủ, ô Tên đăng nhập gõ được thật, khung “Máy đang thấy” và một .callout kết luận.
3. “Ba phần thực hành”: ba cột ngăn bằng đường kẻ, mỗi cột có icon, tên, một câu mô tả, số lượng đếm từ dữ liệu.
4. “Khóa An toàn thông tin”: mỗi chương một dòng gồm số thứ tự, tên, tóm tắt, liên kết tới phần thực hành hợp với chapters.module.
5. Khối cuối mời góp ý chủ đề, rồi `<footer class="footer">`.

**Dữ liệu**

- Khóa học: api.get('courses', 1). Chương: api.list('chapters', { where: { courseId: 1, status: 'published' }, sort: 'order' }).
- Đếm bản ghi published của lessons, attackScenarios, awarenessQuestions, cryptoLabs. Không viết cứng con số.

**Tương tác**

- Gõ tới đâu, khung “Máy đang thấy” đổi tới đó (sự kiện input).
- Tắt phòng thủ: SELECT * FROM users WHERE password = '…' AND username = '`<chữ vừa gõ>`', phần vừa gõ bọc trong `<mark>`. Bật phòng thủ: câu lệnh dùng dấu ?, giá trị nằm riêng ở dòng dưới.
- Kết luận khi tắt phòng thủ có ba trường hợp: điều kiện luôn đúng (đỏ, “Vào được mà không cần mật khẩu”); có dấu nháy nhưng chưa thành điều kiện (vàng, “Câu lệnh bị lỗi cú pháp”); còn lại (không tô màu, “Máy chủ kiểm tra mật khẩu như bình thường”). Bật phòng thủ thì luôn xanh.
- Nhận ra điều kiện luôn đúng bằng một hàm nhỏ isAlwaysTrue(text) so khớp chữ. Không chạy SQL thật.

**Trạng thái phải có**

- Khối chương có đủ tải, rỗng, lỗi.
- Khối mở đầu không cần dữ liệu nên vẫn dùng được khi API lỗi.

**Phải thử được, viết thành `tests/index.spec.mjs`**

- Gõ `' OR '1'='1` rồi `' OR 1=1 --` đều ra kết luận đỏ. Bật phòng thủ thì xanh.
- Gõ `<img src=x onerror=alert(1)>` chỉ thấy chữ, không có hộp thoại nào bật lên.
- `?state=error`: khối chương báo lỗi, khối demo vẫn chạy.
- Đăng nhập rồi quay lại trang chủ: nút phụ là “Vào học”.
- Bỏ hết thẻ link CSS trong DevTools: trang vẫn đọc được theo đúng thứ tự.

**Commit gợi ý:** `feat: dựng trang chủ với ô demo SQL injection`, `feat: lấy chương và số lượng bài từ mock API`, `style: trang chủ trên điện thoại`

**Câu hỏi**

- Khi nào dùng section, khi nào dùng article, div? Chỉ ngay trên trang này.
- Vì sao Prepared Statement chặn được, còn chặn ký tự ở trình duyệt thì không đủ?
- Sự kiện input khác change thế nào, vì sao ở đây cần input?
- Nếu gán thẳng chữ người dùng gõ vào innerHTML thì chuyện gì xảy ra?

<a id="man-02"></a>

### Màn 02 · Xem mô phỏng mẫu

- **Người dùng:** Khách. Xem thử mô phỏng: xem minh họa một cuộc tấn công phishing / brute-force. CRUD: R.
- **Vì sao có màn này:** P1 (khó hình dung diễn biến một cuộc tấn công) → O4 (mô phỏng từng bước và bài nhận thức tương tác).
- **Tệp:** `pages/visitor/visitor-attack-preview.html`, `css/pages/visitor-attack-preview.css`, `js/pages/visitor-attack-preview.js`
- **Dùng lại:** `js/modules/attack-sim.js`, `css/pages/attack-sim.css`
- **Mockup:** [máy tính 02](../../design/mockups/desktop/02-visitor-attack-preview.png), [điện thoại 02](../../design/mockups/mobile/02-visitor-attack-preview.png), [wireframe 02](../../design/mockups/wireframe/02-visitor-attack-preview.png)

**Giao diện**

1. Tab cho từng mô phỏng mẫu, dưới là khung mô phỏng do createSimulation() vẽ, rộng hết trang.
2. Khối cuối mời đăng ký: “Muốn tự đổi dữ liệu đầu vào và bật phòng thủ?”, nút tới register.html.
3. Khách chỉ xem đường đi của cuộc tấn công: không có ô chọn dữ liệu, không có công tắc phòng thủ.

**Dữ liệu**

- api.list('attackScenarios', { where: { status: 'published', isPublicSample: true }, sort: 'id' }).

**Tương tác**

- Tạo mô phỏng với inputId 'b' (đầu vào nguy hiểm), defense false.
- Đổi tab thì gọi stop() của mô phỏng cũ trước khi tạo cái mới, và ghi ?scenario=`<id>` lên địa chỉ bằng history.replaceState.
- Tới bước cuối thì hiện .callout: cuộc tấn công thành công, đăng ký để thử bật phòng thủ.
- Tab dùng được bằng phím mũi tên trái phải.

**Trạng thái phải có**

- Đang tải và lỗi như mẫu chung.
- Rỗng: “Quản trị viên chưa mở mô phỏng mẫu nào”, nút về trang chủ.
- Hoàn thành: đi hết 5 bước.

**Phải thử được, viết thành `tests/visitor-attack-preview.spec.mjs`**

- Thấy đúng hai tab: Email giả mạo ngân hàng, Dò mật khẩu tài khoản sinh viên.
- Bấm Tự chạy rồi đổi tab giữa chừng: tab mới không bị nhảy bước.
- Vào quyền quản trị, tắt “Cho khách xem” của một tình huống, tải lại trang này thì tab đó mất (thử sau khi màn 16 đã merge).
- Mở `?scenario=3` vào thẳng tab thứ hai.

**Commit gợi ý:** `feat: trang xem thử mô phỏng cho khách`, `feat: mở đúng mô phỏng theo địa chỉ`, `style: tab mô phỏng mẫu trên điện thoại`

**Câu hỏi**

- Trang này và student-attack-sim dùng chung phần nào, khác phần nào?
- Nếu quên gọi stop() khi đổi tab thì lỗi gì xảy ra?
- Vì sao dùng replaceState mà không dùng location.href?
- Vì sao tab là thẻ button còn lời mời đăng ký là thẻ a?

<a id="man-03"></a>

### Màn 03 · Góp ý chủ đề

- **Người dùng:** Khách. Đề xuất chủ đề: đề xuất chủ đề bảo mật cần bổ sung, xem trạng thái góp ý. CRUD: C/R.
- **Vì sao có màn này:** P2 (nhận thức bảo mật còn yếu) → O3 (CRUD và trạng thái nghiệp vụ).
- **Tệp:** `pages/visitor/visitor-topic-feedback.html`, `css/pages/visitor-topic-feedback.css`, `js/pages/visitor-topic-feedback.js`
- **Dùng lại:** `js/modules/validate.js`
- **Mockup:** [máy tính 03](../../design/mockups/desktop/03-visitor-topic-feedback.png), [điện thoại 03](../../design/mockups/mobile/03-visitor-topic-feedback.png), [wireframe 03](../../design/mockups/wireframe/03-visitor-topic-feedback.png)

**Giao diện**

1. Hai cột .split: trái là form, phải là 3 bước “Sau khi gửi”.
2. Form: Tên của bạn (không bắt buộc), Loại tấn công (select), Chủ đề, Vì sao cần chủ đề này (có đếm ký tự), nút “Gửi góp ý”.
3. Bên dưới: “Góp ý gần đây”, chip lọc Tất cả, Đang chờ, Đã duyệt, Bị từ chối. Mỗi dòng có chủ đề, người gửi, thời gian, câu trả lời của quản trị viên (reply) và nhãn trạng thái.

**Dữ liệu**

- Danh sách: api.list('topicFeedbacks', { sort: '-createdAt' }).
- Tạo: api.create('topicFeedbacks', { name: name || 'Khách', topic, attackType, reason, status: 'pending', reply: '' }).
- Báo cho quản trị viên: api.create('notifications', { userId: 1, title: 'Góp ý chủ đề mới', body: topic, link: 'pages/admin/admin-scenario-config.html', read: false }).

**Tương tác**

- Luật: loại tấn công bắt buộc; chủ đề 5 đến 80 ký tự; lý do 20 đến 300 ký tự; tên tối đa 40.
- Bộ đếm “54/300 ký tự” đổi theo từng phím.
- Gửi xong: toast, xóa form, dòng mới hiện trên cùng với nhãn Đang chờ.
- Khóa nút trong lúc gửi. Gửi lỗi thì giữ nguyên chữ đã gõ.

**Trạng thái phải có**

- Tải, rỗng, lỗi cho danh sách.
- Thành công: toast và dòng mới. Đang chờ, bị từ chối: nhãn trong danh sách.

**Phải thử được, viết thành `tests/visitor-topic-feedback.spec.mjs`**

- Lý do 19 ký tự bị báo lỗi ngay dưới ô, con trỏ nhảy vào ô sai đầu tiên.
- Gửi chủ đề `<b>test</b>`: danh sách hiện đúng các dấu < >, không in đậm.
- Bấm nút gửi hai lần thật nhanh chỉ tạo một góp ý.
- Lọc “Bị từ chối” thấy góp ý về Wi-Fi hàng xóm kèm lý do.

**Commit gợi ý:** `feat: form góp ý chủ đề có kiểm tra dữ liệu`, `feat: danh sách góp ý và lọc theo trạng thái`, `style: trang góp ý trên điện thoại`

**Câu hỏi**

- Vì sao kiểm tra ở trình duyệt vẫn cần dù máy chủ thật cũng kiểm tra?
- checkForm() tìm ô sai đầu tiên bằng cách nào?
- Bấm hai lần mà không khóa nút thì điều gì xảy ra?
- aria-describedby giúp ai và giúp thế nào?

---

<a id="task-09"></a>

## TASK-09 · Đăng nhập, đăng ký, phòng thủ

Gõ cho agent: `Làm TASK-09`

Hai màn vào hệ thống và màn ôn tập phòng thủ của sinh viên.

| | |
| --- | --- |
| Hạn | 22:00 ngày 27/12/2026 |
| Nhánh | `feature/task-09-dang-nhap-dang-ky` |
| Màn hình | [17 Đăng nhập](#man-17), [18 Đăng ký](#man-18), [08 Phòng thủ & checklist](#man-08) |
| Cần có trước | Không phải chờ. `js/modules/password-strength.js` do TASK-10 (Huy) viết, chưa có thì bản tạm vẫn chạy được |
| Người duyệt PR | Vũ Gia Huy |
| Trello | [thẻ TASK-09](https://trello.com/c/MUGSFccO) |

<a id="man-17"></a>

### Màn 17 · Đăng nhập

- **Người dùng:** mọi vai trò. Vào đúng vai trò: đăng nhập, khóa tạm sau 5 lần sai. CRUD: R.
- **Vì sao có màn này:** O1 (hành trình người dùng rõ ràng).
- **Tệp:** `login.html`, `css/pages/login.css`, `js/pages/login.js`
- **Dùng lại:** `js/modules/auth.js`, `js/modules/validate.js`
- **Mockup:** [máy tính 17](../../design/mockups/desktop/17-login.png), [máy tính 17b](../../design/mockups/desktop/17b-login-tam-khoa.png), [điện thoại 17](../../design/mockups/mobile/17-login.png), [wireframe 17](../../design/mockups/wireframe/17-login.png)

**Giao diện**

1. Khung `.auth`: form ở bên trái, hình luồng dữ liệu ở bên phải. Từ trên xuống: tiêu đề, ô Email, ô Mật khẩu có nút con mắt để hiện hoặc ẩn, nút chính “Đăng nhập”, liên kết “Quên mật khẩu?” cùng hàng.
2. Khối “Vào nhanh để xem thử” giữ lại ba nút data-demo đang có, đặt dưới form.
3. Dòng cuối “Chưa có tài khoản? Đăng ký”.
4. Trạng thái tạm khóa xem ảnh 17b: .callout đỏ đếm ngược, nút Đăng nhập bị khóa.

**Dữ liệu**

- Đăng nhập bằng signIn(email, password). Hàm này ném lỗi có sẵn câu thông báo cho sai mật khẩu, chờ duyệt, bị từ chối, bị vô hiệu hóa: hiện đúng error.message trong .callout.
- Thành công thì chuyển tới nextPage(user).

**Tương tác**

- Sai 5 lần liên tiếp thì khóa 30 giây. Lưu { fails, until } vào localStorage khóa securelearn.login để tải lại trang vẫn còn khóa.
- Đồng hồ đếm ngược từng giây bằng setInterval, hết giờ thì mở lại nút và đặt fails về 0.
- Đăng nhập đúng thì xóa bộ đếm.
- Đã có phiên thì vào thẳng nextPage(currentUser()), không hiện form.

**Trạng thái phải có**

- Thành công: chuyển trang.
- Lỗi: sai email hoặc mật khẩu, không nói sai phần nào.
- Đang chờ, bị từ chối, vô hiệu hóa: câu thông báo lấy từ auth.js.

**Phải thử được, viết thành `tests/login.spec.mjs`**

- sv@securelearn.test với SecureLearn@2026 vào đúng bảng điều khiển sinh viên.
- dat@securelearn.test báo đang chờ duyệt, test123@ báo bị từ chối, yen@ báo vô hiệu hóa.
- Sai 5 lần thì khóa, tải lại trang vẫn đếm tiếp.
- Mở một trang sinh viên khi chưa đăng nhập, đăng nhập xong quay lại đúng trang đó.
- login.html?next=https://example.com vẫn chỉ đưa về bảng điều khiển của mình.

**Commit gợi ý:** `feat: dựng form đăng nhập và báo lỗi theo trạng thái tài khoản`, `feat: khóa tạm 30 giây sau 5 lần đăng nhập sai`, `style: trang đăng nhập trên điện thoại`

**Câu hỏi**

- Vì sao chỉ báo chung “Sai email hoặc mật khẩu”?
- Khóa tạm ở trình duyệt có chặn được kẻ dò mật khẩu thật không? Hệ thống thật khóa ở đâu?
- sessionStorage và localStorage khác nhau thế nào, vì sao phiên dùng sessionStorage?
- Open redirect là gì và nextPage() chặn ra sao?

<a id="man-18"></a>

### Màn 18 · Đăng ký

- **Người dùng:** mọi vai trò. Tạo tài khoản: đăng ký tài khoản sinh viên, đo độ mạnh mật khẩu, chờ duyệt. CRUD: C.
- **Vì sao có màn này:** P2 (nhận thức bảo mật còn yếu) → O1 (hành trình người dùng rõ ràng).
- **Tệp:** `register.html`, `css/pages/register.css`, `js/pages/register.js`
- **Dùng lại:** `js/modules/auth.js`, `js/modules/validate.js`, `js/modules/password-strength.js`, `assets/data/common-passwords.json`
- **Mockup:** [máy tính 18](../../design/mockups/desktop/18-register.png), [điện thoại 18](../../design/mockups/mobile/18-register.png), [wireframe 18](../../design/mockups/wireframe/18-register.png)

**Giao diện**

1. Khung `.auth` như màn 17: Họ và tên, Email, Lớp (select), Mật khẩu có nút hiện ẩn, thước đo độ mạnh kèm danh sách tiêu chí, Nhập lại mật khẩu, ô đồng ý “Tôi chỉ dùng kiến thức trong khóa để phòng thủ.”, nút “Gửi đăng ký”.
2. Dòng cuối “Đã có tài khoản? Đăng nhập”.
3. Gửi xong: thay cả form bằng .callout vàng báo tài khoản đang chờ duyệt và nút về trang đăng nhập.

**Dữ liệu**

- Chính sách: api.list('passwordPolicies', { where: { status: 'active' } }), lấy bản ghi đầu. Danh sách phổ biến: loadData('common-passwords').
- Lớp: lấy các className khác nhau từ users, bỏ giá trị rỗng.
- Kiểm tra email trùng: api.list('users', { where: { email } }) với email đã trim và viết thường.
- Tạo: api.create('users', { name, email, role: 'student', className, status: 'pending', ...(await hashPassword(password)) }).
- Báo quản trị viên: tạo notifications cho userId 1, link tới pages/admin/admin-user-management.html.

**Tương tác**

- Gõ mật khẩu tới đâu, renderStrength() vẽ lại tới đó.
- Phải đạt đủ tiêu chí của chính sách mới gửi được.
- Nhập lại mật khẩu dùng luật sameAs.
- Email trùng: báo lỗi ngay dưới ô Email.

**Trạng thái phải có**

- Lỗi: từng ô và lỗi khi gửi. Đang chờ: màn hình sau khi gửi.

**Phải thử được, viết thành `tests/register.spec.mjs`**

- Mật khẩu matkhau123 bị báo nằm trong danh sách phổ biến.
- Đăng ký xong, đăng nhập bằng tài khoản đó thấy câu “đang chờ quản trị viên duyệt”.
- Vào vai quản trị viên thấy tài khoản mới trong Quản lý người dùng.
- Mở http://localhost:3000/users: tài khoản vừa tạo chỉ có salt và passwordHash, không có mật khẩu gốc.

**Commit gợi ý:** `feat: form đăng ký và đo độ mạnh mật khẩu`, `feat: tạo tài khoản ở trạng thái chờ duyệt`, `fix: báo lỗi khi email đã được dùng`

**Câu hỏi**

- Muối (salt) giải quyết vấn đề gì? Hai người trùng mật khẩu thì passwordHash có giống nhau không?
- Vì sao hệ thống thật dùng bcrypt hoặc Argon2 thay cho SHA-256?
- Báo “Email đã được dùng” có làm lộ thông tin không? Cách xử lý khác là gì?

<a id="man-08"></a>

### Màn 08 · Phòng thủ & checklist

- **Người dùng:** Sinh viên. Nắm cách phòng thủ: checklist phòng thủ, quy trình ứng phó sự cố, flashcard + đố nhanh. CRUD: R.
- **Vì sao có màn này:** P1 (khó hình dung diễn biến một cuộc tấn công); P3 (mã hóa và xác thực trừu tượng, dễ nhầm) → O4 (mô phỏng từng bước và bài nhận thức tương tác).
- **Tệp:** `pages/student/student-defense-guide.html`, `css/pages/student-defense-guide.css`, `js/pages/student-defense-guide.js`
- **Dùng lại:** `assets/data/defense-guide.json`, `assets/data/flashcards.json`, `js/modules/auth.js`
- **Mockup:** [máy tính 08](../../design/mockups/desktop/08-student-defense-guide.png), [máy tính 08b](../../design/mockups/desktop/08b-student-defense-guide-the-ghi-nho.png), [điện thoại 08](../../design/mockups/mobile/08-student-defense-guide.png), [wireframe 08](../../design/mockups/wireframe/08-student-defense-guide.png)

**Giao diện**

1. Ba tab: Checklist, Thẻ ghi nhớ, Đố nhanh.
2. Checklist: chip chọn loại tấn công, “3/5 việc”, thanh tiến độ, danh sách ô tích. Cột phải: 6 bước xử lý sự cố đánh số.
3. Thẻ ghi nhớ (ảnh 08b): chip chọn nhóm, “Thẻ 4 trong 5”, thẻ lớn ở giữa, ba nút Lật thẻ, Chưa nhớ, Đã nhớ. Cột phải: lời mời chơi đố nhanh và kỷ lục.
4. Đố nhanh: định nghĩa ở trên, 4 thuật ngữ để chọn, đồng hồ 60 giây, điểm hiện tại.

**Dữ liệu**

- loadData('defense-guide') trả về { checklists, incidentSteps }. loadData('flashcards') trả về 14 thẻ { id, term, definition, group }.
- Dấu tích: localStorage khóa securelearn.checklist.`<userId>`. Kỷ lục: securelearn.quiz.`<userId>`. Đây là sở thích cá nhân nên không qua api.

**Tương tác**

- Tích một ô thì thanh tiến độ đổi ngay, tải lại vẫn còn.
- Lật thẻ bằng nút hoặc phím cách. “Chưa nhớ” đưa thẻ xuống cuối hàng, “Đã nhớ” bỏ thẻ khỏi hàng. Hết hàng thì báo hoàn thành và cho học lại.
- Đố nhanh: mỗi câu lấy 1 thẻ đúng và 3 thẻ sai ngẫu nhiên, trộn thứ tự. Đúng được 1 điểm, sai thì tô đáp án đúng rồi sang câu sau. Hết 60 giây thì dừng.
- `?tab=flash` hoặc `?tab=quiz` mở thẳng tab đó.

**Trạng thái phải có**

- Tải và lỗi khi đọc hai tệp dữ liệu. Rỗng: nhóm không có thẻ nào.
- Hoàn thành: tích đủ checklist, nhớ hết thẻ, hết giờ đố nhanh.

**Phải thử được, viết thành `tests/student-defense-guide.spec.mjs`**

- Tích 3 ô của Phishing, sang SQL Injection rồi quay lại: vẫn 3/5.
- Nhóm Mật mã có 5 thẻ, bấm Đã nhớ 5 lần thì hiện hoàn thành.
- Trong đố nhanh, không bao giờ có hai lựa chọn trùng nhau.
- Đổi tab khi đang chơi thì đồng hồ dừng.

**Commit gợi ý:** `feat: checklist phòng thủ và quy trình xử lý sự cố`, `feat: thẻ ghi nhớ và đố nhanh 60 giây`, `style: trang phòng thủ trên điện thoại`

**Câu hỏi**

- Thuật toán trộn mảng (Fisher–Yates) chạy thế nào? Vì sao không dùng sort(() => Math.random() - 0.5)?
- Vì sao phải clearInterval khi đổi tab?
- Vì sao 6 bước xử lý sự cố để Ngăn chặn trước Loại bỏ?

---

<a id="task-03"></a>

## TASK-03 · Responsive CSS toàn dự án

Gõ cho agent: `Làm TASK-03`

Rà cả 24 màn ở 360, 768, 1024, 1440px sau khi mọi màn đã vào dev.

| | |
| --- | --- |
| Hạn | 12:00 ngày 28/12/2026 |
| Nhánh | `feature/task-03-responsive` |
| Màn hình | Không có |
| Cần có trước | Mọi màn đã vào `dev` |
| Người duyệt PR | Vũ Gia Huy |
| Trello | [thẻ TASK-03](https://trello.com/c/16rsayz1) |

### Rà co giãn 24 màn

Rà cả 24 màn ở 360, 768, 1024, 1440px. Chỉ bắt đầu khi mọi màn đã vào `dev`: `npm run progress` không còn ghi “phải chờ”.

- **Tệp:** `css/`, `tests/responsive.spec.mjs`

**Cách làm**

1. `npm test` đã dò tràn ngang và lỗi tiếp cận ở bốn chiều rộng này. Phần còn lại phải nhìn bằng mắt: viết một bài thử tạm (không commit) chụp từng trang ở 360, 768, 1024px, cả lúc mở menu và hộp thoại, rồi xem hết ảnh.
2. Tìm chữ bị cắt, khoảng trống lạ, bảng khó đọc, nút và liên kết trong menu thấp hơn 44px trên điện thoại.
3. Lỗi của thành phần dùng chung thì sửa trong css/responsive.css. Lỗi riêng của một trang thì sửa ở cuối css/pages/`<trang>`.css.
4. Không dùng !important, không thêm mốc mới ngoài 1024, 768, 480. Không sửa HTML và JavaScript.
5. Ghi vào PR.md một bảng: trang, chiều rộng, lỗi, sửa ở đâu.

**Phải thử được**

- Bảng thành thẻ ở dưới 768px và có tên cột.
- Menu trượt mở, đóng, thoát bằng phím Esc, con trỏ về lại nút mở.
- Nút và liên kết trong menu cao tối thiểu 44px ở 360px.
- Xoay ngang điện thoại (740 × 360): đầu trang không che hết nội dung.

**Commit gợi ý:** `style: sửa tràn ngang ở 360px cho thành phần dùng chung`, `style: nút và bảng dễ bấm hơn trên điện thoại`

**Câu hỏi**

- Vì sao dự án dùng max-width (desktop trước) chứ không phải min-width?
- minmax(0, 1fr) khác 1fr ở chỗ nào? Vì sao nó chặn được tràn ngang?
- Bảng đổi thành thẻ nhờ những thuộc tính CSS nào?

---

<a id="lam-lai"></a>

## Bài làm lại

Dùng cho `Hỏi tôi TASK-xx` và `Luyện bảo vệ màn xx`. Mỗi bài 10 phút, sinh viên tự gõ.

**Màn 05 · Attack Simulation**

1. Làm lại chip lọc loại tấn công từ đầu, không nhìn code cũ.
2. Đổi khối “Lượt chạy của tôi” thành bảng có cột Tình huống, Phòng thủ, Kết quả.
3. Đổi tốc độ tự chạy và thêm nút Tạm dừng.
4. Xử lý khi API trả về danh sách rỗng.

**Màn 06 · Security Awareness**

1. Thêm bộ lọc theo kênh: email, tin nhắn, mã QR, cuộc gọi.
2. Thêm đồng hồ đếm giờ 30 giây cho mỗi tình huống.
3. Thêm nút “Bỏ qua, quay lại sau”.
4. Xử lý chương không có câu hỏi.

**Màn 01 · Trang chủ**

1. Thêm chip lọc chương theo phần thực hành.
2. Đổi “Ba phần thực hành” từ ba cột thành ba thẻ .card.
3. Thêm nhãn “Đã học xong” cho chương mà người đăng nhập đã học hết bài.

**Màn 02 · Xem mô phỏng mẫu**

1. Đổi tab thành ô chọn (select) khi màn hình nhỏ hơn 480px.
2. Thêm bộ lọc theo mức độ Cơ bản, Trung bình.
3. Xử lý khi không có mô phỏng mẫu nào.

**Màn 03 · Góp ý chủ đề**

1. Thêm ô Email không bắt buộc, có kiểm tra định dạng.
2. Thêm bộ lọc theo loại tấn công.
3. Đổi danh sách góp ý thành lưới thẻ hai cột.

**Màn 17 · Đăng nhập**

1. Thêm ô “Nhớ email này” và điền sẵn email ở lần sau.
2. Đổi thời gian khóa tăng dần: 30 giây, 60 giây, 120 giây.
3. Thêm trạng thái “Đang kiểm tra…” trên nút trong lúc chờ.

**Màn 18 · Đăng ký**

1. Thêm ô số điện thoại có kiểm tra 10 chữ số.
2. Đổi ô chọn lớp thành nhóm .choice.
3. Thêm nút gợi ý một cụm mật khẩu dài.

**Màn 08 · Phòng thủ & checklist**

1. Thêm một thẻ ghi nhớ mới vào flashcards.json và thấy số thẻ của nhóm tăng.
2. Đổi checklist thành bảng có cột Việc, Trạng thái.
3. Thêm nút “Bỏ tích tất cả” có hỏi lại.

---

<a id="task-06"></a>

## TASK-06 · Tùy chọn: AI-2 Giải thích một tình huống tấn công

Gõ cho agent: `Làm TASK-06, AI-2`. Chỉ làm khi mọi việc ở trên đã xong. Nhánh `feature/task-06-ai-2`, là một khối nhỏ trong màn `student-security-awareness`.

Đây là AI mô phỏng: JavaScript chạy theo quy tắc, dữ liệu từ JSON. Không gọi LLM thật, không cần khóa API. Trên giao diện ghi rõ “Bản mô phỏng, trả lời theo quy tắc có sẵn”.

- **Tệp:** `js/modules/ai-explainer.js` (mới), `assets/data/ai-2.json` (mới, nếu cần bảng luật), ba tệp của màn `student-security-awareness`
- **Nhập:** Đoạn mô tả tình huống, ví dụ “email nhận việc yêu cầu nhập mật khẩu”, từ 20 đến 500 ký tự.
- **Xử lý:** Bảng dấu hiệu trong JSON: mỗi dấu hiệu có các cụm từ cần tìm, mức nguy hiểm, lời giải thích, cách phòng thủ. Tìm cụm từ (bỏ dấu bằng fold()), cộng điểm, xếp loại An toàn, Nghi ngờ, Nguy hiểm.
- **Luồng bắt buộc:** Nhập → Kiểm tra → Đang xử lý (giả lập 800ms) → Kết quả → Giải thích → Chấp nhận, Sửa hoặc Từ chối → Lưu
- **Khi không chắc:** Dưới 20 ký tự là không đủ dữ liệu. Chỉ khớp một dấu hiệu yếu là không chắc chắn, mời mô tả thêm.
- **Lỗi:** `?state=error` hiện lỗi và cho thử lại. Người dùng luôn có đủ: Chỉnh sửa, Thử lại, Bỏ qua, Báo cáo, Dùng thủ công
- **Lưu:** `api.create('aiTutorLogs', { userId, feature, input, output, decision })`, decision là accepted, edited, rejected hoặc reported. Người dùng xóa được nhật ký của mình bằng `api.remove('aiTutorLogs', id)`.
- **Thứ tự nên làm:** hàm xử lý thuần không đụng DOM, kèm 5 ví dụ vào và ra; giao diện và đủ trạng thái; lưu, xóa nhật ký
