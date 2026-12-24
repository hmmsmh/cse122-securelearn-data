# Vũ Gia Huy: 5 việc, từng bước

Phụ trách vai trò Giảng viên, dữ liệu và mock API, hai màn Sinh viên về tiến độ và mã hóa, một phần màn dùng chung, kiểm thử.

Lần đầu thì [cài máy](../huong-dan.md#cai-may) trước. Sau đó chỉ cần tệp này: làm từ trên xuống, xong việc trên mới sang việc dưới. Lệnh nằm trong khung xám, bấm nút chép ở góc phải rồi dán vào terminal, mỗi lần một lệnh. Prompt được gập lại, bấm vào tên để mở. AI của bạn không đọc được thư mục dự án thì xem [cách đưa tệp cho AI](README.md#dua-ngu-canh).

| Ngày | Việc | Hạn | Màn hình |
| --- | --- | --- | --- |
| 24/12 | [TASK-05](#task-05) Mock API và trang Thông báo | 22:00 ngày 24 | 22 |
| 25/12 | [TASK-10](#task-10) Tiến độ sinh viên và phòng thí nghiệm mã hóa | 22:00 ngày 25 | 04, 07 |
| 26/12 | [TASK-11](#task-11) Soạn tình huống và bài tập | 22:00 ngày 26 | 10, 11 |
| 27/12 | [TASK-12](#task-12) Chấm bài, quên mật khẩu, hồ sơ | 22:00 ngày 27 | 12, 19, 20 |
| 28/12 | [TASK-07](#task-07) Kiểm thử đa trình duyệt | 18:00 ngày 28 | – |

**PR bạn phải duyệt** ([cách duyệt](../huong-dan.md#duyet-pr), khoảng 15 phút một PR):

| Hạn duyệt | PR của Bách | Màn hình |
| --- | --- | --- |
| 21:00 ngày 25/12 | [TASK-04](SV1-tran-xuan-bach.md#task-04) JS mô phỏng tấn công và bài nhận thức | 05, 06 |
| 21:00 ngày 26/12 | [TASK-02](SV1-tran-xuan-bach.md#task-02) HTML role 1: ba màn Khách | 01, 02, 03 |
| 21:00 ngày 27/12 | [TASK-09](SV1-tran-xuan-bach.md#task-09) Đăng nhập, đăng ký, phòng thủ | 17, 18, 08 |
| 12:00 ngày 28/12 | [TASK-03](SV1-tran-xuan-bach.md#task-03) Responsive CSS toàn dự án | – |

**Luồng đầu-cuối phải tự giảng được:** Giảng viên soạn bài, chấm, sinh viên nhận kết quả. Các bước ở [bảng kiểm kê](../screen-list.md#luong-sv2).

---

<a id="task-05"></a>

## TASK-05 · Mock API và trang Thông báo

Hiểu và giảng lại được lớp dữ liệu, viết kịch bản cho tình huống Wi-Fi công cộng, rồi dựng trang Thông báo.

| | |
| --- | --- |
| Hạn | **22:00 ngày 24/12/2026**, mở PR trước 20:00 |
| Màn hình | [22 Thông báo](#man-22) |
| Cần có trước | Không |
| Ai đang chờ | Không ai |
| Người duyệt PR | Đinh Hải Anh |

### Bước 1 · Mở việc

Trên Trello kéo [thẻ TASK-05](https://trello.com/c/vZepaIae) sang **ĐANG LÀM**. Tắt `npm start` nếu đang chạy (Ctrl+C), rồi gõ từng lệnh:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c feature/task-05-mock-api-thong-bao
```

```bash
npm start
```

Từ đây dùng một cửa sổ terminal khác để gõ lệnh, cửa sổ này để `npm start` chạy.

### Bước 2 · Lớp dữ liệu

Khung mock API đã chạy được. Việc ở đây là hiểu từng phần, viết thêm một kịch bản, rồi giảng lại được cho hai bạn.

1. **Đọc trước, chưa dùng AI.** Mở `js/api.js`, đọc phần chú thích đầu tệp và khối `export const api`. Mở `db.json`, xem tên 14 thực thể.

2. **Xem hai nguồn dữ liệu chạy thật.** Mở <http://localhost:3000>, bấm F12, sang thẻ **Console**, dán đoạn này (Chrome chặn dán thì gõ `allow pasting` trước):

   ```js
   const { api, getSourceName } = await import('/js/api.js');
   await getSourceName();
   ```

   Phải hiện `JSON Server`. Sau đó cài tiện ích **Live Server** trong VS Code, bấm **Go Live** ở góc dưới bên phải, làm lại đúng đoạn trên ở trang vừa mở. Lần này phải hiện `LocalStorage`.

3. **Nhờ AI giảng lớp dữ liệu.**

   <details>
   <summary>Prompt tìm hiểu mock API</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-05, hiểu lớp dữ liệu của dự án. Đừng viết lại từ đầu.
   Nhánh: feature/task-05-mock-api-thong-bao, tôi đã tạo sẵn.

   ĐỌC TRƯỚC
   - js/api.js, js/modules/validate.js, scripts/check.mjs, db.json

   CÁCH LÀM
   1. Giải thích đường đi của một lệnh api.list() từ trang tới nguồn dữ liệu và quay về, theo từng bước.
   2. Lập bảng đối chiếu 10 thực thể tối thiểu của đề với db.json: users, courses, chapters, lessons, attackScenarios, awarenessQuestions, cryptoLabs, submissions, passwordPolicies, aiTutorLogs. Cột: có bao nhiêu bản ghi, có những trạng thái nào, thiếu gì.
   3. Kiểm tra khóa ngoài: mọi chapterId, studentId, questionId, userId đều trỏ tới bản ghi có thật.
   4. Thiếu trạng thái nào thì hỏi tôi trước khi thêm bản ghi. Không đổi các bản ghi đang có, vì phần tự thử của nhiều màn dựa vào chúng.

   Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

4. **Viết kịch bản Wi-Fi công cộng.** Trong `db.json`, tình huống số 5 “Đọc trộm dữ liệu trên Wi-Fi công cộng” đang trống. Bạn tự viết nội dung, AI chỉ hỏi và góp ý.

   <details>
   <summary>Prompt viết kịch bản</summary>

   ```text
   Giúp tôi tự viết tình huống số 5 “Đọc trộm dữ liệu trên Wi-Fi công cộng” trong db.json. Bạn chỉ hỏi và góp ý, không viết hộ.

   1. Đọc tình huống số 1 trong attackScenarios để biết cấu trúc: summary, nodes, inputLabel, inputs, control, outcomes, steps.
   2. Hỏi tôi từng câu để tôi tự nghĩ ra: ai ngồi ở đâu, dữ liệu đi qua những điểm nào, kẻ nghe lén thấy gì, biện pháp nào chặn được và chặn ở bước mấy.
   3. Đủ 3 đến 4 nodes, 3 inputs (có loại vô hại và loại nguy hiểm), control có stopsAt, đủ ba outcomes, đúng 5 steps, mỗi bước đủ title, from, to, data, attack, defense.
   4. Giữ status là draft để sau này thử nút “Mở cho lớp”. Tên miền dùng đuôi .example.
   5. Xong thì đọc lại như một sinh viên chưa biết gì và chỉ ra câu nào khó hiểu.
   ```

   </details>

5. **Tự thử.** Lưu tệp, chạy kiểm tra:

   ```bash
   npm run check
   ```

   Tắt `npm start` bằng Ctrl+C rồi chạy lại để nạp dữ liệu mới. Tải lại trang, dán lại dòng đầu của đoạn ở mục 2 (tải lại trang lần nào phải dán lại lần đó), rồi thử:

   - `await api.list('users', { search: 'chau', searchIn: ['name', 'email'] })` trong Console ra đúng một người.
   - Thêm `?state=empty` vào địa chỉ, chạy lại lệnh trên: ra mảng rỗng. Với `?state=error`: báo lỗi giả lập.
   - `await api.update('users', 5, { name: 'Tên thử' })` rồi tải lại trang, `await api.get('users', 5)` vẫn là tên mới. Chạy lại `npm start` thì tên trở về như cũ. Ở nguồn LocalStorage, thêm `?reset=1` cũng như vậy.
   - `await api.get('attackScenarios', 5)` có đủ 5 bước bạn vừa viết.

6. **Commit.**

   ```bash
   git add db.json js/api.js
   ```

   ```bash
   git commit -m "feat: viết kịch bản đọc trộm dữ liệu trên Wi-Fi công cộng"
   ```

7. **Kiểm tra mình đã hiểu.**

   <details>
   <summary>Prompt kiểm tra hiểu</summary>

   ```text
   Phần mock API của TASK-05 gần xong. Kiểm tra giúp tôi xem mình có hiểu thật không.

   1. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Vì sao mọi trang gọi qua api mà không gọi fetch trực tiếp?
      - Hàm fold() bỏ dấu tiếng Việt bằng cách nào? Vì sao phải xử lý riêng chữ đ?
      - Hai lệnh editTable chạy cùng lúc thì mất dữ liệu thế nào? Biến lastEdit giải quyết ra sao?
      - GitHub Pages không chạy được JSON Server. Trang demo lấy dữ liệu từ đâu?
   2. Chỉ ra 3 chỗ còn yếu trong phần tôi vừa làm, xếp theo mức quan trọng. Chưa sửa, để tôi chọn.
   ```

   </details>

8. **Giảng lại cho Bách và Hải Anh.** Năm phút, trong lúc trao đổi buổi tối: một trang lấy dữ liệu thế nào, bốn tham số `?state=`, `?reset=1` dùng khi nào. Trả lời được câu hỏi của hai bạn là xong.

<a id="man-22"></a>

### Bước 3 · Màn 22 · Thông báo

Trang: <http://localhost:3000/notifications.html>. Vào nhanh vai Sinh viên, sau đó thử cả vai Quản trị viên.

1. **Xem thiết kế.** [máy tính 22](../../design/mockups/desktop/22-notifications.png), [điện thoại 22](../../design/mockups/mobile/22-notifications.png), [wireframe 22](../../design/mockups/wireframe/22-notifications.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `22 · Thông báo / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-05`. Khung 22 (máy tính, điện thoại và wireframe) thừa một dòng thông báo bị lặp: xóa đi.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 22</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-05, màn 22 Thông báo
   - Người dùng: mọi vai trò. Họ cần: nhận phản hồi.
   - Nhiệm vụ: Xem thông báo chấm bài, đánh dấu đã đọc.
   - Vì sao có màn này: P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
   - CRUD: R/U.
   - Nhánh: feature/task-05-mock-api-thong-bao, tôi đã tạo sẵn.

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

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add notifications.html css/pages/notifications.css js/pages/notifications.js
   ```

   ```bash
   git commit -m "feat: danh sách thông báo và lọc chưa đọc"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: đánh dấu đã đọc từng cái và tất cả`
   - `style: thông báo trên điện thoại`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - sv@ có 3 thông báo, 1 chưa đọc. Chuông hiện số 1.
   - Mở thông báo đầu: tới bảng điều khiển, quay lại thấy đã đọc.
   - admin@ có 2 thông báo chưa đọc, dẫn đúng tới Quản lý người dùng và Cấu hình.
   - `?state=empty` hiện trạng thái rỗng.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 22</summary>

   ```text
   Bản nháp màn 22 (Thông báo) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/notifications.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Vì sao phải await update trước khi đổi location.href?
      - api.js xếp hàng các lần ghi bằng biến lastEdit. Bỏ hàng đợi đó thì nút “Đánh dấu tất cả đã đọc” hỏng thế nào?
      - Vì sao chấm đỏ cần thêm chữ ẩn?
   4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
   5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
   ```

   </details>

### Bước 4 · Mở PR

1. **Kiểm tra lần cuối.**

   ```bash
   npm run check
   ```

   Phải thấy dòng bắt đầu bằng “Ổn”.

2. **Khai báo dùng AI.** Mở `docs/ai-usage-report.md`, điền dòng `TASK-05` trong bảng của bạn. Khó nhớ thì nhờ AI [phỏng vấn](README.md#khai-báo-dùng-ai).

   ```bash
   git add docs/ai-usage-report.md
   ```

   ```bash
   git commit -m "docs: khai báo dùng AI cho TASK-05"
   ```

3. **Đẩy lên GitHub.**

   ```bash
   git push -u origin feature/task-05-mock-api-thong-bao
   ```

4. **Tạo PR.** Mở [trang tạo PR](https://github.com/hmmsmh/cse122-securelearn-data/compare/dev...feature/task-05-mock-api-thong-bao?quick_pull=1&title=feat%3A+mock+API+v%C3%A0+trang+th%C3%B4ng+b%C3%A1o+(TASK-05)), tiêu đề đã điền sẵn. Điền vào mẫu:

   - Mã: `TASK-05`
   - Màn hình: `22`
   - Giải quyết: `P4 → O3, O5`
   - “Thay đổi và vì sao”: viết bằng lời của bạn
   - Ảnh: chụp từng màn ở máy tính và điện thoại, kéo thả vào

   Ở cột bên phải, mục **Reviewers**, chọn **Hải Anh**. Bấm **Create pull request**.

5. **Báo trên Trello.** Dán link PR vào [thẻ](https://trello.com/c/vZepaIae), kéo sang **CHỜ DUYỆT**.

### Bước 5 · Quay video và merge

Làm khi Hải Anh đã bấm **Approve**. Mỗi màn một video, theo [7 mục bắt buộc](../video-obs.md). Mục 5 và 6 của video là thay đổi nhỏ dưới đây: sửa, tải lại trang cho thấy kết quả, commit và đẩy lên ngay trong lúc quay. Mục 7 là thao tác Hải Anh yêu cầu trong PR.

1. **Về đúng nhánh của việc này.** Vừa duyệt PR cho bạn khác thì máy vẫn đang ở nhánh của bạn đó. Gõ lệnh dưới, rồi tắt và chạy lại `npm start`:

   ```bash
   git switch feature/task-05-mock-api-thong-bao
   ```

2. **Màn 22, tệp `SV2-08-notifications.mp4`.** Thêm nhóm theo ngày: “Hôm nay”, “Trước đó”.

   ```bash
   git commit -am "feat: nhóm thông báo theo ngày"
   ```

   ```bash
   git push
   ```

3. **Dán link vào thẻ Trello.** Tải video lên YouTube (Không công khai) hoặc Google Drive. Trên [thẻ TASK-05](https://trello.com/c/vZepaIae), mỗi màn ghi một dòng: số màn, link video, mã commit vừa đọc trong video.

4. **Merge.** Trên trang PR bấm **Merge pull request**, **Confirm merge**, rồi **Delete branch**. Nút hiện chữ Squash hay Rebase thì bấm mũi tên cạnh nút, chọn lại **Create a merge commit**, để giữ đúng mã commit trong video. Kéo thẻ Trello sang **HOÀN THÀNH**. Nút merge bị khóa vì xung đột thì xem [cách gỡ](../huong-dan.md#xung-dot).

---

<a id="task-10"></a>

## TASK-10 · Tiến độ sinh viên và phòng thí nghiệm mã hóa

Bảng điều khiển của sinh viên và sáu bài thực hành mã hóa, xác thực.

| | |
| --- | --- |
| Hạn | **22:00 ngày 25/12/2026**, mở PR trước 20:00 |
| Màn hình | [04 Bảng điều khiển sinh viên](#man-04), [07 Crypto & Auth Lab](#man-07) |
| Cần có trước | Không |
| Ai đang chờ | Bách ở TASK-09; chính bạn ở TASK-11, TASK-12 |
| Người duyệt PR | Đinh Hải Anh |

### Bước 1 · Mở việc

Trên Trello kéo [thẻ TASK-10](https://trello.com/c/XeUFZPri) sang **ĐANG LÀM**. Tắt `npm start` nếu đang chạy (Ctrl+C), rồi gõ từng lệnh:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c feature/task-10-tien-do-ma-hoa
```

```bash
npm start
```

Từ đây dùng một cửa sổ terminal khác để gõ lệnh, cửa sổ này để `npm start` chạy.

<a id="man-04"></a>

### Bước 2 · Màn 04 · Bảng điều khiển sinh viên

Trang: <http://localhost:3000/pages/student/student-dashboard.html>. Vào nhanh vai Sinh viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 04](../../design/mockups/desktop/04-student-dashboard.png), [máy tính 04b](../../design/mockups/desktop/04b-student-dashboard-doc-bai-giang.png), [điện thoại 04](../../design/mockups/mobile/04-student-dashboard.png), [wireframe 04](../../design/mockups/wireframe/04-student-dashboard.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `04 · Bảng điều khiển sinh viên / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-10`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 04</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-10, màn 04 Bảng điều khiển sinh viên
   - Người dùng: Sinh viên. Họ cần: theo dõi tiến độ.
   - Nhiệm vụ: Xem điểm, mức hoàn thành các module, đọc bài giảng.
   - Vì sao có màn này: P2 (nhận thức bảo mật còn yếu); P3 (mã hóa và xác thực trừu tượng, dễ nhầm). Mục tiêu dự án: O1 (hành trình người dùng rõ ràng); O3 (CRUD và trạng thái nghiệp vụ).
   - CRUD: R.
   - Nhánh: feature/task-10-tien-do-ma-hoa, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - pages/student/student-dashboard.html
   - css/pages/student-dashboard.css
   - js/pages/student-dashboard.js
   - js/modules/lesson-view.js (đang là bản tạm, màn 11 dùng lại)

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

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/student/student-dashboard.html css/pages/student-dashboard.css js/pages/student-dashboard.js js/modules/lesson-view.js
   ```

   ```bash
   git commit -m "feat: bảng điều khiển sinh viên với tiến độ và bài đã nộp"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: đọc bài giảng và đánh dấu đã học`
   - `style: bảng điều khiển sinh viên trên điện thoại`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Tài khoản sv@: bài giảng 4/9, mô phỏng 2/4, bài nhận thức đạt 1/4, phòng thí nghiệm 2/6. Sai số nào thì xem lại cách đếm.
   - Việc nên làm tiếp của sv@ là mô phỏng Brute-force.
   - Đăng nhập khanh@securelearn.test: việc nên làm tiếp là học lại chương 4 vì bài chương đó Chưa đạt.
   - Đọc bài 2, bấm Đánh dấu đã học: thanh thành 5/9, tải lại vẫn 5/9.
   - Mở hộp thoại bằng Enter, đóng bằng Esc, con trỏ quay về đúng nút vừa bấm.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 04</summary>

   ```text
   Bản nháp màn 04 (Bảng điều khiển sinh viên) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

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

   </details>

<a id="man-07"></a>

### Bước 3 · Màn 07 · Crypto & Auth Lab

Trang: <http://localhost:3000/pages/student/student-crypto-auth.html>. Vào nhanh vai Sinh viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 07](../../design/mockups/desktop/07-student-crypto-auth.png), [máy tính 07b](../../design/mockups/desktop/07b-student-crypto-auth-cay-mat-khau.png), [máy tính 07c](../../design/mockups/desktop/07c-student-crypto-auth-ma-tran-xac-thuc.png), [điện thoại 07](../../design/mockups/mobile/07-student-crypto-auth.png), [wireframe 07](../../design/mockups/wireframe/07-student-crypto-auth.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `07 · Crypto & Auth Lab / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-10`.

3. **Tự viết phần lõi trước, AI chỉ hướng dẫn.** Khoảng 30 phút.

   <details>
   <summary>Prompt nhờ AI làm mentor</summary>

   ```text
   Đừng viết toàn bộ. Hãy là mentor hướng dẫn tôi từng bước viết phần Caesar: đổi chữ sang số, cộng khóa, chia lấy dư, đổi lại thành chữ.
   - Mỗi lần chỉ giao một bước nhỏ, chờ tôi dán code rồi nhận xét.
   - Tôi bí thì gợi ý bằng câu hỏi trước. Vẫn bí mới đưa một đoạn code tối đa 10 dòng.
   - Xong hết thì hỏi tôi 5 câu để kiểm tra tôi có hiểu thật không.
   ```

   </details>

4. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 07</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-10, màn 07 Crypto & Auth Lab
   - Người dùng: Sinh viên. Họ cần: hiểu mã hóa / xác thực.
   - Nhiệm vụ: Thử mã hóa, đo mật khẩu, xem cây mật khẩu và ma trận xác thực.
   - Vì sao có màn này: P3 (mã hóa và xác thực trừu tượng, dễ nhầm). Mục tiêu dự án: O4 (mô phỏng từng bước và bài nhận thức tương tác).
   - CRUD: C/R/U — Lưu.
   - Nhánh: feature/task-10-tien-do-ma-hoa, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - pages/student/student-crypto-auth.html
   - css/pages/student-crypto-auth.css
   - js/pages/student-crypto-auth.js
   - js/modules/password-strength.js (đang là bản tạm, màn 18, 19, 20 dùng lại)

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

   </details>

5. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/student/student-crypto-auth.html css/pages/student-crypto-auth.css js/pages/student-crypto-auth.js js/modules/password-strength.js
   ```

   ```bash
   git commit -m "feat: phòng thí nghiệm Caesar và RSA số nhỏ"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: hàm băm và chữ ký số`
   - `feat: đo độ mạnh mật khẩu và cây mật khẩu`
   - `feat: ma trận xác thực ghép hai yếu tố`
   - `style: phòng thí nghiệm trên điện thoại`

6. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - HEN GAP O THU VIEN với khóa 3 ra KHQ JDS R WKX YLHQ.
   - RSA: chữ H là 8, mã là 17, giải lại ra 8.
   - SHA-256 của abc bắt đầu bằng ba7816bf và kết thúc bằng f20015ad.
   - Ký xong đổi một dấu phẩy thì chữ ký không khớp, đổi lại thì khớp.
   - matkhau123 là Rất yếu. meo-Xanh-an-pho-2 là Rất mạnh, đạt 5/5 tiêu chí.
   - Mật khẩu ghép khóa bảo mật chống được 5/5. OTP SMS ghép ứng dụng tạo mã thì có cảnh báo cùng nhóm.
   - Lưu một bài hai lần, progress vẫn chỉ có một bản ghi cho bài đó.

7. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 07</summary>

   ```text
   Bản nháp màn 07 (Crypto & Auth Lab) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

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

   </details>

### Bước 4 · Mở PR

1. **Kiểm tra lần cuối.**

   ```bash
   npm run check
   ```

   Phải thấy dòng bắt đầu bằng “Ổn”.

2. **Khai báo dùng AI.** Mở `docs/ai-usage-report.md`, điền dòng `TASK-10` trong bảng của bạn. Khó nhớ thì nhờ AI [phỏng vấn](README.md#khai-báo-dùng-ai).

   ```bash
   git add docs/ai-usage-report.md
   ```

   ```bash
   git commit -m "docs: khai báo dùng AI cho TASK-10"
   ```

3. **Đẩy lên GitHub.**

   ```bash
   git push -u origin feature/task-10-tien-do-ma-hoa
   ```

4. **Tạo PR.** Mở [trang tạo PR](https://github.com/hmmsmh/cse122-securelearn-data/compare/dev...feature/task-10-tien-do-ma-hoa?quick_pull=1&title=feat%3A+ti%E1%BA%BFn+%C4%91%E1%BB%99+sinh+vi%C3%AAn+v%C3%A0+ph%C3%B2ng+th%C3%AD+nghi%E1%BB%87m+m%C3%A3+h%C3%B3a+(TASK-10)), tiêu đề đã điền sẵn. Điền vào mẫu:

   - Mã: `TASK-10`
   - Màn hình: `04, 07`
   - Giải quyết: `P2, P3 → O1, O3, O4`
   - “Thay đổi và vì sao”: viết bằng lời của bạn
   - Ảnh: chụp từng màn ở máy tính và điện thoại, kéo thả vào

   Ở cột bên phải, mục **Reviewers**, chọn **Hải Anh**. Bấm **Create pull request**.

5. **Báo trên Trello.** Dán link PR vào [thẻ](https://trello.com/c/XeUFZPri), kéo sang **CHỜ DUYỆT**. Trong lúc chờ, [duyệt PR](../huong-dan.md#duyet-pr) [TASK-04](SV1-tran-xuan-bach.md#task-04) của Bách.

### Bước 5 · Quay video và merge

Làm khi Hải Anh đã bấm **Approve**. Mỗi màn một video, theo [7 mục bắt buộc](../video-obs.md). Mục 5 và 6 của video là thay đổi nhỏ dưới đây: sửa, tải lại trang cho thấy kết quả, commit và đẩy lên ngay trong lúc quay. Mục 7 là thao tác Hải Anh yêu cầu trong PR.

1. **Về đúng nhánh của việc này.** Vừa duyệt PR cho bạn khác thì máy vẫn đang ở nhánh của bạn đó. Gõ lệnh dưới, rồi tắt và chạy lại `npm start`:

   ```bash
   git switch feature/task-10-tien-do-ma-hoa
   ```

2. **Màn 04, tệp `SV2-01-student-dashboard.mp4`.** Thêm chip “Chưa đạt” vào hàng lọc bài đã nộp.

   ```bash
   git commit -am "feat: lọc bài nộp chưa đạt"
   ```

   ```bash
   git push
   ```

3. **Màn 07, tệp `SV2-02-student-crypto-auth.mp4`.** Đổi khóa mặc định của Caesar từ 3 sang 13, chạy lại và giải thích vì sao mã hóa hai lần bằng khóa 13 lại ra bản rõ.

   ```bash
   git commit -am "feat: đổi khóa Caesar mặc định thành 13"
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

4. **Dán link vào thẻ Trello.** Tải video lên YouTube (Không công khai) hoặc Google Drive. Trên [thẻ TASK-10](https://trello.com/c/XeUFZPri), mỗi màn ghi một dòng: số màn, link video, mã commit vừa đọc trong video.

5. **Merge.** Trên trang PR bấm **Merge pull request**, **Confirm merge**, rồi **Delete branch**. Nút hiện chữ Squash hay Rebase thì bấm mũi tên cạnh nút, chọn lại **Create a merge commit**, để giữ đúng mã commit trong video. Kéo thẻ Trello sang **HOÀN THÀNH**. Nút merge bị khóa vì xung đột thì xem [cách gỡ](../huong-dan.md#xung-dot).

---

<a id="task-11"></a>

## TASK-11 · Soạn tình huống và bài tập

Hai màn để giảng viên soạn học liệu, có xem thử trước khi mở cho lớp.

| | |
| --- | --- |
| Hạn | **22:00 ngày 26/12/2026**, mở PR trước 20:00 |
| Màn hình | [10 Xây tình huống mô phỏng](#man-10), [11 Xây bài tập](#man-11) |
| Cần có trước | `js/modules/attack-sim.js` từ TASK-04 (Bách); `js/modules/awareness.js` từ TASK-04 (Bách); `js/modules/lesson-view.js` từ TASK-10 (Huy). Chưa merge thì bản tạm trong tệp vẫn chạy được |
| Ai đang chờ | Không ai |
| Người duyệt PR | Đinh Hải Anh |

### Bước 1 · Mở việc

Trên Trello kéo [thẻ TASK-11](https://trello.com/c/gaVMajql) sang **ĐANG LÀM**. Tắt `npm start` nếu đang chạy (Ctrl+C), rồi gõ từng lệnh:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c feature/task-11-soan-hoc-lieu
```

```bash
npm start
```

Từ đây dùng một cửa sổ terminal khác để gõ lệnh, cửa sổ này để `npm start` chạy.

<a id="man-10"></a>

### Bước 2 · Màn 10 · Xây tình huống mô phỏng

Trang: <http://localhost:3000/pages/teacher/teacher-attack-scenario-build.html>. Vào nhanh vai Giảng viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 10](../../design/mockups/desktop/10-teacher-attack-scenario-build.png), [điện thoại 10](../../design/mockups/mobile/10-teacher-attack-scenario-build.png), [wireframe 10](../../design/mockups/wireframe/10-teacher-attack-scenario-build.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `10 · Xây tình huống mô phỏng / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-11`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 10</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-11, màn 10 Xây tình huống mô phỏng
   - Người dùng: Giảng viên. Họ cần: dựng kịch bản.
   - Nhiệm vụ: Dựng kịch bản tấn công / phòng thủ từng bước cho học liệu.
   - Vì sao có màn này: P1 (khó hình dung diễn biến một cuộc tấn công); P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
   - CRUD: C/R/U.
   - Nhánh: feature/task-11-soan-hoc-lieu, tôi đã tạo sẵn.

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
   - Tạo tình huống Phishing mới, chưa có bước nào đã bấm “Mở cho lớp”: báo thiếu gì, trạng thái không đổi.
   - Viết đủ 3 bước cho tình huống đó, mở cho lớp, sang vai sinh viên chạy được.
   - Gõ {input} trong ô dữ liệu, bản xem thử thay bằng dữ liệu sinh viên chọn.
   - Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

   Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/teacher/teacher-attack-scenario-build.html css/pages/teacher-attack-scenario-build.css js/pages/teacher-attack-scenario-build.js
   ```

   ```bash
   git commit -m "feat: danh sách và form soạn tình huống"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: thêm, xóa, đổi thứ tự bước mô phỏng`
   - `feat: xem thử bản nháp trước khi mở cho lớp`
   - `fix: giữ đúng bước bị chặn khi đổi thứ tự`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Đưa bước 3 của tình huống SQL lên trên: “Dừng ở bước” tự thành 2.
   - Xem thử tình huống SQL: dừng đúng bước đã chọn, có vạch chặn.
   - Tạo tình huống Phishing mới, chưa có bước nào đã bấm “Mở cho lớp”: báo thiếu gì, trạng thái không đổi.
   - Viết đủ 3 bước cho tình huống đó, mở cho lớp, sang vai sinh viên chạy được.
   - Gõ {input} trong ô dữ liệu, bản xem thử thay bằng dữ liệu sinh viên chọn.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 10</summary>

   ```text
   Bản nháp màn 10 (Xây tình huống mô phỏng) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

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

   </details>

<a id="man-11"></a>

### Bước 3 · Màn 11 · Xây bài tập

Trang: <http://localhost:3000/pages/teacher/teacher-exercise-build.html>. Vào nhanh vai Giảng viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 11](../../design/mockups/desktop/11-teacher-exercise-build.png), [máy tính 11b](../../design/mockups/desktop/11b-teacher-exercise-build-sua-cau-hoi.png), [điện thoại 11](../../design/mockups/mobile/11-teacher-exercise-build.png), [wireframe 11](../../design/mockups/wireframe/11-teacher-exercise-build.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `11 · Xây bài tập / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-11`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 11</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-11, màn 11 Xây bài tập
   - Người dùng: Giảng viên. Họ cần: dựng học liệu.
   - Nhiệm vụ: Tạo bài tập nhận thức kèm đáp án giải thích, soạn bài giảng.
   - Vì sao có màn này: P2 (nhận thức bảo mật còn yếu); P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
   - CRUD: C/R/U/D — Vô hiệu hóa.
   - Nhánh: feature/task-11-soan-hoc-lieu, tôi đã tạo sẵn.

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

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/teacher/teacher-exercise-build.html css/pages/teacher-exercise-build.css js/pages/teacher-exercise-build.js
   ```

   ```bash
   git commit -m "feat: danh sách câu hỏi có tìm kiếm và bộ lọc"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: soạn câu hỏi kèm xem trước như sinh viên thấy`
   - `feat: soạn bài giảng theo khối nội dung`
   - `fix: chặn lưu khi lời giải thích quá ngắn`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Chọn chương 4 thấy đúng 8 câu. Gõ “ngan hang” không dấu ra một câu.
   - Giải thích 19 ký tự thì không lưu được, con trỏ nhảy vào ô đó.
   - Tạo câu hỏi ở chương 1, bấm Mở, sang vai sinh viên thấy câu đó trong bài chương 1.
   - Vô hiệu hóa câu 4 thì bài chương 4 của sinh viên còn 5 tình huống, bài đã nộp cũ vẫn xem được.
   - Dán `<script>alert(1)</script>` vào ô Nội dung: khung xem trước hiện chữ, không chạy.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 11</summary>

   ```text
   Bản nháp màn 11 (Xây bài tập) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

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

   </details>

### Bước 4 · Mở PR

1. **Kiểm tra lần cuối.**

   ```bash
   npm run check
   ```

   Phải thấy dòng bắt đầu bằng “Ổn”.

2. **Khai báo dùng AI.** Mở `docs/ai-usage-report.md`, điền dòng `TASK-11` trong bảng của bạn. Khó nhớ thì nhờ AI [phỏng vấn](README.md#khai-báo-dùng-ai).

   ```bash
   git add docs/ai-usage-report.md
   ```

   ```bash
   git commit -m "docs: khai báo dùng AI cho TASK-11"
   ```

3. **Đẩy lên GitHub.**

   ```bash
   git push -u origin feature/task-11-soan-hoc-lieu
   ```

4. **Tạo PR.** Mở [trang tạo PR](https://github.com/hmmsmh/cse122-securelearn-data/compare/dev...feature/task-11-soan-hoc-lieu?quick_pull=1&title=feat%3A+so%E1%BA%A1n+t%C3%ACnh+hu%E1%BB%91ng+v%C3%A0+b%C3%A0i+t%E1%BA%ADp+(TASK-11)), tiêu đề đã điền sẵn. Điền vào mẫu:

   - Mã: `TASK-11`
   - Màn hình: `10, 11`
   - Giải quyết: `P1, P2, P4 → O3`
   - “Thay đổi và vì sao”: viết bằng lời của bạn
   - Ảnh: chụp từng màn ở máy tính và điện thoại, kéo thả vào

   Ở cột bên phải, mục **Reviewers**, chọn **Hải Anh**. Bấm **Create pull request**.

5. **Báo trên Trello.** Dán link PR vào [thẻ](https://trello.com/c/gaVMajql), kéo sang **CHỜ DUYỆT**. Trong lúc chờ, [duyệt PR](../huong-dan.md#duyet-pr) [TASK-02](SV1-tran-xuan-bach.md#task-02) của Bách.

### Bước 5 · Quay video và merge

Làm khi Hải Anh đã bấm **Approve**. Mỗi màn một video, theo [7 mục bắt buộc](../video-obs.md). Mục 5 và 6 của video là thay đổi nhỏ dưới đây: sửa, tải lại trang cho thấy kết quả, commit và đẩy lên ngay trong lúc quay. Mục 7 là thao tác Hải Anh yêu cầu trong PR.

1. **Về đúng nhánh của việc này.** Vừa duyệt PR cho bạn khác thì máy vẫn đang ở nhánh của bạn đó. Gõ lệnh dưới, rồi tắt và chạy lại `npm start`:

   ```bash
   git switch feature/task-11-soan-hoc-lieu
   ```

2. **Màn 10, tệp `SV2-03-teacher-attack-scenario-build.mp4`.** Thêm mức độ “Nâng cao” vào ô Mức độ, lưu một tình huống với mức đó rồi xem ở vai sinh viên.

   ```bash
   git commit -am "feat: thêm mức độ Nâng cao cho tình huống"
   ```

   ```bash
   git push
   ```

3. **Màn 11, tệp `SV2-04-teacher-exercise-build.mp4`.** Đổi mức tối thiểu của ô Giải thích từ 20 lên 40 ký tự, mở một câu cũ rồi lưu để thấy thông báo đổi theo.

   ```bash
   git commit -am "feat: yêu cầu lời giải thích tối thiểu 40 ký tự"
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

4. **Dán link vào thẻ Trello.** Tải video lên YouTube (Không công khai) hoặc Google Drive. Trên [thẻ TASK-11](https://trello.com/c/gaVMajql), mỗi màn ghi một dòng: số màn, link video, mã commit vừa đọc trong video.

5. **Merge.** Trên trang PR bấm **Merge pull request**, **Confirm merge**, rồi **Delete branch**. Nút hiện chữ Squash hay Rebase thì bấm mũi tên cạnh nút, chọn lại **Create a merge commit**, để giữ đúng mã commit trong video. Kéo thẻ Trello sang **HOÀN THÀNH**. Nút merge bị khóa vì xung đột thì xem [cách gỡ](../huong-dan.md#xung-dot).

---

<a id="task-12"></a>

## TASK-12 · Chấm bài, quên mật khẩu, hồ sơ

Màn chấm bài của giảng viên và hai màn dùng chung về tài khoản.

| | |
| --- | --- |
| Hạn | **22:00 ngày 27/12/2026**, mở PR trước 20:00 |
| Màn hình | [12 Chấm bài](#man-12), [19 Quên mật khẩu](#man-19), [20 Hồ sơ cá nhân](#man-20) |
| Cần có trước | `js/modules/awareness.js` từ TASK-04 (Bách); `js/modules/password-strength.js` từ TASK-10 (Huy). Chưa merge thì bản tạm trong tệp vẫn chạy được |
| Ai đang chờ | Không ai |
| Người duyệt PR | Đinh Hải Anh |

### Bước 1 · Mở việc

Trên Trello kéo [thẻ TASK-12](https://trello.com/c/ZN5pgnlD) sang **ĐANG LÀM**. Tắt `npm start` nếu đang chạy (Ctrl+C), rồi gõ từng lệnh:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c feature/task-12-cham-bai-ho-so
```

```bash
npm start
```

Từ đây dùng một cửa sổ terminal khác để gõ lệnh, cửa sổ này để `npm start` chạy.

<a id="man-12"></a>

### Bước 2 · Màn 12 · Chấm bài

Trang: <http://localhost:3000/pages/teacher/teacher-grading.html>. Vào nhanh vai Giảng viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 12](../../design/mockups/desktop/12-teacher-grading.png), [điện thoại 12](../../design/mockups/mobile/12-teacher-grading.png), [wireframe 12](../../design/mockups/wireframe/12-teacher-grading.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `12 · Chấm bài / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-12`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 12</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-12, màn 12 Chấm bài
   - Người dùng: Giảng viên. Họ cần: chấm & phản hồi.
   - Nhiệm vụ: Duyệt bài nộp nhận thức, chấm điểm, nhận xét.
   - Vì sao có màn này: P4 (giảng viên khó giao và chấm nhất quán). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
   - CRUD: R/U — Đang chờ/Đạt/Chưa đạt.
   - Nhánh: feature/task-12-cham-bai-ho-so, tôi đã tạo sẵn.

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

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/teacher/teacher-grading.html css/pages/teacher-grading.css js/pages/teacher-grading.js
   ```

   ```bash
   git commit -m "feat: danh sách bài nộp theo trạng thái"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: chấm điểm, nhận xét và báo cho sinh viên`
   - `fix: nhận điểm viết bằng dấu phẩy`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Số trên chip lúc đầu: Đang chờ 3, Đạt 3, Chưa đạt 2, Đã hủy 1.
   - Chấm bài của Lê Gia Khánh 6,5 điểm: chip thành 2, 4, 2, 1 và bài kế tiếp mở ra.
   - Nhập 11 hoặc để trống nhận xét thì báo lỗi dưới ô.
   - Đăng nhập khanh@securelearn.test: chuông có thông báo mới, bảng điều khiển hiện điểm và nhận xét.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 12</summary>

   ```text
   Bản nháp màn 12 (Chấm bài) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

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

   </details>

<a id="man-19"></a>

### Bước 3 · Màn 19 · Quên mật khẩu

Trang: <http://localhost:3000/forgot-password.html>.

1. **Xem thiết kế.** [máy tính 19](../../design/mockups/desktop/19-forgot-password.png), [điện thoại 19](../../design/mockups/mobile/19-forgot-password.png), [wireframe 19](../../design/mockups/wireframe/19-forgot-password.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `19 · Quên mật khẩu / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-12`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 19</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-12, màn 19 Quên mật khẩu
   - Người dùng: mọi vai trò. Họ cần: lấy lại tài khoản.
   - Nhiệm vụ: Đặt lại mật khẩu qua 3 bước với mã giả lập.
   - Vì sao có màn này: P3 (mã hóa và xác thực trừu tượng, dễ nhầm). Mục tiêu dự án: O1 (hành trình người dùng rõ ràng).
   - CRUD: U.
   - Nhánh: feature/task-12-cham-bai-ho-so, tôi đã tạo sẵn.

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
   - Thử xong thì tắt và chạy lại npm start để đưa tài khoản mẫu về như cũ.
   - Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

   Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add forgot-password.html css/pages/forgot-password.css js/pages/forgot-password.js
   ```

   ```bash
   git commit -m "feat: đặt lại mật khẩu qua ba bước"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: đếm ngược và giới hạn số lần nhập mã`
   - `style: trang đặt lại mật khẩu trên điện thoại`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Đi trọn ba bước với sv@, đăng nhập lại bằng mật khẩu mới được, mật khẩu cũ báo sai.
   - Để quá 2 phút: ô mã bị khóa và mời gửi lại.
   - Email lạ: câu thông báo giống hệt email có thật.
   - Thử xong thì tắt và chạy lại npm start để đưa tài khoản mẫu về như cũ.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 19</summary>

   ```text
   Bản nháp màn 19 (Quên mật khẩu) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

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

   </details>

<a id="man-20"></a>

### Bước 4 · Màn 20 · Hồ sơ cá nhân

Trang: <http://localhost:3000/profile.html>. Vào nhanh bằng vai trò nào cũng được.

1. **Xem thiết kế.** [máy tính 20](../../design/mockups/desktop/20-profile.png), [điện thoại 20](../../design/mockups/mobile/20-profile.png), [wireframe 20](../../design/mockups/wireframe/20-profile.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `20 · Hồ sơ cá nhân / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-12`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 20</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-12, màn 20 Hồ sơ cá nhân
   - Người dùng: mọi vai trò. Họ cần: quản lý hồ sơ.
   - Nhiệm vụ: Sửa họ tên, đổi mật khẩu.
   - Vì sao có màn này: O3 (CRUD và trạng thái nghiệp vụ).
   - CRUD: R/U.
   - Nhánh: feature/task-12-cham-bai-ho-so, tôi đã tạo sẵn.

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

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add profile.html css/pages/profile.css js/pages/profile.js
   ```

   ```bash
   git commit -m "feat: sửa thông tin hồ sơ"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: đổi mật khẩu có kiểm tra mật khẩu hiện tại`
   - `style: hồ sơ một cột trên điện thoại`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Đổi tên xong, tên trên đầu trang đổi ngay, tải lại vẫn giữ.
   - Nhập sai mật khẩu hiện tại: báo lỗi đúng ô đó.
   - Hai lần nhập khác nhau: “Hai lần nhập chưa giống nhau.”
   - Đăng xuất, đăng nhập bằng mật khẩu mới được.
   - Đặt tên `<i>An</i>`: đầu trang hiện đúng chữ đó, không nghiêng.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 20</summary>

   ```text
   Bản nháp màn 20 (Hồ sơ cá nhân) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/profile.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Vì sao phải nhập lại mật khẩu hiện tại dù đang đăng nhập?
      - readonly khác disabled thế nào? Trình đọc màn hình xử lý ra sao?
      - Vì sao phải gọi lại startSession() sau khi đổi tên?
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

2. **Khai báo dùng AI.** Mở `docs/ai-usage-report.md`, điền dòng `TASK-12` trong bảng của bạn. Khó nhớ thì nhờ AI [phỏng vấn](README.md#khai-báo-dùng-ai).

   ```bash
   git add docs/ai-usage-report.md
   ```

   ```bash
   git commit -m "docs: khai báo dùng AI cho TASK-12"
   ```

3. **Đẩy lên GitHub.**

   ```bash
   git push -u origin feature/task-12-cham-bai-ho-so
   ```

4. **Tạo PR.** Mở [trang tạo PR](https://github.com/hmmsmh/cse122-securelearn-data/compare/dev...feature/task-12-cham-bai-ho-so?quick_pull=1&title=feat%3A+ch%E1%BA%A5m+b%C3%A0i%2C+qu%C3%AAn+m%E1%BA%ADt+kh%E1%BA%A9u%2C+h%E1%BB%93+s%C6%A1+(TASK-12)), tiêu đề đã điền sẵn. Điền vào mẫu:

   - Mã: `TASK-12`
   - Màn hình: `12, 19, 20`
   - Giải quyết: `P3, P4 → O1, O3`
   - “Thay đổi và vì sao”: viết bằng lời của bạn
   - Ảnh: chụp từng màn ở máy tính và điện thoại, kéo thả vào

   Ở cột bên phải, mục **Reviewers**, chọn **Hải Anh**. Bấm **Create pull request**.

5. **Báo trên Trello.** Dán link PR vào [thẻ](https://trello.com/c/ZN5pgnlD), kéo sang **CHỜ DUYỆT**. Trong lúc chờ, [duyệt PR](../huong-dan.md#duyet-pr) [TASK-09](SV1-tran-xuan-bach.md#task-09) của Bách.

### Bước 6 · Quay video và merge

Làm khi Hải Anh đã bấm **Approve**. Mỗi màn một video, theo [7 mục bắt buộc](../video-obs.md). Mục 5 và 6 của video là thay đổi nhỏ dưới đây: sửa, tải lại trang cho thấy kết quả, commit và đẩy lên ngay trong lúc quay. Mục 7 là thao tác Hải Anh yêu cầu trong PR.

1. **Về đúng nhánh của việc này.** Vừa duyệt PR cho bạn khác thì máy vẫn đang ở nhánh của bạn đó. Gõ lệnh dưới, rồi tắt và chạy lại `npm start`:

   ```bash
   git switch feature/task-12-cham-bai-ho-so
   ```

2. **Màn 12, tệp `SV2-05-teacher-grading.mp4`.** Thêm chip “Tất cả” vào hàng lọc trạng thái.

   ```bash
   git commit -am "feat: xem tất cả bài nộp"
   ```

   ```bash
   git push
   ```

3. **Màn 19, tệp `SV2-06-forgot-password.mp4`.** Đổi thời gian sống của mã từ 120 xuống 20 giây, chạy lại để thấy mã hết hạn.

   ```bash
   git commit -am "feat: rút thời gian sống của mã còn 20 giây"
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

4. **Màn 20, tệp `SV2-07-profile.mp4`.** Thêm ô “Số điện thoại” không bắt buộc, có nhập thì phải đủ 10 chữ số.

   ```bash
   git commit -am "feat: thêm số điện thoại vào hồ sơ"
   ```

   ```bash
   git push
   ```

5. **Dán link vào thẻ Trello.** Tải video lên YouTube (Không công khai) hoặc Google Drive. Trên [thẻ TASK-12](https://trello.com/c/ZN5pgnlD), mỗi màn ghi một dòng: số màn, link video, mã commit vừa đọc trong video.

6. **Merge.** Trên trang PR bấm **Merge pull request**, **Confirm merge**, rồi **Delete branch**. Nút hiện chữ Squash hay Rebase thì bấm mũi tên cạnh nút, chọn lại **Create a merge commit**, để giữ đúng mã commit trong video. Kéo thẻ Trello sang **HOÀN THÀNH**. Nút merge bị khóa vì xung đột thì xem [cách gỡ](../huong-dan.md#xung-dot).

---

<a id="task-07"></a>

## TASK-07 · Kiểm thử đa trình duyệt

Chạy ba luồng đầu-cuối trên Chrome, Edge, Firefox và một điện thoại thật, ghi kết quả vào bảng có sẵn.

| | |
| --- | --- |
| Hạn | **18:00 ngày 28/12/2026**, mở PR trước 17:00 |
| Màn hình | Không có, nên không phải quay video |
| Cần có trước | TASK-03 (Bách) |
| Ai đang chờ | Hải Anh ở TASK-08 |
| Người duyệt PR | Đinh Hải Anh |

### Bước 1 · Mở việc

Trên Trello kéo [thẻ TASK-07](https://trello.com/c/HHuPV1oN) sang **ĐANG LÀM**. Tắt `npm start` nếu đang chạy (Ctrl+C), rồi gõ từng lệnh:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c feature/task-07-kiem-thu
```

```bash
npm start
```

Từ đây dùng một cửa sổ terminal khác để gõ lệnh, cửa sổ này để `npm start` chạy.

### Bước 2 · Kiểm thử ba luồng và 24 màn

Bắt đầu sau 12:00 ngày 28/12, khi TASK-03 đã merge.

1. **Đưa bản mới lên trang demo.** Điện thoại chỉ thử được trên trang demo, mà trang demo chạy từ nhánh `main`. Mở [PR từ dev vào main](https://github.com/hmmsmh/cse122-securelearn-data/compare/main...dev?quick_pull=1&title=C%E1%BA%ADp+nh%E1%BA%ADt+trang+demo+tr%C6%B0%E1%BB%9Bc+khi+ki%E1%BB%83m+th%E1%BB%AD), bấm **Create pull request**, chọn Hải Anh ở **Reviewers**, Hải Anh duyệt thì merge. **Không** xóa nhánh `dev`. Chờ khoảng 2 phút rồi mở [trang demo](https://hmmsmh.github.io/cse122-securelearn-data/) kèm `?reset=1`.

2. **Điền phần Môi trường.** Mở `docs/test-report.md`. Ghi phiên bản từng trình duyệt (menu ba chấm, Trợ giúp, Giới thiệu) và tên điện thoại.

3. **Chạy ba luồng.** Mỗi luồng 8 bước, chạy trên Chrome, Edge, Firefox và điện thoại. Cột “Thấy gì là đúng” đã ghi sẵn. Đúng thì điền `✓`, sai thì điền mã lỗi `L1`, `L2`… Ô chưa thử thì để trống. Luồng có hai vai trò thì mở hai tab, mỗi tab một vai trò.

4. **Thử năm màn không nằm trong luồng nào.** Màn 03, 10, 19, 20, 24. Dùng phần **Tự thử** của từng màn trong tệp của người phụ trách.

5. **Rà 24 màn, mỗi màn chừng một phút.** Console không có dòng đỏ; đi hết trang bằng phím Tab, Enter, Esc; thêm `?state=loading`, `?state=empty`, `?state=error` thấy đúng trạng thái.

6. **Gặp lỗi thì ghi và giao đúng người.** Điền một dòng vào bảng Lỗi, nhắn chủ màn. Chủ màn sửa theo [cách sửa lỗi ngày 28](../huong-dan.md#sua-loi). Lỗi chặn luồng phải sửa trước 18:00.

   <details>
   <summary>Prompt viết báo lỗi</summary>

   ```text
   Tôi vừa gặp một lỗi khi kiểm thử SecureLearn. Hỏi tôi cho đủ rồi viết lại thành một dòng báo lỗi rõ ràng.
   - Trang và địa chỉ:
   - Trình duyệt:
   - Tôi đã bấm gì, theo thứ tự:
   - Tôi mong thấy:
   - Tôi thấy (kèm nguyên văn dòng đỏ trong Console nếu có):
   Sau đó cho biết lỗi này có chặn việc nộp bài không, vì sao. Không được tự điền “Đạt” cho ca nào tôi chưa chạy.
   ```

   </details>

7. **Thử lại chỗ đã sửa.** Trên đúng trình duyệt đã gặp lỗi. Hết lỗi thì điền cột “Đã sửa”.

8. **Commit.**

   ```bash
   git add docs/test-report.md
   ```

   ```bash
   git commit -m "docs: ghi kết quả kiểm thử ba luồng"
   ```

9. **Kiểm tra mình đã hiểu.**

   <details>
   <summary>Prompt kiểm tra hiểu</summary>

   ```text
   TASK-07 gần xong. Kiểm tra giúp tôi xem mình có hiểu thật không.

   1. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Vì sao phải thử điện thoại bằng trang demo (https) mà không mở qua địa chỉ IP trong mạng nhà?
      - Lỗi nào chặn việc nộp bài, lỗi nào để sau được?
      - Ba chỗ nào trong dự án dễ khác nhau giữa Chrome và Firefox?
   2. Chỉ ra 3 chỗ còn yếu trong phần tôi vừa làm, xếp theo mức quan trọng. Chưa sửa, để tôi chọn.
   ```

   </details>

### Bước 3 · Mở PR

1. **Kiểm tra lần cuối.**

   ```bash
   npm run check
   ```

   Phải thấy dòng bắt đầu bằng “Ổn”.

2. **Khai báo dùng AI.** Mở `docs/ai-usage-report.md`, điền dòng `TASK-07` trong bảng của bạn. Khó nhớ thì nhờ AI [phỏng vấn](README.md#khai-báo-dùng-ai).

   ```bash
   git add docs/ai-usage-report.md
   ```

   ```bash
   git commit -m "docs: khai báo dùng AI cho TASK-07"
   ```

3. **Đẩy lên GitHub.**

   ```bash
   git push -u origin feature/task-07-kiem-thu
   ```

4. **Tạo PR.** Mở [trang tạo PR](https://github.com/hmmsmh/cse122-securelearn-data/compare/dev...feature/task-07-kiem-thu?quick_pull=1&title=docs%3A+k%E1%BA%BFt+qu%E1%BA%A3+ki%E1%BB%83m+th%E1%BB%AD+%C4%91a+tr%C3%ACnh+duy%E1%BB%87t+(TASK-07)), tiêu đề đã điền sẵn. Điền vào mẫu:

   - Mã: `TASK-07`
   - Màn hình: `không có`
   - Giải quyết: `O1, O2, O3`
   - “Thay đổi và vì sao”: viết bằng lời của bạn

   Ở cột bên phải, mục **Reviewers**, chọn **Hải Anh**. Bấm **Create pull request**.

5. **Báo trên Trello.** Dán link PR vào [thẻ](https://trello.com/c/HHuPV1oN), kéo sang **CHỜ DUYỆT**.

### Bước 4 · Merge

1. **Chờ Hải Anh duyệt.** Có góp ý thì về lại nhánh, sửa, commit, `git push`, rồi nhờ xem lại:

   ```bash
   git switch feature/task-07-kiem-thu
   ```

2. **Merge.** Trên trang PR bấm **Merge pull request**, **Confirm merge**, rồi **Delete branch**. Nút hiện chữ Squash hay Rebase thì bấm mũi tên cạnh nút, chọn lại **Create a merge commit**, để giữ đúng mã commit trong video. Kéo thẻ Trello sang **HOÀN THÀNH**. Nút merge bị khóa vì xung đột thì xem [cách gỡ](../huong-dan.md#xung-dot).

---

<a id="lam-lai"></a>

## Bài làm lại

Dùng khi luyện bảo vệ [ngày 29/12](../huong-dan.md#ngay-29). Mỗi bài 10 phút, không dùng AI.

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

<details>
<summary><b>TASK-06 · Tùy chọn: AI-1 Đánh giá và hướng dẫn đặt mật khẩu</b> (chỉ làm khi mọi việc ở trên đã xong)</summary>

Nhánh `feature/task-06-ai-1`, là một khối nhỏ trong màn `student-crypto-auth`. Các bước mở việc, commit, mở PR giống những việc khác.

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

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

</details>
