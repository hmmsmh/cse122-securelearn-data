# Phân công nhóm ĐáTan

Lớp 67ANM01. Bài tập lớn CSE122, đề BTL-24 SecureLearn. 13 việc, xong hết trong ngày 28/12/2026. Ngày 29 quay video và làm bù, ngày 30 nộp. Mỗi việc là một câu gõ cho agent, ví dụ `Làm TASK-04`. Lịch và cách làm ở [hướng dẫn](huong-dan.md).

## Thành viên

| Mã | Họ tên | GitHub | Vai trò phụ trách | Trách nhiệm chéo | Người duyệt PR |
| --- | --- | --- | --- | --- | --- |
| SV1 | Trần Xuân Bách | [bach113b-prog](https://github.com/bach113b-prog) | Khách, Sinh viên | Mô phỏng tấn công, bài nhận thức, đăng nhập và đăng ký, co giãn toàn dự án | Huy |
| SV2 | Vũ Gia Huy | [hmmsmh](https://github.com/hmmsmh) | Giảng viên | Dữ liệu, mock API, tiến độ và phòng thí nghiệm mã hóa, chấm điểm, kiểm thử | Hải Anh |
| SV3 | Đinh Hải Anh | [Banhmimohanh](https://github.com/Banhmimohanh) | Quản trị viên | Thiết kế, bố cục và điều hướng, bảng điều khiển và phân tích, bộ nhận thức bảo mật, phát hành | Bách |

Bách là trưởng nhóm. Cả ba đều có phần HTML, CSS, JavaScript, Git, video giảng giải và phần làm lại được.

| Thành viên | Việc | Màn hình | Video |
| --- | --- | --- | --- |
| Trần Xuân Bách | 4 | 8 (6 bắt buộc, 2 dùng chung) | 8 |
| Vũ Gia Huy | 5 | 8 (5 bắt buộc, 3 dùng chung) | 8 |
| Đinh Hải Anh | 4 | 8 (5 bắt buộc, 3 dùng chung) | 8 |

## Việc của từng người

Mã 01 đến 08 theo các công việc mẫu trong đề, mã 09 đến 14 nhóm đặt thêm. Mỗi việc là một thẻ trên [bảng Trello](https://trello.com/b/sjRz7l1w/securelearn-btl-24-nhom-datan), một nhánh, một PR, link PR nằm trên thẻ. Cột Video là tên tệp theo quy tắc của đề, dùng khi [quay một lượt ngày 29/12](video-obs.md).

### Trần Xuân Bách (SV1): 4 việc

Câu lệnh và đặc tả: [việc của Bách](prompts/SV1-tran-xuan-bach.md). Luồng đầu-cuối phải tự giảng: [Khách thành sinh viên, học mô phỏng rồi nộp bài](screen-list.md#luong-sv1).

| Hạn | Việc | Màn hình và tệp | Nhánh | Video |
| --- | --- | --- | --- | --- |
| 22:00<br>25/12 | [TASK-04](prompts/SV1-tran-xuan-bach.md#task-04) · [thẻ](https://trello.com/c/7Dudt3pa)<br>JS mô phỏng tấn công và bài nhận thức | `js/modules/attack-sim.js`<br>`css/pages/attack-sim.css`<br>[05 Attack Simulation](prompts/SV1-tran-xuan-bach.md#man-05): `pages/student/student-attack-sim.html`<br>`js/modules/awareness.js`<br>`css/pages/awareness.css`<br>[06 Security Awareness](prompts/SV1-tran-xuan-bach.md#man-06): `pages/student/student-security-awareness.html` | `feature/task-04-mo-phong-nhan-thuc` | `SV1-04-student-attack-sim.mp4`<br>`SV1-05-student-security-awareness.mp4` |
| 22:00<br>26/12 | [TASK-02](prompts/SV1-tran-xuan-bach.md#task-02) · [thẻ](https://trello.com/c/5GKWI7aE)<br>HTML role 1: ba màn Khách | [01 Trang chủ](prompts/SV1-tran-xuan-bach.md#man-01): `index.html`<br>[02 Xem mô phỏng mẫu](prompts/SV1-tran-xuan-bach.md#man-02): `pages/visitor/visitor-attack-preview.html`<br>[03 Góp ý chủ đề](prompts/SV1-tran-xuan-bach.md#man-03): `pages/visitor/visitor-topic-feedback.html` | `feature/task-02-trang-khach` | `SV1-01-index.mp4`<br>`SV1-02-visitor-attack-preview.mp4`<br>`SV1-03-visitor-topic-feedback.mp4` |
| 22:00<br>27/12 | [TASK-09](prompts/SV1-tran-xuan-bach.md#task-09) · [thẻ](https://trello.com/c/MUGSFccO)<br>Đăng nhập, đăng ký, phòng thủ | [17 Đăng nhập](prompts/SV1-tran-xuan-bach.md#man-17): `login.html`<br>[18 Đăng ký](prompts/SV1-tran-xuan-bach.md#man-18): `register.html`<br>[08 Phòng thủ & checklist](prompts/SV1-tran-xuan-bach.md#man-08): `pages/student/student-defense-guide.html` | `feature/task-09-dang-nhap-dang-ky` | `SV1-07-login.mp4`<br>`SV1-08-register.mp4`<br>`SV1-06-student-defense-guide.mp4` |
| 12:00<br>28/12 | [TASK-03](prompts/SV1-tran-xuan-bach.md#task-03) · [thẻ](https://trello.com/c/16rsayz1)<br>Responsive CSS toàn dự án | `css/`<br>`tests/responsive.spec.mjs` | `feature/task-03-responsive` | – |

### Vũ Gia Huy (SV2): 5 việc

Câu lệnh và đặc tả: [việc của Huy](prompts/SV2-vu-gia-huy.md). Luồng đầu-cuối phải tự giảng: [Giảng viên soạn bài, chấm, sinh viên nhận kết quả](screen-list.md#luong-sv2).

| Hạn | Việc | Màn hình và tệp | Nhánh | Video |
| --- | --- | --- | --- | --- |
| 22:00<br>24/12 | [TASK-05](prompts/SV2-vu-gia-huy.md#task-05) · [thẻ](https://trello.com/c/vZepaIae)<br>Mock API và trang Thông báo | `db.json`<br>`js/api.js`<br>[22 Thông báo](prompts/SV2-vu-gia-huy.md#man-22): `notifications.html` | `feature/task-05-mock-api-thong-bao` | `SV2-08-notifications.mp4` |
| 22:00<br>25/12 | [TASK-10](prompts/SV2-vu-gia-huy.md#task-10) · [thẻ](https://trello.com/c/XeUFZPri)<br>Tiến độ sinh viên và phòng thí nghiệm mã hóa | [04 Bảng điều khiển sinh viên](prompts/SV2-vu-gia-huy.md#man-04): `pages/student/student-dashboard.html`<br>[07 Crypto & Auth Lab](prompts/SV2-vu-gia-huy.md#man-07): `pages/student/student-crypto-auth.html` | `feature/task-10-tien-do-ma-hoa` | `SV2-01-student-dashboard.mp4`<br>`SV2-02-student-crypto-auth.mp4` |
| 22:00<br>26/12 | [TASK-11](prompts/SV2-vu-gia-huy.md#task-11) · [thẻ](https://trello.com/c/gaVMajql)<br>Soạn tình huống và bài tập | [10 Xây tình huống mô phỏng](prompts/SV2-vu-gia-huy.md#man-10): `pages/teacher/teacher-attack-scenario-build.html`<br>[11 Xây bài tập](prompts/SV2-vu-gia-huy.md#man-11): `pages/teacher/teacher-exercise-build.html` | `feature/task-11-soan-hoc-lieu` | `SV2-03-teacher-attack-scenario-build.mp4`<br>`SV2-04-teacher-exercise-build.mp4` |
| 22:00<br>27/12 | [TASK-12](prompts/SV2-vu-gia-huy.md#task-12) · [thẻ](https://trello.com/c/ZN5pgnlD)<br>Chấm bài, quên mật khẩu, hồ sơ | [12 Chấm bài](prompts/SV2-vu-gia-huy.md#man-12): `pages/teacher/teacher-grading.html`<br>[19 Quên mật khẩu](prompts/SV2-vu-gia-huy.md#man-19): `forgot-password.html`<br>[20 Hồ sơ cá nhân](prompts/SV2-vu-gia-huy.md#man-20): `profile.html` | `feature/task-12-cham-bai-ho-so` | `SV2-05-teacher-grading.mp4`<br>`SV2-06-forgot-password.mp4`<br>`SV2-07-profile.mp4` |
| 18:00<br>28/12 | [TASK-07](prompts/SV2-vu-gia-huy.md#task-07) · [thẻ](https://trello.com/c/HHuPV1oN)<br>Kiểm thử đa trình duyệt | `docs/test-report.md`<br>`tests/luong-*.spec.mjs` | `feature/task-07-kiem-thu` | – |

### Đinh Hải Anh (SV3): 4 việc

Câu lệnh và đặc tả: [việc của Hải Anh](prompts/SV3-dinh-hai-anh.md). Luồng đầu-cuối phải tự giảng: [Quản trị viên phân quyền, giảng viên đọc báo cáo](screen-list.md#luong-sv3).

| Hạn | Việc | Màn hình và tệp | Nhánh | Video |
| --- | --- | --- | --- | --- |
| 22:00<br>24/12 | [TASK-01](prompts/SV3-dinh-hai-anh.md#task-01) · [thẻ](https://trello.com/c/SKD5Mouh)<br>Mockup và ba trang hệ thống | `design/mockups/desktop`<br>[23 Không có quyền](prompts/SV3-dinh-hai-anh.md#man-23): `403.html`<br>[24 Không tìm thấy trang](prompts/SV3-dinh-hai-anh.md#man-24): `404.html`<br>[21 Cài đặt](prompts/SV3-dinh-hai-anh.md#man-21): `settings.html` | `feature/task-01-mockup-trang-he-thong` | `SV3-07-403.mp4`<br>`SV3-08-404.mp4`<br>`SV3-06-settings.mp4` |
| 22:00<br>26/12 | [TASK-13](prompts/SV3-dinh-hai-anh.md#task-13) · [thẻ](https://trello.com/c/qG0pjAfS)<br>Ba màn Quản trị viên | [15 Quản lý người dùng](prompts/SV3-dinh-hai-anh.md#man-15): `pages/admin/admin-user-management.html`<br>[14 Bảng điều khiển Admin](prompts/SV3-dinh-hai-anh.md#man-14): `pages/admin/admin-dashboard.html`<br>[16 Cấu hình tình huống](prompts/SV3-dinh-hai-anh.md#man-16): `pages/admin/admin-scenario-config.html` | `feature/task-13-quan-tri` | `SV3-04-admin-user-management.mp4`<br>`SV3-03-admin-dashboard.mp4`<br>`SV3-05-admin-scenario-config.mp4` |
| 22:00<br>27/12 | [TASK-14](prompts/SV3-dinh-hai-anh.md#task-14) · [thẻ](https://trello.com/c/YPzrymJi)<br>Giảng viên xem lớp và bộ nhận thức | [09 Bảng điều khiển giảng viên](prompts/SV3-dinh-hai-anh.md#man-09): `pages/teacher/teacher-dashboard.html`<br>[13 Phân tích lớp](prompts/SV3-dinh-hai-anh.md#man-13): `pages/teacher/teacher-class-analysis.html`<br>`db.json` | `feature/task-14-xem-lop-nhan-thuc` | `SV3-01-teacher-dashboard.mp4`<br>`SV3-02-teacher-class-analysis.mp4` |
| 22:00<br>28/12 | [TASK-08](prompts/SV3-dinh-hai-anh.md#task-08) · [thẻ](https://trello.com/c/RvavzKPb)<br>OBS, README và phát hành v1.0 | `README.md`<br>`docs/screen-list.md` | `feature/task-08-obs-readme` | – |

**TASK-06 (tùy chọn): AI mô phỏng.** Chỉ làm khi mọi việc ở trên đã xong. Huy làm AI-1 đánh giá mật khẩu, Bách làm AI-2 giải thích tình huống, Hải Anh làm AI-3 gợi ý phòng thủ. Cả ba chạy theo quy tắc trong JavaScript, không gọi AI thật. Đặc tả nằm ở cuối tệp của từng người.

## Tệp dùng chung

Việc nào cần sửa tệp của người khác thì sửa ít dòng nhất có thể, PR tự liệt kê để chủ tệp biết. Tệp có ghi mã việc thì việc đó viết bản thật. Trước lúc đó là bản tạm: tên hàm đã chốt, nên màn khác gọi được ngay.

| Tệp | Chủ tệp | Hàm hoặc nội dung chính | Viết ở | Màn dùng |
| --- | --- | --- | --- | --- |
| `js/api.js`, `db.json` | Huy | `api.list, get, create, update, setStatus`, `loadData` | Đã có | Mọi màn |
| `js/modules/ui.js` | Hải Anh | `escapeHtml, icon, badge, renderState, toast, confirmBox` | Đã có | Mọi màn |
| `js/main.js`, `js/theme.js` | Hải Anh | Đầu trang, thanh bên, phân quyền, sáng tối | Đã có | Mọi màn |
| `js/modules/auth.js` | Bách | `signIn, signOut, currentUser, hashPassword` | Đã có | 17, 18, 19, 20 và mọi màn cần đăng nhập |
| `js/modules/validate.js` | Huy | `checkForm` và các luật kiểm tra | Đã có | Mọi biểu mẫu |
| `css/style.css` | Hải Anh | Biến màu, chữ, khoảng cách, thành phần | Đã có | Mọi màn |
| `css/responsive.css` | Bách | Co giãn của thành phần dùng chung | Đã có | Mọi màn |
| `js/modules/attack-sim.js` | Bách | `createSimulation` | TASK-04 | 02, 05, 10 |
| `js/modules/awareness.js` | Bách | `renderMessage, gradeAnswers` | TASK-04 | 06, 11, 12 |
| `js/modules/lesson-view.js` | Huy | `renderLesson` | TASK-10 | 04, 11 |
| `js/modules/password-strength.js` | Huy | `scorePassword, renderStrength` | TASK-10 | 07, 18, 19, 20 |
| `js/modules/charts.js` | Hải Anh | `renderBars` | TASK-13 | 09, 13, 14 |
| `js/modules/account-review.js` | Hải Anh | `approveUser, rejectUser` | TASK-13 | 14, 15 |

## Quy ước

1. **[Bảng Trello](https://trello.com/b/sjRz7l1w/securelearn-btl-24-nhom-datan)** có 5 cột: Tồn đọng, Cần làm, Đang làm, Chờ duyệt, Hoàn thành. Thẻ tự chạy theo nhánh và PR ([cách nối](huong-dan.md#trello)). LMS có 4 cột thì Tồn đọng gộp vào Cần làm.
2. **Một việc, một nhánh, một PR** vào `dev`. Agent chạy `npm run submit`: thử lại, mở PR, mục “Kiểm tra” xanh thì merge, không phải chờ duyệt. Người duyệt nhận xét sau, xong trước ngày 29.
3. **Trễ hạn** thì ưu tiên 16 màn bắt buộc, rồi đăng nhập, đăng ký, 403, 404, rồi bốn màn dùng chung còn lại.

## Chỗ đề chưa nói rõ và cách nhóm chọn

| Chỗ | Nhóm chọn |
| --- | --- |
| Bảng mục 7 giao vài màn khác với vai trò ở mục 15 | Theo bảng mục 7 cho 9 màn có tên trong bảng, phần còn lại theo mục 15 |
| Mục tiêu “Phân tích lớp” giao SV3 nhưng ghi tệp teacher-dashboard | Hải Anh làm cả bảng điều khiển giảng viên lẫn phân tích lớp |
| Không có trang riêng để đọc bài giảng | Đọc trong Bảng điều khiển sinh viên, soạn trong tab Bài giảng của Xây bài tập |
| “Cây mật khẩu” không gắn với màn nào | Đặt trong tab Mật khẩu của phòng thí nghiệm mã hóa |
| Mục 15 giao SV3 thiết kế bộ nhận thức bảo mật | Hải Anh soạn nội dung (TASK-14), Bách viết phần chạy (TASK-04) |
| Đề khuyến khích AI làm công cụ học, không làm hộ | Agent viết mã, chạy thử, mở PR. Mỗi việc xong đều có buổi hỏi đáp `Hỏi tôi TASK-xx` để người phụ trách giảng lại và tự sửa được. [Khai báo](ai-usage-report.md) ghi rõ phần nào do AI |
| Video phải có commit thay đổi tại chỗ | Quay một lượt ngày 29/12, mỗi người commit vào một nhánh `feature/video-…` của mình |
