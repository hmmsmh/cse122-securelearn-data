# Việc của Đinh Hải Anh

Phụ trách vai trò Quản trị viên, thiết kế và khung giao diện chung, bảng điều khiển và phân tích, bộ nhận thức bảo mật, phát hành.

Mở agent trong thư mục dự án rồi gõ một câu là đủ. Phần đặc tả bên dưới viết cho agent đọc, bạn không phải làm theo từng dòng.

| Bạn muốn | Gõ |
| --- | --- |
| Làm hết việc của mình | `Tôi là Hải Anh. Làm hết việc của tôi.` |
| Làm một việc | `Làm TASK-01` |
| Nhận xét PR của Huy | `Tôi là Hải Anh. Duyệt PR giúp tôi.` |
| Kiểm tra mình đã hiểu | `Hỏi tôi TASK-01` |

Những câu khác: [Câu lệnh cho agent](README.md). Chưa cài gì thì xem [lần đầu](../huong-dan.md#cai-may).

| Hạn | Việc | Màn hình |
| --- | --- | --- |
| 22:00 ngày 24/12 | [TASK-01](#task-01) Mockup và ba trang hệ thống | 23, 24, 21 |
| 22:00 ngày 26/12 | [TASK-13](#task-13) Ba màn Quản trị viên | 15, 14, 16 |
| 22:00 ngày 27/12 | [TASK-14](#task-14) Giảng viên xem lớp và bộ nhận thức | 09, 13 |
| 22:00 ngày 28/12 | [TASK-08](#task-08) OBS, README và phát hành v1.0 | – |

Khi bảo vệ, Hải Anh phải tự chạy và giảng được trọn [luồng “Quản trị viên phân quyền, giảng viên đọc báo cáo”](../screen-list.md#luong-sv3).

---

<a id="task-01"></a>

## TASK-01 · Mockup và ba trang hệ thống

Gõ cho agent: `Làm TASK-01`

Chốt file Figma cho cả nhóm, rồi dựng ba trang nhỏ: không có quyền, không tìm thấy trang, cài đặt.

| | |
| --- | --- |
| Hạn | 22:00 ngày 24/12/2026 |
| Nhánh | `feature/task-01-mockup-trang-he-thong` |
| Màn hình | [23 Không có quyền](#man-23), [24 Không tìm thấy trang](#man-24), [21 Cài đặt](#man-21) |
| Cần có trước | Không |
| Ai dùng lại | TASK-13 (Hải Anh) |
| Người duyệt PR | Trần Xuân Bách |
| Trello | [thẻ TASK-01](https://trello.com/c/SKD5Mouh) |

### Chốt mockup

Ba trang của [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr/SecureLearn-%C2%B7-CSE122-%C2%B7-Nh%C3%B3m-%C4%90%C3%A1Tan?node-id=76-11) đã đủ những thứ đề đòi trước khi viết mã: sơ đồ, luồng, wireframe, mockup máy tính và điện thoại, thành phần, trạng thái.

- **Tệp:** `design/mockups/`desktop

**Cách làm**

1. Dựng theo ảnh trong design/mockups, là bản xuất từ Figma.
2. Sinh viên sửa khung nào trong Figma thì xuất PNG đè lên đúng tệp ảnh, rồi mới sửa trang theo.
3. Mở link Figma bằng cửa sổ ẩn danh phải xem được mà không cần đăng nhập.

**Commit gợi ý:** `docs: cập nhật mockup 403, 404 và Cài đặt`

**Câu hỏi**

- Vì sao màu đỏ chỉ dùng cho tấn công và nguy hiểm?
- Vì sao hai làn tấn công và phòng thủ nằm cạnh nhau?
- Trên điện thoại, thứ tự khối nào thay đổi?

<a id="man-23"></a>

### Màn 23 · Không có quyền

- **Người dùng:** mọi vai trò. Chặn sai quyền: báo sai vai trò và chỉ đường về đúng chỗ. CRUD: R.
- **Vì sao có màn này:** O1 (hành trình người dùng rõ ràng).
- **Tệp:** `403.html`, `css/pages/403.css`, `js/pages/403.js`
- **Dùng lại:** `js/modules/auth.js` (ROLE_LABEL, HOME, currentUser, signOut), `js/modules/ui.js`
- **Mockup:** [máy tính 23](../../design/mockups/desktop/23-403.png), [điện thoại 23](../../design/mockups/mobile/23-403.png), [wireframe 23](../../design/mockups/wireframe/23-403.png)

**Giao diện**

1. Khung `.auth`, bên phải là hình vạch đỏ bị bức tường trắng chặn lại. Bên trái: số 403 lớn, h1, một câu nói rõ trang dành cho ai và bạn đang là ai, hai nút.
2. Nút chính “Về bảng điều khiển của tôi”, nút phụ “Đổi tài khoản”. Chưa đăng nhập thì nút chính là “Đăng nhập”.

**Dữ liệu**

- Không cần api. Đọc vai trò được phép từ `?can=admin` và người đang đăng nhập từ currentUser().

**Tương tác**

- Chỉ nhận can nằm trong ROLE_LABEL. Giá trị lạ thì hiện câu chung, không in ra màn hình.
- “Đổi tài khoản” gọi signOut() rồi sang trang đăng nhập.
- Câu mẫu: “Trang này dành cho Quản trị viên. Bạn đang đăng nhập với vai trò Sinh viên.”

**Trạng thái phải có**

- Bị từ chối: chính là trang này. Có và chưa đăng nhập là hai cách hiện khác nhau.

**Phải thử được, viết thành `tests/403.spec.mjs`**

- Vai sinh viên mở pages/admin/admin-dashboard.html: về 403 với đúng hai tên vai trò.
- 403.html?can=`<img src=x onerror=alert(1)>`: hiện câu chung, không có gì chạy.
- Nút chính đưa về đúng bảng điều khiển của vai trò đang dùng.
- Mở 403.html khi chưa đăng nhập: có nút Đăng nhập.

**Commit gợi ý:** `feat: trang 403 nói rõ vai trò và đường quay về`, `style: hình mũi tên bị chặn cho trang 403`

**Câu hỏi**

- 401 khác 403 thế nào? Trang này ứng với mã nào?
- Chặn trang bằng JavaScript có bảo vệ được dữ liệu thật không? Vì sao?
- Vì sao phải đối chiếu can với ROLE_LABEL trước khi hiện?

<a id="man-24"></a>

### Màn 24 · Không tìm thấy trang

- **Người dùng:** mọi vai trò. Xử lý sai địa chỉ: báo sai địa chỉ và chỉ đường về. CRUD: R.
- **Vì sao có màn này:** O1 (hành trình người dùng rõ ràng).
- **Tệp:** `404.html`, `css/pages/404.css`, `js/pages/404.js`
- **Dùng lại:** `js/modules/ui.js`
- **Mockup:** [máy tính 24](../../design/mockups/desktop/24-404.png), [điện thoại 24](../../design/mockups/mobile/24-404.png), [wireframe 24](../../design/mockups/wireframe/24-404.png)

**Giao diện**

1. Cùng bố cục với 403: số 404 lớn, h1, câu có kèm địa chỉ vừa gõ bằng chữ mono, nút chính “Về trang chủ”, nút phụ “Quay lại trang trước”.

**Dữ liệu**

- Không cần api. Địa chỉ sai lấy từ location.pathname.

**Tương tác**

- Hiện địa chỉ bằng textContent, cắt còn 60 ký tự nếu quá dài.
- “Quay lại trang trước” gọi history.back(). Không có trang trước (history.length bằng 1) thì ẩn nút.
- Không đụng vào đoạn `<script>` đặt thẻ base ở đầu tệp: GitHub Pages dùng tệp này cho mọi địa chỉ sai, kể cả địa chỉ nằm sâu nhiều cấp.

**Trạng thái phải có**

- Lỗi: chính là trang này.

**Phải thử được, viết thành `tests/404.spec.mjs`**

- Trên máy, mở thẳng 404.html.
- Ngày 28, khi bản mới đã lên trang demo: mở địa chỉ sai /pages/student/abc.html, trang vẫn đủ CSS và hiện đúng địa chỉ.
- Địa chỉ dài 200 ký tự không làm tràn ngang ở 360px.
- Liên kết “Bỏ qua điều hướng” vẫn đưa con trỏ tới nội dung.

**Commit gợi ý:** `feat: trang 404 hiện địa chỉ sai và đường quay về`, `style: trang 404 trên điện thoại`

**Câu hỏi**

- Vì sao trang 404 cần thẻ base còn các trang khác thì không?
- decodeURIComponent có thể ném lỗi khi nào?
- textContent khác innerHTML ở chỗ nào trong trang này?

<a id="man-21"></a>

### Màn 21 · Cài đặt

- **Người dùng:** mọi vai trò. Tùy chỉnh: chế độ tối/sáng, giảm chuyển động, đặt lại dữ liệu demo. CRUD: R/U.
- **Vì sao có màn này:** O5 (dữ liệu qua mock API).
- **Tệp:** `settings.html`, `css/pages/settings.css`, `js/pages/settings.js`. Sửa thêm: `js/theme.js` (thêm phần giảm chuyển động), `js/main.js` (nút đổi sáng tối trên đầu trang)
- **Dùng lại:** `js/api.js` (getSourceName, api.reset), `js/modules/ui.js` (confirmBox, toast)
- **Mockup:** [máy tính 21](../../design/mockups/desktop/21-settings.png), [điện thoại 21](../../design/mockups/mobile/21-settings.png), [wireframe 21](../../design/mockups/wireframe/21-settings.png)

**Giao diện**

1. Ba khối: Giao diện, Chuyển động, Dữ liệu demo.
2. Giao diện: ba ô .choice có hình nhỏ minh họa: Tối, Sáng, Theo máy.
3. Chuyển động: một .switch “Giảm chuyển động”.
4. Dữ liệu demo: tên nguồn dữ liệu đang dùng và nút .btn-danger “Đặt lại dữ liệu”.

**Dữ liệu**

- localStorage khóa securelearn.theme nhận dark, light, system. Khóa securelearn.motion nhận reduce hoặc không có.
- getSourceName() trả về JSON Server hoặc LocalStorage.

**Tương tác**

- Chọn giao diện là áp dụng ngay, không cần nút Lưu. Chọn Theo máy thì đổi theo khi hệ điều hành đổi (sự kiện change của matchMedia).
- js/theme.js đọc cả securelearn.motion và đặt data-motion="reduce" lên thẻ html trước khi trang vẽ. Mô phỏng ở màn 05 dùng thuộc tính này.
- Nút sáng tối trên đầu trang và lựa chọn ở đây phải luôn khớp nhau.
- Đặt lại dữ liệu: hỏi bằng confirmBox(), gọi api.reset(), báo toast rồi tải lại. Nếu nguồn là JSON Server thì khóa nút và hướng dẫn tắt rồi chạy lại npm start.

**Trạng thái phải có**

- Thành công: toast. Lỗi: không ghi được localStorage (chế độ riêng tư) thì báo rõ.

**Phải thử được, viết thành `tests/settings.spec.mjs`**

- Chọn Sáng, sang trang khác, tải lại: vẫn sáng và không nháy nền tối.
- Chọn Theo máy rồi đổi chế độ của hệ điều hành: trang đổi theo.
- Bật Giảm chuyển động: gõ document.documentElement.dataset.motion trong Console ra reduce, sang trang khác vẫn vậy.
- Mở bằng npm start: nút đặt lại bị khóa và có hướng dẫn. Mở bằng Live Server: đổi tên một tài khoản, đặt lại dữ liệu thì tên trở về như cũ.

**Commit gợi ý:** `feat: chọn giao diện tối, sáng, theo máy`, `feat: giảm chuyển động áp dụng cho mọi trang`, `feat: đặt lại dữ liệu demo có hỏi lại`

**Câu hỏi**

- Vì sao theme.js là script thường đặt trong `<head>` mà không phải module?
- prefers-reduced-motion giúp ai? Vì sao vẫn cần công tắc riêng?
- Biến CSS giúp đổi giao diện mà không viết lại từng thành phần như thế nào?

---

<a id="task-13"></a>

## TASK-13 · Ba màn Quản trị viên

Gõ cho agent: `Làm TASK-13`

Duyệt tài khoản, bảng điều khiển quản trị, cấu hình và phân quyền. Có hai ngày.

| | |
| --- | --- |
| Hạn | 22:00 ngày 26/12/2026 |
| Nhánh | `feature/task-13-quan-tri` |
| Màn hình | [15 Quản lý người dùng](#man-15), [14 Bảng điều khiển Admin](#man-14), [16 Cấu hình tình huống](#man-16) |
| Cần có trước | Không phải chờ. `js/pages/403.js` do TASK-01 (Hải Anh) viết, chưa có thì bản tạm vẫn chạy được |
| Ai dùng lại | TASK-14 (Hải Anh) |
| Người duyệt PR | Trần Xuân Bách |
| Trello | [thẻ TASK-13](https://trello.com/c/qG0pjAfS) |

<a id="man-15"></a>

### Màn 15 · Quản lý người dùng

- **Người dùng:** Quản trị viên. Quản lý tài khoản: quản lý tài khoản SV/GV, duyệt đăng ký, phân quyền. CRUD: C/R/U/D.
- **Vì sao có màn này:** P4 (giảng viên khó giao và chấm nhất quán) → O3 (CRUD và trạng thái nghiệp vụ).
- **Tệp:** `pages/admin/admin-user-management.html`, `css/pages/admin-user-management.css`, `js/pages/admin-user-management.js`. Sửa thêm: `js/modules/account-review.js` (đang là bản tạm, màn 14 dùng lại)
- **Dùng lại:** `js/modules/validate.js`, `js/modules/auth.js` (hashPassword, ROLE_LABEL, currentUser)
- **Mockup:** [máy tính 15](../../design/mockups/desktop/15-admin-user-management.png), [máy tính 15b](../../design/mockups/desktop/15b-admin-user-management-tu-choi-dang-ky.png), [điện thoại 15](../../design/mockups/mobile/15-admin-user-management.png), [wireframe 15](../../design/mockups/wireframe/15-admin-user-management.png)

**Giao diện**

1. Thanh .toolbar: ô tìm theo tên hoặc email; select Vai trò, Trạng thái, Sắp xếp. Nút chính “Thêm tài khoản” ở đầu trang.
2. Dòng “12 tài khoản, 2 đang chờ duyệt”.
3. Bảng: Họ tên kèm email, Vai trò, Lớp, Trạng thái, Thao tác. Nút theo trạng thái: chờ duyệt có Duyệt (.btn-safe) và Từ chối (.btn-danger); đang hoạt động có Sửa và Vô hiệu hóa; bị từ chối hoặc vô hiệu hóa có Khôi phục. Dòng của chính mình ghi “Tài khoản của bạn”, không có nút.
4. Hộp thoại từ chối (ảnh 15b) có ô lý do. Hộp thoại thêm và sửa: họ tên, email, vai trò, lớp.

**Dữ liệu**

- api.list('users', { where: { role, status }, search, searchIn: ['name', 'email'], sort }).
- js/modules/account-review.js có approveUser(user) và rejectUser(user, reason): đổi trạng thái rồi tạo thông báo cho người đó. Từ chối thì lưu thêm rejectReason, trang đăng nhập sẽ hiện lý do này.
- Thêm tài khoản: api.create('users', { name, email, role, className, status: 'active', ...(await hashPassword(matKhauTam)) }). Mật khẩu tạm do trang tạo ngẫu nhiên, hiện một lần để chép.
- Vô hiệu hóa: api.setStatus('users', id, 'disabled'). Khôi phục: 'active'.

**Tương tác**

- Tìm “an” hoặc “chau” không dấu vẫn ra. Bộ lọc và ô tìm dùng cùng lúc được.
- Lý do từ chối tối thiểu 10 ký tự.
- Email đúng định dạng và không trùng tài khoản khác. Vai trò Sinh viên thì bắt buộc có lớp.
- Đổi vai trò phải hỏi lại, nói rõ người đó sẽ mất quyền gì.
- Không cho tự vô hiệu hóa hoặc tự đổi vai trò của mình.
- `?status=pending` mở sẵn bộ lọc Đang chờ (bảng điều khiển dẫn tới đây).

**Trạng thái phải có**

- Tải, lỗi. Rỗng khi lọc không ra: nút “Xóa bộ lọc”.
- Đang chờ, Đang hoạt động, Bị từ chối, Vô hiệu hóa. Thành công: toast và dòng đổi tại chỗ.

**Phải thử được, viết thành `tests/admin-user-management.spec.mjs`**

- Lúc đầu có 12 tài khoản, 2 đang chờ duyệt. Gõ “chau” ra một dòng.
- Duyệt Đặng Thảo Vy, đăng nhập vy@securelearn.test được.
- Từ chối Bùi Thành Đạt với lý do, đăng nhập dat@securelearn.test thấy đúng lý do đó.
- Dòng của Lê Minh Quân không có nút Vô hiệu hóa.
- Ở 360px bảng thành thẻ, nút xuống dòng, không tràn.

**Commit gợi ý:** `feat: danh sách người dùng có tìm kiếm, lọc, sắp xếp`, `feat: duyệt và từ chối đăng ký kèm lý do`, `feat: thêm, sửa, vô hiệu hóa, khôi phục tài khoản`, `style: bảng người dùng thành thẻ trên điện thoại`

**Câu hỏi**

- Vì sao vô hiệu hóa thay vì xóa tài khoản? Bài nộp cũ sẽ ra sao nếu xóa?
- Vì sao không cho quản trị viên tự khóa mình?
- Mật khẩu tạm nên gửi thế nào trong hệ thống thật?
- Vì sao tách approveUser() ra một tệp riêng?

<a id="man-14"></a>

### Màn 14 · Bảng điều khiển Admin

- **Người dùng:** Quản trị viên. Quản trị hệ thống: theo dõi tài khoản, tình huống, việc chờ duyệt. CRUD: R.
- **Vì sao có màn này:** P4 (giảng viên khó giao và chấm nhất quán) → O1 (hành trình người dùng rõ ràng).
- **Tệp:** `pages/admin/admin-dashboard.html`, `css/pages/admin-dashboard.css`, `js/pages/admin-dashboard.js`. Sửa thêm: `js/modules/charts.js` (đang là bản tạm, màn 09, 13 dùng lại)
- **Dùng lại:** `js/modules/account-review.js`, `js/modules/ui.js`
- **Mockup:** [máy tính 14](../../design/mockups/desktop/14-admin-dashboard.png), [điện thoại 14](../../design/mockups/mobile/14-admin-dashboard.png), [wireframe 14](../../design/mockups/wireframe/14-admin-dashboard.png)

**Giao diện**

1. “Đang chờ bạn duyệt”: tài khoản chờ duyệt có nút Từ chối, Duyệt ngay tại chỗ; góp ý chờ duyệt có liên kết “Xem góp ý”. Số việc nằm cạnh tiêu đề.
2. Hai biểu đồ thanh ngang: “Tài khoản theo trạng thái” và “Nội dung đang mở” (số mục mở trên tổng số).
3. Bảng “Tài khoản mới”: 4 tài khoản đăng ký gần nhất, liên kết “Mở quản lý người dùng”.

**Dữ liệu**

- Promise.all: users, topicFeedbacks (pending), attackScenarios, awarenessQuestions, lessons, cryptoLabs.
- Duyệt, từ chối: dùng approveUser() và rejectUser() trong account-review.js.

**Tương tác**

- renderBars(container, rows, { caption, unit, max }) trong js/modules/charts.js: mỗi hàng gồm nhãn, số ở cuối hàng và một thanh ngang mảnh bên dưới (kiểu dáng ở mục 10 của css/style.css). Độ dài thanh là phần trăm của max, đặt qua biến --value. Màu theo tone, không có tone thì màu trung tính. row.note hiện cạnh nhãn.
- Biểu đồ là `<figure>` có `<figcaption>`; dữ liệu nằm trong một danh sách hoặc bảng thật để trình đọc màn hình đọc được. Giá trị 0 vẫn hiện số 0.
- Duyệt xong thì dòng đó biến mất, số việc và biểu đồ vẽ lại.
- “Xem góp ý” dẫn tới admin-scenario-config.html?tab=feedback.

**Trạng thái phải có**

- Tải, lỗi. Rỗng: “Không còn việc nào chờ duyệt”. Đang chờ: các dòng trong khối đầu.

**Phải thử được, viết thành `tests/admin-dashboard.spec.mjs`**

- Lúc đầu có 4 việc chờ: 2 tài khoản, 2 góp ý.
- Tài khoản: 8 đang hoạt động, 2 đang chờ, 1 vô hiệu hóa, 1 bị từ chối.
- Nội dung mở: mô phỏng 4/6, câu hỏi 13/15, bài giảng 9/11, phòng thí nghiệm 6/7.
- Duyệt một tài khoản: số việc còn 3, thanh Đang hoạt động thành 9.
- Xem ở chế độ sáng: chữ và thanh vẫn rõ.

**Commit gợi ý:** `feat: biểu đồ thanh dùng chung`, `feat: bảng điều khiển quản trị với việc chờ duyệt`, `style: bảng điều khiển quản trị trên điện thoại`

**Câu hỏi**

- Vì sao dùng thanh ngang mà không dùng biểu đồ tròn?
- max của biểu đồ lấy từ đâu? Nếu mỗi thanh tự lấy max riêng thì sai chỗ nào?
- Người không phân biệt được đỏ và xanh đọc biểu đồ này bằng cách nào?

<a id="man-16"></a>

### Màn 16 · Cấu hình tình huống

- **Người dùng:** Quản trị viên. Cấu hình hệ thống: cấu hình bộ tình huống mẫu, chương trình học, quyền truy cập, duyệt góp ý. CRUD: C/R/U.
- **Vì sao có màn này:** P1 (khó hình dung diễn biến một cuộc tấn công); P4 (giảng viên khó giao và chấm nhất quán) → O3 (CRUD và trạng thái nghiệp vụ).
- **Tệp:** `pages/admin/admin-scenario-config.html`, `css/pages/admin-scenario-config.css`, `js/pages/admin-scenario-config.js`. Sửa thêm: `js/main.js` (hàm guard), `js/pages/403.js` (thêm ?feature=)
- **Dùng lại:** `js/modules/validate.js`, `js/modules/auth.js`, `403.html`
- **Mockup:** [máy tính 16](../../design/mockups/desktop/16-admin-scenario-config.png), [máy tính 16b](../../design/mockups/desktop/16b-admin-scenario-config-quyen-truy-cap.png), [điện thoại 16](../../design/mockups/mobile/16-admin-scenario-config.png), [wireframe 16](../../design/mockups/wireframe/16-admin-scenario-config.png)

**Giao diện**

1. Bốn tab: Tình huống mẫu, Chương trình học, Quyền truy cập, Góp ý của khách.
2. Tình huống mẫu: ô tìm, lọc loại và trạng thái; bảng có .switch “Cho khách xem” và nút Mở, Vô hiệu hóa, Khôi phục.
3. Chương trình học: thông tin khóa học (tên, mô tả, giảng viên, Đóng hoặc Mở khóa), danh sách chương có Sửa, Lưu trữ, Khôi phục, đưa lên, đưa xuống, và nút “Thêm chương”.
4. Quyền truy cập (ảnh 16b): bảng 7 tính năng và 4 vai trò, mỗi ô một ô tích; cột Quản trị viên luôn bật và bị khóa; dòng “Có 1 thay đổi chưa lưu”; nút Lưu quyền và Hoàn tác.
5. Góp ý của khách: chip trạng thái, mỗi góp ý có nút Duyệt, Từ chối và ô trả lời.

**Dữ liệu**

- Thực thể: attackScenarios, courses, chapters, rolePermissions, topicFeedbacks.
- Quyền: chỉ gửi api.update('rolePermissions', id, …) cho dòng có thay đổi.
- Góp ý: api.update('topicFeedbacks', id, { status, reply }).
- Chương: { courseId: 1, order, title, summary, module, status }. module là crypto, attack hoặc awareness.

**Tương tác**

- Tình huống chưa đủ 3 bước thì không cho Mở, nói rõ lý do.
- Từ chối góp ý phải có câu trả lời tối thiểu 10 ký tự.
- Tên chương 3 đến 60 ký tự, tóm tắt tối đa 160. Đổi thứ tự thì cập nhật order của hai chương.
- Đổi tab khi quyền chưa lưu thì hỏi lại.
- `?tab=samples`, program, access, feedback mở đúng tab.
- Nối bảng quyền vào guard() trong js/main.js. Xét data-role trước như cũ: sai vai trò thì về 403.html?can=…, bật quyền lên cũng không vào được. Đúng vai trò mà trang có data-feature thì tra tiếp rolePermissions (chưa đăng nhập là visitor). Quyền đang tắt: chưa đăng nhập thì sang login.html?next=…, đã đăng nhập thì sang 403.html?feature=grading. Trong lúc chờ đọc quyền, đặt hidden cho `<main>` để nội dung không loé lên.

**Trạng thái phải có**

- Tải, rỗng, lỗi cho từng tab. Đang chờ, Đã duyệt, Bị từ chối (góp ý); Đang mở, Bản nháp, Vô hiệu hóa (tình huống); Đã đóng (khóa); Đã lưu trữ (chương).
- Thành công: toast.

**Phải thử được, viết thành `tests/admin-scenario-config.spec.mjs`**

- Tắt “Chấm bài và nhận xét” của Giảng viên rồi lưu; vai giảng viên mở Chấm bài thì về 403 nêu đúng tên quyền. Bật lại thì vào được.
- Tắt “Góp ý chủ đề” của Khách: khách mở trang góp ý thì bị mời đăng nhập.
- Bật “Cho khách xem” cho tình huống XSS: trang Mô phỏng mẫu có thêm tab.
- Từ chối một góp ý kèm trả lời: trang góp ý của khách hiện đúng câu trả lời.
- Lưu trữ chương 1: trang chủ và bảng điều khiển sinh viên không còn chương đó.
- Bấm Hoàn tác: các ô trở về như đã lưu.

**Commit gợi ý:** `feat: cấu hình tình huống mẫu cho khách`, `feat: quản lý chương trình học`, `feat: bảng quyền truy cập và chặn trang theo quyền`, `feat: duyệt và trả lời góp ý của khách`

**Câu hỏi**

- Vì sao quyền của Quản trị viên phải luôn bật?
- Bảng quyền đang được kiểm tra ở trình duyệt. Người dùng vượt qua bằng cách nào? Hệ thống thật kiểm tra ở đâu?
- Vì sao chỉ gửi những dòng có thay đổi?
- guard() giờ là hàm async. Điều gì xảy ra nếu quên await?

---

<a id="task-14"></a>

## TASK-14 · Giảng viên xem lớp và bộ nhận thức

Gõ cho agent: `Làm TASK-14`

Hai màn số liệu của giảng viên và 5 tình huống nhận thức mới.

| | |
| --- | --- |
| Hạn | 22:00 ngày 27/12/2026 |
| Nhánh | `feature/task-14-xem-lop-nhan-thuc` |
| Màn hình | [09 Bảng điều khiển giảng viên](#man-09), [13 Phân tích lớp](#man-13) |
| Cần có trước | Không phải chờ. `js/modules/charts.js` do TASK-13 (Hải Anh) viết, chưa có thì bản tạm vẫn chạy được |
| Người duyệt PR | Trần Xuân Bách |
| Trello | [thẻ TASK-14](https://trello.com/c/YPzrymJi) |

<a id="man-09"></a>

### Màn 09 · Bảng điều khiển giảng viên

- **Người dùng:** Giảng viên. Nắm tình hình lớp: tổng quan lớp, chương, mức hoàn thành bài nhận thức. CRUD: R.
- **Vì sao có màn này:** P4 (giảng viên khó giao và chấm nhất quán) → O1 (hành trình người dùng rõ ràng); O3 (CRUD và trạng thái nghiệp vụ).
- **Tệp:** `pages/teacher/teacher-dashboard.html`, `css/pages/teacher-dashboard.css`, `js/pages/teacher-dashboard.js`
- **Dùng lại:** `js/modules/charts.js`, `js/modules/auth.js`, `js/modules/ui.js`
- **Mockup:** [máy tính 09](../../design/mockups/desktop/09-teacher-dashboard.png), [điện thoại 09](../../design/mockups/mobile/09-teacher-dashboard.png), [wireframe 09](../../design/mockups/wireframe/09-teacher-dashboard.png)

**Giao diện**

1. Bốn ô .stat: Bài chờ chấm, Sinh viên đang học, Điểm trung bình, Mô phỏng đang mở, mỗi ô có một dòng giải thích.
2. “Chờ bạn chấm”: tối đa 5 bài, mỗi dòng có tên, chương, giờ nộp, điểm tự động, nút Chấm. Nút chính “Chấm bài đầu tiên”.
3. “Đã nộp theo chương”: biểu đồ thanh ngang, số bài trên số sinh viên đang học.
4. “Sinh viên cần hỗ trợ”: bảng Sinh viên, Vì sao, Bài gần nhất, Việc nên làm.
5. Ô chọn lớp ở góc trên phải.

**Dữ liệu**

- Promise.all: users (role student), submissions, chapters, attackScenarios, awarenessQuestions.
- Chỉ tính sinh viên active của lớp đang chọn. Bài cancelled không tính là đã nộp.
- Nhắc: api.create('notifications', { userId, title: 'Giảng viên nhắc bạn học lại chương 4', body, link: 'pages/student/student-security-awareness.html', read: false }).

**Tương tác**

- Hàm needsHelp(student) trả về lý do hoặc null: bài gần nhất Chưa đạt; đã hủy bài mà chưa nộp lại; chưa nộp bài nào.
- Điểm trung bình lấy các bài đã chấm, làm tròn một chữ số, viết dấu phẩy.
- Nút Nhắc chuyển thành “Đã nhắc” và bị khóa sau khi gửi.
- Nút Chấm dẫn tới teacher-grading.html?submission=6.
- Mỗi ô .stat là một liên kết nếu có trang chi tiết.

**Trạng thái phải có**

- Tải, lỗi. Rỗng: lớp chưa có sinh viên hoặc không còn bài chờ. Đang chờ: danh sách bài chờ chấm.

**Phải thử được, viết thành `tests/teacher-dashboard.spec.mjs`**

- Lúc đầu: 3 bài chờ, 5 sinh viên đang học, trung bình 6,7 trên 5 bài, 4 mô phỏng mở.
- Đã nộp theo chương: 1/5, 2/5, 1/5, 4/5.
- Ba sinh viên cần hỗ trợ: Lê Gia Khánh, Đỗ Minh Thư, Hoàng Nhật Nam.
- Nhắc Hoàng Nhật Nam, đăng nhập nam@securelearn.test thấy thông báo.
- Chấm xong một bài rồi quay lại: số bài chờ giảm.

**Commit gợi ý:** `feat: bảng điều khiển giảng viên với số liệu lớp`, `feat: tìm và nhắc sinh viên cần hỗ trợ`, `style: bảng điều khiển giảng viên trên điện thoại`

**Câu hỏi**

- reduce() tính trung bình thế nào? Lớp chưa có bài nào thì chia cho 0 ra gì?
- Vì sao bài đã hủy không tính vào mức hoàn thành?
- Vì sao đưa số bài chờ chấm lên đầu trang?

<a id="man-13"></a>

### Màn 13 · Phân tích lớp

- **Người dùng:** Giảng viên. Phân tích lớp: xem báo cáo năng lực bảo mật theo chương / tình huống. CRUD: R.
- **Vì sao có màn này:** P4 (giảng viên khó giao và chấm nhất quán) → O3 (CRUD và trạng thái nghiệp vụ).
- **Tệp:** `pages/teacher/teacher-class-analysis.html`, `css/pages/teacher-class-analysis.css`, `js/pages/teacher-class-analysis.js`
- **Dùng lại:** `js/modules/charts.js`, `js/modules/ui.js`
- **Mockup:** [máy tính 13](../../design/mockups/desktop/13-teacher-class-analysis.png), [điện thoại 13](../../design/mockups/mobile/13-teacher-class-analysis.png), [wireframe 13](../../design/mockups/wireframe/13-teacher-class-analysis.png)

**Giao diện**

1. Thanh lọc: Lớp, Chương, Thời gian (Từ đầu khóa, 7 ngày, 3 ngày).
2. Hai biểu đồ cạnh nhau: “Điểm trung bình theo chương” (thang 10) và “Dấu hiệu hay bị bỏ sót”.
3. Bảng “Tình huống sai nhiều nhất”: Tình huống, Đáp án đúng, Số bài sai, nút “Mở câu hỏi”.
4. Bảng “Từng sinh viên”: hàng là sinh viên, cột là chương. Dưới 5 nền đỏ, từ 8 nền xanh, dấu * là điểm tự động chưa chấm. Có chú thích ngay trên bảng.

**Dữ liệu**

- Promise.all: submissions (bỏ cancelled), users, chapters, awarenessQuestions.
- Điểm trung bình theo chương lấy autoScore.
- Dấu hiệu bỏ sót: với mỗi câu trả lời sai, cộng 1 cho từng signals.at của câu hỏi đó. Nhãn: body là Nội dung thúc giục, link là Địa chỉ liên kết, sender là Địa chỉ người gửi, subject là Tiêu đề thư.
- Tình huống sai nhiều nhất: xếp theo tỉ lệ sai rồi tới số bài sai, lấy 5.

**Tương tác**

- Viết mỗi phép tính thành một hàm nhận mảng và trả về mảng, không đụng tới DOM: averageByChapter, missedSignals, hardestQuestions, scoreGrid.
- Đổi bộ lọc thì tính lại cả bốn khối, không gọi lại api.
- “Mở câu hỏi” dẫn tới teacher-exercise-build.html?question=9.
- Bảng rộng nằm trong .table-wrap để chỉ bảng cuộn ngang, không phải cả trang.

**Trạng thái phải có**

- Tải, lỗi. Rỗng khi bộ lọc không có bài nào: nêu rõ đang lọc gì và nút “Xóa bộ lọc”.

**Phải thử được, viết thành `tests/teacher-class-analysis.spec.mjs`**

- Trung bình theo chương: 5; 8,4; 5; 7,5.
- Dấu hiệu bỏ sót: nội dung 10, liên kết 5, người gửi 4, tiêu đề 1.
- Ô của Nguyễn An ở Xác thực là 10 *, Lê Gia Khánh ở Nhận thức là 3 nền đỏ.
- Chọn chương 4: các khối chỉ còn dữ liệu chương 4.
- Tổng số bài bằng tổng số bài chưa hủy trong db.json là 8.

**Commit gợi ý:** `feat: tính điểm theo chương và dấu hiệu hay bị bỏ sót`, `feat: bảng từng sinh viên theo chương`, `style: phân tích lớp trên điện thoại`

**Câu hỏi**

- Vì sao tách phép tính khỏi phần vẽ? Kiểm tra lại số bằng tay ra sao?
- Vì sao bảng màu vẫn phải in số và chú thích?
- Lấy trung bình của trung bình có đúng không? Cho ví dụ từ dữ liệu này.
- Báo cáo này giúp giảng viên quyết định điều gì?

### Năm tình huống nhận thức

Thêm 5 tình huống vào mảng `awarenessQuestions`. Đề giao SV3 thiết kế bộ nhận thức bảo mật.

- **Tệp:** `db.json`
- **Đọc trước:** `db.json` (awarenessQuestions), `js/modules/awareness.js` (chú thích đầu tệp)

**Cách làm**

1. Sinh viên có kể chuyện thật trong câu lệnh thì dùng chuyện đó. Không kể thì tự soạn từ những kiểu lừa đảo đang phổ biến ở Việt Nam, và ghi trong khai báo AI là tình huống do AI soạn.
2. Đủ ba đáp án An toàn, Nghi ngờ, Nguy hiểm và ít nhất 3 kênh khác nhau (email, tin nhắn, mã QR, cuộc gọi…). Không trùng ý với 15 câu đang có.
3. Mỗi bản ghi đủ: id (16 đến 20), chapterId, channel, level, scenario, sender, senderAddress, subject, body, attachment, linkText, linkUrl, answer, explanation, signals, action, status là published, createdBy là 2.
4. Tên người là tên giả, tên miền đuôi .example, số điện thoại không có thật, không nêu tên tổ chức thật.
5. Chỉ thêm bản ghi mới, không đụng các bản ghi cũ. Bài thử nào đang đếm 15 câu thì sửa theo số mới.

**Phải thử được**

- Vai Sinh viên thấy đủ 5 tình huống mới, số ghim nằm đúng chỗ.
- Các con số đếm câu hỏi ở màn 06, 11, 14 tăng theo.
- `npm run check` báo Ổn.

**Commit gợi ý:** `feat: thêm 5 tình huống nhận thức bảo mật`

**Câu hỏi**

- Vì sao cần cả tình huống An toàn?
- Một lời giải thích tốt gồm những phần nào?
- signals.at có mấy giá trị, mỗi giá trị ghim vào đâu?

---

<a id="task-08"></a>

## TASK-08 · OBS, README và phát hành v1.0

Gõ cho agent: `Làm TASK-08`

Gom link PR vào bảng chuỗi nghiệm thu, soát README, đưa dev lên main, tạo bản phát hành v1.0.

| | |
| --- | --- |
| Hạn | 22:00 ngày 28/12/2026 |
| Nhánh | `feature/task-08-obs-readme` |
| Màn hình | Không có |
| Cần có trước | TASK-07 (Huy) |
| Người duyệt PR | Trần Xuân Bách |
| Trello | [thẻ TASK-08](https://trello.com/c/RvavzKPb) |

### Gom minh chứng, README, phát hành

Soát lần cuối rồi phát hành v1.0.

- **Tệp:** `README.md`, `docs/screen-list.md`

**Cách làm**

1. Điền cột PR của bảng chuỗi nghiệm thu trong docs/screen-list.md, link lấy từ `npm run progress`. Ba cột Commit, Video, Làm lại được điền sau lượt quay ngày 29.
2. Tải dự án về một thư mục tạm, làm đúng từng lệnh trong README như người mới. Sai chỗ nào sửa README chỗ đó.
3. README: thay ảnh mockup đầu trang bằng ảnh thật trong docs/screens, bỏ câu nào không còn đúng.
4. docs/ai-usage-report.md: liệt kê dòng nào còn trống và người phải trả lời. Không tự điền hai cột tự khai.
5. `npm run submit`, rồi làm mục [Phát hành v1.0](README.md#phát-hành-v10).

**Phải thử được**

- Mọi lệnh trong README chạy được trên bản tải mới.
- Mọi liên kết trong README và docs mở được.
- Trang demo có bản mới, đi được một luồng.

**Commit gợi ý:** `docs: cập nhật README và bảng chuỗi nghiệm thu`

**Câu hỏi**

- Vì sao cần nhánh dev, không merge thẳng vào main?
- Thẻ v1.0 có tác dụng gì khi bảo vệ?
- Trang demo cập nhật khi nào, từ nhánh nào?

---

<a id="lam-lai"></a>

## Bài làm lại

Dùng cho `Hỏi tôi TASK-xx` và `Luyện bảo vệ màn xx`. Mỗi bài 10 phút, sinh viên tự gõ.

**Màn 23 · Không có quyền**

1. Thêm đếm ngược 10 giây rồi tự về bảng điều khiển, có nút Dừng.
2. Hiện danh sách trang mà vai trò hiện tại được vào.
3. Đổi hình minh họa thành xếp dọc trên điện thoại.

**Màn 24 · Không tìm thấy trang**

1. Thêm ô tìm trang theo tên.
2. Gợi ý trang có tên gần giống địa chỉ vừa gõ.
3. Thêm nút “Báo liên kết hỏng” dẫn tới trang góp ý.

**Màn 21 · Cài đặt**

1. Thêm lựa chọn “Tương phản cao”.
2. Thêm nút “Tải dữ liệu demo về máy” dạng JSON.
3. Đổi ba ô chọn thành một select khi màn hình hẹp.

**Màn 15 · Quản lý người dùng**

1. Đổi bảng thành lưới thẻ người dùng ở mọi kích thước.
2. Thêm cột “Đăng ký lúc” và sắp xếp theo cột đó.
3. Thêm ô “Mã sinh viên” có kiểm tra 8 chữ số.
4. Thêm chọn nhiều dòng để duyệt một lượt.

**Màn 14 · Bảng điều khiển Admin**

1. Đổi biểu đồ tài khoản sang nhóm theo vai trò.
2. Thêm bộ lọc loại việc: tài khoản, góp ý.
3. Đổi bảng “Tài khoản mới” thành thẻ.
4. Xử lý khi không còn việc chờ.

**Màn 16 · Cấu hình tình huống**

1. Ẩn mục điều hướng mà vai trò không được dùng.
2. Đổi bảng quyền thành thẻ theo vai trò trên điện thoại.
3. Thêm bộ lọc góp ý theo loại tấn công.
4. Thêm ô “Hạn học” cho chương có kiểm tra ngày.

**Màn 09 · Bảng điều khiển giảng viên**

1. Đổi bảng “Sinh viên cần hỗ trợ” thành thẻ.
2. Thêm lọc bài chờ chấm theo chương.
3. Thêm nút nhắc cả lớp có hỏi lại.
4. Xử lý khi lớp chưa có sinh viên.

**Màn 13 · Phân tích lớp**

1. Đổi bảng từng sinh viên thành thẻ trên điện thoại.
2. Thêm bộ lọc theo kênh: email, tin nhắn, mã QR.
3. Thêm cột “Trung bình” cho mỗi sinh viên.
4. Xử lý khi chưa có bài nộp nào.

---

<a id="task-06"></a>

## TASK-06 · Tùy chọn: AI-3 Gợi ý biện pháp phòng thủ

Gõ cho agent: `Làm TASK-06, AI-3`. Chỉ làm khi mọi việc ở trên đã xong. Nhánh `feature/task-06-ai-3`, là một khối nhỏ trong màn `student-attack-sim`.

Đây là AI mô phỏng: JavaScript chạy theo quy tắc, dữ liệu từ JSON. Không gọi LLM thật, không cần khóa API. Trên giao diện ghi rõ “Bản mô phỏng, trả lời theo quy tắc có sẵn”.

- **Tệp:** `js/modules/ai-defense.js` (mới), `assets/data/ai-3.json` (mới, nếu cần bảng luật), ba tệp của màn `student-attack-sim`
- **Nhập:** Loại tấn công đang xem và hoàn cảnh hệ thống: có đăng nhập, có cơ sở dữ liệu, có bình luận, có nhân viên dùng email.
- **Xử lý:** Bảng luật trong JSON: mỗi loại tấn công có các biện pháp kèm điều kiện áp dụng và mức ưu tiên (vá lỗi, xác thực hai lớp, tường lửa, giới hạn tốc độ). Lọc theo hoàn cảnh rồi xếp hạng.
- **Luồng bắt buộc:** Nhập → Kiểm tra → Đang xử lý (giả lập 800ms) → Kết quả → Giải thích → Chấp nhận, Sửa hoặc Từ chối → Lưu
- **Khi không chắc:** Không chọn hoàn cảnh nào là không đủ dữ liệu. Hai biện pháp có điểm sát nhau thì nói rõ là không chắc nên làm cái nào trước.
- **Lỗi:** `?state=error` hiện lỗi và cho thử lại. Người dùng luôn có đủ: Chỉnh sửa, Thử lại, Bỏ qua, Báo cáo, Dùng thủ công
- **Lưu:** `api.create('aiTutorLogs', { userId, feature, input, output, decision })`, decision là accepted, edited, rejected hoặc reported. Người dùng xóa được nhật ký của mình bằng `api.remove('aiTutorLogs', id)`.
- **Thứ tự nên làm:** hàm xử lý thuần không đụng DOM, kèm 5 ví dụ vào và ra; giao diện và đủ trạng thái; lưu, xóa nhật ký
