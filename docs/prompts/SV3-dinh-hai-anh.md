# Prompt cho Đinh Hải Anh (SV3)

Bạn phụ trách vai trò Quản trị viên, khung giao diện chung, bảng điều khiển và phân tích, bộ nhận thức bảo mật, kiểm thử và phát hành.

Đọc [cách dùng](README.md) một lần trước khi bắt đầu. Mỗi việc đi theo hai vòng: vòng A dựng nháp, vòng B hiểu và cải thiện. Chưa trả lời được các câu hỏi ở vòng B thì chưa quay video.

**Luồng đầu-cuối bạn phải tự giảng được:** Quản trị viên phân quyền, giảng viên đọc báo cáo. Các bước ở [docs/screen-list.md](../screen-list.md#luong-sv3).

**Duyệt PR:** Trần Xuân Bách duyệt cho bạn. Bạn duyệt cho Vũ Gia Huy.

## Thứ tự làm

| Hạn (12/2026) | Mã | Việc | Nhánh | Video |
| --- | --- | --- | --- | --- |
| 24/12 | [TASK-01](#task-01) | Mockup: duyệt bản thiết kế Figma | `feature/task-01-mockup` | – |
| 24/12 | [TASK-33](#task-33) | Không có quyền | `feature/task-33-403` | `SV3-07-403.mp4` |
| 24/12 | [TASK-34](#task-34) | Không tìm thấy trang | `feature/task-34-404` | `SV3-08-404.mp4` |
| 25/12 | [TASK-25](#task-25) | Quản lý người dùng | `feature/task-25-admin-user-management` | `SV3-04-admin-user-management.mp4` |
| 25/12 | [TASK-31](#task-31) | Cài đặt | `feature/task-31-settings` | `SV3-06-settings.mp4` |
| 26/12 | [TASK-24](#task-24) | Bảng điều khiển Admin | `feature/task-24-admin-dashboard` | `SV3-03-admin-dashboard.mp4` |
| 26/12 | [TASK-26](#task-26) | Cấu hình tình huống | `feature/task-26-admin-scenario-config` | `SV3-05-admin-scenario-config.mp4` |
| 27/12 | [TASK-19](#task-19) | Bảng điều khiển giảng viên | `feature/task-19-teacher-dashboard` | `SV3-01-teacher-dashboard.mp4` |
| 27/12 | [TASK-23](#task-23) | Phân tích lớp | `feature/task-23-teacher-class-analysis` | `SV3-02-teacher-class-analysis.mp4` |
| 27/12 | [TASK-35](#task-35) | Bộ nhận thức bảo mật: soạn thêm 5 tình huống | `feature/task-35-bo-nhan-thuc` | – |
| 28/12 | [TASK-07](#task-07) | Kiểm thử đa trình duyệt | `feature/task-07-kiem-thu` | – |
| 28/12 | [TASK-08](#task-08) | OBS + README | `feature/task-08-obs-readme` | – |

---

<a id="task-01"></a>

## TASK-01 · Mockup: duyệt bản thiết kế Figma

| | |
| --- | --- |
| Tệp | `design/figma-link.txt`, `design/mockups/` |
| Hạn | 24/12/2026 |
| Nhánh | `feature/task-01-mockup` |

Bản Figma do AI dựng là bản nháp. Mỗi người mở khung màn hình của mình, tự sửa ít nhất một chỗ và ghi lý do, để trả lời được “vì sao thiết kế như vậy”. Hải Anh gom link và chốt.

**Vòng A**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-01, Mockup: duyệt bản thiết kế Figma
Bản Figma là bản nháp do AI dựng. Tôi cần hiểu, sửa và chốt để cả nhóm trả lời được câu “vì sao thiết kế như vậy”.
Nhánh: feature/task-01-mockup, tạo từ dev.

CHỈ ĐƯỢC SỬA
- design/figma-link.txt
- design/mockups/

ĐỌC TRƯỚC
- docs/screen-list.md
- design/mockups/ban-ve/
- css/style.css

CÁCH LÀM
1. Đọc docs/screen-list.md và ảnh trong design/mockups/ban-ve. Tóm tắt cho tôi: sơ đồ trang, ba luồng người dùng, bảng màu và ý nghĩa từng màu.
2. Với từng màn hình của tôi, hỏi tôi: người dùng vào đây để làm gì, thứ gì phải thấy đầu tiên, nút chính là nút nào. Tôi trả lời, bạn góp ý.
3. Chỉ ra 3 chỗ trong mỗi màn có thể làm khác đi, nêu được và mất của từng cách. Tôi tự chọn và tự sửa trong Figma.
4. Giúp tôi ghi lại quyết định vào một bảng: màn hình, đã sửa gì, vì sao. Tôi tự viết cột vì sao.
5. Riêng Attack Simulation và Security Awareness: rà theo mục 19 của đề, đủ mockup desktop, bản điện thoại và trạng thái tải, rỗng, lỗi.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Link Figma mở được ở cửa sổ ẩn danh.
- Mỗi người đã tự sửa ít nhất một chỗ trong khung của mình và nói được lý do.
- Khung trong Figma và ảnh trong design/mockups cùng số thứ tự.

Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B**

```text
TASK-01 gần xong. Giúp tôi kiểm tra xem mình có hiểu thật không.

1. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét:
   - Vì sao màu đỏ chỉ dùng cho tấn công và nguy hiểm?
   - Vì sao hai làn tấn công và phòng thủ nằm cạnh nhau?
   - Trên điện thoại, thứ tự khối nào thay đổi và vì sao?
2. Chỉ ra 3 chỗ còn yếu trong phần tôi vừa làm. Chưa sửa, để tôi chọn.
3. Tóm tắt giúp tôi những gì đã đổi để viết mô tả PR. Tôi tự viết phần vì sao.
```

**Commit gợi ý**

- `docs: thêm link Figma công khai`
- `docs: cập nhật mockup sau khi nhóm duyệt`

---

<a id="task-33"></a>

## TASK-33 · Không có quyền

| | |
| --- | --- |
| Tệp chính | `403.html` |
| Hạn | 24/12/2026 |
| Nhánh | `feature/task-33-403` |
| Mockup | [máy tính 23](../../design/mockups/desktop/23-403.png), [điện thoại 23](../../design/mockups/mobile/23-403.png), [wireframe 23](../../design/mockups/wireframe/23-403.png) |
| Cần có trước | Không |
| Người duyệt PR | Trần Xuân Bách |
| Video | `SV3-07-403.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-33, màn hình Không có quyền
- Người dùng: mọi vai trò. Họ cần: chặn sai quyền.
- Nhiệm vụ: Báo sai vai trò và chỉ đường về đúng chỗ.
- Vì sao có màn này: O1 (hành trình người dùng rõ ràng).
- CRUD: R.
- Nhánh: feature/task-33-403, tạo từ dev.

CHỈ ĐƯỢC SỬA
- 403.html
- css/pages/403.css
- js/pages/403.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/auth.js (ROLE_LABEL, HOME, currentUser, signOut)

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/23-403.png
- design/mockups/mobile/23-403.png
- design/mockups/wireframe/23-403.png

GIAO DIỆN
1. Khối giữa trang theo ảnh 23: hình một mũi tên đỏ bị vạch trắng chặn lại (vẽ bằng CSS, cùng ý với logo), h1, một câu nói rõ trang dành cho ai và bạn đang là ai, hai nút.
2. Nút chính “Về bảng điều khiển của tôi”, nút phụ “Đổi tài khoản”. Chưa đăng nhập thì nút chính là “Đăng nhập”.

DỮ LIỆU
- Không cần api. Đọc vai trò được phép từ ?can=admin và người đang đăng nhập từ currentUser().

TƯƠNG TÁC
- Chỉ nhận can nằm trong ROLE_LABEL. Giá trị lạ thì hiện câu chung, không in ra màn hình.
- “Đổi tài khoản” gọi signOut() rồi sang trang đăng nhập.
- Câu mẫu: “Trang này dành cho Quản trị viên. Bạn đang đăng nhập với vai trò Sinh viên.”

TRẠNG THÁI PHẢI CÓ
- Bị từ chối: chính là trang này. Có và chưa đăng nhập là hai cách hiện khác nhau.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Phần chữ và liên kết lấy từ địa chỉ trang và phiên đăng nhập.
3. Tương tác.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Vai sinh viên mở pages/admin/admin-dashboard.html: về 403 với đúng hai tên vai trò.
- 403.html?can=<img src=x onerror=alert(1)>: hiện câu chung, không có gì chạy.
- Nút chính đưa về đúng bảng điều khiển của vai trò đang dùng.
- Mở 403.html khi chưa đăng nhập: có nút Đăng nhập.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-33 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/403.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - 401 khác 403 thế nào? Trang này ứng với mã nào?
   - Chặn trang bằng JavaScript có bảo vệ được dữ liệu thật không? Vì sao?
   - Vì sao phải đối chiếu can với ROLE_LABEL trước khi hiện?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm một dòng nói rõ cần liên hệ ai để được cấp quyền.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Thêm đếm ngược 10 giây rồi tự về bảng điều khiển, có nút Dừng.
- Hiện danh sách trang mà vai trò hiện tại được vào.
- Đổi hình minh họa thành xếp dọc trên điện thoại.

**Commit gợi ý**

- `feat: trang 403 nói rõ vai trò và đường quay về`
- `style: hình mũi tên bị chặn cho trang 403`

---

<a id="task-34"></a>

## TASK-34 · Không tìm thấy trang

| | |
| --- | --- |
| Tệp chính | `404.html` |
| Hạn | 24/12/2026 |
| Nhánh | `feature/task-34-404` |
| Mockup | [máy tính 24](../../design/mockups/desktop/24-404.png), [điện thoại 24](../../design/mockups/mobile/24-404.png), [wireframe 24](../../design/mockups/wireframe/24-404.png) |
| Cần có trước | Không |
| Người duyệt PR | Trần Xuân Bách |
| Video | `SV3-08-404.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-34, màn hình Không tìm thấy trang
- Người dùng: mọi vai trò. Họ cần: xử lý sai địa chỉ.
- Nhiệm vụ: Báo sai địa chỉ và chỉ đường về.
- Vì sao có màn này: O1 (hành trình người dùng rõ ràng).
- CRUD: R.
- Nhánh: feature/task-34-404, tạo từ dev.

CHỈ ĐƯỢC SỬA
- 404.html
- css/pages/404.css
- js/pages/404.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/24-404.png
- design/mockups/mobile/24-404.png
- design/mockups/wireframe/24-404.png

GIAO DIỆN
1. Cùng bố cục với 403 theo ảnh 24: hình mũi tên đi lệch khỏi đường, h1, câu có kèm địa chỉ vừa gõ bằng chữ mono, nút chính “Về trang chủ”, nút phụ “Quay lại trang trước”.

DỮ LIỆU
- Không cần api. Địa chỉ sai lấy từ location.pathname.

TƯƠNG TÁC
- Hiện địa chỉ bằng textContent, cắt còn 60 ký tự nếu quá dài.
- “Quay lại trang trước” gọi history.back(). Không có trang trước (history.length bằng 1) thì ẩn nút.
- Không đụng vào đoạn <script> đặt thẻ base ở đầu tệp: GitHub Pages dùng tệp này cho mọi địa chỉ sai, kể cả địa chỉ nằm sâu nhiều cấp.

TRẠNG THÁI PHẢI CÓ
- Lỗi: chính là trang này.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Phần chữ và liên kết lấy từ địa chỉ trang và phiên đăng nhập.
3. Tương tác và kiểm tra dữ liệu nhập.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Trên trang demo, mở /pages/student/abc.html: có đủ CSS, hiện đúng địa chỉ.
- Trên máy, mở thẳng 404.html.
- Địa chỉ dài 200 ký tự không làm tràn ngang ở 360px.
- Liên kết “Bỏ qua điều hướng” vẫn đưa con trỏ tới nội dung.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-34 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/404.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao trang 404 cần thẻ base còn các trang khác thì không?
   - decodeURIComponent có thể ném lỗi khi nào?
   - textContent khác innerHTML ở chỗ nào trong trang này?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm ba liên kết gợi ý: Mô phỏng mẫu, Góp ý chủ đề, Đăng nhập.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Thêm ô tìm trang theo tên.
- Gợi ý trang có tên gần giống địa chỉ vừa gõ.
- Thêm nút “Báo liên kết hỏng” dẫn tới trang góp ý.

**Commit gợi ý**

- `feat: trang 404 hiện địa chỉ sai và đường quay về`
- `style: trang 404 trên điện thoại`

---

<a id="task-25"></a>

## TASK-25 · Quản lý người dùng

| | |
| --- | --- |
| Tệp chính | `pages/admin/admin-user-management.html` |
| Hạn | 25/12/2026 |
| Nhánh | `feature/task-25-admin-user-management` |
| Mockup | [máy tính 15](../../design/mockups/desktop/15-admin-user-management.png), [máy tính 15b](../../design/mockups/desktop/15b-admin-user-management-tu-choi-dang-ky.png), [điện thoại 15](../../design/mockups/mobile/15-admin-user-management.png), [wireframe 15](../../design/mockups/wireframe/15-admin-user-management.png) |
| Cần có trước | Không |
| Người duyệt PR | Trần Xuân Bách |
| Video | `SV3-04-admin-user-management.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-25, màn hình Quản lý người dùng
- Người dùng: Quản trị viên. Họ cần: quản lý tài khoản.
- Nhiệm vụ: Quản lý tài khoản SV/GV, duyệt đăng ký, phân quyền.
- Vì sao có màn này: P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
- CRUD: C/R/U/D.
- Nhánh: feature/task-25-admin-user-management, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/admin/admin-user-management.html
- css/pages/admin-user-management.css
- js/pages/admin-user-management.js
- js/modules/account-review.js (đang là bản tạm, TASK-24 dùng lại)

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/validate.js
- js/modules/auth.js (hashPassword, ROLE_LABEL, currentUser)

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/15-admin-user-management.png
- design/mockups/desktop/15b-admin-user-management-tu-choi-dang-ky.png
- design/mockups/mobile/15-admin-user-management.png
- design/mockups/wireframe/15-admin-user-management.png

GIAO DIỆN
1. Thanh .toolbar: ô tìm theo tên hoặc email; select Vai trò, Trạng thái, Sắp xếp. Nút chính “Thêm tài khoản” ở đầu trang.
2. Dòng “12 tài khoản, 2 đang chờ duyệt”.
3. Bảng: Họ tên kèm email, Vai trò, Lớp, Trạng thái, Thao tác. Nút theo trạng thái: chờ duyệt có Duyệt (.btn-safe) và Từ chối (.btn-danger); đang hoạt động có Sửa và Vô hiệu hóa; bị từ chối hoặc vô hiệu hóa có Khôi phục. Dòng của chính mình ghi “Tài khoản của bạn”, không có nút.
4. Hộp thoại từ chối (ảnh 15b) có ô lý do. Hộp thoại thêm và sửa: họ tên, email, vai trò, lớp.

DỮ LIỆU
- api.list('users', { where: { role, status }, search, searchIn: ['name', 'email'], sort }).
- js/modules/account-review.js có approveUser(user) và rejectUser(user, reason): đổi trạng thái rồi tạo thông báo cho người đó. Từ chối thì lưu thêm rejectReason, trang đăng nhập sẽ hiện lý do này.
- Thêm tài khoản: api.create('users', { name, email, role, className, status: 'active', ...(await hashPassword(matKhauTam)) }). Mật khẩu tạm do trang tạo ngẫu nhiên, hiện một lần để chép.
- Vô hiệu hóa: api.setStatus('users', id, 'disabled'). Khôi phục: 'active'.

TƯƠNG TÁC
- Tìm “an” hoặc “chau” không dấu vẫn ra. Bộ lọc và ô tìm dùng cùng lúc được.
- Lý do từ chối tối thiểu 10 ký tự.
- Email đúng định dạng và không trùng tài khoản khác. Vai trò Sinh viên thì bắt buộc có lớp.
- Đổi vai trò phải hỏi lại, nói rõ người đó sẽ mất quyền gì.
- Không cho tự vô hiệu hóa hoặc tự đổi vai trò của mình.
- ?status=pending mở sẵn bộ lọc Đang chờ (bảng điều khiển dẫn tới đây).

TRẠNG THÁI PHẢI CÓ
- Tải, lỗi. Rỗng khi lọc không ra: nút “Xóa bộ lọc”.
- Đang chờ, Đang hoạt động, Bị từ chối, Vô hiệu hóa. Thành công: toast và dòng đổi tại chỗ.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác và kiểm tra dữ liệu nhập.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Lúc đầu có 12 tài khoản, 2 đang chờ duyệt. Gõ “chau” ra một dòng.
- Duyệt Đặng Thảo Vy, đăng nhập vy@securelearn.test được.
- Từ chối Bùi Thành Đạt với lý do, đăng nhập dat@securelearn.test thấy đúng lý do đó.
- Dòng của Lê Minh Quân không có nút Vô hiệu hóa.
- Ở 360px bảng thành thẻ, nút xuống dòng, không tràn.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-25 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/admin-user-management.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao vô hiệu hóa thay vì xóa tài khoản? Bài nộp cũ sẽ ra sao nếu xóa?
   - Vì sao không cho quản trị viên tự khóa mình?
   - Mật khẩu tạm nên gửi thế nào trong hệ thống thật?
   - Vì sao tách approveUser() ra một tệp riêng?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm bộ lọc theo Lớp vào thanh công cụ.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Đổi bảng thành lưới thẻ người dùng ở mọi kích thước.
- Thêm cột “Đăng ký lúc” và sắp xếp theo cột đó.
- Thêm ô “Mã sinh viên” có kiểm tra 8 chữ số.
- Thêm chọn nhiều dòng để duyệt một lượt.

**Commit gợi ý**

- `feat: danh sách người dùng có tìm kiếm, lọc, sắp xếp`
- `feat: duyệt và từ chối đăng ký kèm lý do`
- `feat: thêm, sửa, vô hiệu hóa, khôi phục tài khoản`
- `style: bảng người dùng thành thẻ trên điện thoại`

---

<a id="task-31"></a>

## TASK-31 · Cài đặt

| | |
| --- | --- |
| Tệp chính | `settings.html` |
| Hạn | 25/12/2026 |
| Nhánh | `feature/task-31-settings` |
| Mockup | [máy tính 21](../../design/mockups/desktop/21-settings.png), [điện thoại 21](../../design/mockups/mobile/21-settings.png), [wireframe 21](../../design/mockups/wireframe/21-settings.png) |
| Cần có trước | Không |
| Người duyệt PR | Trần Xuân Bách |
| Video | `SV3-06-settings.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-31, màn hình Cài đặt
- Người dùng: mọi vai trò. Họ cần: tùy chỉnh.
- Nhiệm vụ: Chế độ tối/sáng, giảm chuyển động, đặt lại dữ liệu demo.
- Vì sao có màn này: O5 (dữ liệu qua mock API).
- CRUD: R/U.
- Nhánh: feature/task-31-settings, tạo từ dev.

CHỈ ĐƯỢC SỬA
- settings.html
- css/pages/settings.css
- js/pages/settings.js
- js/theme.js (thêm phần giảm chuyển động)
- js/main.js (nút đổi sáng tối trên đầu trang)

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/api.js (getSourceName, api.reset)
- js/modules/ui.js (confirmBox, toast)

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/21-settings.png
- design/mockups/mobile/21-settings.png
- design/mockups/wireframe/21-settings.png

GIAO DIỆN
1. Ba khối: Giao diện, Chuyển động, Dữ liệu demo.
2. Giao diện: ba ô .choice có hình nhỏ minh họa: Tối, Sáng, Theo máy.
3. Chuyển động: một .switch “Giảm chuyển động”.
4. Dữ liệu demo: tên nguồn dữ liệu đang dùng và nút .btn-danger “Đặt lại dữ liệu”.

DỮ LIỆU
- localStorage khóa securelearn.theme nhận dark, light, system. Khóa securelearn.motion nhận reduce hoặc không có.
- getSourceName() trả về JSON Server hoặc LocalStorage.

TƯƠNG TÁC
- Chọn giao diện là áp dụng ngay, không cần nút Lưu. Chọn Theo máy thì đổi theo khi hệ điều hành đổi (sự kiện change của matchMedia).
- js/theme.js đọc cả securelearn.motion và đặt data-motion="reduce" lên thẻ html trước khi trang vẽ. TASK-04 dùng thuộc tính này.
- Nút sáng tối trên đầu trang và lựa chọn ở đây phải luôn khớp nhau.
- Đặt lại dữ liệu: hỏi bằng confirmBox(), gọi api.reset(), báo toast rồi tải lại. Nếu nguồn là JSON Server thì khóa nút và hướng dẫn tắt rồi chạy lại npm start.

TRẠNG THÁI PHẢI CÓ
- Thành công: toast. Lỗi: không ghi được localStorage (chế độ riêng tư) thì báo rõ.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Chọn Sáng, sang trang khác, tải lại: vẫn sáng và không nháy nền tối.
- Chọn Theo máy rồi đổi chế độ của hệ điều hành: trang đổi theo.
- Bật Giảm chuyển động, mở mô phỏng: mũi tên không chạy, vẫn đổi bước.
- Đổi tên một tài khoản, đặt lại dữ liệu: tên trở về như cũ.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-31 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/settings.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao theme.js là script thường đặt trong <head> mà không phải module?
   - prefers-reduced-motion giúp ai? Vì sao vẫn cần công tắc riêng?
   - Biến CSS giúp đổi giao diện mà không viết lại từng thành phần như thế nào?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm lựa chọn cỡ chữ “Vừa” và “Lớn”, đổi biến cỡ chữ gốc.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Thêm lựa chọn “Tương phản cao”.
- Thêm nút “Tải dữ liệu demo về máy” dạng JSON.
- Đổi ba ô chọn thành một select khi màn hình hẹp.

**Commit gợi ý**

- `feat: chọn giao diện tối, sáng, theo máy`
- `feat: giảm chuyển động áp dụng cho mọi trang`
- `feat: đặt lại dữ liệu demo có hỏi lại`

---

<a id="task-24"></a>

## TASK-24 · Bảng điều khiển Admin

| | |
| --- | --- |
| Tệp chính | `pages/admin/admin-dashboard.html` |
| Hạn | 26/12/2026 |
| Nhánh | `feature/task-24-admin-dashboard` |
| Mockup | [máy tính 14](../../design/mockups/desktop/14-admin-dashboard.png), [điện thoại 14](../../design/mockups/mobile/14-admin-dashboard.png), [wireframe 14](../../design/mockups/wireframe/14-admin-dashboard.png) |
| Cần có trước | TASK-25 (`js/modules/account-review.js`). Chưa xong thì dùng bản tạm trong tệp, tên hàm không đổi |
| Người duyệt PR | Trần Xuân Bách |
| Video | `SV3-03-admin-dashboard.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-24, màn hình Bảng điều khiển Admin
- Người dùng: Quản trị viên. Họ cần: quản trị hệ thống.
- Nhiệm vụ: Theo dõi tài khoản, tình huống, việc chờ duyệt.
- Vì sao có màn này: P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O1 (hành trình người dùng rõ ràng).
- CRUD: R.
- Nhánh: feature/task-24-admin-dashboard, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/admin/admin-dashboard.html
- css/pages/admin-dashboard.css
- js/pages/admin-dashboard.js
- js/modules/charts.js (đang là bản tạm, TASK-19, TASK-23 dùng lại)

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/account-review.js

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/14-admin-dashboard.png
- design/mockups/mobile/14-admin-dashboard.png
- design/mockups/wireframe/14-admin-dashboard.png

GIAO DIỆN
1. “Đang chờ bạn duyệt”: tài khoản chờ duyệt có nút Từ chối, Duyệt ngay tại chỗ; góp ý chờ duyệt có liên kết “Xem góp ý”. Số việc nằm cạnh tiêu đề.
2. Hai biểu đồ thanh ngang: “Tài khoản theo trạng thái” và “Nội dung đang mở” (số mục mở trên tổng số).
3. Bảng “Tài khoản mới”: 4 tài khoản đăng ký gần nhất, liên kết “Mở quản lý người dùng”.

DỮ LIỆU
- Promise.all: users, topicFeedbacks (pending), attackScenarios, awarenessQuestions, lessons, cryptoLabs.
- Duyệt, từ chối: dùng approveUser() và rejectUser() trong account-review.js.

TƯƠNG TÁC
- renderBars(container, rows, { caption, unit, max }) trong js/modules/charts.js: mỗi hàng gồm nhãn, thanh ngang dày 12px, số ghi ở cuối. Độ dài thanh là phần trăm của max, đặt qua biến --value. Màu theo tone, không có tone thì màu trung tính. row.note hiện cạnh nhãn.
- Biểu đồ là <figure> có <figcaption>; dữ liệu nằm trong một danh sách hoặc bảng thật để trình đọc màn hình đọc được. Giá trị 0 vẫn hiện số 0.
- Duyệt xong thì dòng đó biến mất, số việc và biểu đồ vẽ lại.
- “Xem góp ý” dẫn tới admin-scenario-config.html?tab=feedback.

TRẠNG THÁI PHẢI CÓ
- Tải, lỗi. Rỗng: “Không còn việc nào chờ duyệt”. Đang chờ: các dòng trong khối đầu.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Lúc đầu có 4 việc chờ: 2 tài khoản, 2 góp ý.
- Tài khoản: 8 đang hoạt động, 2 đang chờ, 1 vô hiệu hóa, 1 bị từ chối.
- Nội dung mở: mô phỏng 4/6, câu hỏi 13/15, bài giảng 9/11, phòng thí nghiệm 6/7.
- Duyệt một tài khoản: số việc còn 3, thanh Đang hoạt động thành 9.
- Xem ở chế độ sáng: chữ và thanh vẫn rõ.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-24 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/admin-dashboard.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao dùng thanh ngang mà không dùng biểu đồ tròn?
   - max của biểu đồ lấy từ đâu? Nếu mỗi thanh tự lấy max riêng thì sai chỗ nào?
   - Người không phân biệt được đỏ và xanh đọc biểu đồ này bằng cách nào?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm một thanh “Bản nháp” vào biểu đồ nội dung.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Đổi biểu đồ tài khoản sang nhóm theo vai trò.
- Thêm bộ lọc loại việc: tài khoản, góp ý.
- Đổi bảng “Tài khoản mới” thành thẻ.
- Xử lý khi không còn việc chờ.

**Commit gợi ý**

- `feat: biểu đồ thanh dùng chung`
- `feat: bảng điều khiển quản trị với việc chờ duyệt`
- `style: bảng điều khiển quản trị trên điện thoại`

---

<a id="task-26"></a>

## TASK-26 · Cấu hình tình huống

| | |
| --- | --- |
| Tệp chính | `pages/admin/admin-scenario-config.html` |
| Hạn | 26/12/2026 |
| Nhánh | `feature/task-26-admin-scenario-config` |
| Mockup | [máy tính 16](../../design/mockups/desktop/16-admin-scenario-config.png), [máy tính 16b](../../design/mockups/desktop/16b-admin-scenario-config-quyen-truy-cap.png), [điện thoại 16](../../design/mockups/mobile/16-admin-scenario-config.png), [wireframe 16](../../design/mockups/wireframe/16-admin-scenario-config.png) |
| Cần có trước | TASK-33 (`js/pages/403.js`). Chưa xong thì dùng bản tạm trong tệp, tên hàm không đổi |
| Người duyệt PR | Trần Xuân Bách |
| Video | `SV3-05-admin-scenario-config.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-26, màn hình Cấu hình tình huống
- Người dùng: Quản trị viên. Họ cần: cấu hình hệ thống.
- Nhiệm vụ: Cấu hình bộ tình huống mẫu, chương trình học, quyền truy cập, duyệt góp ý.
- Vì sao có màn này: P1 (khó hình dung diễn biến một cuộc tấn công); P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
- CRUD: C/R/U.
- Nhánh: feature/task-26-admin-scenario-config, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/admin/admin-scenario-config.html
- css/pages/admin-scenario-config.css
- js/pages/admin-scenario-config.js
- js/main.js (hàm guard)
- js/pages/403.js (thêm ?feature=)

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/validate.js
- js/modules/auth.js
- 403.html

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/16-admin-scenario-config.png
- design/mockups/desktop/16b-admin-scenario-config-quyen-truy-cap.png
- design/mockups/mobile/16-admin-scenario-config.png
- design/mockups/wireframe/16-admin-scenario-config.png

GIAO DIỆN
1. Bốn tab: Tình huống mẫu, Chương trình học, Quyền truy cập, Góp ý của khách.
2. Tình huống mẫu: ô tìm, lọc loại và trạng thái; bảng có .switch “Cho khách xem” và nút Mở, Vô hiệu hóa, Khôi phục.
3. Chương trình học: thông tin khóa học (tên, mô tả, giảng viên, Đóng hoặc Mở khóa), danh sách chương có Sửa, Lưu trữ, Khôi phục, đưa lên, đưa xuống, và nút “Thêm chương”.
4. Quyền truy cập (ảnh 16b): bảng 7 tính năng và 4 vai trò, mỗi ô một ô tích; cột Quản trị viên luôn bật và bị khóa; dòng “Có 1 thay đổi chưa lưu”; nút Lưu quyền và Hoàn tác.
5. Góp ý của khách: chip trạng thái, mỗi góp ý có nút Duyệt, Từ chối và ô trả lời.

DỮ LIỆU
- Thực thể: attackScenarios, courses, chapters, rolePermissions, topicFeedbacks.
- Quyền: chỉ gửi api.update('rolePermissions', id, …) cho dòng có thay đổi.
- Góp ý: api.update('topicFeedbacks', id, { status, reply }).
- Chương: { courseId: 1, order, title, summary, module, status }. module là crypto, attack hoặc awareness.

TƯƠNG TÁC
- Tình huống chưa đủ 3 bước thì không cho Mở, nói rõ lý do.
- Từ chối góp ý phải có câu trả lời tối thiểu 10 ký tự.
- Tên chương 3 đến 60 ký tự, tóm tắt tối đa 160. Đổi thứ tự thì cập nhật order của hai chương.
- Đổi tab khi quyền chưa lưu thì hỏi lại.
- ?tab=samples, program, access, feedback mở đúng tab.
- Nối bảng quyền vào guard() trong js/main.js: trang có data-feature thì tra rolePermissions theo vai trò (chưa đăng nhập là visitor). Được phép thì vào. Không được phép: chưa đăng nhập thì sang login.html?next=…, đã đăng nhập thì sang 403.html?feature=grading. Trang không có data-feature giữ luật data-role như cũ. Trong lúc chờ đọc quyền, đặt hidden cho <main> để nội dung không loé lên.

TRẠNG THÁI PHẢI CÓ
- Tải, rỗng, lỗi cho từng tab. Đang chờ, Đã duyệt, Bị từ chối (góp ý); Đang mở, Bản nháp, Vô hiệu hóa (tình huống); Đã đóng (khóa); Đã lưu trữ (chương).
- Thành công: toast.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác và kiểm tra dữ liệu nhập.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Tắt “Chấm bài và nhận xét” của Giảng viên rồi lưu; vai giảng viên mở Chấm bài thì về 403 nêu đúng tên quyền. Bật lại thì vào được.
- Tắt “Góp ý chủ đề” của Khách: khách mở trang góp ý thì bị mời đăng nhập.
- Bật “Cho khách xem” cho tình huống XSS: trang Mô phỏng mẫu có thêm tab.
- Từ chối một góp ý kèm trả lời: trang góp ý của khách hiện đúng câu trả lời.
- Lưu trữ chương 1: trang chủ và bảng điều khiển sinh viên không còn chương đó.
- Bấm Hoàn tác: các ô trở về như đã lưu.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-26 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/admin-scenario-config.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao quyền của Quản trị viên phải luôn bật?
   - Bảng quyền đang được kiểm tra ở trình duyệt. Người dùng vượt qua bằng cách nào? Hệ thống thật kiểm tra ở đâu?
   - Vì sao chỉ gửi những dòng có thay đổi?
   - guard() giờ là hàm async. Điều gì xảy ra nếu quên await?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Thêm một dòng quyền mới “Ôn tập và thẻ ghi nhớ”, gắn data-feature cho trang student-defense-guide rồi tắt thử.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Ẩn mục điều hướng mà vai trò không được dùng.
- Đổi bảng quyền thành thẻ theo vai trò trên điện thoại.
- Thêm bộ lọc góp ý theo loại tấn công.
- Thêm ô “Hạn học” cho chương có kiểm tra ngày.

**Commit gợi ý**

- `feat: cấu hình tình huống mẫu cho khách`
- `feat: quản lý chương trình học`
- `feat: bảng quyền truy cập và chặn trang theo quyền`
- `feat: duyệt và trả lời góp ý của khách`

---

<a id="task-19"></a>

## TASK-19 · Bảng điều khiển giảng viên

| | |
| --- | --- |
| Tệp chính | `pages/teacher/teacher-dashboard.html` |
| Hạn | 27/12/2026 |
| Nhánh | `feature/task-19-teacher-dashboard` |
| Mockup | [máy tính 09](../../design/mockups/desktop/09-teacher-dashboard.png), [điện thoại 09](../../design/mockups/mobile/09-teacher-dashboard.png), [wireframe 09](../../design/mockups/wireframe/09-teacher-dashboard.png) |
| Cần có trước | TASK-24 (`js/modules/charts.js`). Chưa xong thì dùng bản tạm trong tệp, tên hàm không đổi |
| Người duyệt PR | Trần Xuân Bách |
| Video | `SV3-01-teacher-dashboard.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-19, màn hình Bảng điều khiển giảng viên
- Người dùng: Giảng viên. Họ cần: nắm tình hình lớp.
- Nhiệm vụ: Tổng quan lớp, chương, mức hoàn thành bài nhận thức.
- Vì sao có màn này: P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O1 (hành trình người dùng rõ ràng); O3 (CRUD và trạng thái nghiệp vụ).
- CRUD: R.
- Nhánh: feature/task-19-teacher-dashboard, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/teacher/teacher-dashboard.html
- css/pages/teacher-dashboard.css
- js/pages/teacher-dashboard.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/charts.js
- js/modules/auth.js

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/09-teacher-dashboard.png
- design/mockups/mobile/09-teacher-dashboard.png
- design/mockups/wireframe/09-teacher-dashboard.png

GIAO DIỆN
1. Bốn ô .stat: Bài chờ chấm, Sinh viên đang học, Điểm trung bình, Mô phỏng đang mở, mỗi ô có một dòng giải thích.
2. “Chờ bạn chấm”: tối đa 5 bài, mỗi dòng có tên, chương, giờ nộp, điểm tự động, nút Chấm. Nút chính “Chấm bài đầu tiên”.
3. “Đã nộp theo chương”: biểu đồ thanh ngang, số bài trên số sinh viên đang học.
4. “Sinh viên cần hỗ trợ”: bảng Sinh viên, Vì sao, Bài gần nhất, Việc nên làm.
5. Ô chọn lớp ở góc trên phải.

DỮ LIỆU
- Promise.all: users (role student), submissions, chapters, attackScenarios, awarenessQuestions.
- Chỉ tính sinh viên active của lớp đang chọn. Bài cancelled không tính là đã nộp.
- Nhắc: api.create('notifications', { userId, title: 'Giảng viên nhắc bạn học lại chương 4', body, link: 'pages/student/student-security-awareness.html', read: false }).

TƯƠNG TÁC
- Hàm needsHelp(student) trả về lý do hoặc null: bài gần nhất Chưa đạt; đã hủy bài mà chưa nộp lại; chưa nộp bài nào.
- Điểm trung bình lấy các bài đã chấm, làm tròn một chữ số, viết dấu phẩy.
- Nút Nhắc chuyển thành “Đã nhắc” và bị khóa sau khi gửi.
- Nút Chấm dẫn tới teacher-grading.html?submission=6.
- Mỗi ô .stat là một liên kết nếu có trang chi tiết.

TRẠNG THÁI PHẢI CÓ
- Tải, lỗi. Rỗng: lớp chưa có sinh viên hoặc không còn bài chờ. Đang chờ: danh sách bài chờ chấm.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Lúc đầu: 3 bài chờ, 5 sinh viên đang học, trung bình 6,7 trên 5 bài, 4 mô phỏng mở.
- Đã nộp theo chương: 1/5, 2/5, 1/5, 4/5.
- Ba sinh viên cần hỗ trợ: Lê Gia Khánh, Đỗ Minh Thư, Hoàng Nhật Nam.
- Nhắc Hoàng Nhật Nam, đăng nhập nam@securelearn.test thấy thông báo.
- Chấm xong một bài rồi quay lại: số bài chờ giảm.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-19 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/teacher-dashboard.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - reduce() tính trung bình thế nào? Lớp chưa có bài nào thì chia cho 0 ra gì?
   - Vì sao bài đã hủy không tính vào mức hoàn thành?
   - Vì sao đưa số bài chờ chấm lên đầu trang?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Đổi điều kiện cần hỗ trợ: thêm trường hợp điểm từ 5 đến dưới 6.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Đổi bảng “Sinh viên cần hỗ trợ” thành thẻ.
- Thêm lọc bài chờ chấm theo chương.
- Thêm nút nhắc cả lớp có hỏi lại.
- Xử lý khi lớp chưa có sinh viên.

**Commit gợi ý**

- `feat: bảng điều khiển giảng viên với số liệu lớp`
- `feat: tìm và nhắc sinh viên cần hỗ trợ`
- `style: bảng điều khiển giảng viên trên điện thoại`

---

<a id="task-23"></a>

## TASK-23 · Phân tích lớp

| | |
| --- | --- |
| Tệp chính | `pages/teacher/teacher-class-analysis.html` |
| Hạn | 27/12/2026 |
| Nhánh | `feature/task-23-teacher-class-analysis` |
| Mockup | [máy tính 13](../../design/mockups/desktop/13-teacher-class-analysis.png), [điện thoại 13](../../design/mockups/mobile/13-teacher-class-analysis.png), [wireframe 13](../../design/mockups/wireframe/13-teacher-class-analysis.png) |
| Cần có trước | TASK-24 (`js/modules/charts.js`). Chưa xong thì dùng bản tạm trong tệp, tên hàm không đổi |
| Người duyệt PR | Trần Xuân Bách |
| Video | `SV3-02-teacher-class-analysis.mp4` |

**Vòng A: dựng bản nháp**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-23, màn hình Phân tích lớp
- Người dùng: Giảng viên. Họ cần: phân tích lớp.
- Nhiệm vụ: Xem báo cáo năng lực bảo mật theo chương / tình huống.
- Vì sao có màn này: P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
- CRUD: R.
- Nhánh: feature/task-23-teacher-class-analysis, tạo từ dev.

CHỈ ĐƯỢC SỬA
- pages/teacher/teacher-class-analysis.html
- css/pages/teacher-class-analysis.css
- js/pages/teacher-class-analysis.js

DÙNG LẠI, CHỈ ĐỌC
- js/api.js, js/modules/ui.js, css/style.css
- js/modules/charts.js

MOCKUP, mở trước khi viết HTML
- design/mockups/desktop/13-teacher-class-analysis.png
- design/mockups/mobile/13-teacher-class-analysis.png
- design/mockups/wireframe/13-teacher-class-analysis.png

GIAO DIỆN
1. Thanh lọc: Lớp, Chương, Thời gian (Từ đầu khóa, 7 ngày, 3 ngày).
2. Hai biểu đồ cạnh nhau: “Điểm trung bình theo chương” (thang 10) và “Dấu hiệu hay bị bỏ sót”.
3. Bảng “Tình huống sai nhiều nhất”: Tình huống, Đáp án đúng, Số bài sai, nút “Mở câu hỏi”.
4. Bảng “Từng sinh viên”: hàng là sinh viên, cột là chương. Dưới 5 nền đỏ, từ 8 nền xanh, dấu * là điểm tự động chưa chấm. Có chú thích ngay trên bảng.

DỮ LIỆU
- Promise.all: submissions (bỏ cancelled), users, chapters, awarenessQuestions.
- Điểm trung bình theo chương lấy autoScore.
- Dấu hiệu bỏ sót: với mỗi câu trả lời sai, cộng 1 cho từng signals.at của câu hỏi đó. Nhãn: body là Nội dung thúc giục, link là Địa chỉ liên kết, sender là Địa chỉ người gửi, subject là Tiêu đề thư.
- Tình huống sai nhiều nhất: xếp theo tỉ lệ sai rồi tới số bài sai, lấy 5.

TƯƠNG TÁC
- Viết mỗi phép tính thành một hàm nhận mảng và trả về mảng, không đụng tới DOM: averageByChapter, missedSignals, hardestQuestions, scoreGrid.
- Đổi bộ lọc thì tính lại cả bốn khối, không gọi lại api.
- “Mở câu hỏi” dẫn tới teacher-exercise-build.html?question=9.
- Bảng rộng nằm trong .table-wrap để chỉ bảng cuộn ngang, không phải cả trang.

TRẠNG THÁI PHẢI CÓ
- Tải, lỗi. Rỗng khi bộ lọc không có bài nào: nêu rõ đang lọc gì và nút “Xóa bộ lọc”.

THỨ TỰ LÀM, dừng sau mỗi phần
1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
3. Tương tác.
4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Trung bình theo chương: 5; 8,4; 5; 7,5.
- Dấu hiệu bỏ sót: nội dung 10, liên kết 5, người gửi 4, tiêu đề 1.
- Ô của Nguyễn An ở Xác thực là 10 *, Lê Gia Khánh ở Nhận thức là 3 nền đỏ.
- Chọn chương 4: các khối chỉ còn dữ liệu chương 4.
- Tổng số bài bằng tổng số bài chưa hủy trong db.json là 8.
- Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B: hiểu và cải thiện**

```text
Bản nháp TASK-23 đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

1. Giải thích js/pages/teacher-class-analysis.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
   - Vì sao tách phép tính khỏi phần vẽ? Kiểm tra lại số bằng tay ra sao?
   - Vì sao bảng màu vẫn phải in số và chú thích?
   - Lấy trung bình của trung bình có đúng không? Cho ví dụ từ dữ liệu này.
   - Báo cáo này giúp giảng viên quyết định điều gì?
4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
```

**Trong video**

- Thay đổi nhỏ tại chỗ: Đổi mốc “Từ 8” thành “Từ 7” cho nền xanh, sửa cả chú thích.
- Commit thay đổi đó lên cùng nhánh, đọc to mã công việc, tên nhánh, mã commit.

**Bài làm lại** (luyện bảo vệ, mỗi bài 10 phút, không dùng AI)

- Đổi bảng từng sinh viên thành thẻ trên điện thoại.
- Thêm bộ lọc theo kênh: email, tin nhắn, mã QR.
- Thêm cột “Trung bình” cho mỗi sinh viên.
- Xử lý khi chưa có bài nộp nào.

**Commit gợi ý**

- `feat: tính điểm theo chương và dấu hiệu hay bị bỏ sót`
- `feat: bảng từng sinh viên theo chương`
- `style: phân tích lớp trên điện thoại`

---

<a id="task-35"></a>

## TASK-35 · Bộ nhận thức bảo mật: soạn thêm 5 tình huống

| | |
| --- | --- |
| Tệp | `db.json (awarenessQuestions)` |
| Hạn | 27/12/2026 |
| Nhánh | `feature/task-35-bo-nhan-thuc` |

Mục 15 của đề giao cho SV3 việc thiết kế bộ nhận thức bảo mật. Hải Anh soạn 5 tình huống từ chuyện có thật quanh mình, có dấu hiệu, lời giải thích và việc nên làm.

**Vòng A**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-35, Bộ nhận thức bảo mật: soạn thêm 5 tình huống
Đề giao cho tôi thiết kế bộ nhận thức bảo mật. Tôi soạn thêm 5 tình huống từ chuyện có thật quanh mình.
Nhánh: feature/task-35-bo-nhan-thuc, tạo từ dev.

CHỈ ĐƯỢC SỬA
- db.json (chỉ mảng awarenessQuestions)

ĐỌC TRƯỚC
- js/modules/awareness.js
- docs/screen-list.md

CÁCH LÀM
1. Đừng viết tình huống thay tôi. Hỏi tôi từng câu: chuyện gì đã xảy ra, đến qua kênh nào, dấu hiệu nào nhận ra được, nên làm gì.
2. Từ câu trả lời của tôi, chỉ ra chỗ chưa rõ hoặc dễ gây hiểu nhầm. Tôi tự sửa câu chữ.
3. Giúp tôi đưa vào đúng cấu trúc của một bản ghi awarenessQuestions: id tiếp theo, chapterId, channel, level, scenario, sender, senderAddress, subject, body, linkText, linkUrl, answer, explanation, signals, action, status.
4. Đổi hết tên thật thành tên giả, tên miền thành .example, số điện thoại thành số không có thật.
5. Phải có đủ ba đáp án An toàn, Nghi ngờ, Nguy hiểm và ít nhất 3 kênh khác nhau.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- npm run check không báo lỗi.
- Mở trang bài nhận thức của chương đó với ?reset=1, thấy tình huống mới.
- Ghim dấu hiệu nằm đúng chỗ.
- Một người ngoài nhóm làm thử và hiểu lời giải thích.

Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B**

```text
TASK-35 gần xong. Giúp tôi kiểm tra xem mình có hiểu thật không.

1. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét:
   - Vì sao cần cả tình huống An toàn?
   - Một lời giải thích tốt gồm những phần nào?
   - signals.at có mấy giá trị, mỗi giá trị ghim vào đâu?
2. Chỉ ra 3 chỗ còn yếu trong phần tôi vừa làm. Chưa sửa, để tôi chọn.
3. Tóm tắt giúp tôi những gì đã đổi để viết mô tả PR. Tôi tự viết phần vì sao.
```

**Commit gợi ý**

- `feat: thêm 5 tình huống nhận thức bảo mật`

---

<a id="task-07"></a>

## TASK-07 · Kiểm thử đa trình duyệt

| | |
| --- | --- |
| Tệp | `docs/screen-list.md` |
| Hạn | 28/12/2026 |
| Nhánh | `feature/task-07-kiem-thu` |

Chạy 3 luồng đầu-cuối trên Chrome, Edge, Firefox và một điện thoại thật. Lỗi ghi vào thẻ của chủ trang.

**Vòng A**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-07, Kiểm thử đa trình duyệt
Kiểm thử cả dự án trên nhiều trình duyệt trước khi quay video cuối và phát hành.
Nhánh: feature/task-07-kiem-thu, tạo từ dev.

CHỈ ĐƯỢC SỬA
- docs/screen-list.md

ĐỌC TRƯỚC
- docs/screen-list.md (ba luồng đầu-cuối, bảng trạng thái)

CÁCH LÀM
1. Từ ba luồng đầu-cuối trong docs/screen-list.md, lập bảng ca kiểm thử: bước, thao tác, kết quả mong đợi, ô trống cho Chrome, Edge, Firefox, điện thoại.
2. Tôi tự chạy từng ca và báo lại kết quả. Bạn không được tự điền Đạt.
3. Với mỗi lỗi tôi gửi (ảnh, câu trong Console, địa chỉ trang), giúp tôi viết lại thành một thẻ: các bước gây lỗi, kết quả mong đợi, kết quả thật, trang, người phụ trách.
4. Gợi ý ba chỗ dễ khác nhau giữa các trình duyệt trong dự án này và cách thử.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Ba luồng chạy trọn trên Chrome, Edge, Firefox và một điện thoại thật (dùng trang demo).
- Đủ trạng thái trong bảng bao phủ.
- Đi hết ba luồng chỉ bằng bàn phím.
- Console không có lỗi đỏ.

Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B**

```text
TASK-07 gần xong. Giúp tôi kiểm tra xem mình có hiểu thật không.

1. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét:
   - Vì sao phải thử điện thoại bằng trang demo (https) mà không mở qua địa chỉ IP trong mạng nhà?
   - Lỗi nào chặn việc nộp bài, lỗi nào để sau được?
2. Chỉ ra 3 chỗ còn yếu trong phần tôi vừa làm. Chưa sửa, để tôi chọn.
3. Tóm tắt giúp tôi những gì đã đổi để viết mô tả PR. Tôi tự viết phần vì sao.
```

**Commit gợi ý**

- `docs: ghi kết quả kiểm thử ba luồng`
- `fix: sửa lỗi tìm thấy khi kiểm thử`

---

<a id="task-08"></a>

## TASK-08 · OBS + README

| | |
| --- | --- |
| Tệp | `README.md`, `docs/screen-list.md`, `docs/ai-usage-report.md` |
| Hạn | 28/12/2026 |
| Nhánh | `feature/task-08-obs-readme` |

Gom đủ link video, PR, demo vào bảng chuỗi nghiệm thu. Merge dev vào main, gắn thẻ phát hành v1.0.

**Vòng A**

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-08, OBS + README
Gom minh chứng, cập nhật README và phát hành bản v1.0.
Nhánh: feature/task-08-obs-readme, tạo từ dev.

CHỈ ĐƯỢC SỬA
- README.md
- docs/screen-list.md
- docs/ai-usage-report.md (chỉ phần của tôi)

ĐỌC TRƯỚC
- docs/video-obs.md
- docs/team-assignment.md

CÁCH LÀM
1. Đọc bảng chuỗi nghiệm thu trong docs/screen-list.md, liệt kê ô còn trống và người cần điền. Không tự điền link.
2. Kiểm tra README: người mới tải về có chạy được theo đúng hướng dẫn không. Tôi làm theo từng bước trên máy khác và báo lại chỗ vướng.
3. Hướng dẫn tôi mở PR từ dev vào main, gắn thẻ v1.0 và viết ghi chú phát hành ngắn: có gì, chạy thế nào, phần nào là mô phỏng.
4. Lập danh sách kiểm tra 10 phút trước khi nộp LMS.

KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
- Đủ 24 link video, mở được ở chế độ ẩn danh.
- Không còn ô trống trong bảng chuỗi nghiệm thu.
- Trang demo khớp nhánh main mới nhất.
- Ba thành viên đã tự viết phần của mình trong docs/ai-usage-report.md.

Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
```

**Vòng B**

```text
TASK-08 gần xong. Giúp tôi kiểm tra xem mình có hiểu thật không.

1. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét:
   - Vì sao cần nhánh dev, không merge thẳng vào main?
   - Thẻ v1.0 có tác dụng gì khi bảo vệ?
2. Chỉ ra 3 chỗ còn yếu trong phần tôi vừa làm. Chưa sửa, để tôi chọn.
3. Tóm tắt giúp tôi những gì đã đổi để viết mô tả PR. Tôi tự viết phần vì sao.
```

**Commit gợi ý**

- `docs: cập nhật README và bảng chuỗi nghiệm thu`

---

<a id="task-06"></a>

## TASK-06 · (Tùy chọn) AI-3: Gợi ý biện pháp phòng thủ

Chỉ làm khi 16 màn hình bắt buộc đã xong. Nhánh `feature/task-06-ai-3`, đặt trong màn `student-attack-sim`.

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử.

VIỆC CẦN LÀM: TASK-06, AI-3 Gợi ý biện pháp phòng thủ, một khối nhỏ trong màn student-attack-sim.
Đây là AI mô phỏng: JavaScript chạy theo quy tắc, dữ liệu từ JSON. Không gọi LLM thật, không cần khóa API. Trên giao diện ghi rõ "Bản mô phỏng, trả lời theo quy tắc có sẵn".

TỆP
- js/modules/ai-defense.js (tệp mới)
- assets/data/ai-3.json (tệp mới, nếu cần bảng luật)
- ba tệp của màn student-attack-sim

NHẬP
Loại tấn công đang xem và hoàn cảnh hệ thống: có đăng nhập, có cơ sở dữ liệu, có bình luận, có nhân viên dùng email.

XỬ LÝ
Bảng luật trong JSON: mỗi loại tấn công có các biện pháp kèm điều kiện áp dụng và mức ưu tiên (vá lỗi, xác thực hai lớp, tường lửa, giới hạn tốc độ). Lọc theo hoàn cảnh rồi xếp hạng.

LUỒNG BẮT BUỘC
Nhập → Kiểm tra → Đang xử lý (giả lập 800ms) → Kết quả → Giải thích → Chấp nhận, Sửa hoặc Từ chối → Lưu

KHI AI KHÔNG CHẮC
- Không chọn hoàn cảnh nào là không đủ dữ liệu. Hai biện pháp có điểm sát nhau thì nói rõ là không chắc nên làm cái nào trước.
- Lỗi: thêm ?state=error vào địa chỉ thì hiện lỗi và cho thử lại.
- Người dùng luôn có đủ: Chỉnh sửa, Thử lại, Bỏ qua, Báo cáo, Dùng thủ công.

LƯU
api.create('aiTutorLogs', { userId, feature, input, output, decision }) với decision là accepted, edited, rejected hoặc reported. Người dùng xóa được nhật ký của mình bằng api.remove('aiTutorLogs', id).

THỨ TỰ LÀM, dừng sau mỗi phần
1. Hàm xử lý thuần, không đụng DOM, kèm 5 ví dụ vào và ra.
2. Giao diện và đủ trạng thái.
3. Lưu, xóa nhật ký.
```
