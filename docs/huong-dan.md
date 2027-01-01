# Hướng dẫn cho cả nhóm

Mở agent AI trong thư mục dự án và gõ một câu. Agent tự tạo nhánh, viết mã, thử bằng trình duyệt thật, commit, mở PR, chờ kiểm tra rồi merge. Thẻ Trello tự chạy theo.

| Bạn muốn | Gõ |
| --- | --- |
| Làm hết việc của mình | `Tôi là Bách. Làm hết việc của tôi.` |
| Làm một việc | `Làm TASK-04` |
| Merge việc đã làm xong, PR còn mở | `Nộp TASK-04` |
| Kiểm tra mình đã hiểu, điền nốt khai báo AI | `Hỏi tôi TASK-04` |
| Nhận xét PR của bạn cùng nhóm | `Tôi là Bách. Duyệt PR giúp tôi.` |
| Xem nhóm tới đâu | `Nhóm đang tới đâu?` |

Còn lại: [mọi câu lệnh](prompts/README.md). Đặc tả từng việc: [Bách](prompts/SV1-tran-xuan-bach.md), [Huy](prompts/SV2-vu-gia-huy.md), [Hải Anh](prompts/SV3-dinh-hai-anh.md).

- [Lần đầu](#cai-may)
- [Lịch](#lich)
- [Một ngày làm gì](#mot-viec)
- [Việc agent không làm thay được](#tu-lam)
- [Ngày 28](#ngay-28), [ngày 29](#ngay-29), [ngày 30](#ngay-30)
- [Nối Trello với GitHub (Huy, một lần)](#trello)
- [Gặp sự cố](#su-co)

---

<a id="cai-may"></a>

## Lần đầu

1. **Có một agent chạy được lệnh trên máy.** Công cụ nào cũng được: OpenCode (Hải Anh đang dùng), Claude Code, Codex, Gemini CLI, Cursor, Copilot ở chế độ agent. Khung chat trên web thì không, vì không chạy được lệnh.

2. **Gõ câu này,** đổi tên cho đúng:

   ```text
   Tải https://github.com/hmmsmh/cse122-securelearn-data về máy rồi làm theo mục “Cài máy” trong docs/prompts/README.md. Tôi là Bách.
   ```

3. **Đăng nhập GitHub một lần.** Agent đưa một mã 8 ký tự và một địa chỉ. Mở địa chỉ đó, đăng nhập đúng tài khoản đã được mời vào repo, nhập mã. Không đưa mật khẩu hay token cho agent.

4. **Mở agent trong thư mục `cse122-securelearn-data`,** gõ `Tôi là Bách. Làm hết việc của tôi.`

**Đã tải dự án trước ngày 25/12** thì bản trên máy chưa có các lệnh tự động. Gõ câu này một lần thay cho bốn bước trên:

```text
Gộp bản mới nhất của nhánh dev trên GitHub vào nhánh đang đứng, làm mục “Cài máy” trong docs/prompts/README.md, rồi làm tiếp hết việc của tôi. Tôi là Bách.
```

Agent hỏi có cho chạy lệnh không thì chọn cho phép luôn trong thư mục này, để khỏi phải bấm đồng ý từng lệnh.

---

<a id="lich"></a>

## Lịch

| Ngày | Bách | Huy | Hải Anh |
| --- | --- | --- | --- |
| 24/12 | [TASK-04](prompts/SV1-tran-xuan-bach.md#task-04) JS mô phỏng tấn công và bài nhận thức (bắt đầu) | [TASK-05](prompts/SV2-vu-gia-huy.md#task-05) Mock API và trang Thông báo | [TASK-01](prompts/SV3-dinh-hai-anh.md#task-01) Mockup và ba trang hệ thống |
| 25/12 | [TASK-04](prompts/SV1-tran-xuan-bach.md#task-04) JS mô phỏng tấn công và bài nhận thức (xong) | [TASK-10](prompts/SV2-vu-gia-huy.md#task-10) Tiến độ sinh viên và phòng thí nghiệm mã hóa | [TASK-13](prompts/SV3-dinh-hai-anh.md#task-13) Ba màn Quản trị viên (bắt đầu) |
| 26/12 | [TASK-02](prompts/SV1-tran-xuan-bach.md#task-02) HTML role 1: ba màn Khách | [TASK-11](prompts/SV2-vu-gia-huy.md#task-11) Soạn tình huống và bài tập | [TASK-13](prompts/SV3-dinh-hai-anh.md#task-13) Ba màn Quản trị viên (xong) |
| 27/12 | [TASK-09](prompts/SV1-tran-xuan-bach.md#task-09) Đăng nhập, đăng ký, phòng thủ | [TASK-12](prompts/SV2-vu-gia-huy.md#task-12) Chấm bài, quên mật khẩu, hồ sơ | [TASK-14](prompts/SV3-dinh-hai-anh.md#task-14) Giảng viên xem lớp và bộ nhận thức |
| 28/12 | [TASK-03](prompts/SV1-tran-xuan-bach.md#task-03) Responsive CSS toàn dự án, trước 12:00 | [TASK-07](prompts/SV2-vu-gia-huy.md#task-07) Kiểm thử đa trình duyệt, trước 18:00 | [TASK-08](prompts/SV3-dinh-hai-anh.md#task-08) OBS, README và phát hành v1.0 |
| 29/12 | Cả nhóm: [quay video, luyện bảo vệ](#ngay-29) | | |
| 30/12 | Cả nhóm: [nộp bài](#ngay-30) | | |

Việc nào không ghi giờ thì hạn là 22:00. Ba việc của ngày 28 nối nhau: [TASK-03](prompts/SV1-tran-xuan-bach.md#task-03) cần mọi màn đã xong, [TASK-07](prompts/SV2-vu-gia-huy.md#task-07) cần TASK-03, [TASK-08](prompts/SV3-dinh-hai-anh.md#task-08) cần TASK-07. Các việc khác không phải chờ ai.

---

<a id="mot-viec"></a>

## Một ngày làm gì

1. `Làm TASK-xx`. Để agent chạy, lâu hay mau tùy việc và tùy công cụ. Xong nó đưa link PR đã merge.

2. `Chạy web cho tôi xem màn xx`. Bấm thử như người dùng. Chưa ưng chỗ nào thì nói thẳng, ví dụ `Sửa lỗi: chữ trên nút Nộp bài khó đọc ở nền sáng`.

3. `Hỏi tôi TASK-xx`. Khoảng 15 phút, agent hỏi về đúng đoạn code vừa viết và giao một thay đổi nhỏ để bạn tự gõ. **Đừng bỏ bước này:** đề ghi “Không nộp kết quả AI chưa hiểu”, và phần video cùng làm lại chiếm 30% điểm.

4. `Duyệt PR giúp tôi` khi bạn mình có PR mới. Huy duyệt cho Bách, Hải Anh duyệt cho Huy, Bách duyệt cho Hải Anh. Tác giả không phải chờ.

---

<a id="tu-lam"></a>

## Việc agent không làm thay được

- Đăng nhập GitHub lần đầu, nhận lời mời vào Trello.
- Trả lời câu hỏi trong `Hỏi tôi TASK-xx`. Hai cột “Tự sửa phần nào” và “Điều học được” trong [khai báo AI](ai-usage-report.md) chỉ ghi lời của bạn.
- Quay video có mặt và giọng của mình, tự commit một thay đổi nhỏ trong lúc quay.
- Bảo vệ trước giảng viên, nộp link lên LMS, đánh giá chéo.

---

<a id="ngay-28"></a>

## Ngày 28: ghép, kiểm thử, phát hành

| Hạn | Ai | Gõ |
| --- | --- | --- |
| 12:00 | Bách | `Làm TASK-03` |
| 18:00 | Huy | `Làm TASK-07` |
| 22:00 | Hải Anh | `Làm TASK-08`, gồm cả phát hành v1.0 |

---

<a id="ngay-29"></a>

## Ngày 29: quay video, luyện bảo vệ

<a id="quay-video"></a>

**Quay video.** Mỗi người quay các màn của mình, một lượt. Với từng màn: gõ `Chuẩn bị quay màn 05`, quay, rồi gõ `Quay xong màn 05: <link>`. Đề đòi gì trong video và cách cài OBS: [trang quay video](video-obs.md).

**Luyện bảo vệ.** Mỗi người hai lượt `Luyện bảo vệ màn 05`: tự sửa một thay đổi nhỏ trong 10 phút, vừa làm vừa nói, một bạn ngồi xem và hỏi thêm. Sau đó tự chạy và giảng trọn [luồng đầu-cuối của mình](screen-list.md#ba-luồng-đầu-cuối) dưới 5 phút.

---

<a id="ngay-30"></a>

## Ngày 30: nộp bài

1. **Bách mở ba link bằng cửa sổ ẩn danh.** Link nào cũng phải xem được mà không cần đăng nhập.

2. **Điền vào LMS trước 12:00.**

   | Ô trên LMS | Link |
   | --- | --- |
   | Kho mã nguồn GitHub | <https://github.com/hmmsmh/cse122-securelearn-data> |
   | Thiết kế Figma | <https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr/SecureLearn-%C2%B7-CSE122-%C2%B7-Nh%C3%B3m-%C4%90%C3%A1Tan?node-id=76-11> |
   | Trang demo | <https://hmmsmh.github.io/cse122-securelearn-data/> |

3. **Mỗi người tự làm** phần đánh giá chéo trên LMS, viết bằng lời của mình.

4. **Kéo thẻ NỘP BÀI** ([mở thẻ](https://trello.com/c/AvKDJi4N)) sang HOÀN THÀNH.

**Nếu trễ** thì giữ theo thứ tự này: 16 màn bắt buộc (01 đến 16), rồi Đăng nhập, Đăng ký, 403, 404, rồi bốn màn dùng chung còn lại. TASK-06 (AI, tùy chọn) chỉ làm khi mọi thứ đã xong.

---

<a id="trello"></a>

## Nối Trello với GitHub (Huy, một lần)

Nối xong thì [bảng Trello](https://trello.com/b/sjRz7l1w/securelearn-btl-24-nhom-datan) tự chạy: có nhánh là ĐANG LÀM, có PR là CHỜ DUYỆT, merge là HOÀN THÀNH, kèm link PR và các bước đã xong. Chỉ Huy làm được vì là chủ repo.

1. **Lấy API key.** Mở <https://trello.com/apps/admin>, chọn app **SecureLearn** đã tạo lúc dựng bảng, mục **Trello Auth**, chép dòng **API key** (không phải dòng Secret).

2. **Lấy token.** Dán key vào cuối địa chỉ này, mở trong trình duyệt, bấm **Allow**, chép dãy ký tự hiện ra. Token tự hết hạn sau 30 ngày.

   ```text
   https://trello.com/1/authorize?expiration=30days&name=SecureLearn&scope=read,write&response_type=token&key=
   ```

3. **Cất vào GitHub.** Mở [trang thêm secret](https://github.com/hmmsmh/cse122-securelearn-data/settings/secrets/actions/new), thêm hai cái: tên `TRELLO_KEY` với giá trị là key, tên `TRELLO_TOKEN` với giá trị là token. Chỉ dán ở trang này, không gửi cho ai, không dán vào khung chat với agent.

4. **Chạy lần đầu.** Mở [Actions, Trello](https://github.com/hmmsmh/cse122-securelearn-data/actions/workflows/trello.yml), bấm **Run workflow**. Từ đó nó tự chạy mỗi khi có nhánh hay PR.

---

<a id="su-co"></a>

## Gặp sự cố

Phần lớn trường hợp: chép nguyên dòng lỗi, dán cho agent.

| Thấy gì | Làm gì |
| --- | --- |
| Agent dừng giữa chừng, hết lượt dùng, tắt máy | Mở lại, gõ lại đúng câu cũ. Phần đã commit vẫn còn, agent làm tiếp trên nhánh đó |
| Báo 403 hoặc “Permission denied” khi đẩy lên | Chưa nhận lời mời vào repo, hoặc máy đang đăng nhập tài khoản khác. Gõ `Cài máy` |
| PR đã xanh mà vẫn mở | Gõ `Nộp TASK-xx`. Đừng bấm Merge trên web: lượt kiểm tra đó có thể chạy với bản `dev` cũ |
| Agent làm xong mà không mở PR | Gõ `Nộp việc này bằng npm run submit` |
| <a id="dau-do"></a>“Kiểm tra” trên PR có dấu ✗ đỏ | Gõ `Kiểm tra đang đỏ, xem lỗi rồi sửa` |
| <a id="xung-dot"></a>PR báo xung đột | Gõ `Gộp dev vào nhánh này, giữ phần của cả hai bên, thử lại rồi nộp` |
| Trang demo chưa có bản mới | Trang demo chạy từ `main`. Gõ `Cập nhật trang demo` |
| Dữ liệu trên trang lộn xộn sau khi thử | Thêm `?reset=1` vào địa chỉ |
| Thẻ Trello đứng yên | Mở [Actions, Trello](https://github.com/hmmsmh/cse122-securelearn-data/actions/workflows/trello.yml) xem lần chạy cuối báo gì. Token hết hạn thì [làm lại](#trello) |
| Lỡ xóa nhánh `dev` trên GitHub | Mở PR vừa merge vào `main`, bấm **Restore branch** |
