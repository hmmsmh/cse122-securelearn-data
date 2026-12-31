# Bảng kiểm kê màn hình

24 màn hình cho 4 vai trò: 16 màn bắt buộc ở mục 8 của đề và 8 màn dùng chung ở mục 7. Cột Màn hình dẫn tới mockup. Người phụ trách của 9 màn có sẵn trong bảng mục 7 giữ đúng như đề, các màn còn lại chia theo mục 15.

Mockup chốt bố cục và chữ từ 23/12/2026. Ngày 31/12 nhóm đổi màu, cỡ chữ, đầu trang và phần mở đầu theo trang mẫu của Đinh Hải Anh, nên trang thật khác mockup ở những chỗ đó. Ảnh trang thật nằm trong [docs/screens](screens).

- [Sơ đồ trang](#sơ-đồ-trang)
- [Bảng kiểm kê](#bảng-kiểm-kê)
- [Bao phủ trạng thái](#bao-phủ-trạng-thái)
- [Ba luồng đầu-cuối](#ba-luồng-đầu-cuối)
- [Thực thể và CRUD](#thực-thể-và-crud)
- [Chuỗi nghiệm thu](#chuỗi-nghiệm-thu)

## Sơ đồ trang

Bản vẽ đầy đủ: [sơ đồ trang](../design/mockups/ban-ve/00a-so-do-trang.png), [luồng người dùng](../design/mockups/ban-ve/00b-luong-nguoi-dung.png).

```mermaid
flowchart LR
  subgraph K[Khách]
    index["01 Trang chủ"]
    visitor_attack_preview["02 Xem mô phỏng mẫu"]
    visitor_topic_feedback["03 Góp ý chủ đề"]
  end
  subgraph C[Vào hệ thống]
    login["17 Đăng nhập"]
    register["18 Đăng ký"]
    forgot_password["19 Quên mật khẩu"]
  end
  subgraph S[Sinh viên]
    student_dashboard["04 Bảng điều khiển sinh viên"]
    student_attack_sim["05 Attack Simulation"]
    student_security_awareness["06 Security Awareness"]
    student_crypto_auth["07 Crypto & Auth Lab"]
    student_defense_guide["08 Phòng thủ & checklist"]
  end
  subgraph T[Giảng viên]
    teacher_dashboard["09 Bảng điều khiển giảng viên"]
    teacher_attack_scenario_build["10 Xây tình huống mô phỏng"]
    teacher_exercise_build["11 Xây bài tập"]
    teacher_grading["12 Chấm bài"]
    teacher_class_analysis["13 Phân tích lớp"]
  end
  subgraph A[Quản trị viên]
    admin_dashboard["14 Bảng điều khiển Admin"]
    admin_user_management["15 Quản lý người dùng"]
    admin_scenario_config["16 Cấu hình tình huống"]
  end
  index --- visitor_attack_preview
  index --- visitor_topic_feedback
  index --> login
  login --- register
  login --- forgot_password
  login --> student_dashboard
  login --> teacher_dashboard
  login --> admin_dashboard
  student_dashboard --- student_attack_sim
  student_dashboard --- student_security_awareness
  student_dashboard --- student_crypto_auth
  student_dashboard --- student_defense_guide
  teacher_dashboard --- teacher_attack_scenario_build
  teacher_dashboard --- teacher_exercise_build
  teacher_dashboard --- teacher_grading
  teacher_dashboard --- teacher_class_analysis
  admin_dashboard --- admin_user_management
  admin_dashboard --- admin_scenario_config
```

Thông báo, Hồ sơ, Cài đặt mở được từ mọi vai trò đã đăng nhập. Sai quyền thì về 403, sai địa chỉ thì về 404.

## Bảng kiểm kê

| # | Vai trò | Mục tiêu | Nhiệm vụ | Màn hình | Tệp | CRUD / Trạng thái | Người phụ trách |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Khách | Giới thiệu & xem thử | Xem khóa học, các module tấn công / nhận thức / mã hóa | [Trang chủ](../design/mockups/desktop/01-index.png) | `index.html` | R | Bách (SV1) |
| 2 | Khách | Xem thử mô phỏng | Xem minh họa một cuộc tấn công phishing / brute-force | [Xem mô phỏng mẫu](../design/mockups/desktop/02-visitor-attack-preview.png) | `visitor-attack-preview.html` | R | Bách (SV1) |
| 3 | Khách | Đề xuất chủ đề | Đề xuất chủ đề bảo mật cần bổ sung, xem trạng thái góp ý | [Góp ý chủ đề](../design/mockups/desktop/03-visitor-topic-feedback.png) | `visitor-topic-feedback.html` | C/R | Bách (SV1) |
| 4 | Sinh viên | Theo dõi tiến độ | Xem điểm, mức hoàn thành các module, đọc bài giảng | [Bảng điều khiển sinh viên](../design/mockups/desktop/04-student-dashboard.png) | `student-dashboard.html` | R | Huy (SV2) |
| 5 | Sinh viên | Hiểu tấn công / phòng thủ | Xem mô phỏng từng bước, chọn dữ liệu đầu vào | [Attack Simulation](../design/mockups/desktop/05-student-attack-sim.png) | `student-attack-sim.html` | C/R | Bách (SV1) |
| 6 | Sinh viên | Tăng nhận thức bảo mật | Nhận diện email / liên kết lừa đảo, nộp bài | [Security Awareness](../design/mockups/desktop/06-student-security-awareness.png) | `student-security-awareness.html` | C/R/U — Nộp | Bách (SV1) |
| 7 | Sinh viên | Hiểu mã hóa / xác thực | Thử mã hóa, đo mật khẩu, xem cây mật khẩu và ma trận xác thực | [Crypto & Auth Lab](../design/mockups/desktop/07-student-crypto-auth.png) | `student-crypto-auth.html` | C/R/U — Lưu | Huy (SV2) |
| 8 | Sinh viên | Nắm cách phòng thủ | Checklist phòng thủ, quy trình ứng phó sự cố, flashcard + đố nhanh | [Phòng thủ & checklist](../design/mockups/desktop/08-student-defense-guide.png) | `student-defense-guide.html` | R | Bách (SV1) |
| 9 | Giảng viên | Nắm tình hình lớp | Tổng quan lớp, chương, mức hoàn thành bài nhận thức | [Bảng điều khiển giảng viên](../design/mockups/desktop/09-teacher-dashboard.png) | `teacher-dashboard.html` | R | Hải Anh (SV3) |
| 10 | Giảng viên | Dựng kịch bản | Dựng kịch bản tấn công / phòng thủ từng bước cho học liệu | [Xây tình huống mô phỏng](../design/mockups/desktop/10-teacher-attack-scenario-build.png) | `teacher-attack-scenario-build.html` | C/R/U | Huy (SV2) |
| 11 | Giảng viên | Dựng học liệu | Tạo bài tập nhận thức kèm đáp án giải thích, soạn bài giảng | [Xây bài tập](../design/mockups/desktop/11-teacher-exercise-build.png) | `teacher-exercise-build.html` | C/R/U/D — Vô hiệu hóa | Huy (SV2) |
| 12 | Giảng viên | Chấm & phản hồi | Duyệt bài nộp nhận thức, chấm điểm, nhận xét | [Chấm bài](../design/mockups/desktop/12-teacher-grading.png) | `teacher-grading.html` | R/U — Đang chờ/Đạt/Chưa đạt | Huy (SV2) |
| 13 | Giảng viên | Phân tích lớp | Xem báo cáo năng lực bảo mật theo chương / tình huống | [Phân tích lớp](../design/mockups/desktop/13-teacher-class-analysis.png) | `teacher-class-analysis.html` | R | Hải Anh (SV3) |
| 14 | Quản trị viên | Quản trị hệ thống | Theo dõi tài khoản, tình huống, việc chờ duyệt | [Bảng điều khiển Admin](../design/mockups/desktop/14-admin-dashboard.png) | `admin-dashboard.html` | R | Hải Anh (SV3) |
| 15 | Quản trị viên | Quản lý tài khoản | Quản lý tài khoản SV/GV, duyệt đăng ký, phân quyền | [Quản lý người dùng](../design/mockups/desktop/15-admin-user-management.png) | `admin-user-management.html` | C/R/U/D | Hải Anh (SV3) |
| 16 | Quản trị viên | Cấu hình hệ thống | Cấu hình bộ tình huống mẫu, chương trình học, quyền truy cập, duyệt góp ý | [Cấu hình tình huống](../design/mockups/desktop/16-admin-scenario-config.png) | `admin-scenario-config.html` | C/R/U | Hải Anh (SV3) |
| 17 | Dùng chung | Vào đúng vai trò | Đăng nhập, khóa tạm sau 5 lần sai | [Đăng nhập](../design/mockups/desktop/17-login.png) | `login.html` | R | Bách (SV1) |
| 18 | Dùng chung | Tạo tài khoản | Đăng ký tài khoản sinh viên, đo độ mạnh mật khẩu, chờ duyệt | [Đăng ký](../design/mockups/desktop/18-register.png) | `register.html` | C | Bách (SV1) |
| 19 | Dùng chung | Lấy lại tài khoản | Đặt lại mật khẩu qua 3 bước với mã giả lập | [Quên mật khẩu](../design/mockups/desktop/19-forgot-password.png) | `forgot-password.html` | U | Huy (SV2) |
| 20 | Dùng chung | Quản lý hồ sơ | Sửa họ tên, đổi mật khẩu | [Hồ sơ cá nhân](../design/mockups/desktop/20-profile.png) | `profile.html` | R/U | Huy (SV2) |
| 21 | Dùng chung | Tùy chỉnh | Chế độ tối/sáng, giảm chuyển động, đặt lại dữ liệu demo | [Cài đặt](../design/mockups/desktop/21-settings.png) | `settings.html` | R/U | Hải Anh (SV3) |
| 22 | Dùng chung | Nhận phản hồi | Xem thông báo chấm bài, đánh dấu đã đọc | [Thông báo](../design/mockups/desktop/22-notifications.png) | `notifications.html` | R/U | Huy (SV2) |
| 23 | Dùng chung | Chặn sai quyền | Báo sai vai trò và chỉ đường về đúng chỗ | [Không có quyền](../design/mockups/desktop/23-403.png) | `403.html` | R | Hải Anh (SV3) |
| 24 | Dùng chung | Xử lý sai địa chỉ | Báo sai địa chỉ và chỉ đường về | [Không tìm thấy trang](../design/mockups/desktop/24-404.png) | `404.html` | R | Hải Anh (SV3) |

## Bao phủ trạng thái

| # | Màn hình | Đang tải | Rỗng | Thành công | Lỗi | Vô hiệu hóa | Đang chờ | Bị từ chối | Hoàn thành | Đã hủy / Lưu trữ |
| --- | --- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| 1 | Trang chủ | ✓ | ✓ |  | ✓ |  |  |  |  |  |
| 2 | Xem mô phỏng mẫu | ✓ | ✓ |  | ✓ |  |  |  | ✓ |  |
| 3 | Góp ý chủ đề | ✓ | ✓ | ✓ | ✓ |  | ✓ | ✓ |  |  |
| 4 | Bảng điều khiển sinh viên | ✓ | ✓ |  | ✓ |  | ✓ |  | ✓ |  |
| 5 | Attack Simulation | ✓ | ✓ | ✓ | ✓ | ✓ |  |  | ✓ |  |
| 6 | Security Awareness | ✓ | ✓ | ✓ | ✓ |  | ✓ |  | ✓ | ✓ |
| 7 | Crypto & Auth Lab | ✓ | ✓ | ✓ | ✓ | ✓ |  |  | ✓ |  |
| 8 | Phòng thủ & checklist | ✓ | ✓ |  | ✓ |  |  |  | ✓ |  |
| 9 | Bảng điều khiển giảng viên | ✓ | ✓ |  | ✓ |  | ✓ |  |  |  |
| 10 | Xây tình huống mô phỏng | ✓ | ✓ | ✓ | ✓ | ✓ |  |  |  |  |
| 11 | Xây bài tập | ✓ | ✓ | ✓ | ✓ | ✓ |  |  |  | ✓ |
| 12 | Chấm bài | ✓ | ✓ | ✓ | ✓ |  | ✓ |  | ✓ | ✓ |
| 13 | Phân tích lớp | ✓ | ✓ |  | ✓ |  |  |  |  |  |
| 14 | Bảng điều khiển Admin | ✓ | ✓ |  | ✓ |  | ✓ |  |  |  |
| 15 | Quản lý người dùng | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |  |  |
| 16 | Cấu hình tình huống | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |  | ✓ |
| 17 | Đăng nhập |  |  | ✓ | ✓ | ✓ | ✓ | ✓ |  |  |
| 18 | Đăng ký |  |  | ✓ | ✓ |  | ✓ |  |  |  |
| 19 | Quên mật khẩu |  |  | ✓ | ✓ |  |  |  | ✓ |  |
| 20 | Hồ sơ cá nhân | ✓ |  | ✓ | ✓ |  |  |  |  |  |
| 21 | Cài đặt |  |  | ✓ | ✓ |  |  |  |  |  |
| 22 | Thông báo | ✓ | ✓ |  | ✓ |  |  |  |  |  |
| 23 | Không có quyền |  |  |  |  |  |  | ✓ |  |  |
| 24 | Không tìm thấy trang |  |  |  | ✓ |  |  |  |  |  |

Cách mở nhanh từng trạng thái khi quay video hoặc bảo vệ:

| Trạng thái | Cách mở |
| --- | --- |
| Đang tải | Thêm `?state=loading` vào địa chỉ, dữ liệu về sau 5 giây |
| Rỗng | `?state=empty` |
| Lỗi | `?state=error` |
| Thành công | Làm xong một thao tác, thông báo nổi hiện ở góc màn hình |
| Đang chờ | Đăng ký tài khoản mới, nộp một bài nhận thức, gửi một góp ý |
| Bị từ chối | Quản trị viên từ chối đăng ký hoặc góp ý; vào trang sai quyền |
| Vô hiệu hóa | Tắt một câu hỏi, tình huống hoặc tài khoản |
| Hoàn thành | Đi hết một mô phỏng, chấm xong một bài |
| Đã hủy / Lưu trữ | Hủy bài chưa chấm, lưu trữ một chương |

Đưa dữ liệu về ban đầu: `?reset=1`.

## Ba luồng đầu-cuối

<a id="luong-sv1"></a>

### Luồng của Bách: Khách thành sinh viên, học mô phỏng rồi nộp bài

Chứng minh P1, P2 → O1, O4. Trần Xuân Bách phải tự chạy và giảng được trọn luồng.

| Bước | Ai | Việc | Màn hình | Trạng thái sau bước |
| --- | --- | --- | --- | --- |
| 1 | Khách | Mở trang chủ, chạy thử mô phỏng ngắn | 01 Trang chủ |  |
| 2 | Khách | Xem mô phỏng mẫu phishing | 02 Xem mô phỏng mẫu |  |
| 3 | Khách | Đăng ký tài khoản | 18 Đăng ký | Đang chờ |
| 4 | Quản trị viên | Duyệt tài khoản | 15 Quản lý người dùng | Đang hoạt động |
| 5 | Sinh viên | Đăng nhập, vào đúng bảng điều khiển | 17 Đăng nhập |  |
| 6 | Sinh viên | Chạy SQL Injection, bật phòng thủ | 05 Attack Simulation | Hoàn thành |
| 7 | Sinh viên | Làm bài nhận thức, nộp | 06 Security Awareness | Đang chờ |
| 8 | Sinh viên | Ôn cách chặn bằng flashcard | 08 Phòng thủ & checklist | Hoàn thành |

<a id="luong-sv2"></a>

### Luồng của Huy: Giảng viên soạn bài, chấm, sinh viên nhận kết quả

Chứng minh P3, P4 → O3, O4, O5. Vũ Gia Huy phải tự chạy và giảng được trọn luồng.

| Bước | Ai | Việc | Màn hình | Trạng thái sau bước |
| --- | --- | --- | --- | --- |
| 1 | Giảng viên | Soạn câu hỏi, viết giải thích | 11 Xây bài tập | Bản nháp |
| 2 | Giảng viên | Mở câu hỏi cho lớp | 11 Xây bài tập | Đang mở |
| 3 | Sinh viên | Làm và nộp bài | 06 Security Awareness | Đang chờ |
| 4 | Giảng viên | Chấm điểm, viết nhận xét | 12 Chấm bài | Đạt |
| 5 | Hệ thống | Tạo thông báo cho sinh viên | `api.js` |  |
| 6 | Sinh viên | Mở thông báo | 22 Thông báo |  |
| 7 | Sinh viên | Xem điểm và nhận xét | 04 Bảng điều khiển sinh viên | Đạt |
| 8 | Sinh viên | Học tiếp phòng thí nghiệm | 07 Crypto & Auth Lab | Hoàn thành |

<a id="luong-sv3"></a>

### Luồng của Hải Anh: Quản trị viên phân quyền, giảng viên đọc báo cáo

Chứng minh P4 → O1, O2, O3. Đinh Hải Anh phải tự chạy và giảng được trọn luồng.

| Bước | Ai | Việc | Màn hình | Trạng thái sau bước |
| --- | --- | --- | --- | --- |
| 1 | Quản trị viên | Thấy 2 tài khoản chờ duyệt | 14 Bảng điều khiển Admin | Đang chờ |
| 2 | Quản trị viên | Duyệt một, từ chối một | 15 Quản lý người dùng | Bị từ chối |
| 3 | Quản trị viên | Tắt một quyền, bấm lưu | 16 Cấu hình tình huống |  |
| 4 | Hệ thống | Sai vai trò thì chuyển sang 403 | 23 Không có quyền | Bị từ chối |
| 5 | Quản trị viên | Khôi phục quyền | 16 Cấu hình tình huống | Đang mở |
| 6 | Giảng viên | Xem bài chờ chấm, người cần hỗ trợ | 09 Bảng điều khiển giảng viên |  |
| 7 | Giảng viên | Tìm dấu hiệu lớp hay bỏ sót | 13 Phân tích lớp |  |
| 8 | Giảng viên | Đổi sang giao diện sáng để chiếu | 21 Cài đặt |  |

## Thực thể và CRUD

Theo quy tắc của đề, dữ liệu nghiệp vụ không bị xóa hẳn mà đổi trạng thái.

| Thực thể | Tạo | Đọc | Sửa | Thay cho xóa |
| --- | --- | --- | --- | --- |
| users | 18 Đăng ký, 15 Quản lý người dùng | 15, 9, 20 | 15, 19, 20 | 15: Vô hiệu hóa, Từ chối |
| courses | Có sẵn trong db.json | 1, 16 | 16 | 16: Đóng |
| chapters | 16 | 1, 4, 6, 9 | 16 | 16: Lưu trữ |
| lessons | 11 | 4 | 11 | 11: Lưu trữ |
| attackScenarios | 10 | 2, 5 | 10, 16 | 10, 16: Vô hiệu hóa |
| awarenessQuestions | 11 | 6, 12 | 11 | 11: Vô hiệu hóa |
| cryptoLabs | Có sẵn trong db.json | 7 | Sửa trong db.json | Đổi sang `archived` trong db.json |
| submissions | 6 | 4, 9, 12, 13 | 12 | 6: Hủy |
| passwordPolicies | Có sẵn trong db.json | 7, 18, 19, 20 | Sửa trong db.json | Đổi sang `archived` trong db.json |
| aiTutorLogs | TASK-06 (tùy chọn) | TASK-06 | TASK-06 | TASK-06: Xóa hẳn |
| progress | 4, 5, 7 | 4, 9 | 7 | Không |
| topicFeedbacks | 3 | 3, 14, 16 | 16 | 16: Từ chối |
| notifications | 3, 6, 9, 12, 14, 15, 18 | 22 | 22 | Không |
| rolePermissions | Có sẵn trong db.json | Mọi trang có phân quyền | 16 | Không |

Bốn thực thể cuối là phần nhóm thêm để nghiệp vụ chạy trọn: ghi tiến độ, góp ý, thông báo, phân quyền. Hai thực thể cryptoLabs và passwordPolicies chỉ đọc trên giao diện, chưa có màn sửa.

## Chuỗi nghiệm thu

Mục 23 của đề: Ngữ cảnh → Vấn đề → Mục tiêu → Vai trò → Màn hình → Bản mô phỏng → Công việc → Nhánh → Commit → PR → Video OBS → Làm lại được → Sản phẩm. Ngữ cảnh, vấn đề (P), mục tiêu (O) nằm ở [project-proposal.md](project-proposal.md).

**Ô trống nghĩa là chưa làm.** Xem ngay việc nào có PR nào: `npm run progress`. Cột PR điền ở [TASK-08](prompts/SV3-dinh-hai-anh.md#task-08). Ba cột Commit, Video, Làm lại được điền sau [lượt quay ngày 29/12](video-obs.md#sau-khi-quay). Commit là thay đổi nhỏ đã làm trong video. Làm lại được là chữ viết tắt và ngày của người đã xem tác giả làm lại, ví dụ GH 29/12.

| # | Vấn đề → Mục tiêu | Vai trò | Màn hình | Mockup | Công việc | Nhánh | Commit | PR | Video | Làm lại được |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | P1, P2, P3 → O1 | Khách | Trang chủ | [01](../design/mockups/desktop/01-index.png) | [TASK-02](prompts/SV1-tran-xuan-bach.md#man-01) | `feature/task-02-trang-khach` |  | [#6](https://github.com/hmmsmh/cse122-securelearn-data/pull/6) |  |  |
| 2 | P1 → O4 | Khách | Xem mô phỏng mẫu | [02](../design/mockups/desktop/02-visitor-attack-preview.png) | [TASK-02](prompts/SV1-tran-xuan-bach.md#man-02) | `feature/task-02-trang-khach` |  | [#6](https://github.com/hmmsmh/cse122-securelearn-data/pull/6) |  |  |
| 3 | P2 → O3 | Khách | Góp ý chủ đề | [03](../design/mockups/desktop/03-visitor-topic-feedback.png) | [TASK-02](prompts/SV1-tran-xuan-bach.md#man-03) | `feature/task-02-trang-khach` |  | [#6](https://github.com/hmmsmh/cse122-securelearn-data/pull/6) |  |  |
| 4 | P2, P3 → O1, O3 | Sinh viên | Bảng điều khiển sinh viên | [04](../design/mockups/desktop/04-student-dashboard.png) | [TASK-10](prompts/SV2-vu-gia-huy.md#man-04) | `feature/task-10-tien-do-ma-hoa` |  | [#5](https://github.com/hmmsmh/cse122-securelearn-data/pull/5) |  |  |
| 5 | P1 → O4 | Sinh viên | Attack Simulation | [05](../design/mockups/desktop/05-student-attack-sim.png) | [TASK-04](prompts/SV1-tran-xuan-bach.md#man-05) | `feature/task-04-mo-phong-nhan-thuc` |  | [#17](https://github.com/hmmsmh/cse122-securelearn-data/pull/17) |  |  |
| 6 | P2 → O4 | Sinh viên | Security Awareness | [06](../design/mockups/desktop/06-student-security-awareness.png) | [TASK-04](prompts/SV1-tran-xuan-bach.md#man-06) | `feature/task-04-mo-phong-nhan-thuc` |  | [#17](https://github.com/hmmsmh/cse122-securelearn-data/pull/17) |  |  |
| 7 | P3 → O4 | Sinh viên | Crypto & Auth Lab | [07](../design/mockups/desktop/07-student-crypto-auth.png) | [TASK-10](prompts/SV2-vu-gia-huy.md#man-07) | `feature/task-10-tien-do-ma-hoa` |  | [#5](https://github.com/hmmsmh/cse122-securelearn-data/pull/5) |  |  |
| 8 | P1, P3 → O4 | Sinh viên | Phòng thủ & checklist | [08](../design/mockups/desktop/08-student-defense-guide.png) | [TASK-09](prompts/SV1-tran-xuan-bach.md#man-08) | `feature/task-09-dang-nhap-dang-ky` |  | [#20](https://github.com/hmmsmh/cse122-securelearn-data/pull/20) |  |  |
| 9 | P4 → O1, O3 | Giảng viên | Bảng điều khiển giảng viên | [09](../design/mockups/desktop/09-teacher-dashboard.png) | [TASK-14](prompts/SV3-dinh-hai-anh.md#man-09) | `feature/task-14-xem-lop-nhan-thuc` |  | [#23](https://github.com/hmmsmh/cse122-securelearn-data/pull/23) |  |  |
| 10 | P1, P4 → O3 | Giảng viên | Xây tình huống mô phỏng | [10](../design/mockups/desktop/10-teacher-attack-scenario-build.png) | [TASK-11](prompts/SV2-vu-gia-huy.md#man-10) | `feature/task-11-soan-hoc-lieu` |  | [#8](https://github.com/hmmsmh/cse122-securelearn-data/pull/8) |  |  |
| 11 | P2, P4 → O3 | Giảng viên | Xây bài tập | [11](../design/mockups/desktop/11-teacher-exercise-build.png) | [TASK-11](prompts/SV2-vu-gia-huy.md#man-11) | `feature/task-11-soan-hoc-lieu` |  | [#8](https://github.com/hmmsmh/cse122-securelearn-data/pull/8) |  |  |
| 12 | P4 → O3 | Giảng viên | Chấm bài | [12](../design/mockups/desktop/12-teacher-grading.png) | [TASK-12](prompts/SV2-vu-gia-huy.md#man-12) | `feature/task-12-cham-bai-ho-so` |  | [#9](https://github.com/hmmsmh/cse122-securelearn-data/pull/9) |  |  |
| 13 | P4 → O3 | Giảng viên | Phân tích lớp | [13](../design/mockups/desktop/13-teacher-class-analysis.png) | [TASK-14](prompts/SV3-dinh-hai-anh.md#man-13) | `feature/task-14-xem-lop-nhan-thuc` |  | [#23](https://github.com/hmmsmh/cse122-securelearn-data/pull/23) |  |  |
| 14 | P4 → O1 | Quản trị viên | Bảng điều khiển Admin | [14](../design/mockups/desktop/14-admin-dashboard.png) | [TASK-13](prompts/SV3-dinh-hai-anh.md#man-14) | `feature/task-13-quan-tri` |  | [#7](https://github.com/hmmsmh/cse122-securelearn-data/pull/7) |  |  |
| 15 | P4 → O3 | Quản trị viên | Quản lý người dùng | [15](../design/mockups/desktop/15-admin-user-management.png) | [TASK-13](prompts/SV3-dinh-hai-anh.md#man-15) | `feature/task-13-quan-tri` |  | [#7](https://github.com/hmmsmh/cse122-securelearn-data/pull/7) |  |  |
| 16 | P1, P4 → O3 | Quản trị viên | Cấu hình tình huống | [16](../design/mockups/desktop/16-admin-scenario-config.png) | [TASK-13](prompts/SV3-dinh-hai-anh.md#man-16) | `feature/task-13-quan-tri` |  | [#7](https://github.com/hmmsmh/cse122-securelearn-data/pull/7) |  |  |
| 17 | O1 | Dùng chung | Đăng nhập | [17](../design/mockups/desktop/17-login.png) | [TASK-09](prompts/SV1-tran-xuan-bach.md#man-17) | `feature/task-09-dang-nhap-dang-ky` |  | [#20](https://github.com/hmmsmh/cse122-securelearn-data/pull/20) |  |  |
| 18 | P2 → O1 | Dùng chung | Đăng ký | [18](../design/mockups/desktop/18-register.png) | [TASK-09](prompts/SV1-tran-xuan-bach.md#man-18) | `feature/task-09-dang-nhap-dang-ky` |  | [#20](https://github.com/hmmsmh/cse122-securelearn-data/pull/20) |  |  |
| 19 | P3 → O1 | Dùng chung | Quên mật khẩu | [19](../design/mockups/desktop/19-forgot-password.png) | [TASK-12](prompts/SV2-vu-gia-huy.md#man-19) | `feature/task-12-cham-bai-ho-so` |  | [#9](https://github.com/hmmsmh/cse122-securelearn-data/pull/9) |  |  |
| 20 | O3 | Dùng chung | Hồ sơ cá nhân | [20](../design/mockups/desktop/20-profile.png) | [TASK-12](prompts/SV2-vu-gia-huy.md#man-20) | `feature/task-12-cham-bai-ho-so` |  | [#9](https://github.com/hmmsmh/cse122-securelearn-data/pull/9) |  |  |
| 21 | O5 | Dùng chung | Cài đặt | [21](../design/mockups/desktop/21-settings.png) | [TASK-01](prompts/SV3-dinh-hai-anh.md#man-21) | `feature/task-01-mockup-trang-he-thong` |  | [#1](https://github.com/hmmsmh/cse122-securelearn-data/pull/1) |  |  |
| 22 | P4 → O3 | Dùng chung | Thông báo | [22](../design/mockups/desktop/22-notifications.png) | [TASK-05](prompts/SV2-vu-gia-huy.md#man-22) | `feature/task-05-mock-api-thong-bao` |  | [#4](https://github.com/hmmsmh/cse122-securelearn-data/pull/4) |  |  |
| 23 | O1 | Dùng chung | Không có quyền | [23](../design/mockups/desktop/23-403.png) | [TASK-01](prompts/SV3-dinh-hai-anh.md#man-23) | `feature/task-01-mockup-trang-he-thong` |  | [#1](https://github.com/hmmsmh/cse122-securelearn-data/pull/1) |  |  |
| 24 | O1 | Dùng chung | Không tìm thấy trang | [24](../design/mockups/desktop/24-404.png) | [TASK-01](prompts/SV3-dinh-hai-anh.md#man-24) | `feature/task-01-mockup-trang-he-thong` |  | [#1](https://github.com/hmmsmh/cse122-securelearn-data/pull/1) |  |  |
