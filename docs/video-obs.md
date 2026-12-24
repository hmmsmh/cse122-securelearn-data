# Quay video

Quay một lượt ngày 29/12, khi mọi màn đã chạy trên `dev`. Mỗi người quay các màn của mình.

Đề yêu cầu mỗi màn một video giảng giải. Phần này chiếm 30% điểm cùng với khả năng làm lại. Mỗi video khoảng 5 đến 8 phút.

- [Bảy mục đề yêu cầu](#bảy-mục-đề-yêu-cầu)
- [Dàn ý theo phút](#dàn-ý-theo-phút)
- [Cài đặt OBS](#cài-đặt-obs)
- [Commit trong lúc quay](#commit-trong-lúc-quay)
- [Thay đổi nhỏ gợi ý cho từng màn](#thay-đổi-nhỏ-gợi-ý-cho-từng-màn)
- [Sau khi quay](#sau-khi-quay)

## Bảy mục đề yêu cầu

- [ ] **1. Khuôn mặt và giọng của bạn** trong suốt video.
- [ ] **2. Mở mockup Figma** của màn đó, nói vì sao thiết kế như vậy và bạn đã tự sửa chỗ nào.
- [ ] **3. Mở đúng ba tệp** HTML, CSS, JavaScript của màn.
- [ ] **4. Giải thích** bố cục, nghiệp vụ, ý nghĩa từng phần giao diện. Nói theo thứ tự người dùng nhìn thấy.
- [ ] **5. Thay đổi nhỏ tại chỗ**, chạy lại cho thấy kết quả. Có [gợi ý sẵn cho từng màn](#thay-đổi-nhỏ-gợi-ý-cho-từng-màn).
- [ ] **6. Commit thay đổi đó** và đẩy lên GitHub, đọc to mã công việc, tên nhánh, mã commit (gõ `git log --oneline -1` để thấy).
- [ ] **7. Làm lại một thao tác** do một bạn trong nhóm chọn ngay lúc quay, ví dụ chạy lại mô phỏng với dữ liệu khác.

## Dàn ý theo phút

| Phút | Nội dung |
| --- | --- |
| 0:00 | Tên, mã công việc, màn hình, giải quyết vấn đề nào (P) và mục tiêu nào (O) |
| 0:30 | Mockup và lý do thiết kế |
| 1:30 | Dùng thử trang như người dùng thật, mở cả trạng thái rỗng và lỗi |
| 3:00 | Code: HTML, CSS, rồi JavaScript theo đường đi của dữ liệu |
| 5:00 | Thay đổi nhỏ, chạy lại, commit |
| 6:30 | Làm lại một thao tác theo yêu cầu, kết |

## Cài đặt OBS

1. Settings, Video: 1920×1080, 30 fps. Output: MP4 hoặc MKV rồi đổi sang MP4 bằng File, Remux Recordings.
2. Hai nguồn: Display Capture và Video Capture Device (webcam) đặt ở góc dưới phải.
3. Phóng to chữ trong VS Code lên cỡ 18 trở lên, trình duyệt 110%.
4. Quay thử 10 giây, nghe lại tiếng trước khi quay thật.
5. Tắt thông báo điện thoại và máy tính. Đóng các tab có thông tin riêng.

## Commit trong lúc quay

Mỗi người một nhánh cho cả lượt quay. Thay `huy` bằng tên mình:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c feature/video-huy
```

```bash
git push -u origin HEAD
```

```bash
npm start
```

Ở mỗi màn: sửa, tải lại trang cho thấy kết quả, rồi commit bằng câu ghi sẵn trong bảng dưới đây và đẩy lên:

```bash
git commit -am "feat: xem tất cả bài nộp"
```

```bash
git push
```

Màn nào ghi “Hoàn lại sau khi quay” thì thay đổi chỉ để minh họa. Tắt máy quay rồi trả lại như cũ:

```bash
git revert --no-edit HEAD
```

```bash
git push
```

## Thay đổi nhỏ gợi ý cho từng màn

Chọn thay đổi khác cũng được, miễn là nhỏ và thấy ngay trên trang.

### Trần Xuân Bách

| Màn | Tệp video | Thay đổi nhỏ | Câu commit |
| --- | --- | --- | --- |
| 01 Trang chủ | `SV1-01-index.mp4` | Đổi giá trị mặc định của ô demo từ `' OR '1'='1` sang `' OR 1=1 --` , tải lại và giải thích vì sao kết luận không đổi. | `feat: đổi dữ liệu mẫu của ô demo SQL injection` |
| 02 Xem mô phỏng mẫu | `SV1-02-visitor-attack-preview.mp4` | Thêm số bước vào nhãn tab, ví dụ “Email giả mạo ngân hàng (5 bước)”. | `feat: hiện số bước trên nhãn tab mô phỏng mẫu` |
| 03 Góp ý chủ đề | `SV1-03-visitor-topic-feedback.mp4` | Thêm một lựa chọn “Mã độc tống tiền” vào ô Loại tấn công, gửi thử một góp ý với loại đó. | `feat: thêm loại mã độc tống tiền vào form góp ý` |
| 05 Attack Simulation | `SV1-04-student-attack-sim.mp4` | Thêm chip lọc theo loại tấn công phía trên hàng tình huống. Phần này cố ý chưa có trong mockup để dành cho video và buổi bảo vệ. | `feat: lọc tình huống theo loại tấn công` |
| 06 Security Awareness | `SV1-05-student-security-awareness.mp4` | Thêm một dấu hiệu cho câu số 2 trong db.json, tắt rồi chạy lại npm start, mở lại câu đó để thấy thêm một số ghim. | `feat: sửa dấu hiệu của tình huống email ngân hàng` |
| 08 Phòng thủ & checklist | `SV1-06-student-defense-guide.mp4` | Đổi thời gian đố nhanh từ 60 xuống 20 giây, chạy lại một lượt. **Hoàn lại sau khi quay.** | `feat: rút đố nhanh còn 20 giây` |
| 17 Đăng nhập | `SV1-07-login.mp4` | Đổi số lần sai cho phép từ 5 xuống 3, tải lại, gõ sai 3 lần để thấy trang khóa. **Hoàn lại sau khi quay.** | `feat: khóa đăng nhập sau 3 lần sai` |
| 18 Đăng ký | `SV1-08-register.mp4` | Thêm một ô bắt buộc mới, ví dụ “Bạn biết khóa học qua đâu?”, có luật kiểm tra và thông báo lỗi. | `feat: hỏi nguồn biết tới khóa học khi đăng ký` |

### Vũ Gia Huy

| Màn | Tệp video | Thay đổi nhỏ | Câu commit |
| --- | --- | --- | --- |
| 04 Bảng điều khiển sinh viên | `SV2-01-student-dashboard.mp4` | Thêm chip “Chưa đạt” vào hàng lọc bài đã nộp. | `feat: lọc bài nộp chưa đạt` |
| 07 Crypto & Auth Lab | `SV2-02-student-crypto-auth.mp4` | Đổi khóa mặc định của Caesar từ 3 sang 13, chạy lại và giải thích vì sao mã hóa hai lần bằng khóa 13 lại ra bản rõ. **Hoàn lại sau khi quay.** | `feat: đổi khóa Caesar mặc định thành 13` |
| 10 Xây tình huống mô phỏng | `SV2-03-teacher-attack-scenario-build.mp4` | Thêm mức độ “Nâng cao” vào ô Mức độ, lưu một tình huống với mức đó rồi xem ở vai sinh viên. | `feat: thêm mức độ Nâng cao cho tình huống` |
| 11 Xây bài tập | `SV2-04-teacher-exercise-build.mp4` | Đổi mức tối thiểu của ô Giải thích từ 20 lên 40 ký tự, mở một câu cũ rồi lưu để thấy thông báo đổi theo. **Hoàn lại sau khi quay.** | `feat: yêu cầu lời giải thích tối thiểu 40 ký tự` |
| 12 Chấm bài | `SV2-05-teacher-grading.mp4` | Thêm chip “Tất cả” vào hàng lọc trạng thái. | `feat: xem tất cả bài nộp` |
| 19 Quên mật khẩu | `SV2-06-forgot-password.mp4` | Đổi thời gian sống của mã từ 120 xuống 20 giây, chạy lại để thấy mã hết hạn. **Hoàn lại sau khi quay.** | `feat: rút thời gian sống của mã còn 20 giây` |
| 20 Hồ sơ cá nhân | `SV2-07-profile.mp4` | Thêm ô “Số điện thoại” không bắt buộc, có nhập thì phải đủ 10 chữ số. | `feat: thêm số điện thoại vào hồ sơ` |
| 22 Thông báo | `SV2-08-notifications.mp4` | Thêm nhóm theo ngày: “Hôm nay”, “Trước đó”. | `feat: nhóm thông báo theo ngày` |

### Đinh Hải Anh

| Màn | Tệp video | Thay đổi nhỏ | Câu commit |
| --- | --- | --- | --- |
| 09 Bảng điều khiển giảng viên | `SV3-01-teacher-dashboard.mp4` | Đổi điều kiện cần hỗ trợ: thêm trường hợp điểm từ 5 đến dưới 6. | `feat: báo sớm sinh viên có điểm từ 5 đến dưới 6` |
| 13 Phân tích lớp | `SV3-02-teacher-class-analysis.mp4` | Đổi mốc “Từ 8” thành “Từ 7” cho nền xanh, sửa cả chú thích. **Hoàn lại sau khi quay.** | `feat: tô xanh điểm từ 7` |
| 14 Bảng điều khiển Admin | `SV3-03-admin-dashboard.mp4` | Thêm một thanh “Bản nháp” vào biểu đồ nội dung. | `feat: thêm số bản nháp vào biểu đồ nội dung` |
| 15 Quản lý người dùng | `SV3-04-admin-user-management.mp4` | Thêm bộ lọc theo Lớp vào thanh công cụ. | `feat: lọc người dùng theo lớp` |
| 16 Cấu hình tình huống | `SV3-05-admin-scenario-config.mp4` | Thêm một dòng quyền mới “Ôn tập và thẻ ghi nhớ”, gắn data-feature cho trang student-defense-guide rồi tắt thử. | `feat: thêm quyền ôn tập và thẻ ghi nhớ` |
| 21 Cài đặt | `SV3-06-settings.mp4` | Đổi cỡ chữ Lớn từ `112.5%` lên `125%`, sửa ở cả `js/pages/settings.js` và `js/theme.js`, rồi sang trang khác để thấy chữ vẫn to. **Hoàn lại sau khi quay.** | `feat: tăng cỡ chữ lớn lên 125%` |
| 23 Không có quyền | `SV3-07-403.mp4` | Đổi chữ trên nút “Đổi tài khoản” thành “Đăng nhập tài khoản khác”, trong `js/pages/403.js`. | `feat: nói rõ nút đổi tài khoản ở trang 403` |
| 24 Không tìm thấy trang | `SV3-08-404.mp4` | Đổi `MAX_LENGTH` từ 60 xuống 30 trong `js/pages/404.js`, mở một địa chỉ dài để thấy chữ bị cắt sớm hơn. **Hoàn lại sau khi quay.** | `feat: rút địa chỉ trên trang 404 còn 30 ký tự` |

## Sau khi quay

1. Tải lên YouTube (chọn **Không công khai**, ai có link đều xem được) hoặc Google Drive (bất kỳ ai có đường liên kết). Không đưa tệp video vào repo.
2. Mở link bằng cửa sổ ẩn danh để chắc người khác xem được.
3. Dán vào thẻ Trello của việc đó, mỗi màn một dòng: số màn, link video, mã commit.
4. Mở PR từ nhánh `feature/video-…` vào `dev` rồi merge.
5. Hải Anh chép link sang bảng [chuỗi nghiệm thu](screen-list.md#chuỗi-nghiệm-thu), rồi mở [PR từ dev vào main](https://github.com/hmmsmh/cse122-securelearn-data/compare/main...dev?quick_pull=1&title=C%E1%BA%ADp+nh%E1%BA%ADt+sau+khi+quay+video) để trang demo có bản mới nhất. Không xóa nhánh `dev`.
