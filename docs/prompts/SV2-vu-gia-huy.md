# Prompt cho Vũ Gia Huy (SV2)

Bạn phụ trách vai trò Giảng viên, dữ liệu và mock API, hai màn Sinh viên về tiến độ và mã hóa, một phần màn dùng chung. Bạn cũng duyệt PR cho Bách.

Đọc [cách dùng](README.md) một lần trước khi bắt đầu. Mỗi việc đi theo hai vòng: vòng A dựng nháp, vòng B hiểu và cải thiện. Chưa trả lời được các câu hỏi ở vòng B thì chưa quay video.

**Luồng đầu-cuối bạn phải tự giảng được:** Giảng viên soạn bài, chấm, sinh viên nhận kết quả. Các bước ở [docs/screen-list.md](../screen-list.md#luong-sv2).

**Duyệt PR:** Đinh Hải Anh duyệt cho bạn. Bạn duyệt cho Trần Xuân Bách.

## Thứ tự làm

| Hạn (12/2026) | Mã | Việc | Nhánh | Video |
| --- | --- | --- | --- | --- |
| 24/12 | [TASK-05](#task-05) | Mock API: db.json + api.js | `feature/task-05-mock-api` | – |
| 24/12 | [TASK-32](#task-32) | Thông báo | `feature/task-32-notifications` | `SV2-08-notifications.mp4` |
| 25/12 | [TASK-14](#task-14) | Bảng điều khiển sinh viên | `feature/task-14-student-dashboard` | `SV2-01-student-dashboard.mp4` |
| 25/12 | [TASK-21](#task-21) | Xây bài tập | `feature/task-21-teacher-exercise-build` | `SV2-04-teacher-exercise-build.mp4` |
| 26/12 | [TASK-17](#task-17) | Crypto & Auth Lab | `feature/task-17-student-crypto-auth` | `SV2-02-student-crypto-auth.mp4` |
| 26/12 | [TASK-22](#task-22) | Chấm bài | `feature/task-22-teacher-grading` | `SV2-05-teacher-grading.mp4` |
| 27/12 | [TASK-20](#task-20) | Xây tình huống mô phỏng | `feature/task-20-teacher-attack-scenario-build` | `SV2-03-teacher-attack-scenario-build.mp4` |
| 27/12 | [TASK-29](#task-29) | Quên mật khẩu | `feature/task-29-forgot-password` | `SV2-06-forgot-password.mp4` |
| 27/12 | [TASK-30](#task-30) | Hồ sơ cá nhân | `feature/task-30-profile` | `SV2-07-profile.mp4` |

---

<a id="task-05"></a>

## TASK-05 · Mock API: db.json + api.js

| | |
| --- | --- |
| Tệp | `db.json`, `js/api.js`, `assets/data/` |
| Hạn | 24/12/2026 |
| Nhánh | `feature/task-05-mock-api` |

Khung đã chạy được. Huy đọc hiểu, thử đủ hai nguồn dữ liệu, tự viết thêm phần mình thấy thiếu và giải thích lại được cho nhóm.

**Vòng A**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-05, Mock API: db.json + api.js
Khung mock API đã chạy được. Việc của tôi là hiểu từng phần, bổ sung chỗ thiếu và giảng lại được cho hai bạn.
Nhánh: feature/task-05-mock-api, tạo từ dev.

CHỈ ĐƯỢC SỬA
- db.json
- js/api.js
- assets/data/

ĐỌC TRƯỚC
- js/modules/validate.js
- scripts/check.mjs

CÁCH LÀM
1. Đừng viết lại từ đầu. Đọc js/api.js rồi giải thích đường đi của một lệnh api.list() từ trang tới nguồn dữ liệu và quay về, theo từng bước.
2. Hướng dẫn tôi chạy cả hai nguồn: npm start ở cổng 3000 (JSON Server) và Live Server (LocalStorage). Cho tôi cách nhận ra đang dùng nguồn nào.
3. Lập bảng đối chiếu 10 thực thể tối thiểu của đề với db.json: users, courses, chapters, lessons, attackScenarios, awarenessQuestions, cryptoLabs, submissions, passwordPolicies, aiTutorLogs. Cột: có bao nhiêu bản ghi, có những trạng thái nào, thiếu gì.
4. Tình huống số 5 “Đọc trộm dữ liệu trên Wi-Fi công cộng” đang là bản nháp trống. Hỏi tôi từng câu để tôi tự viết nodes, inputs, control, outcomes và 5 steps theo đúng cấu trúc của tình huống số 1. Bạn chỉ góp ý, không viết hộ. Giữ status là draft để thử nút “Mở cho lớp”.
5. Kiểm tra khóa ngoài: mọi chapterId, studentId, questionId, userId đều trỏ tới bản ghi có thật.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- npm run check không báo lỗi.
- ?state=loading, ?state=empty, ?state=error chạy đúng ở trang Bảng điều khiển.
- Sửa một bản ghi rồi thêm ?reset=1: dữ liệu về như cũ (nguồn LocalStorage). Với JSON Server thì tắt và chạy lại npm start.
- Giảng lại cho Bách và Hải Anh trong 5 phút, trả lời được câu hỏi của hai bạn.

Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B**

```text
Bản nháp TASK-05 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/api.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao mọi trang gọi qua api mà không gọi fetch trực tiếp?
   - Hàm fold() bỏ dấu tiếng Việt bằng cách nào? Vì sao phải xử lý riêng chữ đ?
   - Hai lệnh editTable chạy cùng lúc thì mất dữ liệu thế nào? Biến lastEdit giải quyết ra sao?
   - GitHub Pages không chạy được JSON Server. Trang demo lấy dữ liệu từ đâu?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Khi cần thêm dữ liệu mẫu** (theo Mẫu prompt 2 của đề)

```text
Tạo thêm dữ liệu mẫu cho db.json (JSON Server) của hệ thống SecureLearn, môn An toàn thông tin. Đọc db.json trước, giữ đúng tên trường và kiểu dữ liệu đang có.
- Cần: 3 bản ghi [tên thực thể], trạng thái [các trạng thái].
- Nội dung tiếng Việt, tên người hư cấu, email đuôi @securelearn.test, tên miền .example.
- id nối tiếp, khóa ngoài trỏ tới bản ghi có thật.
- Tạo xong, giải thích vì sao chọn các giá trị đó và chỉ ra bản ghi nào tôi nên tự viết lại.
```

**Commit gợi ý**

- `feat: viết kịch bản đọc trộm dữ liệu trên Wi-Fi công cộng`
- `fix: bổ sung bản ghi mẫu còn thiếu trạng thái`
- `docs: ghi chú cách chạy hai nguồn dữ liệu`

---

<a id="task-32"></a>

## TASK-32 · Thông báo

| | |
| --- | --- |
| Tệp chính | `notifications.html` |
| Hạn | 24/12/2026 |
| Nhánh | `feature/task-32-notifications` |
| Mockup | [máy tính 22](../../design/mockups/desktop/22-notifications.png), [điện thoại 22](../../design/mockups/mobile/22-notifications.png), [wireframe 22](../../design/mockups/wireframe/22-notifications.png) |
| Cần có trước | Không |
| Người duyệt PR | Đinh Hải Anh |
| Video | `SV2-08-notifications.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-32, màn hình Thông báo
- Người dùng: mọi vai trò. Họ cần: nhận phản hồi.
- Nhiệm vụ: Xem thông báo chấm bài, đánh dấu đã đọc.
- Vì sao có màn này: P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
- CRUD: R/U.
- Nhánh: feature/task-32-notifications, tạo từ dev.

CHỈ ĐƯỢC SỬA
- notifications.html
- css/pages/notifications.css
- js/pages/notifications.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/auth.js
- js/modules/ui.js (url, formatDate)

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/22-notifications.png
- design/mockups/mobile/22-notifications.png
- design/mockups/wireframe/22-notifications.png

GIAO DIỆN
1. Nút “Đánh dấu tất cả đã đọc” ở đầu trang.
2. Chip Tất cả và Chưa đọc có số đếm.
3. Danh sách: chấm đỏ kèm chữ ẩn “Chưa đọc”, tiêu đề, nội dung, giờ, nút “Mở”.

DỮ LIỆU
- api.list('notifications', { where: { userId }, sort: '-createdAt' }).
- Đọc một cái: api.update('notifications', id, { read: true }) rồi chuyển tới url(link).
- Đọc tất cả: gọi update cho từng thông báo chưa đọc bằng Promise.all.

TƯƠNG TÁC
- Bấm “Mở” thì đánh dấu đã đọc trước rồi mới chuyển trang.
- Đánh dấu tất cả xong thì số trên chuông biến mất ngay.
- Nút “Đánh dấu tất cả” bị khóa khi không còn thông báo chưa đọc.
- link chỉ được là đường dẫn trong dự án. Gặp http: hoặc // thì bỏ qua và báo lỗi.

TRẠNG THÁI PHẢI CÓ
- Tải, lỗi. Rỗng: “Chưa có thông báo nào”. Lọc Chưa đọc mà hết: “Bạn đã đọc hết”.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- sv@ có 3 thông báo, 1 chưa đọc. Chuông hiện số 1.
- Mở thông báo đầu: tới bảng điều khiển, quay lại thấy đã đọc.
- admin@ có 2 thông báo chưa đọc, dẫn đúng tới Quản lý người dùng và Cấu hình.
- ?state=empty hiện trạng thái rỗng.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-32 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/notifications.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao phải await update trước khi đổi location.href?
   - api.js xếp hàng các lần ghi bằng biến lastEdit. Bỏ hàng đợi đó thì nút “Đánh dấu tất cả đã đọc” hỏng thế nào?
   - Vì sao chấm đỏ cần thêm chữ ẩn?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm nhóm theo ngày: “Hôm nay”, “Trước đó”.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Thêm bộ lọc theo loại: chấm bài, tài khoản, nhắc việc.
- Thêm nút đánh dấu chưa đọc lại.
- Đổi danh sách thành bảng Thời gian, Nội dung, Trạng thái.

**Commit gợi ý**

- `feat: danh sách thông báo và lọc chưa đọc`
- `feat: đánh dấu đã đọc từng cái và tất cả`
- `style: thông báo trên điện thoại`

---

<a id="task-14"></a>

## TASK-14 · Bảng điều khiển sinh viên

| | |
| --- | --- |
| Tệp chính | `pages/student/student-dashboard.html` |
| Hạn | 25/12/2026 |
| Nhánh | `feature/task-14-student-dashboard` |
| Mockup | [máy tính 04](../../design/mockups/desktop/04-student-dashboard.png), [máy tính 04b](../../design/mockups/desktop/04b-student-dashboard-doc-bai-giang.png), [điện thoại 04](../../design/mockups/mobile/04-student-dashboard.png), [wireframe 04](../../design/mockups/wireframe/04-student-dashboard.png) |
| Cần có trước | Không |
| Người duyệt PR | Đinh Hải Anh |
| Video | `SV2-01-student-dashboard.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-14, màn hình Bảng điều khiển sinh viên
- Người dùng: Sinh viên. Họ cần: theo dõi tiến độ.
- Nhiệm vụ: Xem điểm, mức hoàn thành các module, đọc bài giảng.
- Vì sao có màn này: P2 (nhận thức bảo mật còn yếu); P3 (mã hóa và xác thực trừu tượng, dễ nhầm). Mục tiêu dự án: O1 (hành trình người dùng rõ ràng); O3 (CRUD và trạng thái nghiệp vụ).
- CRUD: R.
- Nhánh: feature/task-14-student-dashboard, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/student/student-dashboard.html
- css/pages/student-dashboard.css
- js/pages/student-dashboard.js
- js/modules/lesson-view.js (đang là bản tạm, TASK-21 dùng lại)

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/auth.js

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/04-student-dashboard.png
- design/mockups/desktop/04b-student-dashboard-doc-bai-giang.png
- design/mockups/mobile/04-student-dashboard.png
- design/mockups/wireframe/04-student-dashboard.png

GIAO DIỆN
1. Trên cùng: “Việc nên làm tiếp”, một dòng gồm tên việc, câu giải thích và nút chính.
2. Cột trái, khối “Bài đã nộp”: chip Tất cả, Đang chờ, Đã chấm; bảng có cột Bài nhận thức, Nộp lúc, Điểm, Trạng thái, Nhận xét.
3. Cột trái, khối “Bài giảng”: chip Tất cả, Chưa học, Đã học; danh sách nhóm theo chương, mỗi bài có số phút, “đã học” và nút Đọc hoặc Đọc lại.
4. Cột phải: “Tiến độ của bạn” với bốn thanh .progress: Bài giảng, Mô phỏng tấn công, Bài nhận thức đạt, Phòng thí nghiệm.
5. Đọc bài (ảnh 04b): <dialog class="dialog"> có dòng “Chương 1, bài 1 trong 3, 8 phút”, nội dung, nút “Bài tiếp theo” và “Đánh dấu đã học”.

DỮ LIỆU
- Lấy song song bằng Promise.all: chapters, lessons, attackScenarios, cryptoLabs (đều status published), submissions theo studentId, progress theo userId.
- Đếm tiến độ theo số refId không trùng của từng kind. Sinh viên chạy một mô phỏng ba lần vẫn chỉ tính một.
- Đánh dấu đã học: api.create('progress', { userId, kind: 'lesson', refId, status: 'completed', detail: {}, updatedAt }), chỉ tạo khi chưa có.
- renderLesson(container, lesson) trong js/modules/lesson-view.js vẽ đủ 6 loại khối: text, note, code có text; steps có items; compare có left và right, mỗi bên { title, items }; lanes có attack và defense.

TƯƠNG TÁC
- nextStep() chọn việc theo thứ tự: có bài Chưa đạt thì học lại chương đó; mô phỏng chưa chạy; bài giảng chưa học; chương chưa nộp bài nhận thức; xong hết thì chúc mừng và mời ôn thẻ ghi nhớ. Nút dẫn đúng chỗ, ví dụ student-attack-sim.html?scenario=3.
- Bấm “Xem” ở cột Nhận xét thì mở hộp thoại có điểm, nhận xét và người chấm.
- Chip lọc không tải lại dữ liệu, chỉ vẽ lại từ mảng đã có.
- ?lesson=3 mở thẳng bài giảng 3.
- Đánh dấu xong thì thanh tiến độ đổi ngay, không tải lại trang.

TRẠNG THÁI PHẢI CÓ
- Tải, lỗi cho cả trang. Rỗng: “Bạn chưa nộp bài nào”, nút sang bài nhận thức.
- Đang chờ, Đạt, Chưa đạt, Đã hủy: dùng badge(). Hoàn thành: bài đã học, thanh đủ 100%.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Tài khoản sv@: bài giảng 4/9, mô phỏng 2/4, bài nhận thức đạt 1/4, phòng thí nghiệm 2/6. Sai số nào thì xem lại cách đếm.
- Việc nên làm tiếp của sv@ là mô phỏng Brute-force.
- Đăng nhập khanh@securelearn.test: việc nên làm tiếp là học lại chương 4 vì bài chương đó Chưa đạt.
- Đọc bài 2, bấm Đánh dấu đã học: thanh thành 5/9, tải lại vẫn 5/9.
- Mở hộp thoại bằng Enter, đóng bằng Esc, con trỏ quay về đúng nút vừa bấm.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-14 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/student-dashboard.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao đếm bằng Set mà không đếm số dòng progress?
   - Promise.all khác gọi await lần lượt ở điểm nào? Một lệnh lỗi thì sao?
   - Vì sao bài giảng lưu thành các khối dữ liệu thay vì lưu HTML trong db.json?
   - showModal() cho bạn sẵn những gì mà một thẻ div không có?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm chip “Chưa đạt” vào hàng lọc bài đã nộp.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Đổi bảng “Bài đã nộp” thành thẻ ở mọi kích thước màn hình.
- Thêm ô tìm bài giảng, gõ không dấu vẫn ra.
- Đổi thứ tự ưu tiên trong nextStep() và giải thích.
- Xử lý khi sinh viên chưa nộp bài nào.

**Commit gợi ý**

- `feat: bảng điều khiển sinh viên với tiến độ và bài đã nộp`
- `feat: đọc bài giảng và đánh dấu đã học`
- `style: bảng điều khiển sinh viên trên điện thoại`

---

<a id="task-21"></a>

## TASK-21 · Xây bài tập

| | |
| --- | --- |
| Tệp chính | `pages/teacher/teacher-exercise-build.html` |
| Hạn | 25/12/2026 |
| Nhánh | `feature/task-21-teacher-exercise-build` |
| Mockup | [máy tính 11](../../design/mockups/desktop/11-teacher-exercise-build.png), [máy tính 11b](../../design/mockups/desktop/11b-teacher-exercise-build-sua-cau-hoi.png), [điện thoại 11](../../design/mockups/mobile/11-teacher-exercise-build.png), [wireframe 11](../../design/mockups/wireframe/11-teacher-exercise-build.png) |
| Cần có trước | TASK-04 (`js/modules/attack-sim.js`, `js/modules/awareness.js`), TASK-14 (`js/modules/lesson-view.js`). Chưa xong thì dùng bản tạm trong tệp, tên hàm không đổi |
| Người duyệt PR | Đinh Hải Anh |
| Video | `SV2-04-teacher-exercise-build.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-21, màn hình Xây bài tập
- Người dùng: Giảng viên. Họ cần: dựng học liệu.
- Nhiệm vụ: Tạo bài tập nhận thức kèm đáp án giải thích, soạn bài giảng.
- Vì sao có màn này: P2 (nhận thức bảo mật còn yếu); P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
- CRUD: C/R/U/D — Vô hiệu hóa.
- Nhánh: feature/task-21-teacher-exercise-build, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/teacher/teacher-exercise-build.html
- css/pages/teacher-exercise-build.css
- js/pages/teacher-exercise-build.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/awareness.js
- css/pages/awareness.css
- js/modules/lesson-view.js
- js/modules/validate.js
- js/modules/auth.js

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/11-teacher-exercise-build.png
- design/mockups/desktop/11b-teacher-exercise-build-sua-cau-hoi.png
- design/mockups/mobile/11-teacher-exercise-build.png
- design/mockups/wireframe/11-teacher-exercise-build.png

GIAO DIỆN
1. Hai tab: Câu hỏi nhận thức, Bài giảng. Nút chính góc trên phải đổi theo tab: “Thêm câu hỏi” hoặc “Thêm bài giảng”.
2. Tab Câu hỏi: thanh .toolbar có ô tìm, ba select Chương, Đáp án, Trạng thái; dòng “8 câu hỏi trong chương 4”; bảng Tình huống, Kênh, Đáp án, Mức độ, Trạng thái, Thao tác.
3. Hộp thoại soạn câu hỏi (ảnh 11b): trái là form, phải là “Sinh viên sẽ thấy” do renderMessage() vẽ, đổi theo từng phím.
4. Tab Bài giảng: danh sách theo chương, nút Sửa, Mở, Lưu trữ, Khôi phục. Hộp thoại soạn bài: tên bài, chương, số phút, các khối nội dung (chọn loại khối, một hoặc hai ô nhập), thêm, xóa, đưa lên, đưa xuống, xem trước bằng renderLesson().

DỮ LIỆU
- Câu hỏi: api.list('awarenessQuestions', { where, search, searchIn: ['scenario'], sort: 'id' }).
- Tạo câu hỏi với đủ trường: { chapterId, channel, level, scenario, sender, senderAddress, subject, body: [từng đoạn], attachment: '', linkText, linkUrl, answer, explanation, signals: [{ at, text }], action, status: 'draft', createdBy }.
- channel: email, message, qr, app, web, phone, usb. at: sender, subject, body, link.
- Bài giảng: { chapterId, order, title, minutes, status: 'draft', blocks }.
- Mở: setStatus('published'). Câu hỏi thôi dùng: 'disabled'. Bài giảng thôi dùng: 'archived'.

TƯƠNG TÁC
- Tìm kiếm chờ 250ms sau phím cuối rồi mới lọc.
- Luật: tên tình huống 10 đến 120 ký tự; người gửi, nội dung bắt buộc; giải thích tối thiểu 20 ký tự; việc nên làm tối thiểu 10; đáp án khác An toàn thì cần ít nhất 1 dấu hiệu; địa chỉ thật của liên kết phải thuộc tên miền .example hoặc .test.
- Ô nội dung: mỗi dòng trống tách một đoạn trong body.
- Đóng hộp thoại khi còn thay đổi chưa lưu thì hỏi lại.
- Vô hiệu hóa, lưu trữ thì hỏi bằng confirmBox(), nói rõ sinh viên sẽ không thấy nữa và bài cũ vẫn giữ.
- ?question=9 mở thẳng hộp thoại của câu 9 (trang Phân tích lớp dẫn tới đây).

TRẠNG THÁI PHẢI CÓ
- Tải, lỗi. Rỗng khi lọc không ra: nút “Xóa bộ lọc”.
- Thành công: toast và dòng vừa sửa cập nhật tại chỗ. Bản nháp, Đang mở, Vô hiệu hóa, Đã lưu trữ.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác và kiểm tra dữ liệu nhập.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Chọn chương 4 thấy đúng 8 câu. Gõ “ngan hang” không dấu ra một câu.
- Giải thích 19 ký tự thì không lưu được, con trỏ nhảy vào ô đó.
- Tạo câu hỏi ở chương 1, bấm Mở, sang vai sinh viên thấy câu đó trong bài chương 1.
- Vô hiệu hóa câu 4 thì bài chương 4 của sinh viên còn 5 tình huống, bài đã nộp cũ vẫn xem được.
- Dán <script>alert(1)</script> vào ô Nội dung: khung xem trước hiện chữ, không chạy.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-21 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/teacher-exercise-build.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao câu hỏi chỉ bị vô hiệu hóa mà không xóa hẳn? Nếu xóa thì chỗ nào hỏng?
   - Chờ 250ms khi tìm kiếm (debounce) giải quyết việc gì?
   - Khung xem trước nhận chữ người dùng gõ. Chỗ nào chặn XSS?
   - Vì sao liên kết trong câu hỏi chỉ được dùng .example và .test?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Đổi mức tối thiểu của ô Giải thích từ 20 lên 40 ký tự, mở một câu cũ rồi lưu để thấy thông báo đổi theo.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Đổi bảng câu hỏi thành lưới thẻ bài tập hai cột.
- Thêm bộ lọc theo kênh.
- Thêm mức độ “Nâng cao”.
- Xử lý khi lọc không ra câu nào.

**Commit gợi ý**

- `feat: danh sách câu hỏi có tìm kiếm và bộ lọc`
- `feat: soạn câu hỏi kèm xem trước như sinh viên thấy`
- `feat: soạn bài giảng theo khối nội dung`
- `fix: chặn lưu khi lời giải thích quá ngắn`

---

<a id="task-17"></a>

## TASK-17 · Crypto & Auth Lab

| | |
| --- | --- |
| Tệp chính | `pages/student/student-crypto-auth.html` |
| Hạn | 26/12/2026 |
| Nhánh | `feature/task-17-student-crypto-auth` |
| Mockup | [máy tính 07](../../design/mockups/desktop/07-student-crypto-auth.png), [máy tính 07b](../../design/mockups/desktop/07b-student-crypto-auth-cay-mat-khau.png), [máy tính 07c](../../design/mockups/desktop/07c-student-crypto-auth-ma-tran-xac-thuc.png), [điện thoại 07](../../design/mockups/mobile/07-student-crypto-auth.png), [wireframe 07](../../design/mockups/wireframe/07-student-crypto-auth.png) |
| Cần có trước | Không |
| Người duyệt PR | Đinh Hải Anh |
| Video | `SV2-02-student-crypto-auth.mp4` |

**Nên làm trước: tự dựng phần lõi, AI chỉ hướng dẫn**

```text
Đừng viết toàn bộ. Hãy là mentor hướng dẫn tôi từng bước viết phần Caesar: đổi chữ sang số, cộng khóa, chia lấy dư, đổi lại thành chữ.
- Mỗi lần chỉ giao một bước nhỏ, chờ tôi dán code rồi nhận xét.
- Tôi bí thì gợi ý bằng câu hỏi trước. Vẫn bí mới đưa một đoạn code tối đa 10 dòng.
- Xong hết thì hỏi tôi 5 câu để kiểm tra tôi có hiểu thật không.
```

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-17, màn hình Crypto & Auth Lab
- Người dùng: Sinh viên. Họ cần: hiểu mã hóa / xác thực.
- Nhiệm vụ: Thử mã hóa, đo mật khẩu, xem cây mật khẩu và ma trận xác thực.
- Vì sao có màn này: P3 (mã hóa và xác thực trừu tượng, dễ nhầm). Mục tiêu dự án: O4 (mô phỏng từng bước và bài nhận thức tương tác).
- CRUD: C/R/U — Lưu.
- Nhánh: feature/task-17-student-crypto-auth, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/student/student-crypto-auth.html
- css/pages/student-crypto-auth.css
- js/pages/student-crypto-auth.js
- js/modules/password-strength.js (đang là bản tạm, TASK-28, TASK-29, TASK-30 dùng lại)

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/auth.js (sha256, currentUser)
- assets/data/auth-matrix.json
- assets/data/common-passwords.json

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/07-student-crypto-auth.png
- design/mockups/desktop/07b-student-crypto-auth-cay-mat-khau.png
- design/mockups/desktop/07c-student-crypto-auth-ma-tran-xac-thuc.png
- design/mockups/mobile/07-student-crypto-auth.png
- design/mockups/wireframe/07-student-crypto-auth.png

GIAO DIỆN
1. Sáu tab: Caesar, RSA số nhỏ, Hàm băm, Chữ ký số, Mật khẩu, Ma trận xác thực. Ảnh 07, 07b, 07c có ba tab đầu cuối, ba tab còn lại giữ cùng bố cục: h2, câu mục tiêu, chỗ thao tác bên trái, chỗ giải thích bên phải.
2. Dưới mỗi tab: câu hỏi của bài đặt trong <details>, bấm mới hiện đáp án, và nút “Lưu kết quả”.
3. Mật khẩu: ô gõ, thước đo, “Cây mật khẩu” ba tầng cho 3 ký tự đầu (62, 3.844, 238.328 khả năng), bảng thời gian dò, danh sách tiêu chí.
4. Ma trận: bảng 5 cách xác thực và 5 kiểu tấn công, cột đầu là ô tích để ghép. Bấm một ô thì hiện lý do.

DỮ LIỆU
- Bài: api.list('cryptoLabs', { where: { status: 'published' }, sort: 'id' }). Ma trận: loadData('auth-matrix'). Mật khẩu phổ biến: loadData('common-passwords'). Chính sách: passwordPolicies có status active.
- Lưu: tìm bản ghi progress { userId, kind: 'cryptoLab', refId: lab.id }. Có rồi thì api.update, chưa có thì api.create. detail ghi thứ đã thử, ví dụ { shift: 3 }.
- Không bao giờ lưu mật khẩu người dùng gõ, chỉ lưu { score }.

TƯƠNG TÁC
- Caesar: chữ không dấu, thanh trượt 1 đến 25, bảng chữ hai hàng, bản mã đổi ngay. Nút giải mã đưa về bản rõ. Bên phải thử đủ 25 khóa, tô dòng trùng bản rõ.
- RSA số nhỏ: p = 5, q = 11, n = 55, khóa công khai e = 3, khóa bí mật d = 27. Chữ A đến Z là 1 đến 26. Bảng từng chữ: số gốc, mã, giải lại. Tính lũy thừa bằng vòng lặp nhân rồi chia lấy dư, không dùng ** rồi mới lấy dư.
- Hàm băm: hai ô văn bản cạnh nhau, ô hai lệch một chữ. Hiện hai mã SHA-256, tô ký tự khác nhau và đếm “khác 58/64 ký tự”.
- Chữ ký số: dùng crypto.subtle với ECDSA P-256. Tạo cặp khóa, ký văn bản, cho sửa văn bản rồi kiểm tra: khớp thì xanh, không khớp thì đỏ. Văn bản luôn đọc được, vì chữ ký không giấu nội dung.
- Mật khẩu: viết đủ scorePassword(). Nằm trong danh sách phổ biến hoặc dưới 8 ký tự thì 0 điểm. Từ 8, 12, 16 ký tự được 1, 2, 3 điểm; có từ ba loại ký tự thì cộng 1; tối đa 4. Trả về đủ 5 tiêu chí và gợi ý. renderStrength() vẽ thước, nhãn, danh sách tiêu chí.
- Ma trận: tích hai cách thì mỗi cột lấy ô tốt hơn, đếm số kiểu tấn công chống được. Hai cách cùng nhóm yếu tố thì cảnh báo vàng.
- ?lab=5 mở thẳng bài 5.

TRẠNG THÁI PHẢI CÓ
- Tải, rỗng, lỗi như mẫu chung. Thành công: toast khi lưu.
- Vô hiệu hóa: ?lab=7 là bài đã lưu trữ, hiện .callout vàng rồi mở bài đầu. Hoàn thành: tab đã lưu có dấu tích.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác và kiểm tra dữ liệu nhập.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- HEN GAP O THU VIEN với khóa 3 ra KHQ JDS R WKX YLHQ.
- RSA: chữ H là 8, mã là 17, giải lại ra 8.
- SHA-256 của abc bắt đầu bằng ba7816bf và kết thúc bằng f20015ad.
- Ký xong đổi một dấu phẩy thì chữ ký không khớp, đổi lại thì khớp.
- matkhau123 là Rất yếu. meo-Xanh-an-pho-2 là Rất mạnh, đạt 5/5 tiêu chí.
- Mật khẩu ghép khóa bảo mật chống được 5/5. OTP SMS ghép ứng dụng tạo mã thì có cảnh báo cùng nhóm.
- Lưu một bài hai lần, progress vẫn chỉ có một bản ghi cho bài đó.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-17 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/student-crypto-auth.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Giải thích khác biệt then chốt giữa mã hóa đối xứng và bất đối xứng, rồi giữa mã hóa, hàm băm và chữ ký số, mỗi cặp một bảng nhỏ. Sau đó đố nhanh tôi 5 câu.
4. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Mã hóa đối xứng và bất đối xứng khác nhau ở đâu? Chỉ ngay trên trang.
   - Vì sao hàm băm không “giải mã” được? Khác mã hóa ở chỗ nào?
   - Ký bằng khóa nào, kiểm tra bằng khóa nào? Chữ ký số có giấu nội dung không?
   - 17 ** 27 % 55 trong JavaScript ra 42 thay vì 8. Vì sao?
   - Thêm 4 ký tự hay đổi a thành @ thì khó dò hơn? Tính thử.
5. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
6. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Đổi khóa mặc định của Caesar từ 3 sang 13, chạy lại và giải thích vì sao mã hóa hai lần bằng khóa 13 lại ra bản rõ.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Thêm tiêu chí “Không chứa tên của bạn” vào scorePassword().
- Thêm bộ lọc ma trận: chỉ hiện cách chống được Phishing.
- Thêm nút “Sao chép bản mã”.
- Xử lý khi không có bài nào đang mở.

**Commit gợi ý**

- `feat: phòng thí nghiệm Caesar và RSA số nhỏ`
- `feat: hàm băm và chữ ký số`
- `feat: đo độ mạnh mật khẩu và cây mật khẩu`
- `feat: ma trận xác thực ghép hai yếu tố`
- `style: phòng thí nghiệm trên điện thoại`

---

<a id="task-22"></a>

## TASK-22 · Chấm bài

| | |
| --- | --- |
| Tệp chính | `pages/teacher/teacher-grading.html` |
| Hạn | 26/12/2026 |
| Nhánh | `feature/task-22-teacher-grading` |
| Mockup | [máy tính 12](../../design/mockups/desktop/12-teacher-grading.png), [điện thoại 12](../../design/mockups/mobile/12-teacher-grading.png), [wireframe 12](../../design/mockups/wireframe/12-teacher-grading.png) |
| Cần có trước | TASK-04 (`js/modules/attack-sim.js`, `js/modules/awareness.js`). Chưa xong thì dùng bản tạm trong tệp, tên hàm không đổi |
| Người duyệt PR | Đinh Hải Anh |
| Video | `SV2-05-teacher-grading.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-22, màn hình Chấm bài
- Người dùng: Giảng viên. Họ cần: chấm & phản hồi.
- Nhiệm vụ: Duyệt bài nộp nhận thức, chấm điểm, nhận xét.
- Vì sao có màn này: P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
- CRUD: R/U — Đang chờ/Đạt/Chưa đạt.
- Nhánh: feature/task-22-teacher-grading, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/teacher/teacher-grading.html
- css/pages/teacher-grading.css
- js/pages/teacher-grading.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/awareness.js
- css/pages/awareness.css
- js/modules/validate.js
- js/modules/auth.js

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/12-teacher-grading.png
- design/mockups/mobile/12-teacher-grading.png
- design/mockups/wireframe/12-teacher-grading.png

GIAO DIỆN
1. Hàng chip có số đếm: Đang chờ, Đạt, Chưa đạt, Đã hủy.
2. Bố cục .split.is-left: trái là danh sách bài, phải là bài đang mở.
3. Bài đang mở: tên sinh viên, chương, giờ nộp, nhãn trạng thái; bảng Tình huống, Sinh viên chọn, Đáp án, Kết quả; khối “Sinh viên viết”; form Điểm, Kết quả (Đạt, Chưa đạt), Nhận xét; nút chính “Lưu và chấm bài tiếp” và nút “Lưu”.

DỮ LIỆU
- Bài nộp: api.list('submissions', { sort: '-submittedAt' }). Tên sinh viên lấy từ users, tình huống lấy từ awarenessQuestions, ghép bằng Map theo id.
- Lưu: api.update('submissions', id, { score, feedback, status: 'passed' hoặc 'failed', gradedBy: user.id, gradedAt: new Date().toISOString() }).
- Báo sinh viên: api.create('notifications', { userId: studentId, title: 'Bài nhận thức chương 2 đã được chấm: Đạt, 6,5 điểm', body: feedback, link: 'pages/student/student-dashboard.html', read: false }).

TƯƠNG TÁC
- Điểm từ 0 đến 10, nhận cả 6,5 và 6.5: đổi dấu phẩy thành dấu chấm rồi mới Number().
- Gõ điểm thì tự chọn Đạt khi từ 5 trở lên. Giảng viên vẫn đổi tay được.
- Nhận xét bắt buộc, tối thiểu 10 ký tự.
- “Lưu và chấm bài tiếp” mở bài Đang chờ kế tiếp. Hết bài thì hiện trạng thái rỗng.
- Bấm tên tình huống để mở lại đúng email sinh viên đã đọc, renderMessage(…, { reveal: true }) trong <dialog>.
- Bài Đã hủy chỉ đọc. Bài đã chấm thì nút ghi “Sửa điểm”.
- ?submission=6 mở thẳng bài 6.

TRẠNG THÁI PHẢI CÓ
- Tải, lỗi. Rỗng: “Không còn bài nào chờ chấm”. Thành công: toast, số trên chip đổi.
- Đang chờ, Đạt, Chưa đạt, Đã hủy.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác và kiểm tra dữ liệu nhập.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Số trên chip lúc đầu: Đang chờ 3, Đạt 3, Chưa đạt 2, Đã hủy 1.
- Chấm bài của Lê Gia Khánh 6,5 điểm: chip thành 2, 4, 2, 1 và bài kế tiếp mở ra.
- Nhập 11 hoặc để trống nhận xét thì báo lỗi dưới ô.
- Đăng nhập khanh@securelearn.test: chuông có thông báo mới, bảng điều khiển hiện điểm và nhận xét.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-22 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/teacher-grading.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao đã có điểm tự động vẫn cần giảng viên chấm?
   - Ghép tên bằng Map nhanh hơn find() trong vòng lặp ở chỗ nào?
   - PATCH khác PUT thế nào? api.update dùng cái nào?
   - Nếu tạo thông báo bị lỗi sau khi đã lưu điểm thì người dùng nên thấy gì?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm chip “Tất cả” vào hàng lọc trạng thái.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Thêm bộ lọc theo chương.
- Đổi bảng câu trả lời thành danh sách thẻ.
- Thêm ô “Điểm cộng” từ 0 đến 1 có kiểm tra, cộng vào điểm nhưng không quá 10.
- Xử lý khi không có bài nộp nào.

**Commit gợi ý**

- `feat: danh sách bài nộp theo trạng thái`
- `feat: chấm điểm, nhận xét và báo cho sinh viên`
- `fix: nhận điểm viết bằng dấu phẩy`

---

<a id="task-20"></a>

## TASK-20 · Xây tình huống mô phỏng

| | |
| --- | --- |
| Tệp chính | `pages/teacher/teacher-attack-scenario-build.html` |
| Hạn | 27/12/2026 |
| Nhánh | `feature/task-20-teacher-attack-scenario-build` |
| Mockup | [máy tính 10](../../design/mockups/desktop/10-teacher-attack-scenario-build.png), [điện thoại 10](../../design/mockups/mobile/10-teacher-attack-scenario-build.png), [wireframe 10](../../design/mockups/wireframe/10-teacher-attack-scenario-build.png) |
| Cần có trước | TASK-04 (`js/modules/attack-sim.js`, `js/modules/awareness.js`). Chưa xong thì dùng bản tạm trong tệp, tên hàm không đổi |
| Người duyệt PR | Đinh Hải Anh |
| Video | `SV2-03-teacher-attack-scenario-build.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-20, màn hình Xây tình huống mô phỏng
- Người dùng: Giảng viên. Họ cần: dựng kịch bản.
- Nhiệm vụ: Dựng kịch bản tấn công / phòng thủ từng bước cho học liệu.
- Vì sao có màn này: P1 (khó hình dung diễn biến một cuộc tấn công); P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
- CRUD: C/R/U.
- Nhánh: feature/task-20-teacher-attack-scenario-build, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/teacher/teacher-attack-scenario-build.html
- css/pages/teacher-attack-scenario-build.css
- js/pages/teacher-attack-scenario-build.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/attack-sim.js
- css/pages/attack-sim.css
- js/modules/validate.js
- js/modules/auth.js

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/10-teacher-attack-scenario-build.png
- design/mockups/mobile/10-teacher-attack-scenario-build.png
- design/mockups/wireframe/10-teacher-attack-scenario-build.png

GIAO DIỆN
1. Bố cục .split.is-left. Trái: nút “Tình huống mới”, ô tìm, chip Tất cả, Đang mở, Bản nháp, Vô hiệu hóa, danh sách tình huống.
2. Phải: form Tên tình huống, Loại tấn công, Mức độ, Biện pháp phòng thủ, Dừng ở bước; khối “Các bước” với từng thẻ bước có nút lên, xuống, xóa, mở rộng.
3. Thẻ bước mở rộng: Từ, Đến, Dữ liệu máy đang thấy, Kẻ tấn công làm gì, Phòng thủ thế nào.
4. Hàng nút cuối: “Lưu thay đổi” (chính), “Xem thử”, “Mở cho lớp” hoặc “Vô hiệu hóa”.

DỮ LIỆU
- Danh sách: api.list('attackScenarios', { where: { status }, search, searchIn: ['title', 'type'], sort: 'id' }).
- Tình huống mới: hỏi tên và loại tấn công, rồi chép nodes, inputLabel, inputs, control, outcomes, summary từ tình huống đầu tiên cùng loại để chạy thử được ngay. steps để trống, status là draft, isPublicSample là false, createdBy là người đang đăng nhập.
- Lưu: api.update('attackScenarios', id, bản nháp). Mở: setStatus('published'). Thôi dùng: setStatus('disabled').

TƯƠNG TÁC
- Khi chọn một tình huống, sao chép bằng structuredClone() thành bản nháp. Mọi ô nhập sửa bản nháp, bấm Lưu mới ghi.
- Đổi thứ tự bước thì control.stopsAt phải đi theo đúng bước cũ. Xóa đúng bước đó thì yêu cầu chọn lại.
- “Xem thử” mở <dialog>, gọi createSimulation() với bản nháp, defense: true, để thấy bước bị chặn trước khi lưu.
- Chỉ mở cho lớp khi có từ 3 đến 8 bước, mỗi bước đủ năm ô, Từ khác Đến, có ít nhất một đầu vào nguy hiểm. Thiếu gì thì liệt kê đúng chỗ thiếu.
- Còn thay đổi chưa lưu mà chọn tình huống khác hoặc rời trang thì hỏi lại.

TRẠNG THÁI PHẢI CÓ
- Tải, rỗng, lỗi cho danh sách. Chưa chọn tình huống: khung bên phải mời chọn.
- Thành công: toast khi lưu. Bản nháp, Đang mở, Vô hiệu hóa.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Đưa bước 3 của tình huống SQL lên trên: “Dừng ở bước” tự thành 2.
- Xem thử tình huống SQL: dừng đúng bước đã chọn, có vạch chặn.
- Bấm “Mở cho lớp” với bản nháp Wi-Fi khi chưa có bước nào: báo thiếu gì, trạng thái không đổi.
- Tạo tình huống Phishing mới, viết 3 bước, mở cho lớp, sang vai sinh viên chạy được.
- Gõ {input} trong ô dữ liệu, bản xem thử thay bằng dữ liệu sinh viên chọn.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-20 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/teacher-attack-scenario-build.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Bản nháp và bản đã lưu khác nhau thế nào? Vì sao cần structuredClone() thay vì gán thẳng?
   - Vì sao đổi thứ tự bước lại phải sửa stopsAt? Bạn tính vị trí mới thế nào?
   - Vì sao “Xem thử” dùng bản nháp mà không đọc lại từ api?
   - beforeunload làm được gì và không làm được gì?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm mức độ “Nâng cao” vào ô Mức độ, lưu một tình huống với mức đó rồi xem ở vai sinh viên.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Thêm nút “Nhân bản tình huống”.
- Thêm bộ lọc theo loại tấn công.
- Thêm ô “Thời lượng (phút)” từ 1 đến 60 có kiểm tra.
- Xử lý khi danh sách rỗng.

**Commit gợi ý**

- `feat: danh sách và form soạn tình huống`
- `feat: thêm, xóa, đổi thứ tự bước mô phỏng`
- `feat: xem thử bản nháp trước khi mở cho lớp`
- `fix: giữ đúng bước bị chặn khi đổi thứ tự`

---

<a id="task-29"></a>

## TASK-29 · Quên mật khẩu

| | |
| --- | --- |
| Tệp chính | `forgot-password.html` |
| Hạn | 27/12/2026 |
| Nhánh | `feature/task-29-forgot-password` |
| Mockup | [máy tính 19](../../design/mockups/desktop/19-forgot-password.png), [điện thoại 19](../../design/mockups/mobile/19-forgot-password.png), [wireframe 19](../../design/mockups/wireframe/19-forgot-password.png) |
| Cần có trước | TASK-17 (`js/modules/password-strength.js`). Chưa xong thì dùng bản tạm trong tệp, tên hàm không đổi |
| Người duyệt PR | Đinh Hải Anh |
| Video | `SV2-06-forgot-password.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-29, màn hình Quên mật khẩu
- Người dùng: mọi vai trò. Họ cần: lấy lại tài khoản.
- Nhiệm vụ: Đặt lại mật khẩu qua 3 bước với mã giả lập.
- Vì sao có màn này: P3 (mã hóa và xác thực trừu tượng, dễ nhầm). Mục tiêu dự án: O1 (hành trình người dùng rõ ràng).
- CRUD: U.
- Nhánh: feature/task-29-forgot-password, tạo từ dev.

CHỈ ĐƯỢC SỬA
- forgot-password.html
- css/pages/forgot-password.css
- js/pages/forgot-password.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/validate.js
- js/modules/auth.js (hashPassword)
- js/modules/password-strength.js
- assets/data/common-passwords.json

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/19-forgot-password.png
- design/mockups/mobile/19-forgot-password.png
- design/mockups/wireframe/19-forgot-password.png

GIAO DIỆN
1. Cột hẹp .narrow, thanh ba bước ở trên: Email, Mã xác nhận, Mật khẩu mới.
2. Bước 2 (ảnh 19): ô mã 6 số, dòng “Mã hết hạn sau 01:42”, .callout “Bản demo: mã của bạn là …” nói rõ hệ thống thật chỉ gửi qua email, nút “Gửi lại mã”.
3. Bước 3: mật khẩu mới có thước đo, nhập lại. Xong thì hiện .callout xanh và nút “Đăng nhập”.

DỮ LIỆU
- Tìm tài khoản: api.list('users', { where: { email } }) với email đã trim, viết thường.
- Mã 6 số tạo bằng crypto.getRandomValues, giữ trong biến của trang, không ghi vào localStorage.
- Đổi: api.update('users', id, await hashPassword(matKhauMoi)).

TƯƠNG TÁC
- Email không có trong hệ thống vẫn sang bước 2 với cùng một câu “Nếu email này có tài khoản, mã đã được gửi”. Chỉ khác là khối demo không hiện mã.
- Mã sống 2 phút, đếm ngược từng giây. Sai 5 lần hoặc hết giờ thì phải gửi lại mã.
- Gửi lại mã thì mã cũ hết hiệu lực, chờ 30 giây mới gửi lại được.
- Mật khẩu mới phải đạt chính sách và khác mật khẩu cũ.
- Ô mã dùng inputmode="numeric" và autocomplete="one-time-code".

TRẠNG THÁI PHẢI CÓ
- Lỗi: mã sai, mã hết hạn, mật khẩu yếu. Thành công và hoàn thành: màn hình cuối.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Đi trọn ba bước với sv@, đăng nhập lại bằng mật khẩu mới được, mật khẩu cũ báo sai.
- Để quá 2 phút: ô mã bị khóa và mời gửi lại.
- Email lạ: câu thông báo giống hệt email có thật.
- Thử xong thêm ?reset=1 để đưa tài khoản mẫu về như cũ.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-29 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/forgot-password.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao không báo “Email không tồn tại”?
   - Math.random() khác crypto.getRandomValues() ở chỗ nào khi tạo mã?
   - Vì sao phải giới hạn cả thời gian lẫn số lần nhập mã?
   - Phần nào ở đây chỉ là mô phỏng? Hệ thống thật đặt ở đâu?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Đổi thời gian sống của mã từ 120 xuống 20 giây, chạy lại để thấy mã hết hạn.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Đổi ô mã thành 6 ô nhỏ tự nhảy sang ô kế tiếp.
- Thêm bước chọn nhận mã qua email hoặc ứng dụng.
- Hiện số lần nhập còn lại.

**Commit gợi ý**

- `feat: đặt lại mật khẩu qua ba bước`
- `feat: đếm ngược và giới hạn số lần nhập mã`
- `style: trang đặt lại mật khẩu trên điện thoại`

---

<a id="task-30"></a>

## TASK-30 · Hồ sơ cá nhân

| | |
| --- | --- |
| Tệp chính | `profile.html` |
| Hạn | 27/12/2026 |
| Nhánh | `feature/task-30-profile` |
| Mockup | [máy tính 20](../../design/mockups/desktop/20-profile.png), [điện thoại 20](../../design/mockups/mobile/20-profile.png), [wireframe 20](../../design/mockups/wireframe/20-profile.png) |
| Cần có trước | TASK-17 (`js/modules/password-strength.js`). Chưa xong thì dùng bản tạm trong tệp, tên hàm không đổi |
| Người duyệt PR | Đinh Hải Anh |
| Video | `SV2-07-profile.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-30, màn hình Hồ sơ cá nhân
- Người dùng: mọi vai trò. Họ cần: quản lý hồ sơ.
- Nhiệm vụ: Sửa họ tên, đổi mật khẩu.
- Vì sao có màn này: O3 (CRUD và trạng thái nghiệp vụ).
- CRUD: R/U.
- Nhánh: feature/task-30-profile, tạo từ dev.

CHỈ ĐƯỢC SỬA
- profile.html
- css/pages/profile.css
- js/pages/profile.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/auth.js
- js/modules/validate.js
- js/modules/password-strength.js
- assets/data/common-passwords.json

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/20-profile.png
- design/mockups/mobile/20-profile.png
- design/mockups/wireframe/20-profile.png

GIAO DIỆN
1. Hai form cạnh nhau: “Thông tin” và “Đổi mật khẩu”.
2. Thông tin: Họ và tên sửa được; Email, Vai trò, Lớp chỉ đọc, có câu giải thích dưới ô Email.
3. Đổi mật khẩu: mật khẩu hiện tại, mật khẩu mới có thước đo, nhập lại.

DỮ LIỆU
- Đọc api.get('users', currentUser().id).
- Lưu tên: api.update('users', id, { name }) rồi startSession({ ...user, name }) để tên trên đầu trang đổi theo.
- Kiểm tra mật khẩu hiện tại: (await hashPassword(hienTai, user.salt)).passwordHash phải bằng user.passwordHash.

TƯƠNG TÁC
- Tên từ 2 đến 40 ký tự.
- Mật khẩu mới đạt chính sách, khác mật khẩu cũ, hai lần nhập giống nhau (sameAs).
- Nút Lưu chỉ bật khi có thay đổi.
- Đổi mật khẩu xong thì xóa trắng ba ô và báo bằng toast.

TRẠNG THÁI PHẢI CÓ
- Tải và lỗi khi đọc hồ sơ. Thành công: toast. Lỗi: từng ô.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác và kiểm tra dữ liệu nhập.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Đổi tên xong, tên trên đầu trang đổi ngay, tải lại vẫn giữ.
- Nhập sai mật khẩu hiện tại: báo lỗi đúng ô đó.
- Hai lần nhập khác nhau: “Hai lần nhập chưa giống nhau.”
- Đăng xuất, đăng nhập bằng mật khẩu mới được.
- Đặt tên <i>An</i>: đầu trang hiện đúng chữ đó, không nghiêng.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-30 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/profile.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao phải nhập lại mật khẩu hiện tại dù đang đăng nhập?
   - readonly khác disabled thế nào? Trình đọc màn hình xử lý ra sao?
   - Vì sao phải gọi lại startSession() sau khi đổi tên?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm ô “Số điện thoại” không bắt buộc, có nhập thì phải đủ 10 chữ số.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Thêm ô “Giới thiệu” tối đa 160 ký tự có bộ đếm.
- Gộp hai form thành hai tab.
- Thêm trạng thái “Đang lưu…” trên nút.

**Commit gợi ý**

- `feat: sửa thông tin hồ sơ`
- `feat: đổi mật khẩu có kiểm tra mật khẩu hiện tại`
- `style: hồ sơ một cột trên điện thoại`

---

<a id="task-06"></a>

## TASK-06 · (Tùy chọn) AI-1: Đánh giá và hướng dẫn đặt mật khẩu

Chỉ làm khi 16 màn hình bắt buộc đã xong. Nhánh `feature/task-06-ai-1`, đặt trong màn `student-crypto-auth`.

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-06, AI-1 Đánh giá và hướng dẫn đặt mật khẩu, một khối nhỏ trong màn student-crypto-auth.
Đây là AI mô phỏng: JavaScript chạy theo quy tắc, dữ liệu từ JSON. Không gọi LLM thật, không cần khóa API. Trên giao diện ghi rõ "Bản mô phỏng, trả lời theo quy tắc có sẵn".

TỆP
- js/modules/ai-password.js (tệp mới)
- assets/data/ai-1.json (tệp mới, nếu cần bảng luật)
- ba tệp của màn student-crypto-auth

NHẬP
Mật khẩu thử (không lưu) và bối cảnh dùng: email, ngân hàng, mạng xã hội.

XỬ LÝ
Lấy điểm từ scorePassword(), tìm mẫu dễ đoán (tên và năm sinh, dãy phím, chữ lặp), rồi ghép lời khuyên theo bối cảnh.

LUỒNG BẮT BUỘC
Nhập → Kiểm tra → Đang xử lý (giả lập 800ms) → Kết quả → Giải thích → Chấp nhận, Sửa hoặc Từ chối → Lưu

KHI AI KHÔNG CHẮC
- Mật khẩu dưới 4 ký tự là không đủ dữ liệu. Chuỗi dài nhưng lặp lại một cụm là không chắc chắn, ghi rõ vì sao.
- Lỗi: thêm ?state=error vào địa chỉ thì hiện lỗi và cho thử lại.
- Người dùng luôn có đủ: Chỉnh sửa, Thử lại, Bỏ qua, Báo cáo, Dùng thủ công.

LƯU
api.create('aiTutorLogs', { userId, feature, input, output, decision }) với decision là accepted, edited, rejected hoặc reported. Người dùng xóa được nhật ký của mình bằng api.remove('aiTutorLogs', id). Không lưu mật khẩu vào input, chỉ lưu độ dài và điểm.

THỨ TỰ LÀM, dừng sau mỗi phần
1. Hàm xử lý thuần, không đụng DOM, kèm 5 ví dụ vào và ra.
2. Giao diện và đủ trạng thái.
3. Lưu, xóa nhật ký.
```
