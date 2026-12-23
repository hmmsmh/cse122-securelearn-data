# Phân công nhóm ĐáTan

Lớp 67ANM01. Bài tập lớn CSE122, đề BTL-24 SecureLearn. Xong mọi thứ trong ngày 28/12/2026, dự phòng ngày 29, nộp ngày 30.

## Thành viên

| Mã | Họ tên | GitHub | Vai trò phụ trách | Trách nhiệm chéo | Người duyệt PR |
| --- | --- | --- | --- | --- | --- |
| SV1 | Trần Xuân Bách | (tự điền ở TASK-00) | Khách, Sinh viên | Mô phỏng tấn công, bài nhận thức, đăng nhập và đăng ký, co giãn toàn dự án | Huy |
| SV2 | Vũ Gia Huy | [hmmsmh](https://github.com/hmmsmh) | Giảng viên | Dữ liệu, mock API, xây tình huống, bài tập, chấm điểm, duyệt PR | Hải Anh |
| SV3 | Đinh Hải Anh | (tự điền ở TASK-00) | Quản trị viên | Bố cục, điều hướng, bảng điều khiển, bộ nhận thức bảo mật, bao phủ trạng thái, kiểm thử, phát hành | Bách |

Bách là trưởng nhóm. Cả ba đều có phần HTML, CSS, JavaScript, Git, video giảng giải và phần làm lại được.

## Khối lượng

| Thành viên | Màn hình | Việc chung | Video |
| --- | --- | --- | --- |
| Trần Xuân Bách | 8 (6 bắt buộc, 2 dùng chung) | TASK-00, TASK-02, TASK-03, TASK-04, TASK-09, TASK-10 | 8 |
| Vũ Gia Huy | 8 (5 bắt buộc, 3 dùng chung) | TASK-05 | 8 |
| Đinh Hải Anh | 8 (5 bắt buộc, 3 dùng chung) | TASK-01, TASK-35, TASK-07, TASK-08 | 8 |

## Lịch

Số trong bảng là mã TASK.

| Ngày | Mốc | Bách | Huy | Hải Anh |
| --- | --- | --- | --- | --- |
| 24/12 | Khởi động | 00, 02, 27 | 05, 32 | 01, 33, 34 |
| 25/12 | Lõi mô phỏng | 04, 15 | 14, 21 | 25, 31 |
| 26/12 | Luồng chính | 12, 13, 16 | 17, 22 | 24, 26 |
| 27/12 | Đủ 24 màn | 11, 18, 28 | 20, 29, 30 | 19, 23, 35 |
| 28/12 | Kiểm thử, phát hành v1.0 | 03 | – | 07, 08 |
| 29/12 | Dự phòng, luyện bảo vệ | 09 | – | – |
| 30/12 | Nộp bài | 10 | – | – |

Phần dùng chung phải xong trước vì người khác chờ: TASK-04 (Bách), TASK-05 và TASK-17 (Huy), TASK-24 và TASK-25 (Hải Anh). Trong lúc chờ, các tệp đã có bản tạm cùng tên hàm nên vẫn làm được phần còn lại.

## Việc của từng người

### SV1 · Trần Xuân Bách

Prompt: [SV1-tran-xuan-bach.md](prompts/SV1-tran-xuan-bach.md). Luồng đầu-cuối phải tự giảng: [Khách thành sinh viên, học mô phỏng rồi nộp bài](screen-list.md#luong-sv1).

| Hạn | Mã | Việc | Tệp chính | CRUD | Nhánh | Video |
| --- | --- | --- | --- | --- | --- | --- |
| 24/12 | TASK-00 | Khởi động: vào đủ 3 nơi và mở PR đầu tiên | `docs/team-assignment.md` |  | `feature/task-00-<ten-ban>` | – |
| 24/12 | [TASK-02](prompts/SV1-tran-xuan-bach.md#task-02) | HTML role 1: HTML ngữ nghĩa cho 3 trang Khách | `index.html`<br>`pages/visitor/*` |  | `feature/task-02-html-khach` | – |
| 24/12 | [TASK-27](prompts/SV1-tran-xuan-bach.md#task-27) | Đăng nhập | `login.html` | R | `feature/task-27-login` | `SV1-07-login.mp4` |
| 25/12 | [TASK-04](prompts/SV1-tran-xuan-bach.md#task-04) | JS mô phỏng tấn công + bài nhận thức | `js/modules/attack-sim.js`<br>`js/modules/awareness.js` |  | `feature/task-04-js-mo-phong` | – |
| 25/12 | [TASK-15](prompts/SV1-tran-xuan-bach.md#task-15) | Attack Simulation | `pages/student/student-attack-sim.html` | C/R | `feature/task-15-student-attack-sim` | `SV1-04-student-attack-sim.mp4` |
| 26/12 | [TASK-12](prompts/SV1-tran-xuan-bach.md#task-12) | Xem mô phỏng mẫu | `pages/visitor/visitor-attack-preview.html` | R | `feature/task-12-visitor-attack-preview` | `SV1-02-visitor-attack-preview.mp4` |
| 26/12 | [TASK-13](prompts/SV1-tran-xuan-bach.md#task-13) | Góp ý chủ đề | `pages/visitor/visitor-topic-feedback.html` | C/R | `feature/task-13-visitor-topic-feedback` | `SV1-03-visitor-topic-feedback.mp4` |
| 26/12 | [TASK-16](prompts/SV1-tran-xuan-bach.md#task-16) | Security Awareness | `pages/student/student-security-awareness.html` | C/R/U — Nộp | `feature/task-16-student-security-awareness` | `SV1-05-student-security-awareness.mp4` |
| 27/12 | [TASK-11](prompts/SV1-tran-xuan-bach.md#task-11) | Trang chủ | `index.html` | R | `feature/task-11-index` | `SV1-01-index.mp4` |
| 27/12 | [TASK-18](prompts/SV1-tran-xuan-bach.md#task-18) | Phòng thủ & checklist | `pages/student/student-defense-guide.html` | R | `feature/task-18-student-defense-guide` | `SV1-06-student-defense-guide.mp4` |
| 27/12 | [TASK-28](prompts/SV1-tran-xuan-bach.md#task-28) | Đăng ký | `register.html` | C | `feature/task-28-register` | `SV1-08-register.mp4` |
| 28/12 | [TASK-03](prompts/SV1-tran-xuan-bach.md#task-03) | Responsive CSS toàn dự án | `css/responsive.css` |  | `feature/task-03-responsive` | – |
| 29/12 | TASK-09 | Luyện bảo vệ: “làm lại được” | – |  | – | – |
| 30/12 | TASK-10 | Nộp bài trên LMS | LMS |  | – | – |

### SV2 · Vũ Gia Huy

Prompt: [SV2-vu-gia-huy.md](prompts/SV2-vu-gia-huy.md). Luồng đầu-cuối phải tự giảng: [Giảng viên soạn bài, chấm, sinh viên nhận kết quả](screen-list.md#luong-sv2).

| Hạn | Mã | Việc | Tệp chính | CRUD | Nhánh | Video |
| --- | --- | --- | --- | --- | --- | --- |
| 24/12 | [TASK-05](prompts/SV2-vu-gia-huy.md#task-05) | Mock API: db.json + api.js | `db.json`<br>`js/api.js`<br>`assets/data/` |  | `feature/task-05-mock-api` | – |
| 24/12 | [TASK-32](prompts/SV2-vu-gia-huy.md#task-32) | Thông báo | `notifications.html` | R/U | `feature/task-32-notifications` | `SV2-08-notifications.mp4` |
| 25/12 | [TASK-14](prompts/SV2-vu-gia-huy.md#task-14) | Bảng điều khiển sinh viên | `pages/student/student-dashboard.html` | R | `feature/task-14-student-dashboard` | `SV2-01-student-dashboard.mp4` |
| 25/12 | [TASK-21](prompts/SV2-vu-gia-huy.md#task-21) | Xây bài tập | `pages/teacher/teacher-exercise-build.html` | C/R/U/D — Vô hiệu hóa | `feature/task-21-teacher-exercise-build` | `SV2-04-teacher-exercise-build.mp4` |
| 26/12 | [TASK-17](prompts/SV2-vu-gia-huy.md#task-17) | Crypto & Auth Lab | `pages/student/student-crypto-auth.html` | C/R/U — Lưu | `feature/task-17-student-crypto-auth` | `SV2-02-student-crypto-auth.mp4` |
| 26/12 | [TASK-22](prompts/SV2-vu-gia-huy.md#task-22) | Chấm bài | `pages/teacher/teacher-grading.html` | R/U — Đang chờ/Đạt/Chưa đạt | `feature/task-22-teacher-grading` | `SV2-05-teacher-grading.mp4` |
| 27/12 | [TASK-20](prompts/SV2-vu-gia-huy.md#task-20) | Xây tình huống mô phỏng | `pages/teacher/teacher-attack-scenario-build.html` | C/R/U | `feature/task-20-teacher-attack-scenario-build` | `SV2-03-teacher-attack-scenario-build.mp4` |
| 27/12 | [TASK-29](prompts/SV2-vu-gia-huy.md#task-29) | Quên mật khẩu | `forgot-password.html` | U | `feature/task-29-forgot-password` | `SV2-06-forgot-password.mp4` |
| 27/12 | [TASK-30](prompts/SV2-vu-gia-huy.md#task-30) | Hồ sơ cá nhân | `profile.html` | R/U | `feature/task-30-profile` | `SV2-07-profile.mp4` |

### SV3 · Đinh Hải Anh

Prompt: [SV3-dinh-hai-anh.md](prompts/SV3-dinh-hai-anh.md). Luồng đầu-cuối phải tự giảng: [Quản trị viên phân quyền, giảng viên đọc báo cáo](screen-list.md#luong-sv3).

| Hạn | Mã | Việc | Tệp chính | CRUD | Nhánh | Video |
| --- | --- | --- | --- | --- | --- | --- |
| 24/12 | [TASK-01](prompts/SV3-dinh-hai-anh.md#task-01) | Mockup: duyệt bản thiết kế Figma | `design/figma-link.txt`<br>`design/mockups/` |  | `feature/task-01-mockup` | – |
| 24/12 | [TASK-33](prompts/SV3-dinh-hai-anh.md#task-33) | Không có quyền | `403.html` | R | `feature/task-33-403` | `SV3-07-403.mp4` |
| 24/12 | [TASK-34](prompts/SV3-dinh-hai-anh.md#task-34) | Không tìm thấy trang | `404.html` | R | `feature/task-34-404` | `SV3-08-404.mp4` |
| 25/12 | [TASK-25](prompts/SV3-dinh-hai-anh.md#task-25) | Quản lý người dùng | `pages/admin/admin-user-management.html` | C/R/U/D | `feature/task-25-admin-user-management` | `SV3-04-admin-user-management.mp4` |
| 25/12 | [TASK-31](prompts/SV3-dinh-hai-anh.md#task-31) | Cài đặt | `settings.html` | R/U | `feature/task-31-settings` | `SV3-06-settings.mp4` |
| 26/12 | [TASK-24](prompts/SV3-dinh-hai-anh.md#task-24) | Bảng điều khiển Admin | `pages/admin/admin-dashboard.html` | R | `feature/task-24-admin-dashboard` | `SV3-03-admin-dashboard.mp4` |
| 26/12 | [TASK-26](prompts/SV3-dinh-hai-anh.md#task-26) | Cấu hình tình huống | `pages/admin/admin-scenario-config.html` | C/R/U | `feature/task-26-admin-scenario-config` | `SV3-05-admin-scenario-config.mp4` |
| 27/12 | [TASK-19](prompts/SV3-dinh-hai-anh.md#task-19) | Bảng điều khiển giảng viên | `pages/teacher/teacher-dashboard.html` | R | `feature/task-19-teacher-dashboard` | `SV3-01-teacher-dashboard.mp4` |
| 27/12 | [TASK-23](prompts/SV3-dinh-hai-anh.md#task-23) | Phân tích lớp | `pages/teacher/teacher-class-analysis.html` | R | `feature/task-23-teacher-class-analysis` | `SV3-02-teacher-class-analysis.mp4` |
| 27/12 | [TASK-35](prompts/SV3-dinh-hai-anh.md#task-35) | Bộ nhận thức bảo mật: soạn thêm 5 tình huống | `db.json (awarenessQuestions)` |  | `feature/task-35-bo-nhan-thuc` | – |
| 28/12 | [TASK-07](prompts/SV3-dinh-hai-anh.md#task-07) | Kiểm thử đa trình duyệt | `docs/screen-list.md` |  | `feature/task-07-kiem-thu` | – |
| 28/12 | [TASK-08](prompts/SV3-dinh-hai-anh.md#task-08) | OBS + README | `README.md`<br>`docs/screen-list.md`<br>`docs/ai-usage-report.md` |  | `feature/task-08-obs-readme` | – |

## Việc tùy chọn

Chỉ làm khi 16 màn bắt buộc đã xong.

| Mã | Việc | Ai | Nội dung |
| --- | --- | --- | --- |
| TASK-06 | AI mô phỏng | Mỗi người một ý tưởng | Chỉ làm khi 16 màn hình bắt buộc đã xong. AI-1 đánh giá mật khẩu (Huy), AI-2 giải thích tình huống (Bách), AI-3 gợi ý phòng thủ (Hải Anh). Làm theo quy tắc trong JS, không gọi LLM thật. |
| TASK-36 | Trang bài giảng riêng | Huy | Bài giảng đang đọc trong hộp thoại ở Bảng điều khiển sinh viên. Nếu còn thời gian, tách thành trang riêng có mục lục theo chương và địa chỉ cho từng bài. |
| TASK-37 | Chính sách mật khẩu và bài thực hành | Hải Anh | Hai thực thể passwordPolicies và cryptoLabs mới chỉ được đọc trên giao diện. Thêm chỗ sửa chính sách, lưu trữ và khôi phục bài thực hành vào tab Chương trình học. |

TASK-06 chia ba: Huy làm AI-1 đánh giá mật khẩu, Bách làm AI-2 giải thích tình huống, Hải Anh làm AI-3 gợi ý phòng thủ. Cả ba đều là mô phỏng theo quy tắc, không gọi AI thật.

## Tệp dùng chung

Ai cần sửa tệp của người khác thì nhắn chủ tệp, để chủ tệp sửa hoặc duyệt.

| Tệp | Chủ tệp | Hàm hoặc nội dung chính | Ai dùng |
| --- | --- | --- | --- |
| `js/api.js`, `db.json` | Huy | `api.list, get, create, update, setStatus`, `loadData` | Mọi trang |
| `js/modules/ui.js` | Hải Anh | `escapeHtml, icon, badge, renderState, toast, confirmBox` | Mọi trang |
| `js/main.js`, `js/theme.js` | Hải Anh | Đầu trang, thanh bên, phân quyền, sáng tối | Mọi trang |
| `js/modules/auth.js` | Bách | `signIn, signOut, currentUser, hashPassword` | 17, 18, 19, 20 và mọi trang cần đăng nhập |
| `js/modules/validate.js` | Huy | `checkForm` và các luật kiểm tra | Mọi biểu mẫu |
| `js/modules/attack-sim.js` | Bách | `createSimulation` | 2, 5, 10 |
| `js/modules/awareness.js` | Bách | `renderMessage, gradeAnswers` | 6, 11, 12 |
| `js/modules/lesson-view.js` | Huy | `renderLesson` | 4, 11 |
| `js/modules/password-strength.js` | Huy | `scorePassword, renderStrength` | 7, 18, 19, 20 |
| `js/modules/charts.js` | Hải Anh | `renderBars` | 9, 13, 14 |
| `js/modules/account-review.js` | Hải Anh | `approveUser, rejectUser` | 14, 15 |
| `css/style.css` | Hải Anh | Biến màu, chữ, khoảng cách, thành phần | Mọi trang |
| `css/responsive.css` | Bách | Co giãn của thành phần dùng chung | Mọi trang |

## Cách làm việc

1. **Bảng Trello** có 5 cột: Tồn đọng, Cần làm, Đang làm, Chờ duyệt, Hoàn thành. Mỗi người giữ tối đa 2 thẻ ở Đang làm. LMS có 4 cột thì Tồn đọng gộp vào Cần làm.
2. **Một việc, một nhánh, một PR** vào `dev`. Người duyệt mở trang chạy thử rồi mới đồng ý, trả lời trong ngày.
3. **Thẻ chỉ sang Hoàn thành** khi PR đã merge và có link video. Không ai tự duyệt PR của mình.
4. **Mỗi tối 15 phút**: hôm nay xong gì, mai làm gì, đang vướng gì. Vướng quá 1 tiếng thì nhắn nhóm ngay.
5. **Trễ hạn**: ưu tiên 16 màn bắt buộc, rồi đăng nhập, đăng ký, 403, 404, rồi bốn màn dùng chung còn lại.

## Chỗ đề chưa nói rõ và cách nhóm chọn

| Chỗ | Nhóm chọn |
| --- | --- |
| Bảng mục 7 giao vài màn khác với vai trò ở mục 15 | Theo bảng mục 7 cho 9 màn có tên trong bảng, phần còn lại theo mục 15 |
| Mục tiêu “Phân tích lớp” giao SV3 nhưng ghi tệp teacher-dashboard | Hải Anh làm cả bảng điều khiển giảng viên lẫn phân tích lớp |
| Không có trang riêng để đọc bài giảng | Đọc trong Bảng điều khiển sinh viên, soạn trong tab Bài giảng của Xây bài tập |
| “Cây mật khẩu” không gắn với màn nào | Đặt trong tab Mật khẩu của phòng thí nghiệm mã hóa |
| Mục 15 giao SV3 thiết kế bộ nhận thức bảo mật | Hải Anh soạn nội dung (TASK-35), Bách viết phần chạy (TASK-04, TASK-16) |
| Video phải có commit thay đổi tại chỗ | Quay khi PR còn mở, commit thay đổi đó vào cùng nhánh |
