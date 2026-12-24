# Hướng dẫn từng bước cho cả nhóm

Mỗi người có 4 hoặc 5 việc, mỗi ngày làm một việc. Mở tệp của mình và làm từ trên xuống là xong:

- [Việc của Bách](prompts/SV1-tran-xuan-bach.md): 4 việc
- [Việc của Huy](prompts/SV2-vu-gia-huy.md): 5 việc
- [Việc của Hải Anh](prompts/SV3-dinh-hai-anh.md): 4 việc

| Ngày | Bách | Huy | Hải Anh |
| --- | --- | --- | --- |
| 24/12 | [TASK-04](prompts/SV1-tran-xuan-bach.md#task-04) JS mô phỏng tấn công và bài nhận thức (bắt đầu) | [TASK-05](prompts/SV2-vu-gia-huy.md#task-05) Mock API và trang Thông báo | [TASK-01](prompts/SV3-dinh-hai-anh.md#task-01) Mockup và ba trang hệ thống |
| 25/12 | [TASK-04](prompts/SV1-tran-xuan-bach.md#task-04) JS mô phỏng tấn công và bài nhận thức (xong) | [TASK-10](prompts/SV2-vu-gia-huy.md#task-10) Tiến độ sinh viên và phòng thí nghiệm mã hóa | [TASK-13](prompts/SV3-dinh-hai-anh.md#task-13) Ba màn Quản trị viên (bắt đầu) |
| 26/12 | [TASK-02](prompts/SV1-tran-xuan-bach.md#task-02) HTML role 1: ba màn Khách | [TASK-11](prompts/SV2-vu-gia-huy.md#task-11) Soạn tình huống và bài tập | [TASK-13](prompts/SV3-dinh-hai-anh.md#task-13) Ba màn Quản trị viên (xong) |
| 27/12 | [TASK-09](prompts/SV1-tran-xuan-bach.md#task-09) Đăng nhập, đăng ký, phòng thủ | [TASK-12](prompts/SV2-vu-gia-huy.md#task-12) Chấm bài, quên mật khẩu, hồ sơ | [TASK-14](prompts/SV3-dinh-hai-anh.md#task-14) Giảng viên xem lớp và bộ nhận thức |
| 28/12 | [TASK-03](prompts/SV1-tran-xuan-bach.md#task-03) Responsive CSS toàn dự án, xong trước 12:00 | [TASK-07](prompts/SV2-vu-gia-huy.md#task-07) Kiểm thử đa trình duyệt, xong trước 18:00 | [TASK-08](prompts/SV3-dinh-hai-anh.md#task-08) OBS, README và phát hành v1.0 |
| 29/12 | Cả nhóm: làm bù nếu trễ, [luyện bảo vệ](#ngay-29) | | |
| 30/12 | Cả nhóm: [nộp bài](#ngay-30) | | |

Việc nào không ghi giờ thì hạn là 22:00. Dự án vẫn đủ 24 màn hình và mỗi màn một video, vì đề bắt buộc. Số thẻ việc ít đi là nhờ gộp các màn liên quan vào chung một nhánh và một PR.

**Trong tài liệu này**

1. [Chuẩn bị trước buổi họp (Huy)](#chuan-bi)
2. [Cài máy, chỉ làm một lần](#cai-may)
3. [Làm một việc từ đầu tới cuối](#mot-viec)
4. [Duyệt PR cho bạn](#duyet-pr)
5. [Quay video](#quay-video)
6. [Ngày 28: ghép, kiểm thử, phát hành](#ngay-28)
7. [Ngày 29: luyện bảo vệ](#ngay-29)
8. [Ngày 30: nộp bài](#ngay-30)
9. [Gặp sự cố](#su-co)

---

<a id="chuan-bi"></a>

## 1. Chuẩn bị trước buổi họp (Huy)

1. **Mời hai bạn vào repo.** Hỏi tên GitHub của Bách và Hải Anh (chưa có thì tạo ở <https://github.com/signup>). Mở [Settings, Collaborators](https://github.com/hmmsmh/cse122-securelearn-data/settings/access), bấm **Add people**, gõ tên, chọn đúng người, bấm **Add … to this repository**. Hai bạn mở email và bấm nhận lời mời. Nhắn hai bạn tải và cài sẵn phần mềm ở [bước 2 của phần Cài máy](#cai-may) để buổi họp không phải chờ.

2. **Cho hai bạn sửa được Figma.** Ở trang chủ Figma, bấm chuột phải vào tệp SecureLearn, chọn **Move file…**, chọn thư mục của team, bấm **Move**. Mở tệp, bấm **Share**: đặt **Anyone** là **can view**, rồi mời email của hai bạn với quyền **can edit**.

3. **Mời hai bạn vào Trello.** Mở [bảng Trello](https://trello.com/b/sjRz7l1w/securelearn-btl-24-nhom-datan), bấm **Share** (Chia sẻ), mời Bách và Hải Anh. Ai vào rồi thì mở từng thẻ của mình, thêm tên mình vào mục **Members** (Thành viên).

4. **Họp 30 phút.**

   | Phút | Làm gì |
   | --- | --- |
   | 0 đến 5 | Mở [trang demo](https://hmmsmh.github.io/cse122-securelearn-data/) và [bảng Trello](https://trello.com/b/sjRz7l1w/securelearn-btl-24-nhom-datan). Chỉ bảng lịch ở trên: ai làm gì, ngày nào |
   | 5 đến 20 | Cả nhóm cùng [cài máy](#cai-may), tới khi ai cũng mở được <http://localhost:3000> |
   | 20 đến 30 | Huy làm mẫu trọn một vòng cho hai bạn xem (mục 5 dưới đây) |

5. **Làm mẫu một vòng.** Việc nhỏ có thật: điền tên GitHub của hai bạn. Vừa làm vừa nói từng bước, vì sau này việc nào cũng đi đúng vòng này.

   ```bash
   git switch dev
   ```

   ```bash
   git pull
   ```

   ```bash
   git switch -c docs/ten-github
   ```

   Mở `docs/team-assignment.md`, điền hai tên vào cột GitHub, lưu lại.

   ```bash
   git add docs/team-assignment.md
   ```

   ```bash
   git commit -m "docs: điền tên GitHub của hai thành viên"
   ```

   ```bash
   git push -u origin docs/ten-github
   ```

   Mở [trang tạo PR](https://github.com/hmmsmh/cse122-securelearn-data/compare/dev...docs/ten-github?quick_pull=1&title=docs%3A+%C4%91i%E1%BB%81n+t%C3%AAn+GitHub+c%E1%BB%A7a+hai+th%C3%A0nh+vi%C3%AAn), chọn Hải Anh ở **Reviewers**, bấm **Create pull request**. Hải Anh [duyệt](#duyet-pr) ngay tại chỗ, Huy bấm **Merge pull request**, **Confirm merge**, **Delete branch**, rồi cả nhóm gõ `git switch dev`, `git pull` để lấy thay đổi về máy.

---

<a id="cai-may"></a>

## 2. Cài máy, chỉ làm một lần

Khoảng 15 phút. Hướng dẫn viết cho Windows. Dùng máy Mac thì bỏ bước 3, còn lại giống nhau.

1. **Nhận ba lời mời** trong email: GitHub, Figma, Trello.

2. **Tải và cài, đúng thứ tự này.** Màn hình nào không nhắc ở đây thì để mặc định, bấm Next.

   - [Visual Studio Code](https://code.visualstudio.com/download)
   - [Git](https://git-scm.com/downloads): tới màn hình “Choosing the default editor” thì chọn **Use Visual Studio Code as Git's default editor**. Máy Mac thì mở Terminal, gõ `xcode-select --install`
   - [Node.js](https://nodejs.org/en/download): bản có chữ LTS
   - [OBS Studio](https://obsproject.com/download): để quay video, cài sau cũng được

3. **Đặt Git Bash làm terminal của VS Code.** Mở VS Code, bấm Ctrl+Shift+P, gõ `Terminal: Select Default Profile`, Enter, chọn **Git Bash**. Mở terminal bằng menu **Terminal**, **New Terminal**. Dòng nhắc lệnh có chữ `MINGW64` là đúng.

4. **Khai tên và email cho Git.** Repo công khai nên ai cũng thấy email trong commit. Dùng địa chỉ ẩn của GitHub: bấm ảnh đại diện, **Settings**, **Emails**, bật **Keep my email addresses private**, chép địa chỉ có đuôi `users.noreply.github.com`. Thay phần trong ngoặc kép bằng của bạn:

   ```bash
   git config --global user.name "Họ Tên Của Bạn"
   ```

   ```bash
   git config --global user.email "12345678+tengithub@users.noreply.github.com"
   ```

5. **Tải dự án về.**

   ```bash
   git clone https://github.com/hmmsmh/cse122-securelearn-data.git
   ```

6. **Mở thư mục dự án.** Trong VS Code chọn **File**, **Open Folder**, chọn `cse122-securelearn-data`. Thư mục này nằm trong thư mục người dùng của máy, ví dụ `C:\Users\TenBan`. VS Code hỏi có tin tác giả không thì bấm **Yes**. Từ nay luôn mở đúng thư mục này. Mở terminal mới rồi gõ:

   ```bash
   git switch dev
   ```

   ```bash
   npm install
   ```

   ```bash
   npm start
   ```

   Sau `npm install` có vài dòng `npm warn` và “vulnerabilities”: bình thường, bỏ qua. Đừng chạy `npm audit fix --force`, lệnh đó tự đổi phiên bản công cụ của dự án.

7. **Mở <http://localhost:3000>.** Thấy trang nền tối, chữ SecureLearn ở góc trên và khung “Màn hình đang chờ … dựng” là đã cài xong. Bấm **Đăng nhập**, thử một nút “Vào với vai trò…”.

8. **Mở thêm một terminal** bằng dấu **+** ở góc khung terminal. Terminal đầu để `npm start` chạy, terminal thứ hai để gõ lệnh.

9. **Chuẩn bị AI.** Công cụ nào cũng được. Loại đọc được cả thư mục dự án thì tiện nhất, loại chat trên web thì phải đính kèm tệp. Xem [cách đưa ngữ cảnh cho AI](prompts/README.md#dua-ngu-canh), rồi dán thử [prompt mở phiên](prompts/README.md#prompt-mở-phiên): AI tóm tắt đúng dự án là được.

Lần đầu chạy `git push`, máy mở cửa sổ đăng nhập GitHub. Chọn đăng nhập bằng trình duyệt, dùng đúng tài khoản đã nhận lời mời.

---

<a id="mot-viec"></a>

## 3. Làm một việc từ đầu tới cuối

Việc nào cũng đi đúng vòng này. Lệnh cụ thể, prompt và link đã có sẵn trong tệp của từng người. Chữ in hoa trong sơ đồ là cột trên [bảng Trello](https://trello.com/b/sjRz7l1w/securelearn-btl-24-nhom-datan).

```mermaid
flowchart LR
  A["ĐANG LÀM<br>Tạo nhánh,<br>dựng từng màn,<br>commit từng phần"] --> B["CHỜ DUYỆT<br>Mở PR,<br>bạn chạy thử"] --> C["Được duyệt<br>Quay video,<br>commit thêm"] --> D["HOÀN THÀNH<br>Merge vào dev"]
  B -. "cần sửa" .-> A
  D ~~~ E[" "]
  style E fill:none,stroke:none
```

| Bước | Làm gì | Đúng thì thấy |
| --- | --- | --- |
| 1. Mở việc | Kéo thẻ Trello sang ĐANG LÀM, tạo nhánh từ `dev` | Tên nhánh mới hiện trong ngoặc ở dòng nhắc lệnh |
| 2. Xem thiết kế | Mở mockup, tự sửa một chỗ trong Figma | Nói được vì sao sửa |
| 3. Dựng màn | Dán prompt cho AI. AI dừng sau mỗi phần để bạn chạy thử | Trang đổi theo từng phần |
| 4. Commit | Phần nào chạy đúng thì commit phần đó | `git log --oneline` có từng dòng rõ nghĩa |
| 5. Tự thử | Làm hết danh sách “Tự thử”, trả lời prompt kiểm tra hiểu | Không cần nhìn lại câu trả lời của AI |
| 6. Mở PR | Đẩy nhánh lên, mở PR vào `dev`, chọn người duyệt | PR có dấu ✓ xanh sau khoảng một phút |
| 7. Được duyệt | Bị yêu cầu sửa thì sửa, commit, `git push`, bấm mũi tên tròn cạnh tên người duyệt | Chữ **Approved** màu xanh |
| 8. Quay video | Mỗi màn một video, có thay đổi nhỏ và commit ngay trong video | Link mở được ở cửa sổ ẩn danh |
| 9. Merge | Bấm **Merge pull request** (đừng đổi sang Squash hay Rebase, mã commit sẽ khác trong video), xóa nhánh, kéo thẻ sang HOÀN THÀNH | `dev` có thêm màn mới |

**Nhịp một ngày**

| Giờ | Làm gì |
| --- | --- |
| Trong ngày | Bước 1 đến 5 |
| Trước 20:00 | Mở PR |
| 20:00 đến 21:00 | Duyệt PR cho bạn. Cả nhóm trao đổi 15 phút: hôm nay xong gì, mai làm gì, đang vướng gì. Bách xem bảng Trello, nhắc thẻ nào đang trễ |
| 21:00 đến 22:00 | Quay video, merge, dán link vào thẻ |

Nghỉ giữa chừng thì commit phần đang chạy được rồi đẩy lên để khỏi mất bài:

```bash
git push -u origin HEAD
```

**Ba điều không làm:** đẩy thẳng lên `dev` hay `main`; commit hoặc duyệt bằng tài khoản của người khác; merge khi chưa ai duyệt.

---

<a id="duyet-pr"></a>

## 4. Duyệt PR cho bạn

Khoảng 15 phút một PR. Huy duyệt cho Bách, Hải Anh duyệt cho Huy, Bách duyệt cho Hải Anh.

| Ngày | Bách duyệt | Huy duyệt | Hải Anh duyệt |
| --- | --- | --- | --- |
| 24/12 | [TASK-01](prompts/SV3-dinh-hai-anh.md#task-01) của Hải Anh, trước 21:00 | – | [TASK-05](prompts/SV2-vu-gia-huy.md#task-05) của Huy, trước 21:00 |
| 25/12 | – | [TASK-04](prompts/SV1-tran-xuan-bach.md#task-04) của Bách, trước 21:00 | [TASK-10](prompts/SV2-vu-gia-huy.md#task-10) của Huy, trước 21:00 |
| 26/12 | [TASK-13](prompts/SV3-dinh-hai-anh.md#task-13) của Hải Anh, trước 21:00 | [TASK-02](prompts/SV1-tran-xuan-bach.md#task-02) của Bách, trước 21:00 | [TASK-11](prompts/SV2-vu-gia-huy.md#task-11) của Huy, trước 21:00 |
| 27/12 | [TASK-14](prompts/SV3-dinh-hai-anh.md#task-14) của Hải Anh, trước 21:00 | [TASK-09](prompts/SV1-tran-xuan-bach.md#task-09) của Bách, trước 21:00 | [TASK-12](prompts/SV2-vu-gia-huy.md#task-12) của Huy, trước 21:00 |
| 28/12 | [TASK-08](prompts/SV3-dinh-hai-anh.md#task-08) của Hải Anh, trước 21:00 | [TASK-03](prompts/SV1-tran-xuan-bach.md#task-03) của Bách, trước 12:00 | [TASK-07](prompts/SV2-vu-gia-huy.md#task-07) của Huy, trước 18:00 |

1. **Cất phần của mình.** Gõ lệnh dưới đây. Phải thấy `nothing to commit`. Còn dở thì commit trước.

   ```bash
   git status
   ```

2. **Lấy nhánh của bạn về.** Thay tên nhánh bằng nhánh ghi trong PR.

   ```bash
   git fetch
   ```

   ```bash
   git switch feature/task-04-mo-phong-nhan-thuc
   ```

   ```bash
   git pull
   ```

3. **Chạy thử.** Tắt `npm start` bằng Ctrl+C rồi chạy lại để có đúng dữ liệu của nhánh đó. Mở từng màn trong PR và làm:

   - danh sách **Tự thử** của màn đó, trong tệp việc của tác giả
   - thêm `?state=error` vào địa chỉ: có báo lỗi và nút Thử lại
   - bấm F12, Ctrl+Shift+M, chỉnh 360px: không cuộn ngang
   - dán `<b>thử</b>` vào một ô nhập: hiện đúng chữ đó, không in đậm

4. **Xem code.** Trên trang PR mở thẻ **Files changed**. Rê chuột vào một dòng, bấm dấu **+** để hỏi hoặc góp ý ngay tại dòng đó.

5. **Kết luận.** Bấm **Review changes**, viết hai ý cho mỗi màn:

   - một câu hỏi về code, tác giả trả lời ngay dưới PR
   - một thao tác để tác giả làm lại trong video, ví dụ “chạy tình huống 4 với đầu vào c rồi bật phòng thủ”

   Chọn **Approve** nếu ổn, **Request changes** nếu có lỗi, rồi bấm **Submit review**.

6. **Về lại nhánh của mình.** Dấu gạch ngang nghĩa là nhánh vừa rời đi.

   ```bash
   git switch -
   ```

7. **Sau khi tác giả quay xong,** xem video và tích mục “Người duyệt đã xem, tác giả làm lại được” trên thẻ Trello.

Muốn AI giúp hiểu PR thì có [prompt duyệt PR](prompts/README.md#khi-bạn-duyệt-pr-của-người-khác). Lời nhận xét phải tự viết.

---

<a id="quay-video"></a>

## 5. Quay video

Mỗi màn một video 5 đến 8 phút, quay khi PR đã được duyệt. Đây là minh chứng chính, chiếm 30% điểm cùng với khả năng làm lại.

1. **Cài OBS một lần** theo [phần cài đặt OBS](video-obs.md#cài-đặt-obs), quay thử 10 giây và nghe lại tiếng.

2. **Mở sẵn bốn thứ:** khung Figma của màn, ba tệp HTML, CSS, JavaScript trong VS Code, trang đang chạy, terminal.

3. **Quay theo [bảy mục bắt buộc](video-obs.md#bảy-mục-bắt-buộc).** Thay đổi nhỏ và lệnh commit của từng màn có sẵn ở bước “Quay video và merge” trong tệp của bạn.

4. **Tải lên** YouTube (chọn **Không công khai**) hoặc Google Drive (bất kỳ ai có đường liên kết). Mở thử bằng cửa sổ ẩn danh.

5. **Dán vào thẻ Trello** mỗi màn một dòng: số màn, link video, mã commit vừa đọc trong video.

---

<a id="ngay-28"></a>

## 6. Ngày 28: ghép, kiểm thử, phát hành

| Giờ | Ai | Làm gì |
| --- | --- | --- |
| Sáng | Cả nhóm | Mọi PR của ngày 27 đã merge vào `dev` |
| 12:00 | Bách | [TASK-03](prompts/SV1-tran-xuan-bach.md#task-03) xong, đã merge |
| 12:00 đến 18:00 | Huy | [TASK-07](prompts/SV2-vu-gia-huy.md#task-07): đưa bản mới lên trang demo rồi kiểm thử |
| 13:00 đến 18:00 | Bách, Hải Anh | Sửa lỗi Huy giao, quay nốt video còn thiếu |
| 18:00 đến 22:00 | Hải Anh | [TASK-08](prompts/SV3-dinh-hai-anh.md#task-08): gom link, phát hành v1.0 |

<a id="sua-loi"></a>

**Cách sửa một lỗi được giao.** Ví dụ lỗi ở màn 12, thay số màn và câu mô tả cho đúng:

```bash
git switch dev
```

```bash
git pull
```

```bash
git switch -c fix/man-12-diem-dau-phay
```

Sửa, chạy thử, rồi:

```bash
git commit -am "fix: nhận điểm viết bằng dấu phẩy"
```

```bash
git push -u origin HEAD
```

Mở trang [Pull requests](https://github.com/hmmsmh/cse122-securelearn-data/pulls), bấm **Compare & pull request**, chọn người duyệt như mọi khi, merge vào `dev`.

---

<a id="ngay-29"></a>

## 7. Ngày 29: luyện bảo vệ

Buổi sáng làm bù phần còn trễ. Buổi chiều luyện, mỗi người hai lượt:

1. **Một bạn chọn đề** trong mục “Bài làm lại” ở cuối tệp của người đang luyện, và ngồi xem.

2. **Người luyện mở nhánh nháp,** không dùng AI, làm trong 10 phút, vừa làm vừa nói.

   ```bash
   git switch dev
   ```

   ```bash
   git pull
   ```

   ```bash
   git switch -c thu/luyen-29-12
   ```

3. **Bạn xem hỏi ba câu** về đoạn code vừa sửa. Câu nào chưa trả lời được thì ghi lại để đọc thêm.

4. **Bỏ nhánh nháp.** Không đẩy lên GitHub.

   ```bash
   git restore .
   ```

   ```bash
   git switch dev
   ```

   ```bash
   git branch -D thu/luyen-29-12
   ```

Mỗi người tự chạy và giảng trọn [luồng đầu-cuối của mình](screen-list.md#ba-luồng-đầu-cuối) một lần, bấm giờ dưới 5 phút.

---

<a id="ngay-30"></a>

## 8. Ngày 30: nộp bài

1. **Bách mở ba link bằng cửa sổ ẩn danh.** Link nào cũng phải xem được mà không cần đăng nhập.

2. **Điền vào LMS trước 12:00.** Nộp sớm để còn thời gian nếu trang bị lỗi.

   | Ô trên LMS | Link |
   | --- | --- |
   | Kho mã nguồn GitHub | <https://github.com/hmmsmh/cse122-securelearn-data> |
   | Thiết kế Figma | <https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr> |
   | Trang demo | <https://hmmsmh.github.io/cse122-securelearn-data/> |

3. **Mỗi người tự làm** phần đánh giá chéo trên LMS, viết bằng lời của mình.

4. **Kéo thẻ NỘP BÀI** ([mở thẻ](https://trello.com/c/AvKDJi4N)) sang HOÀN THÀNH.

**Nếu trễ** thì giữ theo thứ tự này: 16 màn bắt buộc (01 đến 16), rồi Đăng nhập, Đăng ký, 403, 404, rồi bốn màn dùng chung còn lại. Việc tùy chọn TASK-06 chỉ làm khi mọi thứ đã xong.

---

<a id="su-co"></a>

## 9. Gặp sự cố

Vướng quá một tiếng thì nhắn nhóm, đừng ngồi một mình.

### Cài và chạy

| Thấy gì | Vì sao | Làm gì |
| --- | --- | --- |
| `npm.ps1 cannot be loaded` | Terminal đang là PowerShell | Đổi sang Git Bash ([mục 3 phần cài máy](#cai-may)), mở terminal mới |
| `npm: command not found` | Cài Node.js xong chưa mở lại VS Code | Tắt hẳn VS Code rồi mở lại |
| `json-server` không tìm thấy | Chưa cài thư viện của dự án | Chạy `npm install` |
| `EADDRINUSE` cổng 3000 | `npm start` cũ vẫn chạy | Tìm terminal cũ, bấm Ctrl+C. Không thấy thì tắt hẳn VS Code rồi mở lại |
| Trang trắng, địa chỉ bắt đầu bằng `file://` | Mở tệp HTML bằng cách bấm đúp | Chạy `npm start`, mở <http://localhost:3000> |
| Dữ liệu lộn xộn sau khi thử | Bạn đã sửa dữ liệu mẫu | Tắt `npm start` bằng Ctrl+C rồi chạy lại. Ở trang demo thì thêm `?reset=1` |
| Sửa code mà trang không đổi | Trình duyệt giữ bản cũ | Ctrl+Shift+R |

### Git và GitHub

**`git push` báo 403 hoặc “Permission denied”.** Chưa nhận lời mời, hoặc máy đang đăng nhập tài khoản khác. Nhận lời mời trong email. Vẫn lỗi thì mở **Credential Manager** của Windows, mục **Windows Credentials**, xóa dòng `git:https://github.com`, rồi `git push` lại và đăng nhập đúng tài khoản.

**`git switch` không cho chuyển nhánh** (“Your local changes … would be overwritten”). Đang ở nhánh của mình thì commit rồi chuyển. Đang ở nhánh của bạn khác thì bỏ phần lỡ sửa:

```bash
git restore .
```

**Lỡ commit trên `dev`, chưa đẩy lên.** Tạo nhánh đúng tên từ chỗ đang đứng, rồi trả `dev` về như trên GitHub:

```bash
git switch -c feature/ten-nhanh-cua-viec
```

```bash
git branch -f dev origin/dev
```

Nhánh của việc đã có sẵn thì thay lệnh đầu bằng `git switch` sang nhánh đó, rồi `git merge dev`.

**AI sửa lan sang tệp không thuộc việc của mình.** `git status` để xem tệp nào bị đổi. Trả một tệp về như lần commit gần nhất (thay đường dẫn cho đúng):

```bash
git restore css/style.css
```

**Dấu ✗ đỏ ở “Kiểm tra” trong PR.** Chạy lệnh dưới đây trên máy, đọc dòng báo lỗi, sửa, commit, `git push`.

```bash
npm run check
```

<a id="xung-dot"></a>

**PR báo xung đột, nút merge bị khóa.** Hai người sửa cùng một chỗ. Đứng ở nhánh của mình:

```bash
git fetch
```

```bash
git merge --no-edit origin/dev
```

VS Code tô màu từng chỗ xung đột trong tệp. Bấm **Accept Both Changes** nếu cần giữ cả hai, hoặc chọn một bên, rồi xem lại tệp cho đúng. Lưu, chạy thử, rồi:

```bash
git add -A
```

```bash
git commit --no-edit
```

```bash
git push
```

**Lỡ xóa nhánh `dev` trên GitHub** sau khi merge vào `main`. Mở lại PR vừa merge, bấm **Restore branch**.

**Chưa kịp quay video mà người khác đang chờ code.** Cứ merge trước, để thẻ ở CHỜ DUYỆT. Hôm sau tạo nhánh mới từ `dev` (ví dụ `feature/video-man-05`), quay, commit thay đổi nhỏ trong video, mở PR như thường.
