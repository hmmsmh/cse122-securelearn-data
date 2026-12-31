# Việc của Vũ Gia Huy

Phụ trách vai trò Giảng viên, dữ liệu và mock API, hai màn Sinh viên về tiến độ và mã hóa, một phần màn dùng chung, kiểm thử.

Mở agent trong thư mục dự án rồi gõ một câu là đủ. Phần đặc tả bên dưới viết cho agent đọc, bạn không phải làm theo từng dòng.

| Bạn muốn | Gõ |
| --- | --- |
| Làm hết việc của mình | `Tôi là Huy. Làm hết việc của tôi.` |
| Làm một việc | `Làm TASK-05` |
| Nhận xét PR của Bách | `Tôi là Huy. Duyệt PR giúp tôi.` |
| Kiểm tra mình đã hiểu | `Hỏi tôi TASK-05` |

Những câu khác: [Câu lệnh cho agent](README.md). Chưa cài gì thì xem [lần đầu](../huong-dan.md#cai-may).

| Hạn | Việc | Màn hình |
| --- | --- | --- |
| 22:00 ngày 24/12 | [TASK-05](#task-05) Mock API và trang Thông báo | 22 |
| 22:00 ngày 25/12 | [TASK-10](#task-10) Tiến độ sinh viên và phòng thí nghiệm mã hóa | 04, 07 |
| 22:00 ngày 26/12 | [TASK-11](#task-11) Soạn tình huống và bài tập | 10, 11 |
| 22:00 ngày 27/12 | [TASK-12](#task-12) Chấm bài, quên mật khẩu, hồ sơ | 12, 19, 20 |
| 18:00 ngày 28/12 | [TASK-07](#task-07) Kiểm thử đa trình duyệt | – |

Khi bảo vệ, Huy phải tự chạy và giảng được trọn [luồng “Giảng viên soạn bài, chấm, sinh viên nhận kết quả”](../screen-list.md#luong-sv2).

---

<a id="task-05"></a>

## TASK-05 · Mock API và trang Thông báo

Gõ cho agent: `Làm TASK-05`

Kiểm tra lớp dữ liệu, viết kịch bản cho tình huống Wi-Fi công cộng, rồi dựng trang Thông báo.

| | |
| --- | --- |
| Hạn | 22:00 ngày 24/12/2026 |
| Nhánh | `feature/task-05-mock-api-thong-bao` |
| Màn hình | [22 Thông báo](#man-22) |
| Cần có trước | Không |
| Người duyệt PR | Đinh Hải Anh |
| Trello | [thẻ TASK-05](https://trello.com/c/vZepaIae) |

### Lớp dữ liệu

Khung mock API đã chạy được. Việc ở đây là kiểm tra dữ liệu mẫu và viết trọn tình huống số 5 “Đọc trộm dữ liệu trên Wi-Fi công cộng”, đang để trống.

- **Tệp:** `db.json`, `js/api.js`
- **Đọc trước:** `js/api.js`, `js/modules/validate.js`, `scripts/check.mjs`, `db.json` (tình huống số 1 là mẫu cấu trúc)

**Cách làm**

1. Đối chiếu 10 thực thể tối thiểu của đề với db.json: users, courses, chapters, lessons, attackScenarios, awarenessQuestions, cryptoLabs, submissions, passwordPolicies, aiTutorLogs. Đủ trạng thái nào, thiếu gì.
2. Kiểm tra khóa ngoài: mọi chapterId, studentId, questionId, userId đều trỏ tới bản ghi có thật.
3. Viết tình huống 5: 3 đến 4 nodes, 3 inputs (có loại vô hại và loại nguy hiểm), control có stopsAt, đủ ba outcomes, đúng 5 steps, mỗi bước đủ title, from, to, data, attack, defense.
4. Giữ status là draft để sau này thử nút “Mở cho lớp”. Tên miền dùng đuôi .example.
5. Không đổi các bản ghi đang có, vì bài thử của nhiều màn dựa vào chúng.

**Phải thử được**

- Tìm “chau” trong users ra đúng một người, dù gõ không dấu.
- Sửa tên một tài khoản, tải lại trang vẫn là tên mới; `?reset=1` thì trở về như cũ.
- Tình huống 5 có đủ 5 bước, mỗi bước đủ hai làn.
- `npm run check` báo Ổn.

**Commit gợi ý:** `feat: viết kịch bản đọc trộm dữ liệu trên Wi-Fi công cộng`

**Câu hỏi**

- Vì sao mọi trang gọi qua api mà không gọi fetch trực tiếp?
- Hàm fold() bỏ dấu tiếng Việt bằng cách nào? Vì sao phải xử lý riêng chữ đ?
- Hai lệnh editTable chạy cùng lúc thì mất dữ liệu thế nào? Biến lastEdit giải quyết ra sao?
- GitHub Pages không chạy được JSON Server. Trang demo lấy dữ liệu từ đâu?

<a id="man-22"></a>

### Màn 22 · Thông báo

- **Người dùng:** mọi vai trò. Nhận phản hồi: xem thông báo chấm bài, đánh dấu đã đọc. CRUD: R/U.
- **Vì sao có màn này:** P4 (giảng viên khó giao và chấm nhất quán) → O3 (CRUD và trạng thái nghiệp vụ).
- **Tệp:** `notifications.html`, `css/pages/notifications.css`, `js/pages/notifications.js`
- **Dùng lại:** `js/modules/auth.js`, `js/modules/ui.js` (url, formatDate)
- **Mockup:** [máy tính 22](../../design/mockups/desktop/22-notifications.png), [điện thoại 22](../../design/mockups/mobile/22-notifications.png), [wireframe 22](../../design/mockups/wireframe/22-notifications.png)

**Giao diện**

1. Nút “Đánh dấu tất cả đã đọc” ở đầu trang.
2. Chip Tất cả và Chưa đọc có số đếm.
3. Danh sách: chấm đỏ kèm chữ ẩn “Chưa đọc”, tiêu đề, nội dung, giờ, nút “Mở”.

**Dữ liệu**

- api.list('notifications', { where: { userId }, sort: '-createdAt' }).
- Đọc một cái: api.update('notifications', id, { read: true }) rồi chuyển tới url(link).
- Đọc tất cả: gọi update cho từng thông báo chưa đọc bằng Promise.all.

**Tương tác**

- Bấm “Mở” thì đánh dấu đã đọc trước rồi mới chuyển trang.
- Đánh dấu tất cả xong thì số trên chuông biến mất ngay.
- Nút “Đánh dấu tất cả” bị khóa khi không còn thông báo chưa đọc.
- link chỉ được là đường dẫn trong dự án. Gặp http: hoặc // thì bỏ qua và báo lỗi.

**Trạng thái phải có**

- Tải, lỗi. Rỗng: “Chưa có thông báo nào”. Lọc Chưa đọc mà hết: “Bạn đã đọc hết”.

**Phải thử được, viết thành `tests/notifications.spec.mjs`**

- sv@ có 3 thông báo, 1 chưa đọc. Chuông hiện số 1.
- Mở thông báo đầu: tới bảng điều khiển, quay lại thấy đã đọc.
- admin@ có 2 thông báo chưa đọc, dẫn đúng tới Quản lý người dùng và Cấu hình.
- `?state=empty` hiện trạng thái rỗng.

**Commit gợi ý:** `feat: danh sách thông báo và lọc chưa đọc`, `feat: đánh dấu đã đọc từng cái và tất cả`, `style: thông báo trên điện thoại`

**Câu hỏi**

- Vì sao phải await update trước khi đổi location.href?
- api.js xếp hàng các lần ghi bằng biến lastEdit. Bỏ hàng đợi đó thì nút “Đánh dấu tất cả đã đọc” hỏng thế nào?
- Vì sao chấm đỏ cần thêm chữ ẩn?

---

<a id="task-10"></a>

## TASK-10 · Tiến độ sinh viên và phòng thí nghiệm mã hóa

Gõ cho agent: `Làm TASK-10`

Bảng điều khiển của sinh viên và sáu bài thực hành mã hóa, xác thực.

| | |
| --- | --- |
| Hạn | 22:00 ngày 25/12/2026 |
| Nhánh | `feature/task-10-tien-do-ma-hoa` |
| Màn hình | [04 Bảng điều khiển sinh viên](#man-04), [07 Crypto & Auth Lab](#man-07) |
| Cần có trước | Không |
| Ai dùng lại | TASK-11 (Huy), TASK-09 (Bách), TASK-12 (Huy) |
| Người duyệt PR | Đinh Hải Anh |
| Trello | [thẻ TASK-10](https://trello.com/c/XeUFZPri) |

<a id="man-04"></a>

### Màn 04 · Bảng điều khiển sinh viên

- **Người dùng:** Sinh viên. Theo dõi tiến độ: xem điểm, mức hoàn thành các module, đọc bài giảng. CRUD: R.
- **Vì sao có màn này:** P2 (nhận thức bảo mật còn yếu); P3 (mã hóa và xác thực trừu tượng, dễ nhầm) → O1 (hành trình người dùng rõ ràng); O3 (CRUD và trạng thái nghiệp vụ).
- **Tệp:** `pages/student/student-dashboard.html`, `css/pages/student-dashboard.css`, `js/pages/student-dashboard.js`. Sửa thêm: `js/modules/lesson-view.js` (đang là bản tạm, màn 11 dùng lại)
- **Dùng lại:** `js/modules/auth.js`
- **Mockup:** [máy tính 04](../../design/mockups/desktop/04-student-dashboard.png), [máy tính 04b](../../design/mockups/desktop/04b-student-dashboard-doc-bai-giang.png), [điện thoại 04](../../design/mockups/mobile/04-student-dashboard.png), [wireframe 04](../../design/mockups/wireframe/04-student-dashboard.png)

**Giao diện**

1. Trên cùng: dải `.banner` có phần trăm hoàn thành học phần, thanh tiến độ và “Việc nên làm tiếp” gồm tên việc, câu giải thích, nút chính.
2. Cột trái, khối “Bài đã nộp”: chip Tất cả, Đang chờ, Đã chấm; bảng có cột Bài nhận thức, Nộp lúc, Điểm, Trạng thái, Nhận xét.
3. Cột trái, khối “Bài giảng”: chip Tất cả, Chưa học, Đã học; danh sách nhóm theo chương, mỗi bài có số phút, “đã học” và nút Đọc hoặc Đọc lại.
4. Cột phải: “Tiến độ của bạn” với bốn thanh .progress: Bài giảng, Mô phỏng tấn công, Bài nhận thức đạt, Phòng thí nghiệm.
5. Đọc bài (ảnh 04b): `<dialog class="dialog">` có dòng “Chương 1, bài 1 trong 3, 8 phút”, nội dung, nút “Bài tiếp theo” và “Đánh dấu đã học”.

**Dữ liệu**

- Lấy song song bằng Promise.all: chapters, lessons, attackScenarios, cryptoLabs (đều status published), submissions theo studentId, progress theo userId.
- Đếm tiến độ theo số refId không trùng của từng kind. Sinh viên chạy một mô phỏng ba lần vẫn chỉ tính một.
- Đánh dấu đã học: api.create('progress', { userId, kind: 'lesson', refId, status: 'completed', detail: {}, updatedAt }), chỉ tạo khi chưa có.
- renderLesson(container, lesson) trong js/modules/lesson-view.js vẽ đủ 6 loại khối: text, note, code có text; steps có items; compare có left và right, mỗi bên { title, items }; lanes có attack và defense.

**Tương tác**

- nextStep() chọn việc theo thứ tự: có bài Chưa đạt thì học lại chương đó; mô phỏng chưa chạy; bài giảng chưa học; chương chưa nộp bài nhận thức; xong hết thì chúc mừng và mời ôn thẻ ghi nhớ. Nút dẫn đúng chỗ, ví dụ student-attack-sim.html?scenario=3.
- Bấm “Xem” ở cột Nhận xét thì mở hộp thoại có điểm, nhận xét và người chấm.
- Chip lọc không tải lại dữ liệu, chỉ vẽ lại từ mảng đã có.
- `?lesson=3` mở thẳng bài giảng 3.
- Đánh dấu xong thì thanh tiến độ đổi ngay, không tải lại trang.

**Trạng thái phải có**

- Tải, lỗi cho cả trang. Rỗng: “Bạn chưa nộp bài nào”, nút sang bài nhận thức.
- Đang chờ, Đạt, Chưa đạt, Đã hủy: dùng badge(). Hoàn thành: bài đã học, thanh đủ 100%.

**Phải thử được, viết thành `tests/student-dashboard.spec.mjs`**

- Tài khoản sv@: bài giảng 4/9, mô phỏng 2/4, bài nhận thức đạt 1/4, phòng thí nghiệm 2/6. Sai số nào thì xem lại cách đếm.
- Việc nên làm tiếp của sv@ là mô phỏng Brute-force.
- Đăng nhập khanh@securelearn.test: việc nên làm tiếp là học lại chương 4 vì bài chương đó Chưa đạt.
- Đọc bài 2, bấm Đánh dấu đã học: thanh thành 5/9, tải lại vẫn 5/9.
- Mở hộp thoại bằng Enter, đóng bằng Esc, con trỏ quay về đúng nút vừa bấm.

**Commit gợi ý:** `feat: bảng điều khiển sinh viên với tiến độ và bài đã nộp`, `feat: đọc bài giảng và đánh dấu đã học`, `style: bảng điều khiển sinh viên trên điện thoại`

**Câu hỏi**

- Vì sao đếm bằng Set mà không đếm số dòng progress?
- Promise.all khác gọi await lần lượt ở điểm nào? Một lệnh lỗi thì sao?
- Vì sao bài giảng lưu thành các khối dữ liệu thay vì lưu HTML trong db.json?
- showModal() cho bạn sẵn những gì mà một thẻ div không có?

<a id="man-07"></a>

### Màn 07 · Crypto & Auth Lab

- **Người dùng:** Sinh viên. Hiểu mã hóa / xác thực: thử mã hóa, đo mật khẩu, xem cây mật khẩu và ma trận xác thực. CRUD: C/R/U — Lưu.
- **Vì sao có màn này:** P3 (mã hóa và xác thực trừu tượng, dễ nhầm) → O4 (mô phỏng từng bước và bài nhận thức tương tác).
- **Tệp:** `pages/student/student-crypto-auth.html`, `css/pages/student-crypto-auth.css`, `js/pages/student-crypto-auth.js`. Sửa thêm: `js/modules/password-strength.js` (đang là bản tạm, màn 18, 19, 20 dùng lại)
- **Dùng lại:** `js/modules/auth.js` (sha256, currentUser), `assets/data/auth-matrix.json`, `assets/data/common-passwords.json`
- **Mockup:** [máy tính 07](../../design/mockups/desktop/07-student-crypto-auth.png), [máy tính 07b](../../design/mockups/desktop/07b-student-crypto-auth-cay-mat-khau.png), [máy tính 07c](../../design/mockups/desktop/07c-student-crypto-auth-ma-tran-xac-thuc.png), [điện thoại 07](../../design/mockups/mobile/07-student-crypto-auth.png), [wireframe 07](../../design/mockups/wireframe/07-student-crypto-auth.png)

**Giao diện**

1. Sáu tab: Caesar, RSA số nhỏ, Hàm băm, Chữ ký số, Mật khẩu, Ma trận xác thực. Ảnh 07, 07b, 07c có ba tab đầu cuối, ba tab còn lại giữ cùng bố cục: h2, câu mục tiêu, chỗ thao tác bên trái, chỗ giải thích bên phải.
2. Dưới mỗi tab: câu hỏi của bài đặt trong `<details>`, bấm mới hiện đáp án, và nút “Lưu kết quả”.
3. Mật khẩu: ô gõ, thước đo, “Cây mật khẩu” ba tầng cho 3 ký tự đầu (62, 3.844, 238.328 khả năng), bảng thời gian dò, danh sách tiêu chí.
4. Ma trận: bảng 5 cách xác thực và 5 kiểu tấn công, cột đầu là ô tích để ghép. Bấm một ô thì hiện lý do.

**Dữ liệu**

- Bài: api.list('cryptoLabs', { where: { status: 'published' }, sort: 'id' }). Ma trận: loadData('auth-matrix'). Mật khẩu phổ biến: loadData('common-passwords'). Chính sách: passwordPolicies có status active.
- Lưu: tìm bản ghi progress { userId, kind: 'cryptoLab', refId: lab.id }. Có rồi thì api.update, chưa có thì api.create. detail ghi thứ đã thử, ví dụ { shift: 3 }.
- Không bao giờ lưu mật khẩu người dùng gõ, chỉ lưu { score }.

**Tương tác**

- Caesar: chữ không dấu, thanh trượt 1 đến 25, bảng chữ hai hàng, bản mã đổi ngay. Nút giải mã đưa về bản rõ. Bên phải thử đủ 25 khóa, tô dòng trùng bản rõ.
- RSA số nhỏ: p = 5, q = 11, n = 55, khóa công khai e = 3, khóa bí mật d = 27. Chữ A đến Z là 1 đến 26. Bảng từng chữ: số gốc, mã, giải lại. Tính lũy thừa bằng vòng lặp nhân rồi chia lấy dư, không dùng ** rồi mới lấy dư.
- Hàm băm: hai ô văn bản cạnh nhau, ô hai lệch một chữ. Hiện hai mã SHA-256, tô ký tự khác nhau và đếm “khác 58/64 ký tự”.
- Chữ ký số: dùng crypto.subtle với ECDSA P-256. Tạo cặp khóa, ký văn bản, cho sửa văn bản rồi kiểm tra: khớp thì xanh, không khớp thì đỏ. Văn bản luôn đọc được, vì chữ ký không giấu nội dung.
- Mật khẩu: viết đủ scorePassword(). Nằm trong danh sách phổ biến hoặc dưới 8 ký tự thì 0 điểm. Từ 8, 12, 16 ký tự được 1, 2, 3 điểm; có từ ba loại ký tự thì cộng 1; tối đa 4. Trả về đủ 5 tiêu chí và gợi ý. renderStrength() vẽ thước, nhãn, danh sách tiêu chí.
- Ma trận: tích hai cách thì mỗi cột lấy ô tốt hơn, đếm số kiểu tấn công chống được. Hai cách cùng nhóm yếu tố thì cảnh báo vàng.
- `?lab=5` mở thẳng bài 5.

**Trạng thái phải có**

- Tải, rỗng, lỗi như mẫu chung. Thành công: toast khi lưu.
- Vô hiệu hóa: `?lab=7` là bài đã lưu trữ, hiện .callout vàng rồi mở bài đầu. Hoàn thành: tab đã lưu có dấu tích.

**Phải thử được, viết thành `tests/student-crypto-auth.spec.mjs`**

- HEN GAP O THU VIEN với khóa 3 ra KHQ JDS R WKX YLHQ.
- RSA: chữ H là 8, mã là 17, giải lại ra 8.
- SHA-256 của abc bắt đầu bằng ba7816bf và kết thúc bằng f20015ad.
- Ký xong đổi một dấu phẩy thì chữ ký không khớp, đổi lại thì khớp.
- matkhau123 là Rất yếu. meo-Xanh-an-pho-2 là Rất mạnh, đạt 5/5 tiêu chí.
- Mật khẩu ghép khóa bảo mật chống được 5/5. OTP SMS ghép ứng dụng tạo mã thì có cảnh báo cùng nhóm.
- Lưu một bài hai lần, progress vẫn chỉ có một bản ghi cho bài đó.

**Commit gợi ý:** `feat: phòng thí nghiệm Caesar và RSA số nhỏ`, `feat: hàm băm và chữ ký số`, `feat: đo độ mạnh mật khẩu và cây mật khẩu`, `feat: ma trận xác thực ghép hai yếu tố`, `style: phòng thí nghiệm trên điện thoại`

**Câu hỏi**

- Mã hóa đối xứng và bất đối xứng khác nhau ở đâu? Chỉ ngay trên trang.
- Vì sao hàm băm không “giải mã” được? Khác mã hóa ở chỗ nào?
- Ký bằng khóa nào, kiểm tra bằng khóa nào? Chữ ký số có giấu nội dung không?
- 17 ** 27 % 55 trong JavaScript ra 42 thay vì 8. Vì sao?
- Thêm 4 ký tự hay đổi a thành @ thì khó dò hơn? Tính thử.
- Mã hóa đối xứng khác bất đối xứng ở chỗ nào?
- Mã hóa, hàm băm và chữ ký số khác nhau thế nào, mỗi thứ dùng khi nào?

---

<a id="task-11"></a>

## TASK-11 · Soạn tình huống và bài tập

Gõ cho agent: `Làm TASK-11`

Hai màn để giảng viên soạn học liệu, có xem thử trước khi mở cho lớp.

| | |
| --- | --- |
| Hạn | 22:00 ngày 26/12/2026 |
| Nhánh | `feature/task-11-soan-hoc-lieu` |
| Màn hình | [10 Xây tình huống mô phỏng](#man-10), [11 Xây bài tập](#man-11) |
| Cần có trước | Không phải chờ. `js/modules/attack-sim.js` do TASK-04 (Bách) viết; `js/modules/awareness.js` do TASK-04 (Bách) viết; `js/modules/lesson-view.js` do TASK-10 (Huy) viết, chưa có thì bản tạm vẫn chạy được |
| Người duyệt PR | Đinh Hải Anh |
| Trello | [thẻ TASK-11](https://trello.com/c/gaVMajql) |

<a id="man-10"></a>

### Màn 10 · Xây tình huống mô phỏng

- **Người dùng:** Giảng viên. Dựng kịch bản: dựng kịch bản tấn công / phòng thủ từng bước cho học liệu. CRUD: C/R/U.
- **Vì sao có màn này:** P1 (khó hình dung diễn biến một cuộc tấn công); P4 (giảng viên khó giao và chấm nhất quán) → O3 (CRUD và trạng thái nghiệp vụ).
- **Tệp:** `pages/teacher/teacher-attack-scenario-build.html`, `css/pages/teacher-attack-scenario-build.css`, `js/pages/teacher-attack-scenario-build.js`
- **Dùng lại:** `js/modules/attack-sim.js`, `css/pages/attack-sim.css`, `js/modules/validate.js`, `js/modules/auth.js`
- **Mockup:** [máy tính 10](../../design/mockups/desktop/10-teacher-attack-scenario-build.png), [điện thoại 10](../../design/mockups/mobile/10-teacher-attack-scenario-build.png), [wireframe 10](../../design/mockups/wireframe/10-teacher-attack-scenario-build.png)

**Giao diện**

1. Bố cục .split.is-left. Trái: nút “Tình huống mới”, ô tìm, chip Tất cả, Đang mở, Bản nháp, Vô hiệu hóa, danh sách tình huống.
2. Phải: form Tên tình huống, Loại tấn công, Mức độ, Biện pháp phòng thủ, Dừng ở bước; khối “Các bước” với từng thẻ bước có nút lên, xuống, xóa, mở rộng.
3. Thẻ bước mở rộng: Từ, Đến, Dữ liệu máy đang thấy, Kẻ tấn công làm gì, Phòng thủ thế nào.
4. Hàng nút cuối: “Lưu thay đổi” (chính), “Xem thử”, “Mở cho lớp” hoặc “Vô hiệu hóa”.

**Dữ liệu**

- Danh sách: api.list('attackScenarios', { where: { status }, search, searchIn: ['title', 'type'], sort: 'id' }).
- Tình huống mới: hỏi tên và loại tấn công, rồi chép nodes, inputLabel, inputs, control, outcomes, summary từ tình huống đầu tiên cùng loại để chạy thử được ngay. steps để trống, status là draft, isPublicSample là false, createdBy là người đang đăng nhập.
- Lưu: api.update('attackScenarios', id, bản nháp). Mở: setStatus('published'). Thôi dùng: setStatus('disabled').

**Tương tác**

- Khi chọn một tình huống, sao chép bằng structuredClone() thành bản nháp. Mọi ô nhập sửa bản nháp, bấm Lưu mới ghi.
- Đổi thứ tự bước thì control.stopsAt phải đi theo đúng bước cũ. Xóa đúng bước đó thì yêu cầu chọn lại.
- “Xem thử” mở `<dialog>`, gọi createSimulation() với bản nháp, defense: true, để thấy bước bị chặn trước khi lưu.
- Chỉ mở cho lớp khi có từ 3 đến 8 bước, mỗi bước đủ năm ô, Từ khác Đến, có ít nhất một đầu vào nguy hiểm. Thiếu gì thì liệt kê đúng chỗ thiếu.
- Còn thay đổi chưa lưu mà chọn tình huống khác hoặc rời trang thì hỏi lại.

**Trạng thái phải có**

- Tải, rỗng, lỗi cho danh sách. Chưa chọn tình huống: khung bên phải mời chọn.
- Thành công: toast khi lưu. Bản nháp, Đang mở, Vô hiệu hóa.

**Phải thử được, viết thành `tests/teacher-attack-scenario-build.spec.mjs`**

- Đưa bước 3 của tình huống SQL lên trên: “Dừng ở bước” tự thành 2.
- Xem thử tình huống SQL: dừng đúng bước đã chọn, có vạch chặn.
- Tạo tình huống Phishing mới, chưa có bước nào đã bấm “Mở cho lớp”: báo thiếu gì, trạng thái không đổi.
- Viết đủ 3 bước cho tình huống đó, mở cho lớp, sang vai sinh viên chạy được.
- Gõ {input} trong ô dữ liệu, bản xem thử thay bằng dữ liệu sinh viên chọn.

**Commit gợi ý:** `feat: danh sách và form soạn tình huống`, `feat: thêm, xóa, đổi thứ tự bước mô phỏng`, `feat: xem thử bản nháp trước khi mở cho lớp`, `fix: giữ đúng bước bị chặn khi đổi thứ tự`

**Câu hỏi**

- Bản nháp và bản đã lưu khác nhau thế nào? Vì sao cần structuredClone() thay vì gán thẳng?
- Vì sao đổi thứ tự bước lại phải sửa stopsAt? Bạn tính vị trí mới thế nào?
- Vì sao “Xem thử” dùng bản nháp mà không đọc lại từ api?
- beforeunload làm được gì và không làm được gì?

<a id="man-11"></a>

### Màn 11 · Xây bài tập

- **Người dùng:** Giảng viên. Dựng học liệu: tạo bài tập nhận thức kèm đáp án giải thích, soạn bài giảng. CRUD: C/R/U/D — Vô hiệu hóa.
- **Vì sao có màn này:** P2 (nhận thức bảo mật còn yếu); P4 (giảng viên khó giao và chấm nhất quán) → O3 (CRUD và trạng thái nghiệp vụ).
- **Tệp:** `pages/teacher/teacher-exercise-build.html`, `css/pages/teacher-exercise-build.css`, `js/pages/teacher-exercise-build.js`
- **Dùng lại:** `js/modules/awareness.js`, `css/pages/awareness.css`, `js/modules/lesson-view.js`, `js/modules/validate.js`, `js/modules/auth.js`
- **Mockup:** [máy tính 11](../../design/mockups/desktop/11-teacher-exercise-build.png), [máy tính 11b](../../design/mockups/desktop/11b-teacher-exercise-build-sua-cau-hoi.png), [điện thoại 11](../../design/mockups/mobile/11-teacher-exercise-build.png), [wireframe 11](../../design/mockups/wireframe/11-teacher-exercise-build.png)

**Giao diện**

1. Hai tab: Câu hỏi nhận thức, Bài giảng. Nút chính góc trên phải đổi theo tab: “Thêm câu hỏi” hoặc “Thêm bài giảng”.
2. Tab Câu hỏi: thanh .toolbar có ô tìm, ba select Chương, Đáp án, Trạng thái; dòng “8 câu hỏi trong chương 4”; bảng Tình huống, Kênh, Đáp án, Mức độ, Trạng thái, Thao tác.
3. Hộp thoại soạn câu hỏi (ảnh 11b): trái là form, phải là “Sinh viên sẽ thấy” do renderMessage() vẽ, đổi theo từng phím.
4. Tab Bài giảng: danh sách theo chương, nút Sửa, Mở, Lưu trữ, Khôi phục. Hộp thoại soạn bài: tên bài, chương, số phút, các khối nội dung (chọn loại khối, một hoặc hai ô nhập), thêm, xóa, đưa lên, đưa xuống, xem trước bằng renderLesson().

**Dữ liệu**

- Câu hỏi: api.list('awarenessQuestions', { where, search, searchIn: ['scenario'], sort: 'id' }).
- Tạo câu hỏi với đủ trường: { chapterId, channel, level, scenario, sender, senderAddress, subject, body: [từng đoạn], attachment: '', linkText, linkUrl, answer, explanation, signals: [{ at, text }], action, status: 'draft', createdBy }.
- channel: email, message, qr, app, web, phone, usb. at: sender, subject, body, link.
- Bài giảng: { chapterId, order, title, minutes, status: 'draft', blocks }.
- Mở: setStatus('published'). Câu hỏi thôi dùng: 'disabled'. Bài giảng thôi dùng: 'archived'.

**Tương tác**

- Tìm kiếm chờ 250ms sau phím cuối rồi mới lọc.
- Luật: tên tình huống 10 đến 120 ký tự; người gửi, nội dung bắt buộc; giải thích tối thiểu 20 ký tự; việc nên làm tối thiểu 10; đáp án khác An toàn thì cần ít nhất 1 dấu hiệu; địa chỉ thật của liên kết phải thuộc tên miền .example hoặc .test.
- Ô nội dung: mỗi dòng trống tách một đoạn trong body.
- Đóng hộp thoại khi còn thay đổi chưa lưu thì hỏi lại.
- Vô hiệu hóa, lưu trữ thì hỏi bằng confirmBox(), nói rõ sinh viên sẽ không thấy nữa và bài cũ vẫn giữ.
- `?question=9` mở thẳng hộp thoại của câu 9 (trang Phân tích lớp dẫn tới đây).

**Trạng thái phải có**

- Tải, lỗi. Rỗng khi lọc không ra: nút “Xóa bộ lọc”.
- Thành công: toast và dòng vừa sửa cập nhật tại chỗ. Bản nháp, Đang mở, Vô hiệu hóa, Đã lưu trữ.

**Phải thử được, viết thành `tests/teacher-exercise-build.spec.mjs`**

- Chọn chương 4 thấy đúng 8 câu. Gõ “ngan hang” không dấu ra một câu.
- Giải thích 19 ký tự thì không lưu được, con trỏ nhảy vào ô đó.
- Tạo câu hỏi ở chương 1, bấm Mở, sang vai sinh viên thấy câu đó trong bài chương 1.
- Vô hiệu hóa câu 4 thì bài chương 4 của sinh viên còn 5 tình huống, bài đã nộp cũ vẫn xem được.
- Dán `<script>alert(1)</script>` vào ô Nội dung: khung xem trước hiện chữ, không chạy.

**Commit gợi ý:** `feat: danh sách câu hỏi có tìm kiếm và bộ lọc`, `feat: soạn câu hỏi kèm xem trước như sinh viên thấy`, `feat: soạn bài giảng theo khối nội dung`, `fix: chặn lưu khi lời giải thích quá ngắn`

**Câu hỏi**

- Vì sao câu hỏi chỉ bị vô hiệu hóa mà không xóa hẳn? Nếu xóa thì chỗ nào hỏng?
- Chờ 250ms khi tìm kiếm (debounce) giải quyết việc gì?
- Khung xem trước nhận chữ người dùng gõ. Chỗ nào chặn XSS?
- Vì sao liên kết trong câu hỏi chỉ được dùng .example và .test?

---

<a id="task-12"></a>

## TASK-12 · Chấm bài, quên mật khẩu, hồ sơ

Gõ cho agent: `Làm TASK-12`

Màn chấm bài của giảng viên và hai màn dùng chung về tài khoản.

| | |
| --- | --- |
| Hạn | 22:00 ngày 27/12/2026 |
| Nhánh | `feature/task-12-cham-bai-ho-so` |
| Màn hình | [12 Chấm bài](#man-12), [19 Quên mật khẩu](#man-19), [20 Hồ sơ cá nhân](#man-20) |
| Cần có trước | Không phải chờ. `js/modules/awareness.js` do TASK-04 (Bách) viết; `js/modules/password-strength.js` do TASK-10 (Huy) viết, chưa có thì bản tạm vẫn chạy được |
| Người duyệt PR | Đinh Hải Anh |
| Trello | [thẻ TASK-12](https://trello.com/c/ZN5pgnlD) |

<a id="man-12"></a>

### Màn 12 · Chấm bài

- **Người dùng:** Giảng viên. Chấm & phản hồi: duyệt bài nộp nhận thức, chấm điểm, nhận xét. CRUD: R/U — Đang chờ/Đạt/Chưa đạt.
- **Vì sao có màn này:** P4 (giảng viên khó giao và chấm nhất quán) → O3 (CRUD và trạng thái nghiệp vụ).
- **Tệp:** `pages/teacher/teacher-grading.html`, `css/pages/teacher-grading.css`, `js/pages/teacher-grading.js`
- **Dùng lại:** `js/modules/awareness.js`, `css/pages/awareness.css`, `js/modules/validate.js`, `js/modules/auth.js`
- **Mockup:** [máy tính 12](../../design/mockups/desktop/12-teacher-grading.png), [điện thoại 12](../../design/mockups/mobile/12-teacher-grading.png), [wireframe 12](../../design/mockups/wireframe/12-teacher-grading.png)

**Giao diện**

1. Hàng chip có số đếm: Đang chờ, Đạt, Chưa đạt, Đã hủy.
2. Bố cục .split.is-left: trái là danh sách bài, phải là bài đang mở.
3. Bài đang mở: tên sinh viên, chương, giờ nộp, nhãn trạng thái; bảng Tình huống, Sinh viên chọn, Đáp án, Kết quả; khối “Sinh viên viết”; form Điểm, Kết quả (Đạt, Chưa đạt), Nhận xét; nút chính “Lưu và chấm bài tiếp” và nút “Lưu”.

**Dữ liệu**

- Bài nộp: api.list('submissions', { sort: '-submittedAt' }). Tên sinh viên lấy từ users, tình huống lấy từ awarenessQuestions, ghép bằng Map theo id.
- Lưu: api.update('submissions', id, { score, feedback, status: 'passed' hoặc 'failed', gradedBy: user.id, gradedAt: new Date().toISOString() }).
- Báo sinh viên: api.create('notifications', { userId: studentId, title: 'Bài nhận thức chương 2 đã được chấm: Đạt, 6,5 điểm', body: feedback, link: 'pages/student/student-dashboard.html', read: false }).

**Tương tác**

- Điểm từ 0 đến 10, nhận cả 6,5 và 6.5: đổi dấu phẩy thành dấu chấm rồi mới Number().
- Gõ điểm thì tự chọn Đạt khi từ 5 trở lên. Giảng viên vẫn đổi tay được.
- Nhận xét bắt buộc, tối thiểu 10 ký tự.
- “Lưu và chấm bài tiếp” mở bài Đang chờ kế tiếp. Hết bài thì hiện trạng thái rỗng.
- Bấm tên tình huống để mở lại đúng email sinh viên đã đọc, renderMessage(…, { reveal: true }) trong `<dialog>`.
- Bài Đã hủy chỉ đọc. Bài đã chấm thì nút ghi “Sửa điểm”.
- `?submission=6` mở thẳng bài 6.

**Trạng thái phải có**

- Tải, lỗi. Rỗng: “Không còn bài nào chờ chấm”. Thành công: toast, số trên chip đổi.
- Đang chờ, Đạt, Chưa đạt, Đã hủy.

**Phải thử được, viết thành `tests/teacher-grading.spec.mjs`**

- Số trên chip lúc đầu: Đang chờ 3, Đạt 3, Chưa đạt 2, Đã hủy 1.
- Chấm bài của Lê Gia Khánh 6,5 điểm: chip thành 2, 4, 2, 1 và bài kế tiếp mở ra.
- Nhập 11 hoặc để trống nhận xét thì báo lỗi dưới ô.
- Đăng nhập khanh@securelearn.test: chuông có thông báo mới, bảng điều khiển hiện điểm và nhận xét.

**Commit gợi ý:** `feat: danh sách bài nộp theo trạng thái`, `feat: chấm điểm, nhận xét và báo cho sinh viên`, `fix: nhận điểm viết bằng dấu phẩy`

**Câu hỏi**

- Vì sao đã có điểm tự động vẫn cần giảng viên chấm?
- Ghép tên bằng Map nhanh hơn find() trong vòng lặp ở chỗ nào?
- PATCH khác PUT thế nào? api.update dùng cái nào?
- Nếu tạo thông báo bị lỗi sau khi đã lưu điểm thì người dùng nên thấy gì?

<a id="man-19"></a>

### Màn 19 · Quên mật khẩu

- **Người dùng:** mọi vai trò. Lấy lại tài khoản: đặt lại mật khẩu qua 3 bước với mã giả lập. CRUD: U.
- **Vì sao có màn này:** P3 (mã hóa và xác thực trừu tượng, dễ nhầm) → O1 (hành trình người dùng rõ ràng).
- **Tệp:** `forgot-password.html`, `css/pages/forgot-password.css`, `js/pages/forgot-password.js`
- **Dùng lại:** `js/modules/validate.js`, `js/modules/auth.js` (hashPassword), `js/modules/password-strength.js`, `assets/data/common-passwords.json`
- **Mockup:** [máy tính 19](../../design/mockups/desktop/19-forgot-password.png), [điện thoại 19](../../design/mockups/mobile/19-forgot-password.png), [wireframe 19](../../design/mockups/wireframe/19-forgot-password.png)

**Giao diện**

1. Khung `.auth` như màn 17, thanh ba bước ở trên: Email, Mã xác nhận, Mật khẩu mới.
2. Bước 2 (ảnh 19): ô mã 6 số, dòng “Mã hết hạn sau 01:42”, .callout “Bản demo: mã của bạn là …” nói rõ hệ thống thật chỉ gửi qua email, nút “Gửi lại mã”.
3. Bước 3: mật khẩu mới có thước đo, nhập lại. Xong thì hiện .callout xanh và nút “Đăng nhập”.

**Dữ liệu**

- Tìm tài khoản: api.list('users', { where: { email } }) với email đã trim, viết thường.
- Mã 6 số tạo bằng crypto.getRandomValues, giữ trong biến của trang, không ghi vào localStorage.
- Đổi: api.update('users', id, await hashPassword(matKhauMoi)).

**Tương tác**

- Email không có trong hệ thống vẫn sang bước 2 với cùng một câu “Nếu email này có tài khoản, mã đã được gửi”. Chỉ khác là khối demo không hiện mã.
- Mã sống 2 phút, đếm ngược từng giây. Sai 5 lần hoặc hết giờ thì phải gửi lại mã.
- Gửi lại mã thì mã cũ hết hiệu lực, chờ 30 giây mới gửi lại được.
- Mật khẩu mới phải đạt chính sách và khác mật khẩu cũ.
- Ô mã dùng inputmode="numeric" và autocomplete="one-time-code".

**Trạng thái phải có**

- Lỗi: mã sai, mã hết hạn, mật khẩu yếu. Thành công và hoàn thành: màn hình cuối.

**Phải thử được, viết thành `tests/forgot-password.spec.mjs`**

- Đi trọn ba bước với sv@, đăng nhập lại bằng mật khẩu mới được, mật khẩu cũ báo sai.
- Để quá 2 phút: ô mã bị khóa và mời gửi lại.
- Email lạ: câu thông báo giống hệt email có thật.
- Thử xong thì tắt và chạy lại npm start để đưa tài khoản mẫu về như cũ.

**Commit gợi ý:** `feat: đặt lại mật khẩu qua ba bước`, `feat: đếm ngược và giới hạn số lần nhập mã`, `style: trang đặt lại mật khẩu trên điện thoại`

**Câu hỏi**

- Vì sao không báo “Email không tồn tại”?
- Math.random() khác crypto.getRandomValues() ở chỗ nào khi tạo mã?
- Vì sao phải giới hạn cả thời gian lẫn số lần nhập mã?
- Phần nào ở đây chỉ là mô phỏng? Hệ thống thật đặt ở đâu?

<a id="man-20"></a>

### Màn 20 · Hồ sơ cá nhân

- **Người dùng:** mọi vai trò. Quản lý hồ sơ: sửa họ tên, đổi mật khẩu. CRUD: R/U.
- **Vì sao có màn này:** O3 (CRUD và trạng thái nghiệp vụ).
- **Tệp:** `profile.html`, `css/pages/profile.css`, `js/pages/profile.js`
- **Dùng lại:** `js/modules/auth.js`, `js/modules/validate.js`, `js/modules/password-strength.js`, `assets/data/common-passwords.json`
- **Mockup:** [máy tính 20](../../design/mockups/desktop/20-profile.png), [điện thoại 20](../../design/mockups/mobile/20-profile.png), [wireframe 20](../../design/mockups/wireframe/20-profile.png)

**Giao diện**

1. Hai form cạnh nhau: “Thông tin” và “Đổi mật khẩu”.
2. Thông tin: Họ và tên sửa được; Email, Vai trò, Lớp chỉ đọc, có câu giải thích dưới ô Email.
3. Đổi mật khẩu: mật khẩu hiện tại, mật khẩu mới có thước đo, nhập lại.

**Dữ liệu**

- Đọc api.get('users', currentUser().id).
- Lưu tên: api.update('users', id, { name }) rồi startSession({ ...user, name }) để tên trên đầu trang đổi theo.
- Kiểm tra mật khẩu hiện tại: (await hashPassword(hienTai, user.salt)).passwordHash phải bằng user.passwordHash.

**Tương tác**

- Tên từ 2 đến 40 ký tự.
- Mật khẩu mới đạt chính sách, khác mật khẩu cũ, hai lần nhập giống nhau (sameAs).
- Nút Lưu chỉ bật khi có thay đổi.
- Đổi mật khẩu xong thì xóa trắng ba ô và báo bằng toast.

**Trạng thái phải có**

- Tải và lỗi khi đọc hồ sơ. Thành công: toast. Lỗi: từng ô.

**Phải thử được, viết thành `tests/profile.spec.mjs`**

- Đổi tên xong, tên trên đầu trang đổi ngay, tải lại vẫn giữ.
- Nhập sai mật khẩu hiện tại: báo lỗi đúng ô đó.
- Hai lần nhập khác nhau: “Hai lần nhập chưa giống nhau.”
- Đăng xuất, đăng nhập bằng mật khẩu mới được.
- Đặt tên `<i>An</i>`: đầu trang hiện đúng chữ đó, không nghiêng.

**Commit gợi ý:** `feat: sửa thông tin hồ sơ`, `feat: đổi mật khẩu có kiểm tra mật khẩu hiện tại`, `style: hồ sơ một cột trên điện thoại`

**Câu hỏi**

- Vì sao phải nhập lại mật khẩu hiện tại dù đang đăng nhập?
- readonly khác disabled thế nào? Trình đọc màn hình xử lý ra sao?
- Vì sao phải gọi lại startSession() sau khi đổi tên?

---

<a id="task-07"></a>

## TASK-07 · Kiểm thử đa trình duyệt

Gõ cho agent: `Làm TASK-07`

Chạy ba luồng đầu-cuối và 24 màn trên Chrome, Edge, Firefox, nhân Safari, điện thoại giả lập, ghi kết quả vào bảng có sẵn.

| | |
| --- | --- |
| Hạn | 18:00 ngày 28/12/2026 |
| Nhánh | `feature/task-07-kiem-thu` |
| Màn hình | Không có |
| Cần có trước | TASK-03 (Bách) |
| Người duyệt PR | Đinh Hải Anh |
| Trello | [thẻ TASK-07](https://trello.com/c/HHuPV1oN) |

### Kiểm thử ba luồng và 24 màn

Chạy mọi bài thử trên Chrome, Edge, Firefox, nhân Safari và điện thoại giả lập bằng GitHub Actions, rồi ghi kết quả thật vào báo cáo.

- **Tệp:** `docs/test-report.md`, `tests/luong-*.spec.mjs`
- **Đọc trước:** `docs/test-report.md` (bảng ba luồng, cột “Thấy gì là đúng”), `docs/screen-list.md` (ba luồng đầu-cuối), `.github/workflows/nhieu-trinh-duyet.yml`

**Cách làm**

1. Viết ba tệp tests/luong-1-….spec.mjs, luong-2-…, luong-3-…: mỗi luồng một bài thử đi đủ 8 bước, mỗi dòng “Thấy gì là đúng” là một `expect`. Luồng nhiều vai trò thì mỗi vai trò một tab, các tab chung dữ liệu.
2. Chạy `npm test` xanh trên máy, commit, rồi `git push -u origin HEAD`.
3. Chạy trên các trình duyệt khác: `gh workflow run nhieu-trinh-duyet.yml --ref `<nhánh>``. Chờ xong bằng `gh run watch`, tải kết quả bằng `gh run download`. Trong mỗi gói, `results.json` ghi phiên bản trình duyệt và từng bài đạt hay hỏng.
4. Bài nào hỏng thì sửa đúng trang đó, commit, chạy lại tới khi cả năm xanh. Lỗi thật thì ghi một dòng vào bảng Lỗi.
5. Điền báo cáo từ kết quả thật: phiên bản, mã commit, ✓ hoặc mã lỗi. Ghi rõ là agent chạy tự động trên GitHub Actions, điện thoại là giả lập. Phần chưa ai thử (điện thoại thật, trình đọc màn hình) thì ghi “chưa thử”.
6. Muốn có thêm điện thoại thật thì báo sinh viên mở https://hmmsmh.github.io/cse122-securelearn-data/`?reset=1` trên máy mình, đi luồng của mình trong 5 phút rồi kể lại. Không bắt buộc.

**Phải thử được**

- Ba luồng đầu-cuối, mỗi luồng 8 bước, xanh trên cả năm môi trường.
- Năm màn không nằm trong luồng nào (03, 10, 19, 20, 24) có bài thử riêng.

**Commit gợi ý:** `feat: bài thử tự động cho ba luồng đầu-cuối`, `docs: ghi kết quả kiểm thử đa trình duyệt`

**Câu hỏi**

- Vì sao đăng nhập phải thử trên https hoặc localhost, không mở qua địa chỉ IP trong mạng nhà?
- Lỗi nào chặn việc nộp bài, lỗi nào để sau được?
- Ba chỗ nào trong dự án dễ khác nhau giữa Chrome và Firefox?

---

<a id="lam-lai"></a>

## Bài làm lại

Dùng cho `Hỏi tôi TASK-xx` và `Luyện bảo vệ màn xx`. Mỗi bài 10 phút, sinh viên tự gõ.

**Màn 22 · Thông báo**

1. Thêm bộ lọc theo loại: chấm bài, tài khoản, nhắc việc.
2. Thêm nút đánh dấu chưa đọc lại.
3. Đổi danh sách thành bảng Thời gian, Nội dung, Trạng thái.

**Màn 04 · Bảng điều khiển sinh viên**

1. Đổi bảng “Bài đã nộp” thành thẻ ở mọi kích thước màn hình.
2. Thêm ô tìm bài giảng, gõ không dấu vẫn ra.
3. Đổi thứ tự ưu tiên trong nextStep() và giải thích.
4. Xử lý khi sinh viên chưa nộp bài nào.

**Màn 07 · Crypto & Auth Lab**

1. Thêm tiêu chí “Không chứa tên của bạn” vào scorePassword().
2. Thêm bộ lọc ma trận: chỉ hiện cách chống được Phishing.
3. Thêm nút “Sao chép bản mã”.
4. Xử lý khi không có bài nào đang mở.

**Màn 10 · Xây tình huống mô phỏng**

1. Thêm nút “Nhân bản tình huống”.
2. Thêm bộ lọc theo loại tấn công.
3. Thêm ô “Thời lượng (phút)” từ 1 đến 60 có kiểm tra.
4. Xử lý khi danh sách rỗng.

**Màn 11 · Xây bài tập**

1. Đổi bảng câu hỏi thành lưới thẻ bài tập hai cột.
2. Thêm bộ lọc theo kênh.
3. Thêm mức độ “Nâng cao”.
4. Xử lý khi lọc không ra câu nào.

**Màn 12 · Chấm bài**

1. Thêm bộ lọc theo chương.
2. Đổi bảng câu trả lời thành danh sách thẻ.
3. Thêm ô “Điểm cộng” từ 0 đến 1 có kiểm tra, cộng vào điểm nhưng không quá 10.
4. Xử lý khi không có bài nộp nào.

**Màn 19 · Quên mật khẩu**

1. Đổi ô mã thành 6 ô nhỏ tự nhảy sang ô kế tiếp.
2. Thêm bước chọn nhận mã qua email hoặc ứng dụng.
3. Hiện số lần nhập còn lại.

**Màn 20 · Hồ sơ cá nhân**

1. Thêm ô “Giới thiệu” tối đa 160 ký tự có bộ đếm.
2. Gộp hai form thành hai tab.
3. Thêm trạng thái “Đang lưu…” trên nút.

---

<a id="task-06"></a>

## TASK-06 · Tùy chọn: AI-1 Đánh giá và hướng dẫn đặt mật khẩu

Gõ cho agent: `Làm TASK-06, AI-1`. Chỉ làm khi mọi việc ở trên đã xong. Nhánh `feature/task-06-ai-1`, là một khối nhỏ trong màn `student-crypto-auth`.

Đây là AI mô phỏng: JavaScript chạy theo quy tắc, dữ liệu từ JSON. Không gọi LLM thật, không cần khóa API. Trên giao diện ghi rõ “Bản mô phỏng, trả lời theo quy tắc có sẵn”.

- **Tệp:** `js/modules/ai-password.js` (mới), `assets/data/ai-1.json` (mới, nếu cần bảng luật), ba tệp của màn `student-crypto-auth`
- **Nhập:** Mật khẩu thử (không lưu) và bối cảnh dùng: email, ngân hàng, mạng xã hội.
- **Xử lý:** Lấy điểm từ scorePassword(), tìm mẫu dễ đoán (tên và năm sinh, dãy phím, chữ lặp), rồi ghép lời khuyên theo bối cảnh.
- **Luồng bắt buộc:** Nhập → Kiểm tra → Đang xử lý (giả lập 800ms) → Kết quả → Giải thích → Chấp nhận, Sửa hoặc Từ chối → Lưu
- **Khi không chắc:** Mật khẩu dưới 4 ký tự là không đủ dữ liệu. Chuỗi dài nhưng lặp lại một cụm là không chắc chắn, ghi rõ vì sao.
- **Lỗi:** `?state=error` hiện lỗi và cho thử lại. Người dùng luôn có đủ: Chỉnh sửa, Thử lại, Bỏ qua, Báo cáo, Dùng thủ công
- **Lưu:** `api.create('aiTutorLogs', { userId, feature, input, output, decision })`, decision là accepted, edited, rejected hoặc reported. Người dùng xóa được nhật ký của mình bằng `api.remove('aiTutorLogs', id)`. Không lưu mật khẩu vào input, chỉ lưu độ dài và điểm.
- **Thứ tự nên làm:** hàm xử lý thuần không đụng DOM, kèm 5 ví dụ vào và ra; giao diện và đủ trạng thái; lưu, xóa nhật ký
