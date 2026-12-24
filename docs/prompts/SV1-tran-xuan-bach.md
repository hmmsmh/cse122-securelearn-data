# Trần Xuân Bách: 4 việc, từng bước

Trưởng nhóm. Phụ trách vai trò Khách và Sinh viên, hai máy chạy mô phỏng và bài nhận thức, đăng nhập, đăng ký, co giãn toàn dự án.

Lần đầu thì [cài máy](../huong-dan.md#cai-may) trước. Sau đó chỉ cần tệp này: làm từ trên xuống, xong việc trên mới sang việc dưới. Lệnh nằm trong khung xám, bấm nút chép ở góc phải rồi dán vào terminal, mỗi lần một lệnh. Prompt được gập lại, bấm vào tên để mở. AI của bạn không đọc được thư mục dự án thì xem [cách đưa tệp cho AI](README.md#dua-ngu-canh).

| Ngày | Việc | Hạn | Màn hình |
| --- | --- | --- | --- |
| 24 và 25/12 | [TASK-04](#task-04) JS mô phỏng tấn công và bài nhận thức | 22:00 ngày 25 | 05, 06 |
| 26/12 | [TASK-02](#task-02) HTML role 1: ba màn Khách | 22:00 ngày 26 | 01, 02, 03 |
| 27/12 | [TASK-09](#task-09) Đăng nhập, đăng ký, phòng thủ | 22:00 ngày 27 | 17, 18, 08 |
| 28/12 | [TASK-03](#task-03) Responsive CSS toàn dự án | 12:00 ngày 28 | – |

**PR bạn phải duyệt** ([cách duyệt](../huong-dan.md#duyet-pr), khoảng 15 phút một PR):

| Hạn duyệt | PR của Hải Anh | Màn hình |
| --- | --- | --- |
| 21:00 ngày 24/12 | [TASK-01](SV3-dinh-hai-anh.md#task-01) Mockup và ba trang hệ thống | 23, 24, 21 |
| 21:00 ngày 26/12 | [TASK-13](SV3-dinh-hai-anh.md#task-13) Ba màn Quản trị viên | 15, 14, 16 |
| 21:00 ngày 27/12 | [TASK-14](SV3-dinh-hai-anh.md#task-14) Giảng viên xem lớp và bộ nhận thức | 09, 13 |
| 21:00 ngày 28/12 | [TASK-08](SV3-dinh-hai-anh.md#task-08) OBS, README và phát hành v1.0 | – |

**Luồng đầu-cuối phải tự giảng được:** Khách thành sinh viên, học mô phỏng rồi nộp bài. Các bước ở [bảng kiểm kê](../screen-list.md#luong-sv1).

---

<a id="task-04"></a>

## TASK-04 · JS mô phỏng tấn công và bài nhận thức

Viết hai máy chạy dùng chung và hai màn chính của đề tài. Đây là việc nặng nhất nên có hai ngày.

| | |
| --- | --- |
| Hạn | **22:00 ngày 25/12/2026**, mở PR trước 20:00. Hết ngày 24/12 nên xong Bước 2 và Bước 3 |
| Màn hình | [05 Attack Simulation](#man-05), [06 Security Awareness](#man-06) |
| Cần có trước | Không |
| Ai đang chờ | Huy ở TASK-11, TASK-12; chính bạn ở TASK-02 |
| Người duyệt PR | Vũ Gia Huy |

### Bước 1 · Mở việc

Trên Trello kéo [thẻ TASK-04](https://trello.com/c/7Dudt3pa) sang **ĐANG LÀM**. Tắt `npm start` nếu đang chạy (Ctrl+C), rồi gõ từng lệnh:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c feature/task-04-mo-phong-nhan-thuc
```

```bash
npm start
```

Từ đây dùng một cửa sổ terminal khác để gõ lệnh, cửa sổ này để `npm start` chạy.

### Bước 2 · Máy chạy mô phỏng

Phần này chưa phải một trang. Đây là hàm `createSimulation` mà ba màn 02, 05, 10 cùng gọi.

Trang: <http://localhost:3000/pages/student/student-attack-sim.html>. Vào nhanh vai Sinh viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 05](../../design/mockups/desktop/05-student-attack-sim.png), [bị chặn 05b](../../design/mockups/desktop/05b-student-attack-sim-da-chan.png), [điện thoại 05](../../design/mockups/mobile/05-student-attack-sim.png).

2. **Tự viết phần lõi trước, AI chỉ hướng dẫn.** Khoảng 30 phút.

   <details>
   <summary>Prompt nhờ AI làm mentor</summary>

   ```text
   Đừng viết toàn bộ. Hãy là mentor hướng dẫn tôi từng bước viết createSimulation() từ con số không: biến trạng thái, hàm goTo, rồi mới tới phần vẽ.
   - Mỗi lần chỉ giao một bước nhỏ, chờ tôi dán code rồi nhận xét.
   - Tôi bí thì gợi ý bằng câu hỏi trước. Vẫn bí mới đưa một đoạn code tối đa 10 dòng.
   - Xong hết thì hỏi tôi 5 câu để kiểm tra tôi có hiểu thật không.
   ```

   </details>

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng phần này</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-04, máy chạy mô phỏng tấn công. Đây là tệp dùng chung, chưa phải một trang.
   - Nhánh: feature/task-04-mo-phong-nhan-thuc, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - js/modules/attack-sim.js
   - css/pages/attack-sim.css

   ĐỌC TRƯỚC
   - db.json (attackScenarios)
   - js/modules/ui.js, css/style.css
   - design/mockups/desktop/05-student-attack-sim.png
   - design/mockups/desktop/05b-student-attack-sim-da-chan.png
   - design/mockups/mobile/05-student-attack-sim.png

   CÁCH LÀM
   1. Đọc phần chú thích đầu js/modules/attack-sim.js: tên hàm, tham số và kết quả trả về phải giữ nguyên.
   2. Vẽ trong container theo thứ tự: tiêu đề “3/5 Tên bước” và nút Từ đầu; sơ đồ các nút (scenario.nodes) nối bằng đường thẳng; khung “Máy đang thấy”; khối kết quả nếu có; hai làn .lanes gồm Kẻ tấn công (step.attack) và Phòng thủ (step.defense); hàng điều khiển Bước trước, các ô số bước, Bước tiếp, Tự chạy.
   3. Mũi tên đi từ step.from tới step.to. Có thể đi ngược chiều hoặc đi qua nhiều nút. Đoạn đang chạy màu đỏ đậm, đoạn đã đi qua đỏ nhạt, đoạn chưa tới nét đứt.
   4. Bị chặn: vẽ một vạch trắng đứng trước đầu mũi tên, khóa nút Bước tiếp và các ô số phía sau.
   5. Tự chạy: mỗi bước 2,5 giây, dừng khi có kết quả hoặc khi gọi stop(). Người dùng bấm nút nào thì tự chạy dừng.
   6. Tôn trọng prefers-reduced-motion và thuộc tính data-motion="reduce" trên thẻ html: bỏ hiệu ứng, vẫn đổi bước.
   7. Tên bước đặt trong vùng aria-live="polite" để trình đọc màn hình đọc khi đổi bước.
   8. Dưới 768px sơ đồ xếp dọc, mũi tên chỉ xuống.
   9. Làm theo thứ tự: đổi bước, sơ đồ và hai làn, bị chặn, tự chạy, điện thoại. Xong mỗi phần dừng lại để tôi chạy thử.

   KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
   - Gõ sim.next(), sim.prev(), sim.goTo(4): hình đổi theo, sim.state() trả về đúng bước.
   - Đủ bốn kết quả: đang chạy, tấn công thành công (tắt phòng thủ), bị chặn (bật phòng thủ), an toàn (đầu vào a).
   - Tình huống 4 với đầu vào b và c: không có mã nào chạy, khung bị chặn hiện &lt; và &gt;.
   - Tình huống 2, bước có điểm đầu và điểm cuối cách nhau hai nút: mũi tên vẫn đúng.
   - Ở 360px sơ đồ xếp dọc, không tràn ngang.

   Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add js/modules/attack-sim.js css/pages/attack-sim.css
   ```

   ```bash
   git commit -m "feat: mô phỏng tiến lùi từng bước với sơ đồ và hai làn"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: chặn đúng bước khi bật phòng thủ và thêm tự chạy`
   - `style: sơ đồ mô phỏng xếp dọc trên điện thoại`

5. **Tự thử.** Mở trang trên, bấm F12, sang thẻ **Console**, dán (Chrome chặn dán thì gõ `allow pasting` trước):

   ```js
   const { createSimulation } = await import('/js/modules/attack-sim.js');
   const { api } = await import('/js/api.js');
   const tinhHuong = await api.get('attackScenarios', 1);
   const sim = createSimulation(document.querySelector('.todo'), tinhHuong, { inputId: 'b', defense: true });
   ```

   Mô phỏng hiện ngay trong khung “Màn hình đang chờ”. Đổi số 1 thành mã tình huống khác, đổi `inputId` và `defense` để thử các trường hợp.

   - Gõ `sim.next()`, `sim.prev()`, `sim.goTo(4)`: hình đổi theo, `sim.state()` trả về đúng bước.
   - Đủ bốn kết quả: đang chạy, tấn công thành công (tắt phòng thủ), bị chặn (bật phòng thủ), an toàn (đầu vào a).
   - Tình huống 4 với đầu vào b và c: không có mã nào chạy, khung bị chặn hiện `&lt;` và `&gt;`.
   - Tình huống 2, bước có điểm đầu và điểm cuối cách nhau hai nút: mũi tên vẫn đúng.
   - Ở 360px sơ đồ xếp dọc, không tràn ngang.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu phần này</summary>

   ```text
   Bản nháp máy chạy mô phỏng tấn công đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/modules/attack-sim.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Biến index thay đổi ở những chỗ nào? Vì sao chỉ goTo() được sửa index?
      - Khi nào result là safe thay vì success?
      - setInterval bị quên dọn thì gây lỗi gì?
      - Vì sao phải escapeHtml hai lần với {escaped}?
   4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
   5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
   ```

   </details>

<a id="man-05"></a>

### Bước 3 · Màn 05 · Attack Simulation

Trang: <http://localhost:3000/pages/student/student-attack-sim.html>. Vào nhanh vai Sinh viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 05](../../design/mockups/desktop/05-student-attack-sim.png), [máy tính 05 nền sáng](../../design/mockups/desktop/05-student-attack-sim-nen-sang.png), [máy tính 05b](../../design/mockups/desktop/05b-student-attack-sim-da-chan.png), [điện thoại 05](../../design/mockups/mobile/05-student-attack-sim.png), [wireframe 05](../../design/mockups/wireframe/05-student-attack-sim.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `05 · Attack Simulation / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-04`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 05</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-04, màn 05 Attack Simulation
   - Người dùng: Sinh viên. Họ cần: hiểu tấn công / phòng thủ.
   - Nhiệm vụ: Xem mô phỏng từng bước, chọn dữ liệu đầu vào.
   - Vì sao có màn này: P1 (khó hình dung diễn biến một cuộc tấn công). Mục tiêu dự án: O4 (mô phỏng từng bước và bài nhận thức tương tác).
   - CRUD: C/R.
   - Nhánh: feature/task-04-mo-phong-nhan-thuc, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - pages/student/student-attack-sim.html
   - css/pages/student-attack-sim.css
   - js/pages/student-attack-sim.js

   DÙNG LẠI, CHỈ ĐỌC
   - js/api.js, js/modules/ui.js, css/style.css
   - js/modules/attack-sim.js
   - css/pages/attack-sim.css
   - js/modules/auth.js

   MOCKUP, mở trước khi viết HTML
   - design/mockups/desktop/05-student-attack-sim.png
   - design/mockups/desktop/05-student-attack-sim-nen-sang.png
   - design/mockups/desktop/05b-student-attack-sim-da-chan.png
   - design/mockups/mobile/05-student-attack-sim.png
   - design/mockups/wireframe/05-student-attack-sim.png

   GIAO DIỆN
   1. Hàng trên cùng: 4 ô chọn tình huống, mỗi ô có loại tấn công, tên, và “Đã chạy N lượt” hoặc mức độ. Ô đang chọn có vạch đỏ dưới đáy.
   2. Cột trái là khung mô phỏng do createSimulation() vẽ. Ngay dưới khung là nút “Lưu lượt chạy”, chỉ hiện khi đã có kết quả.
   3. Cột phải rộng 320px: nhóm radio .choice chọn dữ liệu đầu vào (nhãn, giá trị chữ mono, ghi chú khi được chọn), công tắc “Bật <tên biện pháp>” kèm gợi ý, rồi khối “Lượt chạy của tôi”.
   4. Dưới 1024px cột phải xuống dưới khung mô phỏng.

   DỮ LIỆU
   - Tình huống: api.list('attackScenarios', { where: { status: 'published' }, sort: 'id' }).
   - Lượt chạy: api.list('progress', { where: { userId, kind: 'attackSim' }, sort: '-updatedAt' }).
   - Lưu: api.create('progress', { userId, kind: 'attackSim', refId: scenario.id, status: 'completed', detail: { inputId, controlOn, result }, updatedAt }).

   TƯƠNG TÁC
   - Đổi tình huống: chọn lại đầu vào đầu tiên, tắt phòng thủ, về bước 1.
   - Đổi đầu vào hoặc bật tắt phòng thủ: gọi stop() rồi tạo lại mô phỏng và đi tới đúng bước đang xem.
   - onChange nhận state, trang dùng result để hiện nút lưu.
   - Địa chỉ ?scenario=3 mở thẳng tình huống 3. Mã không tồn tại hoặc đang tắt thì hiện .callout vàng và mở tình huống đầu tiên.
   - Phím mũi tên trái phải đổi bước khi con trỏ đang ở trong khung mô phỏng.

   TRẠNG THÁI PHẢI CÓ
   - Đang tải: khung giữ chỗ. Rỗng: “Chưa có tình huống nào đang mở”, nút sang bài giảng. Lỗi: nút Thử lại.
   - Vô hiệu hóa: tình huống trong địa chỉ đang bị tắt. Hoàn thành: kết quả bị chặn, bị tấn công hoặc an toàn.
   - Thành công: toast “Đã lưu lượt chạy”, danh sách bên phải có thêm dòng.

   THỨ TỰ LÀM, dừng sau mỗi phần
   1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
   2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
   3. Tương tác.
   4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

   KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
   - Tình huống 1, đầu vào b, tắt phòng thủ: chạy đủ 5 bước, kết quả “Bị tấn công”.
   - Cùng đầu vào, bật Prepared Statement: dừng ở bước 3, có vạch trắng chặn mũi tên, nút Bước tiếp bị khóa.
   - Đầu vào a: kết quả an toàn. Tình huống 2 đầu vào a dừng ở bước 2.
   - Tình huống 4 đầu vào b: thẻ script hiện như chữ, không có gì chạy.
   - Lưu xong tải lại trang, lượt chạy vẫn còn và ô tình huống ghi thêm một lượt.
   - Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

   Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/student/student-attack-sim.html css/pages/student-attack-sim.css js/pages/student-attack-sim.js
   ```

   ```bash
   git commit -m "feat: chọn tình huống, dữ liệu đầu vào và bật phòng thủ"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: lưu lượt chạy mô phỏng vào tiến độ`
   - `style: khung mô phỏng một cột dưới 1024px`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Tình huống 1, đầu vào b, tắt phòng thủ: chạy đủ 5 bước, kết quả “Bị tấn công”.
   - Cùng đầu vào, bật Prepared Statement: dừng ở bước 3, có vạch trắng chặn mũi tên, nút Bước tiếp bị khóa.
   - Đầu vào a: kết quả an toàn. Tình huống 2 đầu vào a dừng ở bước 2.
   - Tình huống 4 đầu vào b: thẻ script hiện như chữ, không có gì chạy.
   - Lưu xong tải lại trang, lượt chạy vẫn còn và ô tình huống ghi thêm một lượt.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 05</summary>

   ```text
   Bản nháp màn 05 (Attack Simulation) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/student-attack-sim.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Máy trạng thái của mô phỏng gồm những biến nào? Biến nào quyết định kết quả?
      - Vì sao tách attack-sim.js khỏi trang này?
      - Vì sao tình huống 4 không được dùng innerHTML với input.value?
      - Prepared Statement, xác thực hai lớp, mã hóa đầu ra, khóa FIDO2: mỗi thứ chặn ở bước nào và vì sao ở đúng bước đó?
   4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
   5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
   ```

   </details>

### Bước 4 · Khung bài nhận thức

Cũng là phần dùng chung: hàm `renderMessage` và `gradeAnswers` mà ba màn 06, 11, 12 cùng gọi.

Trang: <http://localhost:3000/pages/student/student-security-awareness.html>. Vào nhanh vai Sinh viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 06](../../design/mockups/desktop/06-student-security-awareness.png), [đã trả lời 06b](../../design/mockups/desktop/06b-student-security-awareness-da-tra-loi.png), [điện thoại 06](../../design/mockups/mobile/06-student-security-awareness.png).

2. **Tự viết phần lõi trước, AI chỉ hướng dẫn.** Khoảng 30 phút.

   <details>
   <summary>Prompt nhờ AI làm mentor</summary>

   ```text
   Đừng viết toàn bộ. Hãy là mentor hướng dẫn tôi từng bước viết renderMessage() cho một email: khung thư, người gửi, tiêu đề, nội dung, liên kết, rồi ghim số vào từng dấu hiệu.
   - Mỗi lần chỉ giao một bước nhỏ, chờ tôi dán code rồi nhận xét.
   - Tôi bí thì gợi ý bằng câu hỏi trước. Vẫn bí mới đưa một đoạn code tối đa 10 dòng.
   - Xong hết thì hỏi tôi 5 câu để kiểm tra tôi có hiểu thật không.
   ```

   </details>

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng phần này</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-04, khung vẽ email, tin nhắn giả lập và chấm điểm. Đây là tệp dùng chung, chưa phải một trang.
   - Nhánh: feature/task-04-mo-phong-nhan-thuc, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - js/modules/awareness.js
   - css/pages/awareness.css

   ĐỌC TRƯỚC
   - db.json (awarenessQuestions)
   - js/modules/ui.js, css/style.css
   - design/mockups/desktop/06-student-security-awareness.png
   - design/mockups/desktop/06b-student-security-awareness-da-tra-loi.png
   - design/mockups/mobile/06-student-security-awareness.png

   CÁCH LÀM
   1. Đọc phần chú thích đầu js/modules/awareness.js: tên hàm, tham số và kết quả trả về phải giữ nguyên.
   2. renderMessage vẽ theo question.channel: email có khung thư đủ người gửi, địa chỉ, tiêu đề, nội dung, liên kết; message, app, phone là khung tin nhắn hoặc thông báo; qr, usb, web là khung mô tả. Khung luôn nền sáng vì đây là thứ đến từ bên ngoài.
   3. Liên kết trong thư là <button> có dáng liên kết, không phải thẻ a thật. Rê chuột, chọn bằng bàn phím hoặc nhấn giữ thì hiện question.linkUrl ở thanh dưới cùng.
   4. reveal = true: ghim số 1, 2, 3 vào đúng chỗ signals.at. Hai dấu hiệu cùng chỗ thì hai số đứng cạnh nhau.
   5. gradeAnswers đã chạy đúng, chỉ đọc hiểu, đừng viết lại.
   6. Làm theo thứ tự: email, liên kết, các kênh còn lại, ghim số. Xong mỗi phần dừng lại để tôi chạy thử.

   KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
   - Câu 2 (email) đủ người gửi, địa chỉ, tiêu đề, nội dung, liên kết; rê chuột vào liên kết thì hiện địa chỉ thật, bấm không đi đâu.
   - Câu 12 có hai dấu hiệu cùng nằm ở nội dung: thấy cả hai số.
   - Câu 5 (mã QR), 7 (ứng dụng), 13 (cuộc gọi), 14 (USB) vẽ đúng kiểu của mình.
   - Đổi sang chế độ sáng: khung thư vẫn đọc rõ.

   Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add js/modules/awareness.js css/pages/awareness.css
   ```

   ```bash
   git commit -m "feat: vẽ email, tin nhắn giả lập và ghim dấu hiệu lừa đảo"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `style: khung thư trên điện thoại`

5. **Tự thử.** Mở trang trên, bấm F12, sang thẻ **Console**, dán (Chrome chặn dán thì gõ `allow pasting` trước):

   ```js
   const { renderMessage, gradeAnswers } = await import('/js/modules/awareness.js');
   const { api } = await import('/js/api.js');
   renderMessage(document.querySelector('.todo'), await api.get('awarenessQuestions', 2), { reveal: true });
   ```

   Đổi số 2 thành mã câu hỏi khác (1 đến 14) để thử từng kênh.

   - Câu 2 (email) đủ người gửi, địa chỉ, tiêu đề, nội dung, liên kết; rê chuột vào liên kết thì hiện địa chỉ thật, bấm không đi đâu.
   - Câu 12 có hai dấu hiệu cùng nằm ở nội dung: thấy cả hai số.
   - Câu 5 (mã QR), 7 (ứng dụng), 13 (cuộc gọi), 14 (USB) vẽ đúng kiểu của mình.
   - Đổi sang chế độ sáng: khung thư vẫn đọc rõ.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu phần này</summary>

   ```text
   Bản nháp khung vẽ email, tin nhắn giả lập và chấm điểm đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/modules/awareness.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Vì sao liên kết trong thư là button mà không phải thẻ a?
      - signals.at có mấy giá trị, mỗi giá trị ghim vào đâu?
      - gradeAnswers tính điểm thế nào? 5 trên 6 câu đúng ra bao nhiêu?
      - Vì sao khung thư luôn nền sáng dù trang đang tối?
   4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
   5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
   ```

   </details>

<a id="man-06"></a>

### Bước 5 · Màn 06 · Security Awareness

Trang: <http://localhost:3000/pages/student/student-security-awareness.html>. Vào nhanh vai Sinh viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 06](../../design/mockups/desktop/06-student-security-awareness.png), [máy tính 06 nền sáng](../../design/mockups/desktop/06-student-security-awareness-nen-sang.png), [máy tính 06b](../../design/mockups/desktop/06b-student-security-awareness-da-tra-loi.png), [máy tính 06c](../../design/mockups/desktop/06c-student-security-awareness-ket-qua.png), [điện thoại 06](../../design/mockups/mobile/06-student-security-awareness.png), [wireframe 06](../../design/mockups/wireframe/06-student-security-awareness.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `06 · Security Awareness / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-04`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 06</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-04, màn 06 Security Awareness
   - Người dùng: Sinh viên. Họ cần: tăng nhận thức bảo mật.
   - Nhiệm vụ: Nhận diện email / liên kết lừa đảo, nộp bài.
   - Vì sao có màn này: P2 (nhận thức bảo mật còn yếu). Mục tiêu dự án: O4 (mô phỏng từng bước và bài nhận thức tương tác).
   - CRUD: C/R/U — Nộp.
   - Nhánh: feature/task-04-mo-phong-nhan-thuc, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - pages/student/student-security-awareness.html
   - css/pages/student-security-awareness.css
   - js/pages/student-security-awareness.js

   DÙNG LẠI, CHỈ ĐỌC
   - js/api.js, js/modules/ui.js, css/style.css
   - js/modules/awareness.js
   - css/pages/awareness.css
   - js/modules/auth.js
   - js/modules/validate.js

   MOCKUP, mở trước khi viết HTML
   - design/mockups/desktop/06-student-security-awareness.png
   - design/mockups/desktop/06-student-security-awareness-nen-sang.png
   - design/mockups/desktop/06b-student-security-awareness-da-tra-loi.png
   - design/mockups/desktop/06c-student-security-awareness-ket-qua.png
   - design/mockups/mobile/06-student-security-awareness.png
   - design/mockups/wireframe/06-student-security-awareness.png

   GIAO DIỆN
   1. Góc trên bên phải: ô chọn bộ câu hỏi theo chương. Dưới là “Tình huống 2 trong 6” với các vạch tiến độ (xanh đúng, đỏ sai, trắng đang làm).
   2. Cột trái: tình huống do renderMessage() vẽ như email hoặc tin nhắn thật. Cột phải: ba lựa chọn An toàn, Nghi ngờ, Nguy hiểm và nút “Chốt đáp án”.
   3. Sau khi chốt (ảnh 06b): khối kết luận, danh sách dấu hiệu đánh số trùng với số ghim trên thư, khối xanh “Nên làm”, nút “Tình huống tiếp theo”.
   4. Hết bài (ảnh 06c): danh sách từng câu đúng sai, điểm tự động, ô “Gặp ngoài đời, bạn sẽ làm gì?” và nút “Nộp bài”.

   DỮ LIỆU
   - Câu hỏi: api.list('awarenessQuestions', { where: { chapterId, status: 'published' }, sort: 'id' }).
   - Bài đã nộp: api.list('submissions', { where: { studentId, chapterId } }).
   - Nộp: api.create('submissions', { studentId, chapterId, title, answers, autoScore, score: null, feedback: '', status: 'pending', gradedBy: null, gradedAt: null, reflection, submittedAt }). answers và autoScore lấy từ gradeAnswers().
   - Báo giảng viên: tạo notifications cho userId của giảng viên phụ trách (courses.teacherId), link tới pages/teacher/teacher-grading.html.

   TƯƠNG TÁC
   - Phải chọn rồi mới bấm được Chốt đáp án. Chốt rồi không đổi được.
   - Lưu nháp sau mỗi câu vào localStorage khóa securelearn.awareness.<userId>.<chapterId>, tải lại trang vẫn làm tiếp. Nộp xong thì xóa nháp.
   - Ô cảm nhận bắt buộc, tối thiểu 20 ký tự.
   - Chương đang có bài Đang chờ: hiện trạng thái bài đó và nút “Hủy bài nộp” (setStatus cancelled, hỏi lại bằng confirmBox), không cho nộp bài thứ hai.
   - Bài đã chấm thì hiện điểm, nhận xét và nút “Làm lại”.

   TRẠNG THÁI PHẢI CÓ
   - Tải; rỗng: “Chương này chưa có câu hỏi”; lỗi khi nộp: giữ nguyên đáp án.
   - Đang chờ, hoàn thành (đã chấm), đã hủy.

   THỨ TỰ LÀM, dừng sau mỗi phần
   1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
   2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
   3. Tương tác và kiểm tra dữ liệu nhập.
   4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

   KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
   - Chương 4 có 6 tình huống. Trả lời đúng 5 câu thì điểm tự động là 8,3.
   - Tải lại trang ở câu 3, bài vẫn ở câu 3 với các đáp án cũ.
   - Nộp xong, vào vai giảng viên thấy bài trong trang Chấm bài.
   - Hủy bài rồi nộp lại được.
   - Địa chỉ thật của liên kết trong thư không bấm đi đâu được, chỉ hiện chữ.
   - Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

   Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/student/student-security-awareness.html css/pages/student-security-awareness.css js/pages/student-security-awareness.js
   ```

   ```bash
   git commit -m "feat: làm bài nhận thức từng tình huống kèm giải thích"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: lưu nháp, nộp bài và hủy bài khi chưa chấm`
   - `fix: kiểm tra ô cảm nhận trước khi nộp bài nhận thức`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Chương 4 có 6 tình huống. Trả lời đúng 5 câu thì điểm tự động là 8,3.
   - Tải lại trang ở câu 3, bài vẫn ở câu 3 với các đáp án cũ.
   - Nộp xong, vào vai giảng viên thấy bài trong trang Chấm bài.
   - Hủy bài rồi nộp lại được.
   - Địa chỉ thật của liên kết trong thư không bấm đi đâu được, chỉ hiện chữ.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 06</summary>

   ```text
   Bản nháp màn 06 (Security Awareness) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/student-security-awareness.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Vì sao chấm ở trình duyệt chỉ dùng được cho mô phỏng? Người làm bài gian lận bằng cách nào?
      - signals.at nối dấu hiệu với vị trí trên thư ra sao?
      - Vì sao có mức “Nghi ngờ” mà không chỉ có đúng hoặc sai?
      - Bản nháp để ở localStorage có rủi ro gì trên máy dùng chung?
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

2. **Khai báo dùng AI.** Mở `docs/ai-usage-report.md`, điền dòng `TASK-04` trong bảng của bạn. Khó nhớ thì nhờ AI [phỏng vấn](README.md#khai-báo-dùng-ai).

   ```bash
   git add docs/ai-usage-report.md
   ```

   ```bash
   git commit -m "docs: khai báo dùng AI cho TASK-04"
   ```

3. **Đẩy lên GitHub.**

   ```bash
   git push -u origin feature/task-04-mo-phong-nhan-thuc
   ```

4. **Tạo PR.** Mở [trang tạo PR](https://github.com/hmmsmh/cse122-securelearn-data/compare/dev...feature/task-04-mo-phong-nhan-thuc?quick_pull=1&title=feat%3A+m%C3%B4+ph%E1%BB%8Fng+t%E1%BA%A5n+c%C3%B4ng+v%C3%A0+b%C3%A0i+nh%E1%BA%ADn+th%E1%BB%A9c+(TASK-04)), tiêu đề đã điền sẵn. Điền vào mẫu:

   - Mã: `TASK-04`
   - Màn hình: `05, 06`
   - Giải quyết: `P1, P2 → O4`
   - “Thay đổi và vì sao”: viết bằng lời của bạn
   - Ảnh: chụp từng màn ở máy tính và điện thoại, kéo thả vào

   Ở cột bên phải, mục **Reviewers**, chọn **Huy**. Bấm **Create pull request**.

5. **Báo trên Trello.** Dán link PR vào [thẻ](https://trello.com/c/7Dudt3pa), kéo sang **CHỜ DUYỆT**.

### Bước 7 · Quay video và merge

Làm khi Huy đã bấm **Approve**. Mỗi màn một video, theo [7 mục bắt buộc](../video-obs.md). Mục 5 và 6 của video là thay đổi nhỏ dưới đây: sửa, tải lại trang cho thấy kết quả, commit và đẩy lên ngay trong lúc quay. Mục 7 là thao tác Huy yêu cầu trong PR.

1. **Về đúng nhánh của việc này.** Vừa duyệt PR cho bạn khác thì máy vẫn đang ở nhánh của bạn đó. Gõ lệnh dưới, rồi tắt và chạy lại `npm start`:

   ```bash
   git switch feature/task-04-mo-phong-nhan-thuc
   ```

2. **Màn 05, tệp `SV1-04-student-attack-sim.mp4`.** Thêm chip lọc theo loại tấn công phía trên hàng tình huống. Phần này cố ý chưa có trong mockup để dành cho video và buổi bảo vệ.

   ```bash
   git commit -am "feat: lọc tình huống theo loại tấn công"
   ```

   ```bash
   git push
   ```

3. **Màn 06, tệp `SV1-05-student-security-awareness.mp4`.** Thêm một dấu hiệu cho câu số 2 trong db.json, tắt rồi chạy lại npm start, mở lại câu đó để thấy thêm một số ghim.

   ```bash
   git commit -am "feat: sửa dấu hiệu của tình huống email ngân hàng"
   ```

   ```bash
   git push
   ```

4. **Dán link vào thẻ Trello.** Tải video lên YouTube (Không công khai) hoặc Google Drive. Trên [thẻ TASK-04](https://trello.com/c/7Dudt3pa), mỗi màn ghi một dòng: số màn, link video, mã commit vừa đọc trong video.

5. **Merge.** Trên trang PR bấm **Merge pull request**, **Confirm merge**, rồi **Delete branch**. Nút hiện chữ Squash hay Rebase thì bấm mũi tên cạnh nút, chọn lại **Create a merge commit**, để giữ đúng mã commit trong video. Kéo thẻ Trello sang **HOÀN THÀNH**. Nút merge bị khóa vì xung đột thì xem [cách gỡ](../huong-dan.md#xung-dot).

---

<a id="task-02"></a>

## TASK-02 · HTML role 1: ba màn Khách

Ba màn người chưa đăng nhập nhìn thấy đầu tiên. Dựng HTML ngữ nghĩa trước, rồi mới tới dữ liệu, tương tác, CSS.

| | |
| --- | --- |
| Hạn | **22:00 ngày 26/12/2026**, mở PR trước 20:00 |
| Màn hình | [01 Trang chủ](#man-01), [02 Xem mô phỏng mẫu](#man-02), [03 Góp ý chủ đề](#man-03) |
| Cần có trước | `js/modules/attack-sim.js` từ TASK-04 (Bách). Chưa merge thì bản tạm trong tệp vẫn chạy được |
| Ai đang chờ | Không ai |
| Người duyệt PR | Vũ Gia Huy |

### Bước 1 · Mở việc

Trên Trello kéo [thẻ TASK-02](https://trello.com/c/5GKWI7aE) sang **ĐANG LÀM**. Tắt `npm start` nếu đang chạy (Ctrl+C), rồi gõ từng lệnh:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c feature/task-02-trang-khach
```

```bash
npm start
```

Từ đây dùng một cửa sổ terminal khác để gõ lệnh, cửa sổ này để `npm start` chạy.

<a id="man-01"></a>

### Bước 2 · Màn 01 · Trang chủ

Trang: <http://localhost:3000/index.html>. Trang này không cần đăng nhập.

1. **Xem thiết kế.** [máy tính 01](../../design/mockups/desktop/01-index.png), [điện thoại 01](../../design/mockups/mobile/01-index.png), [wireframe 01](../../design/mockups/wireframe/01-index.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `01 · Trang chủ / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-02`. Khung 01 (cả bản điện thoại) có khối đỏ che mất dòng lệnh ở ô “Máy đang thấy”: kéo khối đỏ về đúng chỗ như trong ảnh.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 01</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-02, màn 01 Trang chủ
   - Người dùng: Khách. Họ cần: giới thiệu & xem thử.
   - Nhiệm vụ: Xem khóa học, các module tấn công / nhận thức / mã hóa.
   - Vì sao có màn này: P1 (khó hình dung diễn biến một cuộc tấn công); P2 (nhận thức bảo mật còn yếu); P3 (mã hóa và xác thực trừu tượng, dễ nhầm). Mục tiêu dự án: O1 (hành trình người dùng rõ ràng).
   - CRUD: R.
   - Nhánh: feature/task-02-trang-khach, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - index.html
   - css/pages/index.css
   - js/pages/index.js

   DÙNG LẠI, CHỈ ĐỌC
   - js/api.js, js/modules/ui.js, css/style.css
   - js/modules/auth.js

   MOCKUP, mở trước khi viết HTML
   - design/mockups/desktop/01-index.png
   - design/mockups/mobile/01-index.png
   - design/mockups/wireframe/01-index.png

   GIAO DIỆN
   1. Khối mở đầu hai cột. Trái: h1, câu dẫn, nút chính “Xem thử mô phỏng” (visitor-attack-preview) và nút phụ “Đăng ký học” (register). Đã đăng nhập thì nút phụ thành “Vào học”, trỏ tới HOME[role].
   2. Phải: khối demo “Ô đăng nhập của một trang web” có công tắc Phòng thủ, ô Tên đăng nhập gõ được thật, khung “Máy đang thấy” và một .callout kết luận.
   3. “Ba phần thực hành”: ba cột ngăn bằng đường kẻ, mỗi cột có icon, tên, một câu mô tả, số lượng đếm từ dữ liệu.
   4. “Khóa An toàn thông tin”: mỗi chương một dòng gồm số thứ tự, tên, tóm tắt, liên kết tới phần thực hành hợp với chapters.module.
   5. Khối cuối mời góp ý chủ đề, rồi <footer class="footer">.

   DỮ LIỆU
   - Khóa học: api.get('courses', 1). Chương: api.list('chapters', { where: { courseId: 1, status: 'published' }, sort: 'order' }).
   - Đếm bản ghi published của lessons, attackScenarios, awarenessQuestions, cryptoLabs. Không viết cứng con số.

   TƯƠNG TÁC
   - Gõ tới đâu, khung “Máy đang thấy” đổi tới đó (sự kiện input).
   - Tắt phòng thủ: SELECT * FROM users WHERE password = '…' AND username = '<chữ vừa gõ>', phần vừa gõ bọc trong <mark>. Bật phòng thủ: câu lệnh dùng dấu ?, giá trị nằm riêng ở dòng dưới.
   - Kết luận khi tắt phòng thủ có ba trường hợp: điều kiện luôn đúng (đỏ, “Vào được mà không cần mật khẩu”); có dấu nháy nhưng chưa thành điều kiện (vàng, “Câu lệnh bị lỗi cú pháp”); còn lại (không tô màu, “Máy chủ kiểm tra mật khẩu như bình thường”). Bật phòng thủ thì luôn xanh.
   - Nhận ra điều kiện luôn đúng bằng một hàm nhỏ isAlwaysTrue(text) so khớp chữ. Không chạy SQL thật.

   TRẠNG THÁI PHẢI CÓ
   - Khối chương có đủ tải, rỗng, lỗi.
   - Khối mở đầu không cần dữ liệu nên vẫn dùng được khi API lỗi.

   THỨ TỰ LÀM, dừng sau mỗi phần
   1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
   2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
   3. Tương tác.
   4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

   KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
   - Gõ ' OR '1'='1 rồi ' OR 1=1 -- đều ra kết luận đỏ. Bật phòng thủ thì xanh.
   - Gõ <img src=x onerror=alert(1)> chỉ thấy chữ, không có hộp thoại nào bật lên.
   - ?state=error: khối chương báo lỗi, khối demo vẫn chạy.
   - Đăng nhập rồi quay lại trang chủ: nút phụ là “Vào học”.
   - Bỏ hết thẻ link CSS trong DevTools: trang vẫn đọc được theo đúng thứ tự.
   - Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

   Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add index.html css/pages/index.css js/pages/index.js
   ```

   ```bash
   git commit -m "feat: dựng trang chủ với ô demo SQL injection"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: lấy chương và số lượng bài từ mock API`
   - `style: trang chủ trên điện thoại`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Gõ `' OR '1'='1` rồi `' OR 1=1 --` đều ra kết luận đỏ. Bật phòng thủ thì xanh.
   - Gõ `<img src=x onerror=alert(1)>` chỉ thấy chữ, không có hộp thoại nào bật lên.
   - `?state=error`: khối chương báo lỗi, khối demo vẫn chạy.
   - Đăng nhập rồi quay lại trang chủ: nút phụ là “Vào học”.
   - Bỏ hết thẻ link CSS trong DevTools: trang vẫn đọc được theo đúng thứ tự.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 01</summary>

   ```text
   Bản nháp màn 01 (Trang chủ) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/index.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Khi nào dùng section, khi nào dùng article, div? Chỉ ngay trên trang này.
      - Vì sao Prepared Statement chặn được, còn chặn ký tự ở trình duyệt thì không đủ?
      - Sự kiện input khác change thế nào, vì sao ở đây cần input?
      - Nếu gán thẳng chữ người dùng gõ vào innerHTML thì chuyện gì xảy ra?
   4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
   5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
   ```

   </details>

<a id="man-02"></a>

### Bước 3 · Màn 02 · Xem mô phỏng mẫu

Trang: <http://localhost:3000/pages/visitor/visitor-attack-preview.html>. Trang này không cần đăng nhập.

1. **Xem thiết kế.** [máy tính 02](../../design/mockups/desktop/02-visitor-attack-preview.png), [điện thoại 02](../../design/mockups/mobile/02-visitor-attack-preview.png), [wireframe 02](../../design/mockups/wireframe/02-visitor-attack-preview.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `02 · Xem mô phỏng mẫu / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-02`. Khung 02 bản điện thoại có khối đỏ che mất dòng lệnh: kéo về đúng chỗ như trong ảnh.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 02</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-02, màn 02 Xem mô phỏng mẫu
   - Người dùng: Khách. Họ cần: xem thử mô phỏng.
   - Nhiệm vụ: Xem minh họa một cuộc tấn công phishing / brute-force.
   - Vì sao có màn này: P1 (khó hình dung diễn biến một cuộc tấn công). Mục tiêu dự án: O4 (mô phỏng từng bước và bài nhận thức tương tác).
   - CRUD: R.
   - Nhánh: feature/task-02-trang-khach, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - pages/visitor/visitor-attack-preview.html
   - css/pages/visitor-attack-preview.css
   - js/pages/visitor-attack-preview.js

   DÙNG LẠI, CHỈ ĐỌC
   - js/api.js, js/modules/ui.js, css/style.css
   - js/modules/attack-sim.js
   - css/pages/attack-sim.css

   MOCKUP, mở trước khi viết HTML
   - design/mockups/desktop/02-visitor-attack-preview.png
   - design/mockups/mobile/02-visitor-attack-preview.png
   - design/mockups/wireframe/02-visitor-attack-preview.png

   GIAO DIỆN
   1. Tab cho từng mô phỏng mẫu, dưới là khung mô phỏng do createSimulation() vẽ, rộng hết trang.
   2. Khối cuối mời đăng ký: “Muốn tự đổi dữ liệu đầu vào và bật phòng thủ?”, nút tới register.html.
   3. Khách chỉ xem đường đi của cuộc tấn công: không có ô chọn dữ liệu, không có công tắc phòng thủ.

   DỮ LIỆU
   - api.list('attackScenarios', { where: { status: 'published', isPublicSample: true }, sort: 'id' }).

   TƯƠNG TÁC
   - Tạo mô phỏng với inputId 'b' (đầu vào nguy hiểm), defense false.
   - Đổi tab thì gọi stop() của mô phỏng cũ trước khi tạo cái mới, và ghi ?scenario=<id> lên địa chỉ bằng history.replaceState.
   - Tới bước cuối thì hiện .callout: cuộc tấn công thành công, đăng ký để thử bật phòng thủ.
   - Tab dùng được bằng phím mũi tên trái phải.

   TRẠNG THÁI PHẢI CÓ
   - Đang tải và lỗi như mẫu chung.
   - Rỗng: “Quản trị viên chưa mở mô phỏng mẫu nào”, nút về trang chủ.
   - Hoàn thành: đi hết 5 bước.

   THỨ TỰ LÀM, dừng sau mỗi phần
   1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
   2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
   3. Tương tác.
   4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

   KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
   - Thấy đúng hai tab: Email giả mạo ngân hàng, Dò mật khẩu tài khoản sinh viên.
   - Bấm Tự chạy rồi đổi tab giữa chừng: tab mới không bị nhảy bước.
   - Vào quyền quản trị, tắt “Cho khách xem” của một tình huống, tải lại trang này thì tab đó mất (thử sau khi màn 16 đã merge).
   - Mở ?scenario=3 vào thẳng tab thứ hai.
   - Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

   Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/visitor/visitor-attack-preview.html css/pages/visitor-attack-preview.css js/pages/visitor-attack-preview.js
   ```

   ```bash
   git commit -m "feat: trang xem thử mô phỏng cho khách"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: mở đúng mô phỏng theo địa chỉ`
   - `style: tab mô phỏng mẫu trên điện thoại`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Thấy đúng hai tab: Email giả mạo ngân hàng, Dò mật khẩu tài khoản sinh viên.
   - Bấm Tự chạy rồi đổi tab giữa chừng: tab mới không bị nhảy bước.
   - Vào quyền quản trị, tắt “Cho khách xem” của một tình huống, tải lại trang này thì tab đó mất (thử sau khi màn 16 đã merge).
   - Mở `?scenario=3` vào thẳng tab thứ hai.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 02</summary>

   ```text
   Bản nháp màn 02 (Xem mô phỏng mẫu) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/visitor-attack-preview.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Trang này và student-attack-sim dùng chung phần nào, khác phần nào?
      - Nếu quên gọi stop() khi đổi tab thì lỗi gì xảy ra?
      - Vì sao dùng replaceState mà không dùng location.href?
      - Vì sao tab là thẻ button còn lời mời đăng ký là thẻ a?
   4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
   5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
   ```

   </details>

<a id="man-03"></a>

### Bước 4 · Màn 03 · Góp ý chủ đề

Trang: <http://localhost:3000/pages/visitor/visitor-topic-feedback.html>. Trang này không cần đăng nhập.

1. **Xem thiết kế.** [máy tính 03](../../design/mockups/desktop/03-visitor-topic-feedback.png), [điện thoại 03](../../design/mockups/mobile/03-visitor-topic-feedback.png), [wireframe 03](../../design/mockups/wireframe/03-visitor-topic-feedback.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `03 · Góp ý chủ đề / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-02`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 03</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-02, màn 03 Góp ý chủ đề
   - Người dùng: Khách. Họ cần: đề xuất chủ đề.
   - Nhiệm vụ: Đề xuất chủ đề bảo mật cần bổ sung, xem trạng thái góp ý.
   - Vì sao có màn này: P2 (nhận thức bảo mật còn yếu). Mục tiêu dự án: O3 (CRUD và trạng thái nghiệp vụ).
   - CRUD: C/R.
   - Nhánh: feature/task-02-trang-khach, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - pages/visitor/visitor-topic-feedback.html
   - css/pages/visitor-topic-feedback.css
   - js/pages/visitor-topic-feedback.js

   DÙNG LẠI, CHỈ ĐỌC
   - js/api.js, js/modules/ui.js, css/style.css
   - js/modules/validate.js

   MOCKUP, mở trước khi viết HTML
   - design/mockups/desktop/03-visitor-topic-feedback.png
   - design/mockups/mobile/03-visitor-topic-feedback.png
   - design/mockups/wireframe/03-visitor-topic-feedback.png

   GIAO DIỆN
   1. Hai cột .split: trái là form, phải là 3 bước “Sau khi gửi”.
   2. Form: Tên của bạn (không bắt buộc), Loại tấn công (select), Chủ đề, Vì sao cần chủ đề này (có đếm ký tự), nút “Gửi góp ý”.
   3. Bên dưới: “Góp ý gần đây”, chip lọc Tất cả, Đang chờ, Đã duyệt, Bị từ chối. Mỗi dòng có chủ đề, người gửi, thời gian, câu trả lời của quản trị viên (reply) và nhãn trạng thái.

   DỮ LIỆU
   - Danh sách: api.list('topicFeedbacks', { sort: '-createdAt' }).
   - Tạo: api.create('topicFeedbacks', { name: name || 'Khách', topic, attackType, reason, status: 'pending', reply: '' }).
   - Báo cho quản trị viên: api.create('notifications', { userId: 1, title: 'Góp ý chủ đề mới', body: topic, link: 'pages/admin/admin-scenario-config.html', read: false }).

   TƯƠNG TÁC
   - Luật: loại tấn công bắt buộc; chủ đề 5 đến 80 ký tự; lý do 20 đến 300 ký tự; tên tối đa 40.
   - Bộ đếm “54/300 ký tự” đổi theo từng phím.
   - Gửi xong: toast, xóa form, dòng mới hiện trên cùng với nhãn Đang chờ.
   - Khóa nút trong lúc gửi. Gửi lỗi thì giữ nguyên chữ đã gõ.

   TRẠNG THÁI PHẢI CÓ
   - Tải, rỗng, lỗi cho danh sách.
   - Thành công: toast và dòng mới. Đang chờ, bị từ chối: nhãn trong danh sách.

   THỨ TỰ LÀM, dừng sau mỗi phần
   1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
   2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
   3. Tương tác và kiểm tra dữ liệu nhập.
   4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

   KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
   - Lý do 19 ký tự bị báo lỗi ngay dưới ô, con trỏ nhảy vào ô sai đầu tiên.
   - Gửi chủ đề <b>test</b>: danh sách hiện đúng các dấu < >, không in đậm.
   - Bấm nút gửi hai lần thật nhanh chỉ tạo một góp ý.
   - Lọc “Bị từ chối” thấy góp ý về Wi-Fi hàng xóm kèm lý do.
   - Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

   Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/visitor/visitor-topic-feedback.html css/pages/visitor-topic-feedback.css js/pages/visitor-topic-feedback.js
   ```

   ```bash
   git commit -m "feat: form góp ý chủ đề có kiểm tra dữ liệu"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: danh sách góp ý và lọc theo trạng thái`
   - `style: trang góp ý trên điện thoại`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Lý do 19 ký tự bị báo lỗi ngay dưới ô, con trỏ nhảy vào ô sai đầu tiên.
   - Gửi chủ đề `<b>test</b>`: danh sách hiện đúng các dấu < >, không in đậm.
   - Bấm nút gửi hai lần thật nhanh chỉ tạo một góp ý.
   - Lọc “Bị từ chối” thấy góp ý về Wi-Fi hàng xóm kèm lý do.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 03</summary>

   ```text
   Bản nháp màn 03 (Góp ý chủ đề) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/visitor-topic-feedback.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Vì sao kiểm tra ở trình duyệt vẫn cần dù máy chủ thật cũng kiểm tra?
      - checkForm() tìm ô sai đầu tiên bằng cách nào?
      - Bấm hai lần mà không khóa nút thì điều gì xảy ra?
      - aria-describedby giúp ai và giúp thế nào?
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

2. **Khai báo dùng AI.** Mở `docs/ai-usage-report.md`, điền dòng `TASK-02` trong bảng của bạn. Khó nhớ thì nhờ AI [phỏng vấn](README.md#khai-báo-dùng-ai).

   ```bash
   git add docs/ai-usage-report.md
   ```

   ```bash
   git commit -m "docs: khai báo dùng AI cho TASK-02"
   ```

3. **Đẩy lên GitHub.**

   ```bash
   git push -u origin feature/task-02-trang-khach
   ```

4. **Tạo PR.** Mở [trang tạo PR](https://github.com/hmmsmh/cse122-securelearn-data/compare/dev...feature/task-02-trang-khach?quick_pull=1&title=feat%3A+ba+m%C3%A0n+kh%C3%A1ch+(TASK-02)), tiêu đề đã điền sẵn. Điền vào mẫu:

   - Mã: `TASK-02`
   - Màn hình: `01, 02, 03`
   - Giải quyết: `P1, P2, P3 → O1, O3, O4`
   - “Thay đổi và vì sao”: viết bằng lời của bạn
   - Ảnh: chụp từng màn ở máy tính và điện thoại, kéo thả vào

   Ở cột bên phải, mục **Reviewers**, chọn **Huy**. Bấm **Create pull request**.

5. **Báo trên Trello.** Dán link PR vào [thẻ](https://trello.com/c/5GKWI7aE), kéo sang **CHỜ DUYỆT**. Trong lúc chờ, [duyệt PR](../huong-dan.md#duyet-pr) [TASK-13](SV3-dinh-hai-anh.md#task-13) của Hải Anh.

### Bước 6 · Quay video và merge

Làm khi Huy đã bấm **Approve**. Mỗi màn một video, theo [7 mục bắt buộc](../video-obs.md). Mục 5 và 6 của video là thay đổi nhỏ dưới đây: sửa, tải lại trang cho thấy kết quả, commit và đẩy lên ngay trong lúc quay. Mục 7 là thao tác Huy yêu cầu trong PR.

1. **Về đúng nhánh của việc này.** Vừa duyệt PR cho bạn khác thì máy vẫn đang ở nhánh của bạn đó. Gõ lệnh dưới, rồi tắt và chạy lại `npm start`:

   ```bash
   git switch feature/task-02-trang-khach
   ```

2. **Màn 01, tệp `SV1-01-index.mp4`.** Đổi giá trị mặc định của ô demo từ ' OR '1'='1 sang ' OR 1=1 -- , tải lại và giải thích vì sao kết luận không đổi.

   ```bash
   git commit -am "feat: đổi dữ liệu mẫu của ô demo SQL injection"
   ```

   ```bash
   git push
   ```

3. **Màn 02, tệp `SV1-02-visitor-attack-preview.mp4`.** Thêm số bước vào nhãn tab, ví dụ “Email giả mạo ngân hàng (5 bước)”.

   ```bash
   git commit -am "feat: hiện số bước trên nhãn tab mô phỏng mẫu"
   ```

   ```bash
   git push
   ```

4. **Màn 03, tệp `SV1-03-visitor-topic-feedback.mp4`.** Thêm một lựa chọn “Mã độc tống tiền” vào ô Loại tấn công, gửi thử một góp ý với loại đó.

   ```bash
   git commit -am "feat: thêm loại mã độc tống tiền vào form góp ý"
   ```

   ```bash
   git push
   ```

5. **Dán link vào thẻ Trello.** Tải video lên YouTube (Không công khai) hoặc Google Drive. Trên [thẻ TASK-02](https://trello.com/c/5GKWI7aE), mỗi màn ghi một dòng: số màn, link video, mã commit vừa đọc trong video.

6. **Merge.** Trên trang PR bấm **Merge pull request**, **Confirm merge**, rồi **Delete branch**. Nút hiện chữ Squash hay Rebase thì bấm mũi tên cạnh nút, chọn lại **Create a merge commit**, để giữ đúng mã commit trong video. Kéo thẻ Trello sang **HOÀN THÀNH**. Nút merge bị khóa vì xung đột thì xem [cách gỡ](../huong-dan.md#xung-dot).

---

<a id="task-09"></a>

## TASK-09 · Đăng nhập, đăng ký, phòng thủ

Hai màn vào hệ thống và màn ôn tập phòng thủ của sinh viên.

| | |
| --- | --- |
| Hạn | **22:00 ngày 27/12/2026**, mở PR trước 20:00 |
| Màn hình | [17 Đăng nhập](#man-17), [18 Đăng ký](#man-18), [08 Phòng thủ & checklist](#man-08) |
| Cần có trước | `js/modules/password-strength.js` từ TASK-10 (Huy). Chưa merge thì bản tạm trong tệp vẫn chạy được |
| Ai đang chờ | Không ai |
| Người duyệt PR | Vũ Gia Huy |

### Bước 1 · Mở việc

Trên Trello kéo [thẻ TASK-09](https://trello.com/c/MUGSFccO) sang **ĐANG LÀM**. Tắt `npm start` nếu đang chạy (Ctrl+C), rồi gõ từng lệnh:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c feature/task-09-dang-nhap-dang-ky
```

```bash
npm start
```

Từ đây dùng một cửa sổ terminal khác để gõ lệnh, cửa sổ này để `npm start` chạy.

<a id="man-17"></a>

### Bước 2 · Màn 17 · Đăng nhập

Trang: <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 17](../../design/mockups/desktop/17-login.png), [máy tính 17b](../../design/mockups/desktop/17b-login-tam-khoa.png), [điện thoại 17](../../design/mockups/mobile/17-login.png), [wireframe 17](../../design/mockups/wireframe/17-login.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `17 · Đăng nhập / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-09`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 17</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-09, màn 17 Đăng nhập
   - Người dùng: mọi vai trò. Họ cần: vào đúng vai trò.
   - Nhiệm vụ: Đăng nhập, khóa tạm sau 5 lần sai.
   - Vì sao có màn này: O1 (hành trình người dùng rõ ràng).
   - CRUD: R.
   - Nhánh: feature/task-09-dang-nhap-dang-ky, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - login.html
   - css/pages/login.css
   - js/pages/login.js

   DÙNG LẠI, CHỈ ĐỌC
   - js/api.js, js/modules/ui.js, css/style.css
   - js/modules/auth.js
   - js/modules/validate.js

   MOCKUP, mở trước khi viết HTML
   - design/mockups/desktop/17-login.png
   - design/mockups/desktop/17b-login-tam-khoa.png
   - design/mockups/mobile/17-login.png
   - design/mockups/wireframe/17-login.png

   GIAO DIỆN
   1. Cột hẹp .narrow ở giữa trang: tiêu đề, ô Email, ô Mật khẩu có nút con mắt để hiện hoặc ẩn, nút chính “Đăng nhập”, liên kết “Quên mật khẩu?” cùng hàng.
   2. Khối “Vào nhanh để xem thử” giữ lại ba nút data-demo đang có, đặt dưới form.
   3. Dòng cuối “Chưa có tài khoản? Đăng ký”.
   4. Trạng thái tạm khóa xem ảnh 17b: .callout đỏ đếm ngược, nút Đăng nhập bị khóa.

   DỮ LIỆU
   - Đăng nhập bằng signIn(email, password). Hàm này ném lỗi có sẵn câu thông báo cho sai mật khẩu, chờ duyệt, bị từ chối, bị vô hiệu hóa: hiện đúng error.message trong .callout.
   - Thành công thì chuyển tới nextPage(user).

   TƯƠNG TÁC
   - Sai 5 lần liên tiếp thì khóa 30 giây. Lưu { fails, until } vào localStorage khóa securelearn.login để tải lại trang vẫn còn khóa.
   - Đồng hồ đếm ngược từng giây bằng setInterval, hết giờ thì mở lại nút và đặt fails về 0.
   - Đăng nhập đúng thì xóa bộ đếm.
   - Đã có phiên thì vào thẳng nextPage(currentUser()), không hiện form.

   TRẠNG THÁI PHẢI CÓ
   - Thành công: chuyển trang.
   - Lỗi: sai email hoặc mật khẩu, không nói sai phần nào.
   - Đang chờ, bị từ chối, vô hiệu hóa: câu thông báo lấy từ auth.js.

   THỨ TỰ LÀM, dừng sau mỗi phần
   1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
   2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
   3. Tương tác.
   4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

   KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
   - sv@securelearn.test với SecureLearn@2026 vào đúng bảng điều khiển sinh viên.
   - dat@securelearn.test báo đang chờ duyệt, test123@ báo bị từ chối, yen@ báo vô hiệu hóa.
   - Sai 5 lần thì khóa, tải lại trang vẫn đếm tiếp.
   - Mở một trang sinh viên khi chưa đăng nhập, đăng nhập xong quay lại đúng trang đó.
   - login.html?next=https://example.com vẫn chỉ đưa về bảng điều khiển của mình.
   - Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

   Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add login.html css/pages/login.css js/pages/login.js
   ```

   ```bash
   git commit -m "feat: dựng form đăng nhập và báo lỗi theo trạng thái tài khoản"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: khóa tạm 30 giây sau 5 lần đăng nhập sai`
   - `style: trang đăng nhập trên điện thoại`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - sv@securelearn.test với SecureLearn@2026 vào đúng bảng điều khiển sinh viên.
   - dat@securelearn.test báo đang chờ duyệt, test123@ báo bị từ chối, yen@ báo vô hiệu hóa.
   - Sai 5 lần thì khóa, tải lại trang vẫn đếm tiếp.
   - Mở một trang sinh viên khi chưa đăng nhập, đăng nhập xong quay lại đúng trang đó.
   - login.html?next=https://example.com vẫn chỉ đưa về bảng điều khiển của mình.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 17</summary>

   ```text
   Bản nháp màn 17 (Đăng nhập) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/login.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Vì sao chỉ báo chung “Sai email hoặc mật khẩu”?
      - Khóa tạm ở trình duyệt có chặn được kẻ dò mật khẩu thật không? Hệ thống thật khóa ở đâu?
      - sessionStorage và localStorage khác nhau thế nào, vì sao phiên dùng sessionStorage?
      - Open redirect là gì và nextPage() chặn ra sao?
   4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
   5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
   ```

   </details>

<a id="man-18"></a>

### Bước 3 · Màn 18 · Đăng ký

Trang: <http://localhost:3000/register.html>.

1. **Xem thiết kế.** [máy tính 18](../../design/mockups/desktop/18-register.png), [điện thoại 18](../../design/mockups/mobile/18-register.png), [wireframe 18](../../design/mockups/wireframe/18-register.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `18 · Đăng ký / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-09`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 18</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-09, màn 18 Đăng ký
   - Người dùng: mọi vai trò. Họ cần: tạo tài khoản.
   - Nhiệm vụ: Đăng ký tài khoản sinh viên, đo độ mạnh mật khẩu, chờ duyệt.
   - Vì sao có màn này: P2 (nhận thức bảo mật còn yếu). Mục tiêu dự án: O1 (hành trình người dùng rõ ràng).
   - CRUD: C.
   - Nhánh: feature/task-09-dang-nhap-dang-ky, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - register.html
   - css/pages/register.css
   - js/pages/register.js

   DÙNG LẠI, CHỈ ĐỌC
   - js/api.js, js/modules/ui.js, css/style.css
   - js/modules/auth.js
   - js/modules/validate.js
   - js/modules/password-strength.js
   - assets/data/common-passwords.json

   MOCKUP, mở trước khi viết HTML
   - design/mockups/desktop/18-register.png
   - design/mockups/mobile/18-register.png
   - design/mockups/wireframe/18-register.png

   GIAO DIỆN
   1. Cột hẹp .narrow: Họ và tên, Email, Lớp (select), Mật khẩu có nút hiện ẩn, thước đo độ mạnh kèm danh sách tiêu chí, Nhập lại mật khẩu, ô đồng ý “Tôi chỉ dùng kiến thức trong khóa để phòng thủ.”, nút “Gửi đăng ký”.
   2. Dòng cuối “Đã có tài khoản? Đăng nhập”.
   3. Gửi xong: thay cả form bằng .callout vàng báo tài khoản đang chờ duyệt và nút về trang đăng nhập.

   DỮ LIỆU
   - Chính sách: api.list('passwordPolicies', { where: { status: 'active' } }), lấy bản ghi đầu. Danh sách phổ biến: loadData('common-passwords').
   - Lớp: lấy các className khác nhau từ users, bỏ giá trị rỗng.
   - Kiểm tra email trùng: api.list('users', { where: { email } }) với email đã trim và viết thường.
   - Tạo: api.create('users', { name, email, role: 'student', className, status: 'pending', ...(await hashPassword(password)) }).
   - Báo quản trị viên: tạo notifications cho userId 1, link tới pages/admin/admin-user-management.html.

   TƯƠNG TÁC
   - Gõ mật khẩu tới đâu, renderStrength() vẽ lại tới đó.
   - Phải đạt đủ tiêu chí của chính sách mới gửi được.
   - Nhập lại mật khẩu dùng luật sameAs.
   - Email trùng: báo lỗi ngay dưới ô Email.

   TRẠNG THÁI PHẢI CÓ
   - Lỗi: từng ô và lỗi khi gửi. Đang chờ: màn hình sau khi gửi.

   THỨ TỰ LÀM, dừng sau mỗi phần
   1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
   2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
   3. Tương tác và kiểm tra dữ liệu nhập.
   4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

   KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
   - Mật khẩu matkhau123 bị báo nằm trong danh sách phổ biến.
   - Đăng ký xong, đăng nhập bằng tài khoản đó thấy câu “đang chờ quản trị viên duyệt”.
   - Vào vai quản trị viên thấy tài khoản mới trong Quản lý người dùng.
   - Mở http://localhost:3000/users: tài khoản vừa tạo chỉ có salt và passwordHash, không có mật khẩu gốc.
   - Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

   Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add register.html css/pages/register.css js/pages/register.js
   ```

   ```bash
   git commit -m "feat: form đăng ký và đo độ mạnh mật khẩu"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: tạo tài khoản ở trạng thái chờ duyệt`
   - `fix: báo lỗi khi email đã được dùng`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Mật khẩu matkhau123 bị báo nằm trong danh sách phổ biến.
   - Đăng ký xong, đăng nhập bằng tài khoản đó thấy câu “đang chờ quản trị viên duyệt”.
   - Vào vai quản trị viên thấy tài khoản mới trong Quản lý người dùng.
   - Mở http://localhost:3000/users: tài khoản vừa tạo chỉ có salt và passwordHash, không có mật khẩu gốc.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 18</summary>

   ```text
   Bản nháp màn 18 (Đăng ký) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/register.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Muối (salt) giải quyết vấn đề gì? Hai người trùng mật khẩu thì passwordHash có giống nhau không?
      - Vì sao hệ thống thật dùng bcrypt hoặc Argon2 thay cho SHA-256?
      - Báo “Email đã được dùng” có làm lộ thông tin không? Cách xử lý khác là gì?
   4. Chỉ ra 3 điểm nên cải thiện, xếp theo mức quan trọng, nói rõ được gì mất gì. Chưa sửa, để tôi chọn.
   5. Giao tôi một thay đổi nhỏ để tự sửa bằng tay. Không đưa đáp án cho tới khi tôi làm xong.
   ```

   </details>

<a id="man-08"></a>

### Bước 4 · Màn 08 · Phòng thủ & checklist

Trang: <http://localhost:3000/pages/student/student-defense-guide.html>. Vào nhanh vai Sinh viên ở <http://localhost:3000/login.html>.

1. **Xem thiết kế.** [máy tính 08](../../design/mockups/desktop/08-student-defense-guide.png), [máy tính 08b](../../design/mockups/desktop/08b-student-defense-guide-the-ghi-nho.png), [điện thoại 08](../../design/mockups/mobile/08-student-defense-guide.png), [wireframe 08](../../design/mockups/wireframe/08-student-defense-guide.png).

2. **Sửa một chỗ trong Figma.** Mở [tệp Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr), trang 2, khung `08 · Phòng thủ & checklist / Desktop`. Sửa ít nhất một chỗ và nhớ lý do để nói trong video. Đổi mã ở dòng ghi chú phía trên khung thành `TASK-09`.

3. **Dựng từng phần cùng AI.** Mở cuộc trò chuyện mới, dán prompt. AI dừng sau mỗi phần: bạn xem trên trình duyệt, đúng thì commit rồi mới bảo làm tiếp.

   <details>
   <summary>Prompt dựng màn 08</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-09, màn 08 Phòng thủ & checklist
   - Người dùng: Sinh viên. Họ cần: nắm cách phòng thủ.
   - Nhiệm vụ: Checklist phòng thủ, quy trình ứng phó sự cố, flashcard + đố nhanh.
   - Vì sao có màn này: P1 (khó hình dung diễn biến một cuộc tấn công); P3 (mã hóa và xác thực trừu tượng, dễ nhầm). Mục tiêu dự án: O4 (mô phỏng từng bước và bài nhận thức tương tác).
   - CRUD: R.
   - Nhánh: feature/task-09-dang-nhap-dang-ky, tôi đã tạo sẵn.

   CHỈ ĐƯỢC SỬA
   - pages/student/student-defense-guide.html
   - css/pages/student-defense-guide.css
   - js/pages/student-defense-guide.js

   DÙNG LẠI, CHỈ ĐỌC
   - js/api.js, js/modules/ui.js, css/style.css
   - assets/data/defense-guide.json
   - assets/data/flashcards.json
   - js/modules/auth.js

   MOCKUP, mở trước khi viết HTML
   - design/mockups/desktop/08-student-defense-guide.png
   - design/mockups/desktop/08b-student-defense-guide-the-ghi-nho.png
   - design/mockups/mobile/08-student-defense-guide.png
   - design/mockups/wireframe/08-student-defense-guide.png

   GIAO DIỆN
   1. Ba tab: Checklist, Thẻ ghi nhớ, Đố nhanh.
   2. Checklist: chip chọn loại tấn công, “3/5 việc”, thanh tiến độ, danh sách ô tích. Cột phải: 6 bước xử lý sự cố đánh số.
   3. Thẻ ghi nhớ (ảnh 08b): chip chọn nhóm, “Thẻ 4 trong 5”, thẻ lớn ở giữa, ba nút Lật thẻ, Chưa nhớ, Đã nhớ. Cột phải: lời mời chơi đố nhanh và kỷ lục.
   4. Đố nhanh: định nghĩa ở trên, 4 thuật ngữ để chọn, đồng hồ 60 giây, điểm hiện tại.

   DỮ LIỆU
   - loadData('defense-guide') trả về { checklists, incidentSteps }. loadData('flashcards') trả về 14 thẻ { id, term, definition, group }.
   - Dấu tích: localStorage khóa securelearn.checklist.<userId>. Kỷ lục: securelearn.quiz.<userId>. Đây là sở thích cá nhân nên không qua api.

   TƯƠNG TÁC
   - Tích một ô thì thanh tiến độ đổi ngay, tải lại vẫn còn.
   - Lật thẻ bằng nút hoặc phím cách. “Chưa nhớ” đưa thẻ xuống cuối hàng, “Đã nhớ” bỏ thẻ khỏi hàng. Hết hàng thì báo hoàn thành và cho học lại.
   - Đố nhanh: mỗi câu lấy 1 thẻ đúng và 3 thẻ sai ngẫu nhiên, trộn thứ tự. Đúng được 1 điểm, sai thì tô đáp án đúng rồi sang câu sau. Hết 60 giây thì dừng.
   - ?tab=flash hoặc ?tab=quiz mở thẳng tab đó.

   TRẠNG THÁI PHẢI CÓ
   - Tải và lỗi khi đọc hai tệp dữ liệu. Rỗng: nhóm không có thẻ nào.
   - Hoàn thành: tích đủ checklist, nhớ hết thẻ, hết giờ đố nhanh.

   THỨ TỰ LÀM, dừng sau mỗi phần
   1. HTML ngữ nghĩa và khung trống. Xóa khối .todo.
   2. Lấy dữ liệu, vẽ, đủ trạng thái ở trên.
   3. Tương tác.
   4. CSS riêng, co giãn ở 1024, 768, 480px, rồi xem ở chế độ sáng.

   KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
   - Tích 3 ô của Phishing, sang SQL Injection rồi quay lại: vẫn 3/5.
   - Nhóm Mật mã có 5 thẻ, bấm Đã nhớ 5 lần thì hiện hoàn thành.
   - Trong đố nhanh, không bao giờ có hai lựa chọn trùng nhau.
   - Đổi tab khi đang chơi thì đồng hồ dừng.
   - Đủ 6 mục trong phần "Trước khi nói xong" của AGENTS.md.

   Không thêm tính năng ngoài danh sách. Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

4. **Commit mỗi khi một phần chạy đúng.**

   ```bash
   git add pages/student/student-defense-guide.html css/pages/student-defense-guide.css js/pages/student-defense-guide.js
   ```

   ```bash
   git commit -m "feat: checklist phòng thủ và quy trình xử lý sự cố"
   ```

   Các phần sau làm lại hai lệnh đó, đổi câu trong ngoặc kép:

   - `feat: thẻ ghi nhớ và đố nhanh 60 giây`
   - `style: trang phòng thủ trên điện thoại`

5. **Tự thử.** Sai chỗ nào thì dùng [prompt khi bị lỗi](README.md#khi-bị-lỗi).

   - Tích 3 ô của Phishing, sang SQL Injection rồi quay lại: vẫn 3/5.
   - Nhóm Mật mã có 5 thẻ, bấm Đã nhớ 5 lần thì hiện hoàn thành.
   - Trong đố nhanh, không bao giờ có hai lựa chọn trùng nhau.
   - Đổi tab khi đang chơi thì đồng hồ dừng.

6. **Kiểm tra mình đã hiểu.** Trả lời bằng lời của mình. Còn câu nào bí thì chưa quay video.

   <details>
   <summary>Prompt kiểm tra hiểu màn 08</summary>

   ```text
   Bản nháp màn 08 (Phòng thủ & checklist) đã chạy. Giờ giúp tôi hiểu đủ để tự giảng lại và tự làm lại.

   1. Giải thích js/pages/student-defense-guide.js theo từng hàm: nhận gì, trả gì, ai gọi, vì sao cần. Mỗi hàm tối đa 3 câu, không chép lại code.
   2. Vẽ bằng chữ đường đi của dữ liệu, từ lúc mở trang tới lúc hiện lên màn hình.
   3. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Thuật toán trộn mảng (Fisher–Yates) chạy thế nào? Vì sao không dùng sort(() => Math.random() - 0.5)?
      - Vì sao phải clearInterval khi đổi tab?
      - Vì sao 6 bước xử lý sự cố để Ngăn chặn trước Loại bỏ?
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

2. **Khai báo dùng AI.** Mở `docs/ai-usage-report.md`, điền dòng `TASK-09` trong bảng của bạn. Khó nhớ thì nhờ AI [phỏng vấn](README.md#khai-báo-dùng-ai).

   ```bash
   git add docs/ai-usage-report.md
   ```

   ```bash
   git commit -m "docs: khai báo dùng AI cho TASK-09"
   ```

3. **Đẩy lên GitHub.**

   ```bash
   git push -u origin feature/task-09-dang-nhap-dang-ky
   ```

4. **Tạo PR.** Mở [trang tạo PR](https://github.com/hmmsmh/cse122-securelearn-data/compare/dev...feature/task-09-dang-nhap-dang-ky?quick_pull=1&title=feat%3A+%C4%91%C4%83ng+nh%E1%BA%ADp%2C+%C4%91%C4%83ng+k%C3%BD%2C+ph%C3%B2ng+th%E1%BB%A7+(TASK-09)), tiêu đề đã điền sẵn. Điền vào mẫu:

   - Mã: `TASK-09`
   - Màn hình: `17, 18, 08`
   - Giải quyết: `P1, P2, P3 → O1, O4`
   - “Thay đổi và vì sao”: viết bằng lời của bạn
   - Ảnh: chụp từng màn ở máy tính và điện thoại, kéo thả vào

   Ở cột bên phải, mục **Reviewers**, chọn **Huy**. Bấm **Create pull request**.

5. **Báo trên Trello.** Dán link PR vào [thẻ](https://trello.com/c/MUGSFccO), kéo sang **CHỜ DUYỆT**. Trong lúc chờ, [duyệt PR](../huong-dan.md#duyet-pr) [TASK-14](SV3-dinh-hai-anh.md#task-14) của Hải Anh.

### Bước 6 · Quay video và merge

Làm khi Huy đã bấm **Approve**. Mỗi màn một video, theo [7 mục bắt buộc](../video-obs.md). Mục 5 và 6 của video là thay đổi nhỏ dưới đây: sửa, tải lại trang cho thấy kết quả, commit và đẩy lên ngay trong lúc quay. Mục 7 là thao tác Huy yêu cầu trong PR.

1. **Về đúng nhánh của việc này.** Vừa duyệt PR cho bạn khác thì máy vẫn đang ở nhánh của bạn đó. Gõ lệnh dưới, rồi tắt và chạy lại `npm start`:

   ```bash
   git switch feature/task-09-dang-nhap-dang-ky
   ```

2. **Màn 17, tệp `SV1-07-login.mp4`.** Đổi số lần sai cho phép từ 5 xuống 3, tải lại, gõ sai 3 lần để thấy trang khóa.

   ```bash
   git commit -am "feat: khóa đăng nhập sau 3 lần sai"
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

3. **Màn 18, tệp `SV1-08-register.mp4`.** Thêm một ô bắt buộc mới, ví dụ “Bạn biết khóa học qua đâu?”, có luật kiểm tra và thông báo lỗi.

   ```bash
   git commit -am "feat: hỏi nguồn biết tới khóa học khi đăng ký"
   ```

   ```bash
   git push
   ```

4. **Màn 08, tệp `SV1-06-student-defense-guide.mp4`.** Đổi thời gian đố nhanh từ 60 xuống 20 giây, chạy lại một lượt.

   ```bash
   git commit -am "feat: rút đố nhanh còn 20 giây"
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

5. **Dán link vào thẻ Trello.** Tải video lên YouTube (Không công khai) hoặc Google Drive. Trên [thẻ TASK-09](https://trello.com/c/MUGSFccO), mỗi màn ghi một dòng: số màn, link video, mã commit vừa đọc trong video.

6. **Merge.** Trên trang PR bấm **Merge pull request**, **Confirm merge**, rồi **Delete branch**. Nút hiện chữ Squash hay Rebase thì bấm mũi tên cạnh nút, chọn lại **Create a merge commit**, để giữ đúng mã commit trong video. Kéo thẻ Trello sang **HOÀN THÀNH**. Nút merge bị khóa vì xung đột thì xem [cách gỡ](../huong-dan.md#xung-dot).

---

<a id="task-03"></a>

## TASK-03 · Responsive CSS toàn dự án

Rà cả 24 màn ở 360, 768, 1024, 1440px sau khi mọi màn đã vào dev.

| | |
| --- | --- |
| Hạn | **12:00 ngày 28/12/2026**, mở PR trước 11:00 |
| Màn hình | Không có, nên không phải quay video |
| Cần có trước | Mọi PR của ngày 27/12 đã merge vào `dev` |
| Ai đang chờ | Huy ở TASK-07 |
| Người duyệt PR | Vũ Gia Huy |

### Bước 1 · Mở việc

Trên Trello kéo [thẻ TASK-03](https://trello.com/c/16rsayz1) sang **ĐANG LÀM**. Tắt `npm start` nếu đang chạy (Ctrl+C), rồi gõ từng lệnh:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c feature/task-03-responsive
```

```bash
npm start
```

Từ đây dùng một cửa sổ terminal khác để gõ lệnh, cửa sổ này để `npm start` chạy.

### Bước 2 · Rà co giãn 24 màn

Chỉ bắt đầu khi mọi PR của ngày 27/12 đã merge vào `dev`. Mở mục **Pull requests** trên GitHub, không còn PR nào của ngày 27 là được.

1. **Dò tràn ngang tự động.** Mở <http://localhost:3000/login.html>, bấm F12, sang thẻ **Console**, dán đoạn dưới đây rồi Enter. Lần đầu Chrome chặn dán thì gõ `allow pasting`, Enter, rồi dán lại. Chờ một đến hai phút, đừng bấm gì.

   ```js
   const { signInDemo } = await import('/js/modules/auth.js');
   const trang = {
     student: ['index.html', 'pages/visitor/visitor-attack-preview.html', 'pages/visitor/visitor-topic-feedback.html', 'pages/student/student-dashboard.html', 'pages/student/student-attack-sim.html', 'pages/student/student-security-awareness.html', 'pages/student/student-crypto-auth.html', 'pages/student/student-defense-guide.html', 'login.html', 'register.html', 'forgot-password.html', 'profile.html', 'settings.html', 'notifications.html', '403.html', '404.html'],
     teacher: ['pages/teacher/teacher-dashboard.html', 'pages/teacher/teacher-attack-scenario-build.html', 'pages/teacher/teacher-exercise-build.html', 'pages/teacher/teacher-grading.html', 'pages/teacher/teacher-class-analysis.html'],
     admin: ['pages/admin/admin-dashboard.html', 'pages/admin/admin-user-management.html', 'pages/admin/admin-scenario-config.html'],
   };
   for (const [vaiTro, danhSach] of Object.entries(trang)) {
     await signInDemo(vaiTro);
     for (const ten of danhSach) for (const rong of [360, 768, 1024, 1440]) {
       const khung = document.createElement('iframe');
       khung.style.cssText = `position:fixed;top:0;left:0;height:800px;width:${rong}px;border:0;visibility:hidden`;
       khung.src = '/' + ten;
       document.body.append(khung);
       await new Promise((xong) => (khung.onload = () => setTimeout(xong, 700)));
       const thua = khung.contentDocument.documentElement.scrollWidth - rong;
       if (thua > 0) console.warn(`${rong}px  ${ten}  tràn ${thua}px`);
       khung.remove();
     }
   }
   console.log('Xong');
   ```

   Mỗi dòng vàng là một chỗ tràn: chiều rộng, trang, tràn bao nhiêu px. Không có dòng vàng nào và cuối cùng hiện “Xong” là đạt.

2. **Xem bằng mắt.** Bấm F12, rồi Ctrl+Shift+M để giả lập điện thoại. Mở lần lượt 24 màn, đổi chiều rộng 360, 768, 1024, 1440. Chụp lại chỗ nào chữ bị cắt, nút quá nhỏ (dưới 44px), khoảng trống lạ, menu không mở được.

3. **Đưa ảnh cho AI phân loại.** Mở cuộc trò chuyện mới, dán prompt, gửi kèm ảnh.

   <details>
   <summary>Prompt rà co giãn</summary>

   ```text
   Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
   Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

   VIỆC CẦN LÀM: TASK-03, rà co giãn cho cả 24 trang.
   Nhánh: feature/task-03-responsive, tôi đã tạo sẵn.

   CÁCH LÀM
   1. Tôi gửi ảnh chụp từng trang ở 360, 768, 1024, 1440px. Với mỗi ảnh, chỉ ra chỗ tràn, chữ bị cắt, nút quá nhỏ, khoảng trống lạ.
   2. Lỗi của thành phần dùng chung thì sửa trong css/responsive.css. Lỗi riêng của một trang thì sửa trong css/pages/<trang>.css của trang đó, ít dòng nhất có thể.
   3. Không dùng !important, không thêm mốc mới ngoài 1024, 768, 480. Không sửa HTML và JavaScript.
   4. Trước khi sửa, đưa tôi một bảng: trang, chiều rộng, lỗi, tệp sẽ sửa, cách sửa. Tôi đồng ý mới sửa.

   KIỂM TRA CÙNG TÔI TRƯỚC KHI COI LÀ XONG
   - Không trang nào cuộn ngang ở 360px.
   - Bảng thành thẻ ở dưới 768px và có tên cột.
   - Menu trượt mở, đóng, thoát bằng phím Esc.
   - Nút và liên kết trong menu cao tối thiểu 44px.

   Chỗ nào chưa rõ thì hỏi tôi, đừng đoán.
   ```

   </details>

4. **Báo chủ trang.** Sửa tệp CSS của trang người khác thì nhắn người đó một câu: sửa dòng nào, vì sao. Chủ trang vẫn phải giảng được trang của mình.

5. **Chạy lại đoạn dò ở mục 1.** Phải hết dòng vàng.

6. **Commit.**

   ```bash
   git add css
   ```

   ```bash
   git commit -m "style: sửa tràn ngang ở 360px cho thành phần dùng chung"
   ```

   Sửa thêm nút, bảng thì commit riêng: `style: nút và bảng dễ bấm hơn trên điện thoại`.

7. **Kiểm tra mình đã hiểu.**

   <details>
   <summary>Prompt kiểm tra hiểu</summary>

   ```text
   TASK-03 gần xong. Kiểm tra giúp tôi xem mình có hiểu thật không.

   1. Hỏi tôi lần lượt từng câu dưới đây. Chờ tôi trả lời xong mới nhận xét đúng, sai, thiếu gì:
      - Vì sao dự án dùng max-width (desktop trước) chứ không phải min-width?
      - minmax(0, 1fr) khác 1fr ở chỗ nào? Vì sao nó chặn được tràn ngang?
      - Bảng đổi thành thẻ nhờ những thuộc tính CSS nào?
   2. Chỉ ra 3 chỗ còn yếu trong phần tôi vừa làm, xếp theo mức quan trọng. Chưa sửa, để tôi chọn.
   ```

   </details>

### Bước 3 · Mở PR

1. **Kiểm tra lần cuối.**

   ```bash
   npm run check
   ```

   Phải thấy dòng bắt đầu bằng “Ổn”.

2. **Khai báo dùng AI.** Mở `docs/ai-usage-report.md`, điền dòng `TASK-03` trong bảng của bạn. Khó nhớ thì nhờ AI [phỏng vấn](README.md#khai-báo-dùng-ai).

   ```bash
   git add docs/ai-usage-report.md
   ```

   ```bash
   git commit -m "docs: khai báo dùng AI cho TASK-03"
   ```

3. **Đẩy lên GitHub.**

   ```bash
   git push -u origin feature/task-03-responsive
   ```

4. **Tạo PR.** Mở [trang tạo PR](https://github.com/hmmsmh/cse122-securelearn-data/compare/dev...feature/task-03-responsive?quick_pull=1&title=style%3A+co+gi%C3%A3n+to%C3%A0n+d%E1%BB%B1+%C3%A1n+(TASK-03)), tiêu đề đã điền sẵn. Điền vào mẫu:

   - Mã: `TASK-03`
   - Màn hình: `không có`
   - Giải quyết: `O2`
   - “Thay đổi và vì sao”: viết bằng lời của bạn

   Ở cột bên phải, mục **Reviewers**, chọn **Huy**. Bấm **Create pull request**.

5. **Báo trên Trello.** Dán link PR vào [thẻ](https://trello.com/c/16rsayz1), kéo sang **CHỜ DUYỆT**.

### Bước 4 · Merge

1. **Chờ Huy duyệt.** Có góp ý thì về lại nhánh, sửa, commit, `git push`, rồi nhờ xem lại:

   ```bash
   git switch feature/task-03-responsive
   ```

2. **Merge.** Trên trang PR bấm **Merge pull request**, **Confirm merge**, rồi **Delete branch**. Nút hiện chữ Squash hay Rebase thì bấm mũi tên cạnh nút, chọn lại **Create a merge commit**, để giữ đúng mã commit trong video. Kéo thẻ Trello sang **HOÀN THÀNH**. Nút merge bị khóa vì xung đột thì xem [cách gỡ](../huong-dan.md#xung-dot).

---

<a id="lam-lai"></a>

## Bài làm lại

Dùng khi luyện bảo vệ [ngày 29/12](../huong-dan.md#ngay-29). Mỗi bài 10 phút, không dùng AI.

**Màn 05 · Attack Simulation**

1. Làm lại chip lọc loại tấn công từ đầu, không nhìn code cũ.
2. Đổi khối “Lượt chạy của tôi” thành bảng có cột Tình huống, Phòng thủ, Kết quả.
3. Đổi tốc độ tự chạy và thêm nút Tạm dừng.
4. Xử lý khi API trả về danh sách rỗng.

**Màn 06 · Security Awareness**

1. Thêm bộ lọc theo kênh: email, tin nhắn, mã QR, cuộc gọi.
2. Thêm đồng hồ đếm giờ 30 giây cho mỗi tình huống.
3. Thêm nút “Bỏ qua, quay lại sau”.
4. Xử lý chương không có câu hỏi.

**Màn 01 · Trang chủ**

1. Thêm chip lọc chương theo phần thực hành.
2. Đổi “Ba phần thực hành” từ ba cột thành ba thẻ .card.
3. Thêm nhãn “Đã học xong” cho chương mà người đăng nhập đã học hết bài.

**Màn 02 · Xem mô phỏng mẫu**

1. Đổi tab thành ô chọn (select) khi màn hình nhỏ hơn 480px.
2. Thêm bộ lọc theo mức độ Cơ bản, Trung bình.
3. Xử lý khi không có mô phỏng mẫu nào.

**Màn 03 · Góp ý chủ đề**

1. Thêm ô Email không bắt buộc, có kiểm tra định dạng.
2. Thêm bộ lọc theo loại tấn công.
3. Đổi danh sách góp ý thành lưới thẻ hai cột.

**Màn 17 · Đăng nhập**

1. Thêm ô “Nhớ email này” và điền sẵn email ở lần sau.
2. Đổi thời gian khóa tăng dần: 30 giây, 60 giây, 120 giây.
3. Thêm trạng thái “Đang kiểm tra…” trên nút trong lúc chờ.

**Màn 18 · Đăng ký**

1. Thêm ô số điện thoại có kiểm tra 10 chữ số.
2. Đổi ô chọn lớp thành nhóm .choice.
3. Thêm nút gợi ý một cụm mật khẩu dài.

**Màn 08 · Phòng thủ & checklist**

1. Thêm một thẻ ghi nhớ mới vào flashcards.json và thấy số thẻ của nhóm tăng.
2. Đổi checklist thành bảng có cột Việc, Trạng thái.
3. Thêm nút “Bỏ tích tất cả” có hỏi lại.

<details>
<summary><b>TASK-06 · Tùy chọn: AI-2 Giải thích một tình huống tấn công</b> (chỉ làm khi mọi việc ở trên đã xong)</summary>

Nhánh `feature/task-06-ai-2`, là một khối nhỏ trong màn `student-security-awareness`. Các bước mở việc, commit, mở PR giống những việc khác.

```text
Tôi là sinh viên môn CSE122, đang cùng nhóm 3 người làm SecureLearn, web hỗ trợ dạy và học An toàn thông tin. Đọc AGENTS.md trước và theo đúng mọi quy tắc trong đó.
Hãy là người hướng dẫn tôi: viết code tôi đọc hiểu được, làm từng phần, xong mỗi phần thì dừng để tôi chạy thử. Đừng tự commit, tôi tự commit.

VIỆC CẦN LÀM: TASK-06, AI-2 Giải thích một tình huống tấn công, một khối nhỏ trong màn student-security-awareness.
Đây là AI mô phỏng: JavaScript chạy theo quy tắc, dữ liệu từ JSON. Không gọi LLM thật, không cần khóa API. Trên giao diện ghi rõ "Bản mô phỏng, trả lời theo quy tắc có sẵn".

TỆP
- js/modules/ai-explainer.js (tệp mới)
- assets/data/ai-2.json (tệp mới, nếu cần bảng luật)
- ba tệp của màn student-security-awareness

NHẬP
Đoạn mô tả tình huống, ví dụ “email nhận việc yêu cầu nhập mật khẩu”, từ 20 đến 500 ký tự.

XỬ LÝ
Bảng dấu hiệu trong JSON: mỗi dấu hiệu có các cụm từ cần tìm, mức nguy hiểm, lời giải thích, cách phòng thủ. Tìm cụm từ (bỏ dấu bằng fold()), cộng điểm, xếp loại An toàn, Nghi ngờ, Nguy hiểm.

LUỒNG BẮT BUỘC
Nhập → Kiểm tra → Đang xử lý (giả lập 800ms) → Kết quả → Giải thích → Chấp nhận, Sửa hoặc Từ chối → Lưu

KHI AI KHÔNG CHẮC
- Dưới 20 ký tự là không đủ dữ liệu. Chỉ khớp một dấu hiệu yếu là không chắc chắn, mời mô tả thêm.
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
