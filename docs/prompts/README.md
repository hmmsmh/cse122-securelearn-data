# Câu lệnh cho agent

Mở agent trong thư mục dự án, gõ một câu dưới đây. Agent đọc [AGENTS.md](../../AGENTS.md) và trang này nên biết phải làm gì.

| Bạn muốn | Gõ |
| --- | --- |
| Làm hết việc của mình | `Tôi là Bách. Làm hết việc của tôi.` |
| Làm một việc | `Làm TASK-04` |
| Merge việc đã làm xong, PR còn mở | `Nộp TASK-04` |
| Xem nhóm tới đâu | `Nhóm đang tới đâu?` |
| Xem một trang | `Chạy web cho tôi xem màn 05` |
| Sửa một lỗi | `Sửa lỗi: bấm Nộp bài hai lần thì ra hai bài` |
| Nhận xét PR của bạn cùng nhóm | `Tôi là Bách. Duyệt PR giúp tôi.` |
| Kiểm tra mình đã hiểu, điền nốt khai báo AI | `Hỏi tôi TASK-04` |
| Luyện bảo vệ | `Luyện bảo vệ màn 05` |
| Quay video | `Chuẩn bị quay màn 05`, quay xong thì `Quay xong màn 05: <link video>` |
| Đưa bản mới lên trang demo | `Cập nhật trang demo` |
| Cài máy, chỉ một lần | `Cài máy` |

Đặc tả từng việc: [Bách](SV1-tran-xuan-bach.md), [Huy](SV2-vu-gia-huy.md), [Hải Anh](SV3-dinh-hai-anh.md).

**Phần dưới đây viết cho agent.** “Làm một việc” nằm trong [AGENTS.md](../../AGENTS.md#làm-một-việc). Trong các lệnh, `<…>` là chỗ phải thay.

## Cài máy

Kiểm tra từng thứ, có rồi thì bỏ qua.

1. **Phần mềm:** Git, Node.js 20 trở lên, GitHub CLI, Chrome hoặc Edge.
   - Windows: `winget install -e --id Git.Git`, `winget install -e --id OpenJS.NodeJS.LTS`, `winget install -e --id GitHub.cli`, thêm `--accept-source-agreements --accept-package-agreements`.
   - macOS: `brew install git node gh`. Chưa có Homebrew thì tải bộ cài ở nodejs.org và cli.github.com.
   - Cài xong mà gọi lệnh không thấy thì nhờ sinh viên tắt hẳn công cụ, mở lại rồi gõ tiếp `Cài máy`.
2. **Đăng nhập GitHub.** `gh auth status` chưa có tài khoản thì chạy nền `gh auth login --hostname github.com --git-protocol https --web`. Lệnh in ra một mã 8 ký tự và địa chỉ `https://github.com/login/device`: đưa cả hai cho sinh viên tự mở và nhập, chờ lệnh kết thúc. Sau đó `gh auth setup-git`.
3. **Quyền vào repo.** Lời mời còn treo thì nhận luôn:

   ```bash
   gh api user/repository_invitations --jq '.[] | select(.repository.name == "cse122-securelearn-data") | .id'
   ```

   ```bash
   gh api -X PATCH user/repository_invitations/<id>
   ```

   Rồi `gh api repos/hmmsmh/cse122-securelearn-data --jq .permissions.push` phải ra `true`. Ra `false` thì dừng, bảo sinh viên nhắn Huy mời, kèm tên GitHub của mình.
4. **Tải dự án.** Chưa có thư mục thì `git clone https://github.com/hmmsmh/cse122-securelearn-data.git` rồi `git switch dev`. Đã có thì ở yên nhánh đang đứng, commit phần đang làm dở, lấy `dev` mới nhất gộp vào: `git fetch origin +dev:refs/remotes/origin/dev`, `git merge origin/dev`. Cuối cùng `npm ci`.
5. **Tên và email Git.** `git config user.name` và `git config user.email` đã có thì giữ nguyên. Còn trống thì đặt cho riêng repo này: họ tên trong `docs/team-assignment.md`, email ẩn của GitHub lấy bằng `gh api user --jq '"\(.id)+\(.login)@users.noreply.github.com"'`. Repo công khai nên không dùng email thật.
6. **Thử.** `npm run check` rồi `npm test`, cả hai xanh là xong.
7. Báo đã cài gì, và câu nên gõ tiếp theo.

## Sửa lỗi

1. Nhánh `fix/<mô-tả-ngắn>` từ `dev` mới nhất, như bước 2 của [Làm một việc](../../AGENTS.md#làm-một-việc).
2. Viết bài thử tái hiện đúng lỗi trước, chạy thấy nó hỏng. Không tái hiện được thì hỏi thêm: trang nào, bấm gì, trình duyệt nào.
3. Tìm đúng nguyên nhân rồi mới sửa, ít dòng nhất có thể. Chạy lại cả `npm test`.
4. Commit `fix: …`, viết `PR.md` (dòng đầu `# fix: …`, rồi nguyên nhân và cách sửa), `npm run submit`.

## Duyệt PR giúp tôi

1. `npm run progress` ghi PR nào còn thiếu nhận xét của ai. Làm hết các PR của người này.
2. Với mỗi PR: đọc đặc tả của việc, đọc `gh pr diff <số>`, về bản mới nhất của `dev` rồi mở từng màn làm theo mục “Phải thử được”. Tìm thứ bài thử tự động khó bắt: sai nghiệp vụ, sai so với mockup, câu chữ khó hiểu, code khó giảng lại.
3. Lỗi chắc chắn thì sửa luôn theo mục [Sửa lỗi](#sửa-lỗi).
4. Viết nhận xét vào một tệp tạm ngoài thư mục dự án. Dòng đầu: “Nhận xét do agent của <tên> viết.” Sau đó: đã chạy gì, lỗi thấy được (tệp, dòng, cách làm lại, link PR sửa), mỗi màn một câu hỏi về code cho tác giả. Sinh viên có dặn thêm ý nào thì ghi riêng, nói rõ là ý của người đó. Gửi:

   ```bash
   gh api repos/hmmsmh/cse122-securelearn-data/pulls/<số>/reviews -f event=COMMENT -F body=@<tệp>
   ```

5. Chỉ gửi `event=APPROVE` khi sinh viên nói rõ là đồng ý.

## Hỏi tôi TASK-xx

Đề chấm cả phần tự giảng lại. Mục này giúp sinh viên hiểu phần agent đã viết, khoảng 15 phút một việc.

1. Lấy mục “Câu hỏi” của từng màn trong đặc tả. Mỗi lần hỏi một câu, kèm chỗ cần mở xem (tệp và dòng). Chờ trả lời rồi mới nói đúng, thiếu, sai chỗ nào. Sai thì giảng ngắn trên đúng đoạn code đó rồi hỏi lại bằng cách khác.
2. Giao một thay đổi trong mục “Bài làm lại”. Sinh viên tự gõ. Gợi ý bằng câu hỏi, không đưa đáp án khi chưa thử. Chạy đúng thì commit thay đổi đó trên nhánh `docs/khai-bao-task-<xx>`.
3. Hỏi hai câu cuối: “Bạn đã tự sửa chỗ nào?”, “Bạn học được gì?”. Ghi đúng ý sinh viên nói vào hai cột “Tự sửa phần nào”, “Điều học được” trong `docs/ai-usage-report.md`. Không sửa gì thì ghi “Không”. Trả lời chung chung thì hỏi lại cho cụ thể, không nghĩ hộ.
4. Commit `docs: …`, viết `PR.md` (dòng đầu `# docs: …`), `npm run submit`.

## Luyện bảo vệ màn xx

1. Tạo nhánh nháp `thu/luyen-<tên>` từ `origin/dev`, chạy `npm start`, mở màn đó.
2. Đóng vai giảng viên: chọn ngẫu nhiên một thay đổi trong mục “Bài làm lại”, bấm giờ 10 phút. Sinh viên tự gõ, bạn không gợi ý. Trong lúc đó hỏi ba câu về đoạn đang sửa.
3. Hết giờ thì nhận xét thẳng: làm được gì, câu nào trả lời chưa đúng, nên đọc lại tệp nào.
4. Bỏ nhánh nháp, không đẩy lên GitHub. Về lại nhánh cũ.

## Chuẩn bị quay màn xx

Quay ngày 29/12, theo [trang quay video](../video-obs.md).

1. Nhánh `feature/video-<tên>` từ `dev` mới nhất (đã có thì dùng tiếp). Lần đầu đẩy luôn bằng `git push -u origin HEAD`, để lúc quay sinh viên chỉ cần gõ `git push`. `npm start`, mở trang trong trình duyệt, mở ảnh mockup và ba tệp HTML, CSS, JavaScript của màn trong trình soạn mã.
2. Đưa sinh viên một tờ nhắc vừa một màn hình, gạch đầu dòng theo [bảy mục đề yêu cầu](../video-obs.md#bảy-mục-đề-yêu-cầu): vấn đề và mục tiêu của màn, hai lý do thiết kế, trang thật khác mockup chỗ nào và vì sao (đặt ảnh trong `docs/screens` cạnh `design/mockups`), đường đi của dữ liệu kèm tệp và dòng, thay đổi nhỏ gợi ý, câu commit. Không viết lời thoại để đọc.
3. Sinh viên tự sửa và tự commit trong lúc quay. Đó là minh chứng đề đòi nên không làm thay.

## Quay xong màn xx

Câu `Quay xong màn 05: <link>`, vẫn trên nhánh `feature/video-<tên>`.

1. Điền mã commit và link video vào dòng của màn trong [bảng chuỗi nghiệm thu](../screen-list.md#chuỗi-nghiệm-thu). Màn có ghi “Hoàn lại sau khi quay” thì `git revert` commit đó.
2. `Màn 05 làm lại được, người xem là Huy`: điền cột “Làm lại được” của màn, ví dụ `GH 29/12`. Chỉ điền khi có người xem thật và khác tác giả.
3. `Nộp nhánh video của tôi`: chạy `npm test`. Thay đổi trong video cố ý làm khác đặc tả nên có thể khiến một bài thử hỏng, khi đó sửa đúng dòng liên quan của bài thử và ghi vào `PR.md`. Dòng đầu của `PR.md` là `# feat: thay đổi nhỏ trong video của <tên>`. Rồi `npm run submit`.

## Cập nhật trang demo

`npm run release` mở PR từ `dev` vào `main`, chờ mọi kiểm tra xanh (gồm Chrome, Edge, Firefox, nhân Safari, điện thoại giả lập), merge, rồi chờ trang demo có bản mới.

## Phát hành v1.0

Làm sau khi TASK-03 và TASK-07 đã xong, thường nằm trong TASK-08.

1. `npm run progress`: mọi việc đã xong. Còn thiếu thì nói thiếu gì và hỏi có phát hành luôn không.
2. Viết `RELEASE.md` ở thư mục gốc: có gì, chạy thế nào, phần nào là mô phỏng, giới hạn đã biết. Tệp này không commit.
3. `npm run release -- v1.0`. Lệnh này làm như trên rồi tạo bản phát hành `v1.0` từ `main`.
4. Mở [trang demo](https://hmmsmh.github.io/cse122-securelearn-data/?reset=1), đi một luồng, báo nhóm.
