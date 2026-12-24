# Đinh Hải Anh: 4 việc, từng bước

Phụ trách vai trò Quản trị viên, thiết kế và khung giao diện chung, bảng điều khiển và phân tích, bộ nhận thức bảo mật, phát hành.

Lần đầu thì [cài máy](../huong-dan.md#cai-may) trước. Sau đó chỉ cần tệp này: làm từ trên xuống, xong việc trên mới sang việc dưới. Lệnh nằm trong khung xám, bấm nút chép ở góc phải rồi dán vào terminal, mỗi lần một lệnh. Prompt được gập lại, bấm vào tên để mở. AI của bạn không đọc được thư mục dự án thì xem [cách đưa tệp cho AI](README.md#dua-ngu-canh).

| Ngày | Việc | Hạn | Màn hình |
| --- | --- | --- | --- |
| 24/12 | [TASK-01](#task-01) Mockup và ba trang hệ thống | 22:00 ngày 24 | 23, 24, 21 |
| 25 và 26/12 | [TASK-13](#task-13) Ba màn Quản trị viên | 22:00 ngày 26 | 15, 14, 16 |
| 27/12 | [TASK-14](#task-14) Giảng viên xem lớp và bộ nhận thức | 22:00 ngày 27 | 09, 13 |
| 28/12 | [TASK-08](#task-08) OBS, README và phát hành v1.0 | 22:00 ngày 28 | – |

**PR bạn phải duyệt** ([cách duyệt](../huong-dan.md#duyet-pr), khoảng 15 phút một PR):

| Hạn duyệt | PR của Huy | Màn hình |
| --- | --- | --- |
| 21:00 ngày 24/12 | [TASK-05](SV2-vu-gia-huy.md#task-05) Mock API và trang Thông báo | 22 |
| 21:00 ngày 25/12 | [TASK-10](SV2-vu-gia-huy.md#task-10) Tiến độ sinh viên và phòng thí nghiệm mã hóa | 04, 07 |
| 21:00 ngày 26/12 | [TASK-11](SV2-vu-gia-huy.md#task-11) Soạn tình huống và bài tập | 10, 11 |
| 21:00 ngày 27/12 | [TASK-12](SV2-vu-gia-huy.md#task-12) Chấm bài, quên mật khẩu, hồ sơ | 12, 19, 20 |
| 18:00 ngày 28/12 | [TASK-07](SV2-vu-gia-huy.md#task-07) Kiểm thử đa trình duyệt | – |

**Luồng đầu-cuối phải tự giảng được:** Quản trị viên phân quyền, giảng viên đọc báo cáo. Các bước ở [bảng kiểm kê](../screen-list.md#luong-sv3).

---

<a id="task-01"></a>

## TASK-01 · Mockup và ba trang hệ thống

Chốt file Figma cho cả nhóm, rồi dựng ba trang nhỏ: không có quyền, không tìm thấy trang, cài đặt.

| | |
| --- | --- |
| Hạn | **22:00 ngày 24/12/2026**, mở PR trước 20:00 |
| Màn hình | [23 Không có quyền](#man-23), [24 Không tìm thấy trang](#man-24), [21 Cài đặt](#man-21) |
| Cần có trước | Không |
| Ai đang chờ | chính bạn ở TASK-13 |
| Người duyệt PR | Trần Xuân Bách |

### Bước 1 · Mở việc

Trên Trello kéo [thẻ TASK-01](https://trello.com/c/SKD5Mouh) sang **ĐANG LÀM**. Tắt `npm start` nếu đang chạy (Ctrl+C), rồi gõ từng lệnh:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c feature/task-01-mockup-trang-he-thong
```

```bash
npm start
```

Từ đây dùng một cửa sổ terminal khác để gõ lệnh, cửa sổ này để `npm start` chạy.

### Bước 2 · Chốt mockup

Bản Figma hiện tại là bản nháp do AI dựng. Nhóm phải hiểu, sửa và trả lời được câu “vì sao thiết kế như vậy”.

1. **Xem hết ba trang.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr). Trang 1: sơ đồ, luồng, bảng kiểm kê, 24 wireframe. Trang 2: 24 mockup máy tính và điện thoại. Trang 3: thành phần, trạng thái tải, rỗng, lỗi. Đây đúng là những thứ mục 19 của đề đòi có trước khi viết mã.

2. **Nhờ AI hỏi để bạn tự chốt.**

   <details>
   <summary>Prompt rà thiết kế</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-01, rà thiết kế. Chưa viết code.

   ĐỌC TRƯỚC
   - docs/screen-list.md, ảnh trong design/mockups/ban-ve, css/style.css

   CÁCH LÀM
   1. Tóm tắt cho tôi: sơ đồ trang, ba luồng người dùng, bảng màu và ý nghĩa từng màu.
   2. Với ba màn 403, 404, Cài đặt, hỏi tôi: người dùng vào đây để làm gì, thứ gì phải thấy đầu tiên, nút chính là nút nào. Tôi trả lời, bạn góp ý.
   3. Chỉ ra 3 chỗ trong mỗi màn có thể làm khác đi, nêu được và mất của từng cách. Tôi tự chọn và tự sửa trong Figma.
   4. Hỏi tôi ba câu: vì sao màu đỏ chỉ dùng cho tấn công và nguy hiểm; vì sao hai làn tấn công và phòng thủ nằm cạnh nhau; trên điện thoại thứ tự khối nào thay đổi. Chờ tôi trả lời rồi mới nhận xét.
   ```

   </details>

3. **Sửa trong Figma.**

   - Khung 23, 24, 21 ở trang 2: mỗi khung sửa ít nhất một chỗ và nhớ lý do để nói trong video.
   - Dòng ghi chú phía trên ba khung đó: đổi mã thành `TASK-01`.
   - Trang 3: bấm đúp vào tên hai khung chưa đặt tên, đổi thành “Thành phần” và “Trạng thái”.

4. **Xuất lại ba ảnh.** Chọn khung máy tính, kéo xuống cuối cột bên phải, mục **Export**, chọn PNG, lưu đè lên `23-403.png`, `24-404.png`, `21-settings.png` trong `design/mockups/desktop`.

5. **Commit.**

   ```bash
   git add design/mockups/desktop
   ```

   ```bash
   git commit -m "docs: cập nhật mockup 403, 404 và Cài đặt"
   ```

6. **Thử link Figma.** Mở link bằng cửa sổ ẩn danh (Ctrl+Shift+N). Xem được mà không phải đăng nhập là đúng. Không xem được thì nhắn Huy chỉnh ở nút **Share**.

<a id="man-23"></a>

### Bước 3 · Màn 23 · Không có quyền

Trang: <http://localhost:3000/403.html>. Thử cả khi đã đăng nhập và chưa đăng nhập.

1. **Xem thiết kế.** [máy tính 23](../../design/mockups/desktop/23-403.png), [điện thoại 23](../../design/mockups/mobile/23-403.png), [wireframe 23](../../design/mockups/wireframe/23-403.png). Khung trong Figma bạn đã sửa ở Bước 2.

2. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 23</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-01, màn 23 Không có quyền
   - Người dùng: mọi vai trò. Họ cần: chặn sai quyền.
   - Nhiệm vụ: Báo sai vai trò và chỉ đường về đúng chỗ.
   - Vì sao có màn này: O1 (hành trình người dùng rõ ràng).
   - CRUD: R.
   - Nhánh: feature/task-01-mockup-trang-he-thong, tôi đã tạo sẵn.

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

   </details>

3. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add 403.html css/pages/403.css js/pages/403.js
   ```

   ```bash
   git commit -m "feat: trang 403 nói rõ vai trò và đường quay về"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `style: hình mũi tên bị chặn cho trang 403`

4. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Vai sinh viên mở pages/admin/admin-dashboard.html: về 403 với đúng hai tên vai trò.
   - 403.html?can=`<img src=x onerror=alert(1)>`: hiện câu chung, không có gì chạy.
   - Nút chính đưa về đúng bảng điều khiển của vai trò đang dùng.
   - Mở 403.html khi chưa đăng nhập: có nút Đăng nhập.

5. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 23</summary>

   ```text
   Bản nháp màn 23 (Không có quyền) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/403.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - 401 khác 403 thế nào? Trang này ứng với mã nào?
      - Chặn trang bằng JavaScript có bảo vệ được dữ liệu thật không? Vì sao?
      - Vì sao phải đối chiếu can với ROLE_LABEL trước khi hiện?
   4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
   5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
   ```

   </details>

<a id="man-24"></a>

### Bước 4 · Màn 24 · Không tìm thấy trang

Trang: <http://localhost:3000/404.html>.

1. **Xem thiết kế.** [máy tính 24](../../design/mockups/desktop/24-404.png), [điện thoại 24](../../design/mockups/mobile/24-404.png), [wireframe 24](../../design/mockups/wireframe/24-404.png). Khung trong Figma bạn đã sửa ở Bước 2.

2. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 24</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-01, màn 24 Không tìm thấy trang
   - Người dùng: mọi vai trò. Họ cần: xử lý sai địa chỉ.
   - Nhiệm vụ: Báo sai địa chỉ và chỉ đường về.
   - Vì sao có màn này: O1 (hành trình người dùng rõ ràng).
   - CRUD: R.
   - Nhánh: feature/task-01-mockup-trang-he-thong, tôi đã tạo sẵn.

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
   - Trên máy, mở thẳng 404.html.
   - Ngày 28, khi bản mới đã lên trang demo: mở địa chỉ sai /pages/student/abc.html, trang vẫn đủ CSS và hiện đúng địa chỉ.
   - Địa chỉ dài 200 ký tự không làm tràn ngang ở 360px.
   - Liên kết “Bỏ qua điều hướng” vẫn đưa con trỏ tới nội dung.
   - Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

   Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

3. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add 404.html css/pages/404.css js/pages/404.js
   ```

   ```bash
   git commit -m "feat: trang 404 hiện địa chỉ sai và đường quay về"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `style: trang 404 trên điện thoại`

4. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Trên máy, mở thẳng 404.html.
   - Ngày 28, khi bản mới đã lên trang demo: mở địa chỉ sai /pages/student/abc.html, trang vẫn đủ CSS và hiện đúng địa chỉ.
   - Địa chỉ dài 200 ký tự không làm tràn ngang ở 360px.
   - Liên kết “Bỏ qua điều hướng” vẫn đưa con trỏ tới nội dung.

5. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 24</summary>

   ```text
   Bản nháp màn 24 (Không tìm thấy trang) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/404.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Vì sao trang 404 cần thẻ base còn các trang khác thì không?
      - decodeURIComponent có thể ném lỗi khi nào?
      - textContent khác innerHTML ở chỗ nào trong trang này?
   4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
   5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
   ```

   </details>

<a id="man-21"></a>

### Bước 5 · Màn 21 · Cài đặt

Trang: <http://localhost:3000/settings.html>. Vào nhanh bằng vai trò nào cũng được.

1. **Xem thiết kế.** [máy tính 21](../../design/mockups/desktop/21-settings.png), [điện thoại 21](../../design/mockups/mobile/21-settings.png), [wireframe 21](../../design/mockups/wireframe/21-settings.png). Khung trong Figma bạn đã sửa ở Bước 2.

2. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 21</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-01, màn 21 Cài đặt
   - Người dùng: mọi vai trò. Họ cần: tùy chỉnh.
   - Nhiệm vụ: Chế độ tối/sáng, giảm chuyển động, đặt lại dữ liệu demo.
   - Vì sao có màn này: O5 (dữ liệu qua mock API).
   - CRUD: R/U.
   - Nhánh: feature/task-01-mockup-trang-he-thong, tôi đã tạo sẵn.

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
   - js/theme.js đọc cả securelearn.motion và đặt data-motion="reduce" lên thẻ html trước khi trang vẽ. Mô phỏng ở màn 05 dùng thuộc tính này.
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
   - Bật Giảm chuyển động: gõ document.documentElement.dataset.motion trong Console ra reduce, sang trang khác vẫn vậy.
   - Mở bằng npm start: nút đặt lại bị khóa và có hướng dẫn. Mở bằng Live Server: đổi tên một tài khoản, đặt lại dữ liệu thì tên trở về như cũ.
   - Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

   Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

3. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add settings.html css/pages/settings.css js/pages/settings.js js/theme.js js/main.js
   ```

   ```bash
   git commit -m "feat: chọn giao diện tối, sáng, theo máy"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: giảm chuyển động áp dụng cho mọi trang`
   - `feat: đặt lại dữ liệu demo có hỏi lại`

4. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Chọn Sáng, sang trang khác, tải lại: vẫn sáng và không nháy nền tối.
   - Chọn Theo máy rồi đổi chế độ của hệ điều hành: trang đổi theo.
   - Bật Giảm chuyển động: gõ document.documentElement.dataset.motion trong Console ra reduce, sang trang khác vẫn vậy.
   - Mở bằng npm start: nút đặt lại bị khóa và có hướng dẫn. Mở bằng Live Server: đổi tên một tài khoản, đặt lại dữ liệu thì tên trở về như cũ.

5. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 21</summary>

   ```text
   Bản nháp màn 21 (Cài đặt) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/settings.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Vì sao theme.js là script thường đặt trong <head> mà không phải module?
      - prefers-reduced-motion giúp ai? Vì sao vẫn cần công tắc riêng?
      - Biến CSS giúp đổi giao diện mà không viết lại từng thành phần như thế nào?
   4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
   5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
   ```

   </details>

### Bước 6 · Mở PR

1. **Kiểm tra lần cuối.**

   ```bash
   npm run check
   ```

   Phải thấy dòng bắt đầu bằng “Ổn”.

2. **Khai báo dùng AI.** Mở `docs/ai-usage-report.md`, điền dòng `TASK-01` trong bảng của bạn. Khó nhớ thì nhờ AI [phỏng vấn](README.md#khai-báo-dùng-ai).

   ```bash
   git add docs/ai-usage-report.md
   ```

   ```bash
   git commit -m "docs: khai báo dùng AI cho TASK-01"
   ```

3. **Đẩy lên GitHub.**

   ```bash
   git push -u origin feature/task-01-mockup-trang-he-thong
   ```

4. **Tạo PR.** Mở [trang tạo PR](https://github.com/hmmsmh/cse122-securelearn-data/compare/dev...feature/task-01-mockup-trang-he-thong?quick_pull=1&title=feat%3A+mockup+v%C3%A0+ba+trang+h%E1%BB%87+th%E1%BB%91ng+(TASK-01)), tiêu đề đã điền sẵn. Điền vào mẫu:

   - Mã: `TASK-01`
   - Màn hình: `23, 24, 21`
   - Giải quyết: `O1, O5`
   - “Thay đổi và vì sao”: viết bằng lời của bạn
   - Ảnh: chụp từng màn ở máy tính và điện thoại, kéo thả vào

   Ở cột bên phải, mục **Reviewers**, chọn **Bách**. Bấm **Create pull request**.

5. **Báo trên Trello.** Dán link PR vào [thẻ](https://trello.com/c/SKD5Mouh), kéo sang **CHỜ DUYỆT**. Trong lúc chờ, [duyệt PR](../huong-dan.md#duyet-pr) [TASK-05](SV2-vu-gia-huy.md#task-05) của Huy.

### Bước 7 · Quay video và merge

Làm khi Bách đã bấm **Approve**. Mỗi màn một video, theo [7 mục bắt buộc](../video-obs.md). Mục 5 và 6 của video là thay đổi nhỏ dưới đây: sửa, tải lại trang cho thấy kết quả, commit và đẩy lên ngay trong lúc quay. Mục 7 là thao tác Bách yêu cầu trong PR.

1. **Về đúng nhánh của việc này.** Vừa duyệt PR cho bạn khác thì máy vẫn đang ở nhánh của bạn đó. Gõ lệnh dưới, rồi tắt và chạy lại `npm start`:

   ```bash
   git switch feature/task-01-mockup-trang-he-thong
   ```

2. **Màn 23, tệp `SV3-07-403.mp4`.** Thêm một dòng nói rõ cần liên hệ ai để được cấp quyền.

   ```bash
   git commit -am "feat: chỉ rõ người cấp quyền ở trang 403"
   ```

   ```bash
   git push
   ```

3. **Màn 24, tệp `SV3-08-404.mp4`.** Thêm ba liên kết gợi ý: Mô phỏng mẫu, Góp ý chủ đề, Đăng nhập.

   ```bash
   git commit -am "feat: gợi ý trang hay dùng ở trang 404"
   ```

   ```bash
   git push
   ```

4. **Màn 21, tệp `SV3-06-settings.mp4`.** Thêm lựa chọn cỡ chữ “Vừa” và “Lớn”, đổi biến cỡ chữ gốc.

   ```bash
   git commit -am "feat: chọn cỡ chữ vừa hoặc lớn"
   ```

   ```bash
   git push
   ```

5. **Dán link vào thẻ Trello.** Tải video lên YouTube (Không công khai) hoặc Google Drive. Trên [thẻ TASK-01](https://trello.com/c/SKD5Mouh), mỗi màn ghi một dòng: số màn, link video, mã commit vừa đọc trong video.

6. **Merge.** Trên trang PR bấm **Merge pull request**, **Confirm merge**, rồi **Delete branch**. Nút hiện chữ Squash hay Rebase thì bấm mũi tên cạnh nút, chọn lại **Create a merge commit**, để giữ đúng mã commit trong video. Kéo thẻ Trello sang **HOÀN THÀNH**. Nút merge bị khóa vì xung đột thì xem [cách gỡ](../huong-dan.md#xung-dot).

---

<a id="task-13"></a>

## TASK-13 · Ba màn Quản trị viên

Duyệt tài khoản, bảng điều khiển quản trị, cấu hình và phân quyền. Có hai ngày.

| | |
| --- | --- |
| Hạn | **22:00 ngày 26/12/2026**, mở PR trước 20:00. Hết ngày 25/12 nên xong Bước 2 |
| Màn hình | [15 Quản lý người dùng](#man-15), [14 Bảng điều khiển Admin](#man-14), [16 Cấu hình tình huống](#man-16) |
| Cần có trước | `js/pages/403.js` từ TASK-01 (Hải Anh). Chưa merge thì bản tạm trong tệp vẫn chạy được |
| Ai đang chờ | chính bạn ở TASK-14 |
| Người duyệt PR | Trần Xuân Bách |

### Bước 1 · Mở việc

Trên Trello kéo [thẻ TASK-13](https://trello.com/c/qG0pjAfS) sang **ĐANG LÀM**. Tắt `npm start` nếu đang chạy (Ctrl+C), rồi gõ từng lệnh:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c feature/task-13-quan-tri
```

```bash
npm start
```

Từ đây dùng một cửa sổ terminal khác để gõ lệnh, cửa sổ này để `npm start` chạy.

<a id="man-15"></a>

### Bước 2 · Màn 15 · Quản lý người dùng

Trang: <http://localhost:3000/pages/admin/admin-user-management.html>. Vào nhanh vai Quản trị viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 15](../../design/mockups/desktop/15-admin-user-management.png), [máy tính 15b](../../design/mockups/desktop/15b-admin-user-management-tu-choi-dang-ky.png), [điện thoại 15](../../design/mockups/mobile/15-admin-user-management.png), [wireframe 15](../../design/mockups/wireframe/15-admin-user-management.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `15 · Quản lý người dùng / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-13`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 15</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-13, màn 15 Quản lý người dùng
   - Người dùng: Quản trị viên. Họ cần: quản lý tài khoản.
   - Nhiệm vụ: Quản lý tài khoản SV/GV, duyệt đăng ký, phân quyền.
   - Vì sao có màn này: P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
   - CRUD: C/R/U/D.
   - Nhánh: feature/task-13-quan-tri, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - pages/admin/admin-user-management.html
   - css/pages/admin-user-management.css
   - js/pages/admin-user-management.js
   - js/modules/account-review.js (đang là bản tạm, màn 14 dùng lại)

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

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/admin/admin-user-management.html css/pages/admin-user-management.css js/pages/admin-user-management.js js/modules/account-review.js
   ```

   ```bash
   git commit -m "feat: danh sách người dùng có tìm kiếm, lọc, sắp xếp"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: duyệt và từ chối đăng ký kèm lý do`
   - `feat: thêm, sửa, vô hiệu hóa, khôi phục tài khoản`
   - `style: bảng người dùng thành thẻ trên điện thoại`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Lúc đầu có 12 tài khoản, 2 đang chờ duyệt. Gõ “chau” ra một dòng.
   - Duyệt Đặng Thảo Vy, đăng nhập vy@securelearn.test được.
   - Từ chối Bùi Thành Đạt với lý do, đăng nhập dat@securelearn.test thấy đúng lý do đó.
   - Dòng của Lê Minh Quân không có nút Vô hiệu hóa.
   - Ở 360px bảng thành thẻ, nút xuống dòng, không tràn.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 15</summary>

   ```text
   Bản nháp màn 15 (Quản lý người dùng) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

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

   </details>

<a id="man-14"></a>

### Bước 3 · Màn 14 · Bảng điều khiển Admin

Trang: <http://localhost:3000/pages/admin/admin-dashboard.html>. Vào nhanh vai Quản trị viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 14](../../design/mockups/desktop/14-admin-dashboard.png), [điện thoại 14](../../design/mockups/mobile/14-admin-dashboard.png), [wireframe 14](../../design/mockups/wireframe/14-admin-dashboard.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `14 · Bảng điều khiển Admin / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-13`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 14</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-13, màn 14 Bảng điều khiển Admin
   - Người dùng: Quản trị viên. Họ cần: quản trị hệ thống.
   - Nhiệm vụ: Theo dõi tài khoản, tình huống, việc chờ duyệt.
   - Vì sao có màn này: P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O1 (hành trình người dùng rõ ràng).
   - CRUD: R.
   - Nhánh: feature/task-13-quan-tri, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - pages/admin/admin-dashboard.html
   - css/pages/admin-dashboard.css
   - js/pages/admin-dashboard.js
   - js/modules/charts.js (đang là bản tạm, màn 09, 13 dùng lại)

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

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/admin/admin-dashboard.html css/pages/admin-dashboard.css js/pages/admin-dashboard.js js/modules/charts.js
   ```

   ```bash
   git commit -m "feat: biểu đồ thanh dùng chung"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: bảng điều khiển quản trị với việc chờ duyệt`
   - `style: bảng điều khiển quản trị trên điện thoại`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Lúc đầu có 4 việc chờ: 2 tài khoản, 2 góp ý.
   - Tài khoản: 8 đang hoạt động, 2 đang chờ, 1 vô hiệu hóa, 1 bị từ chối.
   - Nội dung mở: mô phỏng 4/6, câu hỏi 13/15, bài giảng 9/11, phòng thí nghiệm 6/7.
   - Duyệt một tài khoản: số việc còn 3, thanh Đang hoạt động thành 9.
   - Xem ở chế độ sáng: chữ và thanh vẫn rõ.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 14</summary>

   ```text
   Bản nháp màn 14 (Bảng điều khiển Admin) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/admin-dashboard.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Vì sao dùng thanh ngang mà không dùng biểu đồ tròn?
      - max của biểu đồ lấy từ đâu? Nếu mỗi thanh tự lấy max riêng thì sai chỗ nào?
      - Người không phân biệt được đỏ và xanh đọc biểu đồ này bằng cách nào?
   4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
   5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
   ```

   </details>

<a id="man-16"></a>

### Bước 4 · Màn 16 · Cấu hình tình huống

Trang: <http://localhost:3000/pages/admin/admin-scenario-config.html>. Vào nhanh vai Quản trị viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 16](../../design/mockups/desktop/16-admin-scenario-config.png), [máy tính 16b](../../design/mockups/desktop/16b-admin-scenario-config-quyen-truy-cap.png), [điện thoại 16](../../design/mockups/mobile/16-admin-scenario-config.png), [wireframe 16](../../design/mockups/wireframe/16-admin-scenario-config.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `16 · Cấu hình tình huống / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-13`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 16</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-13, màn 16 Cấu hình tình huống
   - Người dùng: Quản trị viên. Họ cần: cấu hình hệ thống.
   - Nhiệm vụ: Cấu hình bộ tình huống mẫu, chương trình học, quyền truy cập, duyệt góp ý.
   - Vì sao có màn này: P1 (khó hình dung diễn biến một cuộc tấn công); P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
   - CRUD: C/R/U.
   - Nhánh: feature/task-13-quan-tri, tôi đã tạo sẵn.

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

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/admin/admin-scenario-config.html css/pages/admin-scenario-config.css js/pages/admin-scenario-config.js js/main.js js/pages/403.js
   ```

   ```bash
   git commit -m "feat: cấu hình tình huống mẫu cho khách"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: quản lý chương trình học`
   - `feat: bảng quyền truy cập và chặn trang theo quyền`
   - `feat: duyệt và trả lời góp ý của khách`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Tắt “Chấm bài và nhận xét” của Giảng viên rồi lưu; vai giảng viên mở Chấm bài thì về 403 nêu đúng tên quyền. Bật lại thì vào được.
   - Tắt “Góp ý chủ đề” của Khách: khách mở trang góp ý thì bị mời đăng nhập.
   - Bật “Cho khách xem” cho tình huống XSS: trang Mô phỏng mẫu có thêm tab.
   - Từ chối một góp ý kèm trả lời: trang góp ý của khách hiện đúng câu trả lời.
   - Lưu trữ chương 1: trang chủ và bảng điều khiển sinh viên không còn chương đó.
   - Bấm Hoàn tác: các ô trở về như đã lưu.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 16</summary>

   ```text
   Bản nháp màn 16 (Cấu hình tình huống) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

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

   </details>

### Bước 5 · Mở PR

1. **Kiểm tra lần cuối.**

   ```bash
   npm run check
   ```

   Phải thấy dòng bắt đầu bằng “Ổn”.

2. **Khai báo dùng AI.** Mở `docs/ai-usage-report.md`, điền dòng `TASK-13` trong bảng của bạn. Khó nhớ thì nhờ AI [phỏng vấn](README.md#khai-báo-dùng-ai).

   ```bash
   git add docs/ai-usage-report.md
   ```

   ```bash
   git commit -m "docs: khai báo dùng AI cho TASK-13"
   ```

3. **Đẩy lên GitHub.**

   ```bash
   git push -u origin feature/task-13-quan-tri
   ```

4. **Tạo PR.** Mở [trang tạo PR](https://github.com/hmmsmh/cse122-securelearn-data/compare/dev...feature/task-13-quan-tri?quick_pull=1&title=feat%3A+ba+m%C3%A0n+qu%E1%BA%A3n+tr%E1%BB%8B+vi%C3%AAn+(TASK-13)), tiêu đề đã điền sẵn. Điền vào mẫu:

   - Mã: `TASK-13`
   - Màn hình: `15, 14, 16`
   - Giải quyết: `P1, P4 → O1, O3`
   - “Thay đổi và vì sao”: viết bằng lời của bạn
   - Ảnh: chụp từng màn ở máy tính và điện thoại, kéo thả vào

   Ở cột bên phải, mục **Reviewers**, chọn **Bách**. Bấm **Create pull request**.

5. **Báo trên Trello.** Dán link PR vào [thẻ](https://trello.com/c/qG0pjAfS), kéo sang **CHỜ DUYỆT**. Trong lúc chờ, [duyệt PR](../huong-dan.md#duyet-pr) [TASK-11](SV2-vu-gia-huy.md#task-11) của Huy.

### Bước 6 · Quay video và merge

Làm khi Bách đã bấm **Approve**. Mỗi màn một video, theo [7 mục bắt buộc](../video-obs.md). Mục 5 và 6 của video là thay đổi nhỏ dưới đây: sửa, tải lại trang cho thấy kết quả, commit và đẩy lên ngay trong lúc quay. Mục 7 là thao tác Bách yêu cầu trong PR.

1. **Về đúng nhánh của việc này.** Vừa duyệt PR cho bạn khác thì máy vẫn đang ở nhánh của bạn đó. Gõ lệnh dưới, rồi tắt và chạy lại `npm start`:

   ```bash
   git switch feature/task-13-quan-tri
   ```

2. **Màn 15, tệp `SV3-04-admin-user-management.mp4`.** Thêm bộ lọc theo Lớp vào thanh công cụ.

   ```bash
   git commit -am "feat: lọc người dùng theo lớp"
   ```

   ```bash
   git push
   ```

3. **Màn 14, tệp `SV3-03-admin-dashboard.mp4`.** Thêm một thanh “Bản nháp” vào biểu đồ nội dung.

   ```bash
   git commit -am "feat: thêm số bản nháp vào biểu đồ nội dung"
   ```

   ```bash
   git push
   ```

4. **Màn 16, tệp `SV3-05-admin-scenario-config.mp4`.** Thêm một dòng quyền mới “Ôn tập và thẻ ghi nhớ”, gắn data-feature cho trang student-defense-guide rồi tắt thử.

   ```bash
   git commit -am "feat: thêm quyền ôn tập và thẻ ghi nhớ"
   ```

   ```bash
   git push
   ```

5. **Dán link vào thẻ Trello.** Tải video lên YouTube (Không công khai) hoặc Google Drive. Trên [thẻ TASK-13](https://trello.com/c/qG0pjAfS), mỗi màn ghi một dòng: số màn, link video, mã commit vừa đọc trong video.

6. **Merge.** Trên trang PR bấm **Merge pull request**, **Confirm merge**, rồi **Delete branch**. Nút hiện chữ Squash hay Rebase thì bấm mũi tên cạnh nút, chọn lại **Create a merge commit**, để giữ đúng mã commit trong video. Kéo thẻ Trello sang **HOÀN THÀNH**. Nút merge bị khóa vì xung đột thì xem [cách gỡ](../huong-dan.md#xung-dot).

---

<a id="task-14"></a>

## TASK-14 · Giảng viên xem lớp và bộ nhận thức

Hai màn số liệu của giảng viên và 5 tình huống nhận thức tự soạn từ chuyện có thật.

| | |
| --- | --- |
| Hạn | **22:00 ngày 27/12/2026**, mở PR trước 20:00 |
| Màn hình | [09 Bảng điều khiển giảng viên](#man-09), [13 Phân tích lớp](#man-13) |
| Cần có trước | `js/modules/charts.js` từ TASK-13 (Hải Anh). Chưa merge thì bản tạm trong tệp vẫn chạy được |
| Ai đang chờ | Không ai |
| Người duyệt PR | Trần Xuân Bách |

### Bước 1 · Mở việc

Trên Trello kéo [thẻ TASK-14](https://trello.com/c/YPzrymJi) sang **ĐANG LÀM**. Tắt `npm start` nếu đang chạy (Ctrl+C), rồi gõ từng lệnh:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c feature/task-14-xem-lop-nhan-thuc
```

```bash
npm start
```

Từ đây dùng một cửa sổ terminal khác để gõ lệnh, cửa sổ này để `npm start` chạy.

<a id="man-09"></a>

### Bước 2 · Màn 09 · Bảng điều khiển giảng viên

Trang: <http://localhost:3000/pages/teacher/teacher-dashboard.html>. Vào nhanh vai Giảng viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 09](../../design/mockups/desktop/09-teacher-dashboard.png), [điện thoại 09](../../design/mockups/mobile/09-teacher-dashboard.png), [wireframe 09](../../design/mockups/wireframe/09-teacher-dashboard.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `09 · Bảng điều khiển giảng viên / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-14`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 09</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-14, màn 09 Bảng điều khiển giảng viên
   - Người dùng: Giảng viên. Họ cần: nắm tình hình lớp.
   - Nhiệm vụ: Tổng quan lớp, chương, mức hoàn thành bài nhận thức.
   - Vì sao có màn này: P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O1 (hành trình người dùng rõ ràng); O3 (CRUD và trạng thái nghiệp vụ).
   - CRUD: R.
   - Nhánh: feature/task-14-xem-lop-nhan-thuc, tôi đã tạo sẵn.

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

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/teacher/teacher-dashboard.html css/pages/teacher-dashboard.css js/pages/teacher-dashboard.js
   ```

   ```bash
   git commit -m "feat: bảng điều khiển giảng viên với số liệu lớp"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: tìm và nhắc sinh viên cần hỗ trợ`
   - `style: bảng điều khiển giảng viên trên điện thoại`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Lúc đầu: 3 bài chờ, 5 sinh viên đang học, trung bình 6,7 trên 5 bài, 4 mô phỏng mở.
   - Đã nộp theo chương: 1/5, 2/5, 1/5, 4/5.
   - Ba sinh viên cần hỗ trợ: Lê Gia Khánh, Đỗ Minh Thư, Hoàng Nhật Nam.
   - Nhắc Hoàng Nhật Nam, đăng nhập nam@securelearn.test thấy thông báo.
   - Chấm xong một bài rồi quay lại: số bài chờ giảm.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 09</summary>

   ```text
   Bản nháp màn 09 (Bảng điều khiển giảng viên) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/teacher-dashboard.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - reduce() tính trung bình thế nào? Lớp chưa có bài nào thì chia cho 0 ra gì?
      - Vì sao bài đã hủy không tính vào mức hoàn thành?
      - Vì sao đưa số bài chờ chấm lên đầu trang?
   4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
   5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
   ```

   </details>

<a id="man-13"></a>

### Bước 3 · Màn 13 · Phân tích lớp

Trang: <http://localhost:3000/pages/teacher/teacher-class-analysis.html>. Vào nhanh vai Giảng viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 13](../../design/mockups/desktop/13-teacher-class-analysis.png), [điện thoại 13](../../design/mockups/mobile/13-teacher-class-analysis.png), [wireframe 13](../../design/mockups/wireframe/13-teacher-class-analysis.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `13 · Phân tích lớp / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-14`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 13</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-14, màn 13 Phân tích lớp
   - Người dùng: Giảng viên. Họ cần: phân tích lớp.
   - Nhiệm vụ: Xem báo cáo năng lực bảo mật theo chương / tình huống.
   - Vì sao có màn này: P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
   - CRUD: R.
   - Nhánh: feature/task-14-xem-lop-nhan-thuc, tôi đã tạo sẵn.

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

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/teacher/teacher-class-analysis.html css/pages/teacher-class-analysis.css js/pages/teacher-class-analysis.js
   ```

   ```bash
   git commit -m "feat: tính điểm theo chương và dấu hiệu hay bị bỏ sót"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: bảng từng sinh viên theo chương`
   - `style: phân tích lớp trên điện thoại`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Trung bình theo chương: 5; 8,4; 5; 7,5.
   - Dấu hiệu bỏ sót: nội dung 10, liên kết 5, người gửi 4, tiêu đề 1.
   - Ô của Nguyễn An ở Xác thực là 10 *, Lê Gia Khánh ở Nhận thức là 3 nền đỏ.
   - Chọn chương 4: các khối chỉ còn dữ liệu chương 4.
   - Tổng số bài bằng tổng số bài chưa hủy trong db.json là 8.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 13</summary>

   ```text
   Bản nháp màn 13 (Phân tích lớp) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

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

   </details>

### Bước 4 · Năm tình huống nhận thức

Đề giao SV3 thiết kế bộ nhận thức bảo mật. Bạn soạn thêm 5 tình huống từ chuyện có thật quanh mình.

1. **Nhớ lại năm chuyện.** Của bạn, gia đình, bạn bè. Mỗi chuyện ghi bốn ý: chuyện gì, đến qua đâu, dấu hiệu nào nhận ra được, nên làm gì. Cần đủ ba đáp án An toàn, Nghi ngờ, Nguy hiểm và ít nhất 3 kênh khác nhau (email, tin nhắn, mã QR, cuộc gọi…).

2. **Nhờ AI hỏi và xếp vào đúng cấu trúc.**

   <details>
   <summary>Prompt soạn tình huống</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-14, thêm 5 tình huống vào mảng awarenessQuestions trong db.json.
   Nhánh: feature/task-14-xem-lop-nhan-thuc, tôi đã tạo sẵn.

   ĐỌC TRƯỚC
   - db.json (awarenessQuestions), phần chú thích đầu js/modules/awareness.js

   CÁCH LÀM
   1. Đừng viết tình huống thay tôi. Hỏi tôi từng câu: chuyện gì đã xảy ra, đến qua kênh nào, dấu hiệu nào nhận ra được, nên làm gì.
   2. Từ câu trả lời của tôi, chỉ ra chỗ chưa rõ hoặc dễ gây hiểu nhầm. Tôi tự sửa câu chữ.
   3. Giúp tôi đưa vào đúng cấu trúc một bản ghi: id (16 đến 20), chapterId, channel, level, scenario, sender, senderAddress, subject, body, attachment, linkText, linkUrl, answer, explanation, signals, action, status là published, createdBy là 2.
   4. Đổi hết tên thật thành tên giả, tên miền thành .example, số điện thoại thành số không có thật.
   5. Chỉ thêm bản ghi mới, không đụng các bản ghi cũ.
   ```

   </details>

3. **Dán vào `db.json`.** Tìm `"id": 15` trong `awarenessQuestions`. Thêm dấu phẩy sau dấu `}` của bản ghi đó, rồi dán năm bản ghi mới.

4. **Tự thử.**

   ```bash
   npm run check
   ```

   Tắt `npm start` bằng Ctrl+C rồi chạy lại. Vào vai Sinh viên, mở bài nhận thức của chương vừa thêm:

   - Thấy tình huống mới, số ghim nằm đúng chỗ.
   - Một người ngoài nhóm làm thử và hiểu lời giải thích.
   - Các con số đếm câu hỏi ở màn 06, 11, 14 tăng theo. Đó là đúng.

5. **Commit.**

   ```bash
   git add db.json
   ```

   ```bash
   git commit -m "feat: thêm 5 tình huống nhận thức bảo mật"
   ```

6. **Kiểm tra mình đã hiểu.**

   <details>
   <summary>Prompt kiểm tra hiểu</summary>

   ```text
   Bộ tình huống của TASK-14 gần xong. Kiểm tra giúp tôi xem mình có hiểu thật không.

   1. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Vì sao cần cả tình huống An toàn?
      - Một lời giải thích tốt gồm những phần nào?
      - signals.at có mấy giá trị, mỗi giá trị ghim vào đâu?
   2. Chỉ ra 3 chỗ còn yếu trong phần tôi vừa làm, xếp theo mức quan trọng. Chưa sửa, để tôi chọn.
   ```

   </details>

### Bước 5 · Mở PR

1. **Kiểm tra lần cuối.**

   ```bash
   npm run check
   ```

   Phải thấy dòng bắt đầu bằng “Ổn”.

2. **Khai báo dùng AI.** Mở `docs/ai-usage-report.md`, điền dòng `TASK-14` trong bảng của bạn. Khó nhớ thì nhờ AI [phỏng vấn](README.md#khai-báo-dùng-ai).

   ```bash
   git add docs/ai-usage-report.md
   ```

   ```bash
   git commit -m "docs: khai báo dùng AI cho TASK-14"
   ```

3. **Đẩy lên GitHub.**

   ```bash
   git push -u origin feature/task-14-xem-lop-nhan-thuc
   ```

4. **Tạo PR.** Mở [trang tạo PR](https://github.com/hmmsmh/cse122-securelearn-data/compare/dev...feature/task-14-xem-lop-nhan-thuc?quick_pull=1&title=feat%3A+gi%E1%BA%A3ng+vi%C3%AAn+xem+l%E1%BB%9Bp+v%C3%A0+b%E1%BB%99+nh%E1%BA%ADn+th%E1%BB%A9c+(TASK-14)), tiêu đề đã điền sẵn. Điền vào mẫu:

   - Mã: `TASK-14`
   - Màn hình: `09, 13`
   - Giải quyết: `P4 → O1, O3`
   - “Thay đổi và vì sao”: viết bằng lời của bạn
   - Ảnh: chụp từng màn ở máy tính và điện thoại, kéo thả vào

   Ở cột bên phải, mục **Reviewers**, chọn **Bách**. Bấm **Create pull request**.

5. **Báo trên Trello.** Dán link PR vào [thẻ](https://trello.com/c/YPzrymJi), kéo sang **CHỜ DUYỆT**. Trong lúc chờ, [duyệt PR](../huong-dan.md#duyet-pr) [TASK-12](SV2-vu-gia-huy.md#task-12) của Huy.

### Bước 6 · Quay video và merge

Làm khi Bách đã bấm **Approve**. Mỗi màn một video, theo [7 mục bắt buộc](../video-obs.md). Mục 5 và 6 của video là thay đổi nhỏ dưới đây: sửa, tải lại trang cho thấy kết quả, commit và đẩy lên ngay trong lúc quay. Mục 7 là thao tác Bách yêu cầu trong PR.

1. **Về đúng nhánh của việc này.** Vừa duyệt PR cho bạn khác thì máy vẫn đang ở nhánh của bạn đó. Gõ lệnh dưới, rồi tắt và chạy lại `npm start`:

   ```bash
   git switch feature/task-14-xem-lop-nhan-thuc
   ```

2. **Màn 09, tệp `SV3-01-teacher-dashboard.mp4`.** Đổi điều kiện cần hỗ trợ: thêm trường hợp điểm từ 5 đến dưới 6.

   ```bash
   git commit -am "feat: báo sớm sinh viên có điểm từ 5 đến dưới 6"
   ```

   ```bash
   git push
   ```

3. **Màn 13, tệp `SV3-02-teacher-class-analysis.mp4`.** Đổi mốc “Từ 8” thành “Từ 7” cho nền xanh, sửa cả chú thích.

   ```bash
   git commit -am "feat: tô xanh điểm từ 7"
   ```

   ```bash
   git push
   ```

   Thay đổi này chỉ để minh họa. Quay xong thì trả lại như cũ:

   ```bash
   git revert --no-edit HEAD
   ```

   ```bash
   git push
   ```

4. **Dán link vào thẻ Trello.** Tải video lên YouTube (Không công khai) hoặc Google Drive. Trên [thẻ TASK-14](https://trello.com/c/YPzrymJi), mỗi màn ghi một dòng: số màn, link video, mã commit vừa đọc trong video.

5. **Merge.** Trên trang PR bấm **Merge pull request**, **Confirm merge**, rồi **Delete branch**. Nút hiện chữ Squash hay Rebase thì bấm mũi tên cạnh nút, chọn lại **Create a merge commit**, để giữ đúng mã commit trong video. Kéo thẻ Trello sang **HOÀN THÀNH**. Nút merge bị khóa vì xung đột thì xem [cách gỡ](../huong-dan.md#xung-dot).

---

<a id="task-08"></a>

## TASK-08 · OBS, README và phát hành v1.0

Gom link video, PR vào bảng chuỗi nghiệm thu, đưa dev lên main, tạo bản phát hành v1.0.

| | |
| --- | --- |
| Hạn | **22:00 ngày 28/12/2026**, mở PR trước 20:00 |
| Màn hình | Không có, nên không phải quay video |
| Cần có trước | TASK-07 (Huy), đủ link video trên Trello |
| Ai đang chờ | Không ai |
| Người duyệt PR | Trần Xuân Bách |

### Bước 1 · Mở việc

Trên Trello kéo [thẻ TASK-08](https://trello.com/c/RvavzKPb) sang **ĐANG LÀM**. Tắt `npm start` nếu đang chạy (Ctrl+C), rồi gõ từng lệnh:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c feature/task-08-obs-readme
```

```bash
npm start
```

Từ đây dùng một cửa sổ terminal khác để gõ lệnh, cửa sổ này để `npm start` chạy.

### Bước 2 · Gom minh chứng và README

Bắt đầu khi TASK-07 đã merge.

1. **Điền bảng chuỗi nghiệm thu.** Mở `docs/screen-list.md`, kéo xuống bảng cuối. Mở từng thẻ Trello, chép sang bốn cột: mã commit, link PR, link video, và chữ viết tắt kèm ngày của người đã xác nhận làm lại được. Ô nào chưa có thì để trống và nhắn chủ màn. Không tự bịa.

2. **Mở thử cả 24 link video.** Dùng cửa sổ ẩn danh (Ctrl+Shift+N). Link nào đòi đăng nhập thì nhắn chủ video đổi quyền xem.

3. **Thử README như người mới.** Tải dự án về một thư mục khác, làm đúng từng lệnh trong README, tới khi trang mở được. Vướng chỗ nào thì sửa README chỗ đó.

4. **Nhờ AI soát lại.**

   <details>
   <summary>Prompt soát trước khi phát hành</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-08, soát lần cuối trước khi phát hành v1.0.
   Nhánh: feature/task-08-obs-readme, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - README.md, docs/screen-list.md, docs/ai-usage-report.md (chỉ phần của tôi)

   CÁCH LÀM
   1. Đọc bảng chuỗi nghiệm thu trong docs/screen-list.md, liệt kê ô còn trống và người cần điền. Không tự điền link.
   2. Đọc README như người lần đầu thấy dự án: chỗ nào khó hiểu, câu nào không còn đúng với bản hiện tại.
   3. Xem docs/ai-usage-report.md: ai chưa điền đủ dòng của mình.
   4. Giúp tôi viết ghi chú phát hành ngắn: có gì, chạy thế nào, phần nào là mô phỏng.
   ```

   </details>

5. **Commit.**

   ```bash
   git add README.md docs/screen-list.md
   ```

   ```bash
   git commit -m "docs: cập nhật README và bảng chuỗi nghiệm thu"
   ```

6. **Kiểm tra mình đã hiểu.**

   <details>
   <summary>Prompt kiểm tra hiểu</summary>

   ```text
   TASK-08 gần xong. Kiểm tra giúp tôi xem mình có hiểu thật không.

   1. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Vì sao cần nhánh dev, không merge thẳng vào main?
      - Thẻ v1.0 có tác dụng gì khi bảo vệ?
      - Trang demo cập nhật khi nào, từ nhánh nào?
   2. Chỉ ra 3 chỗ còn yếu trong phần tôi vừa làm, xếp theo mức quan trọng. Chưa sửa, để tôi chọn.
   ```

   </details>

### Bước 3 · Mở PR

1. **Kiểm tra lần cuối.**

   ```bash
   npm run check
   ```

   Phải thấy dòng bắt đầu bằng “Ổn”.

2. **Khai báo dùng AI.** Mở `docs/ai-usage-report.md`, điền dòng `TASK-08` trong bảng của bạn. Khó nhớ thì nhờ AI [phỏng vấn](README.md#khai-báo-dùng-ai).

   ```bash
   git add docs/ai-usage-report.md
   ```

   ```bash
   git commit -m "docs: khai báo dùng AI cho TASK-08"
   ```

3. **Đẩy lên GitHub.**

   ```bash
   git push -u origin feature/task-08-obs-readme
   ```

4. **Tạo PR.** Mở [trang tạo PR](https://github.com/hmmsmh/cse122-securelearn-data/compare/dev...feature/task-08-obs-readme?quick_pull=1&title=docs%3A+README+v%C3%A0+chu%E1%BB%97i+nghi%E1%BB%87m+thu+cho+v1.0+(TASK-08)), tiêu đề đã điền sẵn. Điền vào mẫu:

   - Mã: `TASK-08`
   - Màn hình: `không có`
   - Giải quyết: `O7`
   - “Thay đổi và vì sao”: viết bằng lời của bạn

   Ở cột bên phải, mục **Reviewers**, chọn **Bách**. Bấm **Create pull request**.

5. **Báo trên Trello.** Dán link PR vào [thẻ](https://trello.com/c/RvavzKPb), kéo sang **CHỜ DUYỆT**.

### Bước 4 · Merge

1. **Chờ Bách duyệt.** Có góp ý thì về lại nhánh, sửa, commit, `git push`, rồi nhờ xem lại:

   ```bash
   git switch feature/task-08-obs-readme
   ```

2. **Merge.** Trên trang PR bấm **Merge pull request**, **Confirm merge**, rồi **Delete branch**. Nút hiện chữ Squash hay Rebase thì bấm mũi tên cạnh nút, chọn lại **Create a merge commit**, để giữ đúng mã commit trong video. Thẻ Trello để nguyên, còn bước phát hành. Nút merge bị khóa vì xung đột thì xem [cách gỡ](../huong-dan.md#xung-dot).

### Bước 5 · Phát hành v1.0

1. **Đưa `dev` vào `main`.** Mở [PR phát hành](https://github.com/hmmsmh/cse122-securelearn-data/compare/main...dev?quick_pull=1&title=Ph%C3%A1t+h%C3%A0nh+v1.0), bấm **Create pull request**, chọn Bách ở **Reviewers**. Bách mở thử trang trên máy rồi duyệt, bạn merge. **Không** xóa nhánh `dev`.

2. **Tạo bản phát hành.** Mở [trang tạo bản phát hành](https://github.com/hmmsmh/cse122-securelearn-data/releases/new?tag=v1.0&target=main&title=SecureLearn+v1.0) (đã điền sẵn thẻ `v1.0`, nhánh `main`). Dán ghi chú phát hành, bấm **Publish release**.

3. **Kiểm tra trang demo.** Chờ khoảng 2 phút, mở [trang demo](https://hmmsmh.github.io/cse122-securelearn-data/) kèm `?reset=1`, đi nhanh một luồng. Báo nhóm đã phát hành, kéo thẻ Trello sang **HOÀN THÀNH**.

---

<a id="lam-lai"></a>

## Bài làm lại

Dùng khi luyện bảo vệ [ngày 29/12](../huong-dan.md#ngay-29). Mỗi bài 10 phút, không dùng AI.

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

<details>
<summary><b>TASK-06 · Tùy chọn: AI-3 Gợi ý biện pháp phòng thủ</b> (chỉ làm khi mọi việc ở trên đã xong)</summary>

Nhánh `feature/task-06-ai-3`, là một khối nhỏ trong màn `student-attack-sim`. Các bước mở việc, commit, mở PR giống những việc khác.

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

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

</details>
