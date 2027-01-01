# Khai báo sử dụng AI

Đề yêu cầu khai: công cụ, prompt chính, phần AI sinh, phần tự chỉnh sửa, lỗi gặp phải, cách kiểm chứng, điều học được, tính năng mô phỏng và tính năng thật.

## 1. Phần khung dự án (23/12/2026, thêm phần tự động 25/12/2026)

Khung này do AI dựng theo yêu cầu của Vũ Gia Huy, trước khi cả nhóm bắt đầu viết màn hình của mình.

| Mục | Khai báo |
| --- | --- |
| Công cụ | Claude Code |
| Prompt chính (rút gọn) | “Phân tích thật kỹ file đề tài, bám thật sát. Tạo repo GitHub, trang Trello phân công, trang Figma. Phân công cho từng người và cho prompt AI cụ thể để từng người dùng agent khác đóng góp làm.” Sau đó: “Tóm gọn công việc, mỗi người 3 đến 5 task, kèm hướng dẫn cụ thể từng bước.” Ngày 25/12: “Tự động hóa bằng agent mọi thao tác của người dùng, chỉ cần prompt agent là xong.” |
| AI sinh ra | Khung thư mục, `css/style.css`, `css/responsive.css`, `js/main.js`, `js/api.js`, `js/modules/ui.js`, `auth.js`, `validate.js`, dữ liệu mẫu trong `db.json` và `assets/data`, 24 trang khung (mới có tiêu đề, chưa có nội dung), mockup, wireframe, bản vẽ, tài liệu trong `docs`, đặc tả từng việc. Ngày 25/12 thêm phần tự động: `AGENTS.md`, `tests/`, `scripts/`, các workflow trong `.github` |
| Để trống cho nhóm | Nội dung 24 màn hình; sáu tệp trong `js/modules` chỉ có bản tạm: `attack-sim.js`, `awareness.js`, `password-strength.js`, `charts.js`, `lesson-view.js`, `account-review.js` |
| Nhóm quyết định | Lớp vỏ đen đỏ, phân vai Bách SV1, Huy SV2, Hải Anh SV3, hạn nộp, mỗi người 3 đến 5 việc |
| Nhóm tự sửa trong khung | Chưa có. Ai sửa thì ghi vào bảng của mình ở mục 2 |

**Mockup làm thế nào.** AI viết từng màn bằng HTML và CSS, chuyển vào [Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr/SecureLearn-%C2%B7-CSE122-%C2%B7-Nh%C3%B3m-%C4%90%C3%A1Tan?node-id=76-11) bằng công cụ nhập HTML của Figma, rồi sắp xếp và đặt tên khung bằng script. Chữ và khung trong Figma chỉnh sửa được. Ảnh trong `design/mockups` chụp từ cùng bản HTML đó, wireframe cũng rút ra từ đó. Ai sửa khung nào trong Figma thì ghi ở dòng việc của mình.

**Lỗi đã gặp và cách sửa**

| Lỗi | Nguyên nhân | Đã sửa |
| --- | --- | --- |
| Đánh dấu 5 thông báo cùng lúc, chỉ 1 cái được lưu | Các lệnh ghi LocalStorage chạy song song, lệnh sau ghi đè lệnh trước | Xếp hàng các lần ghi trong `editTable` của `js/api.js` |
| Trang 404 trên GitHub Pages mất CSS khi địa chỉ sai nằm sâu nhiều cấp | Đường dẫn tương đối tính từ địa chỉ sai | Đặt thẻ `base` khi chạy trên `github.io` |
| Thông báo nổi mất màu, icon trong nút bị phóng to | Bộ chọn CSS quá rộng, đè lên lớp khác | Thu hẹp bộ chọn `.toast` và `.state > .icon` |
| JSON Server thỉnh thoảng báo “Failed to fetch” khi ghi liên tiếp | Cờ `--watch` làm máy chủ tự khởi động lại mỗi lần dữ liệu đổi | Bỏ cờ đó trong lệnh `npm start` |
| Trong Figma, khối đỏ che mất dòng lệnh ở khung 01 (máy tính, điện thoại) và 02 (điện thoại) | Đoạn tô màu bị ngắt làm hai dòng, công cụ nhập hiểu sai vị trí | Sửa CSS và ảnh mockup. Khung trong Figma chưa sửa, ảnh trong `design/mockups` là bản đúng |
| Trong Figma, khung 22 lặp một dòng thông báo | Bản vẽ tự thêm dòng đã có sẵn trong dữ liệu mẫu | Sửa bản vẽ và ảnh mockup. Khung trong Figma chưa sửa, ảnh trong `design/mockups` là bản đúng |
| Khung mô phỏng tràn ngang ở 360px | Cột đặt cứng 400px | Bố cục riêng cho màn hẹp |

**Quy trình làm việc với agent.** Thành viên gõ một câu, ví dụ `Làm TASK-04`. Agent đọc đặc tả, viết mã, viết bài thử, chạy bằng trình duyệt thật, commit, mở PR và merge khi mục “Kiểm tra” xanh. Sau đó người phụ trách trả lời câu hỏi về đoạn mã đó và tự gõ một thay đổi nhỏ (`Hỏi tôi TASK-04`). Quy tắc agent phải theo nằm trong [AGENTS.md](../AGENTS.md). Agent không được viết thay hai cột “Tự sửa phần nào” và “Điều học được”.

**Đã kiểm chứng**

- `npm run check`: HTML hợp lệ, đường dẫn đúng, dữ liệu không trùng mã.
- Chạy bằng Chromium với cả hai nguồn dữ liệu: đăng nhập, chặn sai vai trò, tạo, sửa, tìm kiếm, sắp xếp, ghi đồng thời.
- Xem ảnh chụp cả 24 mockup ở máy tính và điện thoại.
- Bài thử tự động: cố ý cài 13 lỗi vào trang (quên `escapeHtml()`, mất khung chọn, tràn ngang, nút không có tên, bỏ chặn vai trò…), bài thử bắt đủ 13.

**Chưa kiểm chứng**

- Điện thoại thật và trình đọc màn hình.
- Sau khi nhập vào Figma mới xem lại kỹ phần Khách và Sinh viên.

## 2. Phần của từng thành viên

Mỗi việc một dòng. Agent ghi công cụ, prompt, phần AI sinh, lỗi gặp phải, cách kiểm chứng ngay khi làm. Hai cột **Tự sửa phần nào** và **Điều học được** là lời của người phụ trách, điền trong buổi [Hỏi tôi TASK-xx](prompts/README.md#hỏi-tôi-task-xx). Còn trống nghĩa là chưa trả lời.

### Trần Xuân Bách

| Công việc | Công cụ | Prompt chính | AI sinh phần nào | Tự sửa phần nào | Lỗi gặp phải | Cách kiểm chứng | Điều học được |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TASK-04 | Codex/Gemini | Chia bước triển khai Màn 05, `attack-sim`, `awareness` và Màn 06 theo `AGENTS.md` | Code giao diện, module và bài test cho mô phỏng tấn công và nhận thức bảo mật |  | Lỗi màu chữ trong khung thư ở dark/light mode, ghim `body` bị kéo dãn trong grid, `?state=loading` không giữ trạng thái chờ | `npm run check`, `npm test`, `node --check`, `git diff --check` và test tay trên trình duyệt |  |
| TASK-02 |  |  |  |  |  |  |  |
| TASK-09 | Codex / ChatGPT Work | Triển khai Màn 17, 18, 08 | HTML, CSS, JavaScript, bài thử Playwright và dòng báo cáo cho đăng nhập, đăng ký, phòng thủ và ôn tập |  | Bug quiz đổi câu mỗi giây do `setInterval` gọi lại hàm render, tab `?tab=quiz` trống ban đầu, biến điểm dùng chung chỉ số câu | `npm run check`, `node --check`, `git diff --check`, test tay và Playwright |  |
| TASK-03 | Codex / ChatGPT Work | Rà đủ 24 màn ở 360, 768, 1024 và 1440 px theo đặc tả TASK-03, hoàn tất PR #22 | Viết bài thử bảng dạng thẻ, menu điện thoại và bố cục ngang. Rà cả màn 09 và 13 sau khi đồng bộ dev. |  | Chỉ đọc data-label chưa chứng minh nhãn cột hiển thị. Bài thử cũ để tiêu điểm ở nút mở nên bỏ sót lỗi Esc. Đã kiểm tra nội dung ::before, đưa tiêu điểm vào menu trước khi nhấn Esc và đo chiều cao thanh đầu trang ở 740 × 360. Phần xử lý Esc nằm ở PR #25. | npm run check, chạy bài thử responsive và 403 trên Chromium ở cấu hình máy tính và Pixel 7, xem ảnh của 24 màn ở bốn chiều rộng cùng menu và hộp thoại. |  |

### Vũ Gia Huy

| Công việc | Công cụ | Prompt chính | AI sinh phần nào | Tự sửa phần nào | Lỗi gặp phải | Cách kiểm chứng | Điều học được |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TASK-05 | Claude Code | “Bạn hoàn thành phần việc của tôi (Huy) trong hôm nay”, làm theo mô tả TASK-05 trong [tệp việc của Huy](prompts/SV2-vu-gia-huy.md#task-05) | Toàn bộ mã: tình huống 5 trong `db.json`; HTML, CSS, JavaScript của màn 22; bài thử `tests/notifications.spec.mjs`. Với nút “Chưa đọc” thêm sau: AI debug và sửa phần bọc hai nút bằng `cluster`, hàm `markUnread()` và phần bắt sự kiện bấm nút | Thêm biến `unreadButton` ngay dưới `dot`, đặt cạnh nút “Mở” trong `itemHtml`, phần còn lại giữ nguyên | Nút “Mở” bị kéo cao theo hàng, khác mockup. Sửa bằng `align-self: start` | AI chạy Chromium tự động trên JSON Server và LocalStorage: mọi mục Tự thử, 360 đến 1440px, tối và sáng, `?state=`, chỉ dùng bàn phím, liên kết lạ, tiêu đề chứa thẻ HTML, axe-core. Kiểm tra khóa ngoài của cả `db.json`. Cố ý cài 2 lỗi vào màn 22, bài thử bắt đủ | Tận dụng lại kiểu toán tử ba ngôi có sẵn cho code đồng bộ. Đặt riêng `data-unread` ngay từ đầu để bước sau bắt sự kiện không bị nhầm với nút “Mở” |
| TASK-10 | Claude Code | “Bạn hoàn thành phần việc của tôi (Huy) trong hôm nay”, làm theo mô tả TASK-10 trong [tệp việc của Huy](prompts/SV2-vu-gia-huy.md#task-10) | Toàn bộ mã: HTML, CSS, JavaScript của màn 04 và 07; hai module `lesson-view.js`, `password-strength.js`; bài thử `student-dashboard.spec.mjs`, `student-crypto-auth.spec.mjs`. Nút “Chép bản mã” thêm sau: AI viết giúp cả nút trong HTML và đoạn bắt sự kiện `#caesar-copy`, đồng thời giải thích trước hai trường hợp chép nhầm; Claude Code đưa hai đoạn đó vào tệp và viết bài thử | Không tự sửa dòng mã nào, hai đoạn mã do AI viết giúp | Thông báo lỗi bị hộp thoại bài giảng che mất, chuyển vào trong hộp. Trên điện thoại, số mũ 10<sup>21</sup> bị tách khỏi số 10 vì ô bảng xếp theo hàng ngang, nên bảng ít cột giữ nguyên dạng bảng | AI chạy Chromium tự động trên JSON Server và LocalStorage: mọi mục Tự thử, 360 đến 1440px, tối và sáng, `?state=`, `?lab=`, bàn phím, ghi lỗi, dữ liệu chứa thẻ HTML, axe-core. So mã băm “abc” với giá trị chuẩn, tính tay RSA chữ H (8 → 17 → 8). Cố ý cài 4 lỗi vào hai màn, bài thử bắt đủ sau khi viết lại một bài | Không lấy thẳng chữ đang hiện ở `#caesar-output`, vì sẽ chép nhầm khi đang bấm giải mã (ô hiện bản rõ) và khi ô nhập trống (ô hiện câu nhắc). Tính lại từ ô nhập và khóa rồi chặn trường hợp rỗng thì chắc chắn hơn. `navigator.clipboard.writeText` là thao tác bất đồng bộ và có thể lỗi, nên phải chờ bằng `async/await` và bọc `try/catch` để báo qua `toast` |
| TASK-11 | Claude Code | “Bạn hoàn thành phần việc của tôi (Huy) trong hôm nay”, làm theo mô tả TASK-11 trong [tệp việc của Huy](prompts/SV2-vu-gia-huy.md#task-11) | Toàn bộ mã: HTML, CSS, JavaScript của màn 10 và 11; bài thử `teacher-attack-scenario-build.spec.mjs`, `teacher-exercise-build.spec.mjs`. Bộ lọc theo “Kênh” thêm sau: AI viết giúp cả ba đoạn (ô chọn trong HTML, dòng `channel` trong `readFilters`, dòng nạp danh sách từ `CHANNELS`) và giải thích; Claude Code đưa vào nhánh, thêm một dòng CSS cho năm ô vừa một hàng và viết bài thử | Ghép ba đoạn mã vào tệp trên máy và chạy thử từng kênh; mã do AI viết giúp | Đổi chỗ các bước mô phỏng thì số “Dừng ở bước” đứng yên, phòng thủ chặn nhầm bước. Sửa để số đi theo đúng bước đó. Khung xem trước trôi mất khi cuộn form, vì ô lưới giãn hết cột. Sửa bằng `align-self: start` | AI chạy Chromium tự động trên JSON Server và LocalStorage: mọi mục Tự thử, 320 đến 1440px, tối và sáng, `?state=`, `?question=`, bàn phím, lưu lỗi, dán thẻ script, axe-core. Mở rồi lưu lại 10 bài giảng, nội dung không đổi. Cố ý cài 3 lỗi vào hai màn, bài thử bắt đủ sau khi viết thêm một đoạn. Chưa thử cùng mô phỏng và hộp thư của TASK-04, hiện là bản tạm | Tên thuộc tính trong bộ lọc (`channel`) phải khớp tên trường trong dữ liệu (`question.channel`), không phải nhãn “Kênh” hay `id` của thẻ. `Object.entries(CHANNELS)` cho sẵn các cặp mã và tên hiển thị đúng dạng `optionsHtml` cần. `api.js` coi chuỗi rỗng là không lọc theo trường đó, nên chọn “Tất cả” không làm rỗng bảng. `for` khớp với `id` thì bấm vào nhãn hay dùng trình đọc màn hình đều tới đúng ô |
| TASK-12 | Claude Code | “Bạn hoàn thành phần việc của tôi (Huy) trong hôm nay”, làm theo mô tả TASK-12 trong [tệp việc của Huy](prompts/SV2-vu-gia-huy.md#task-12) | Toàn bộ mã: HTML, CSS, JavaScript của màn 12, 19 và 20; hai chỗ sửa nhỏ trong `api.js` và `validate.js`; bài thử `teacher-grading.spec.mjs`, `forgot-password.spec.mjs`, `profile.spec.mjs` | Không tự viết dòng mã nào. Đoạn “Đang lưu…” trong `submitSafely` (`js/pages/profile.js`) do AI viết giúp; Huy đọc hiểu, đối chiếu với các dòng có sẵn trong tệp rồi gửi vào. Claude Code đưa vào nhánh và viết bài thử | Bấm đúp nút “Lưu và chấm bài tiếp” thì lần bấm thứ hai rơi vào biểu mẫu của bài kế tiếp và hiện ba lỗi. Sửa bằng cách bỏ qua lần bấm lặp (`event.detail > 1`). Màn 12 ở 1100px bị tràn ngang 5px, màn 20 ở 820px bị cắt chữ trong ô Vai trò và Lớp, nên màn hẹp xếp thành một cột | AI chạy Chromium tự động trên JSON Server và LocalStorage: mọi mục Tự thử, 340 đến 1440px, tối và sáng, `?state=`, `?submission=`, bàn phím, lưu lỗi, bấm đúp, tên chứa thẻ HTML, axe-core. Tua giả đồng hồ để thử mã hết hạn sau 2 phút. Cố ý cài 3 lỗi vào ba màn, bài thử bắt đủ. Mật khẩu mới thử bằng hàm `signIn()`, vì biểu mẫu đăng nhập của TASK-09 chưa có | Hai form dùng chung `submitSafely` nhưng nhãn nút khác nhau, nên phải nhớ `originalText` trước khi đổi và trả lại sau `try/catch` để lưu lỗi nút không kẹt. Tách `trySave` và `tryNotify` để lỗi gửi thông báo không làm giảng viên tưởng mất điểm rồi lưu lặp lại. Mã xác nhận dùng `crypto.getRandomValues()` thay cho `Math.random()` để không đoán trước được, và `padStart(6, '0')` để mã nhỏ hơn 100000 không thiếu chữ số |
| TASK-07 | Claude Code | “Làm phần việc hôm nay của tôi”, làm theo mô tả TASK-07 trong [tệp việc của Huy](prompts/SV2-vu-gia-huy.md#task-07) | Ba bài thử luồng `tests/luong-*.spec.mjs`, hàm `submitAwareness` trong `tests/helpers.mjs`, `docs/test-report.md`. Phần nộp bài màn 06 lấy lại từ PR #29 của Hải Anh | Không tự sửa mã. Huy đọc hiểu mã, đối chiếu báo cáo kiểm thử và trả lời các câu hỏi bảo vệ, có AI hỗ trợ diễn đạt | Luồng 1 và 2 dừng ở màn 06 vì chưa có nút “Nộp bài”. Luồng 1 dùng sai bộ chọn vì khung mô phỏng đổi `id` khi chạy | AI chạy 362 bài trên máy và trên năm môi trường của GitHub Actions ([lần chạy 52303480620](https://github.com/hmmsmh/cse122-securelearn-data/actions/runs/52303480620)): 1.786 lượt đạt, 24 lượt bỏ qua trên WebKit, 0 lỗi. Điện thoại là giả lập. Chưa thử điện thoại thật và trình đọc màn hình | `crypto.subtle` chỉ chạy trên `https` hoặc `localhost`, mở bằng địa chỉ IP trong mạng nhà thì đăng nhập lỗi. Lỗi làm đứt luồng bắt buộc hoặc sai, mất dữ liệu như L07-01 phải sửa trước khi nộp; L07-04 rủi ro bảo mật nhưng người dùng hợp lệ vẫn đi hết luồng nên ghi nhận để sửa sau. Giữ tương thích Chrome và Firefox: viết cả `-webkit-` lẫn `-moz-` cho thanh trượt, kiểm tra có `startViewTransition` trước khi gọi, giá trị CSS chưa hiểu như `text-wrap` thì trình duyệt tự bỏ qua |

### Đinh Hải Anh

| Công việc | Công cụ | Prompt chính | AI sinh phần nào | Tự sửa phần nào | Lỗi gặp phải | Cách kiểm chứng | Điều học được |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TASK-01 | OpenCode (AI điều phối + worker lập trình) | Prompt dựng màn 23, 24, 21 trong `SV3-dinh-hai-anh.md`, đọc thêm `AGENTS.md` của repo | HTML/CSS/JS của 403, 404, Cài đặt; phần giảm chuyển động trong `js/theme.js` và đồng bộ nút sáng/tối trong `js/main.js`; kiểm thử trên Edge và mở PR | Chốt phạm vi và cách làm việc (mở Edge local qua OpenCode extension, cho phép tự commit, push, mở PR và điền khai báo này); chưa tự sửa Figma, đã gửi yêu cầu quyền sửa tới chủ file | Server cổng 3000 đang phục vụ một bản cũ khác nên kết quả test đầu lệch với file trên đĩa; `settings.html` bị `npm run check` chặn vì inline style | Chạy `npm run check` báo Ổn; trên Edge: sinh viên vào trang Admin về 403 đúng hai tên vai trò, payload `?can=<img onerror>` không chèn được thẻ nào, 404 ở 360px không tràn, Cài đặt giữ lựa chọn sau tải lại và khóa nút đặt lại khi nguồn là JSON Server | `textContent` và đối chiếu `?can=` với ROLE_LABEL giúp trang 403 không dính XSS; sự kiện `theme:change` giữ nút đầu trang và màn Cài đặt khớp nhau |  |
| TASK-13 | OpenCode (AI điều phối + worker lập trình) | Đặc tả TASK-13 gồm màn 15, 14, 16 trong `docs/prompts/SV3-dinh-hai-anh.md`, đọc thêm `AGENTS.md` | Ba màn quản trị (danh sách người dùng kèm duyệt/từ chối, bảng điều khiển với biểu đồ dùng chung, cấu hình tình huống/chương trình/quyền/góp ý); `js/modules/account-review.js` và `js/modules/charts.js`; nối bảng quyền vào guard trong `js/main.js` và `?feature=` ở trang 403; bài thử tự động cho 3 màn và ảnh chụp vào `docs/screens` |  | `renderBars` ném lỗi vì biến `unit` ngoài phạm vi (test bắt được, đã vá + thêm test hồi quy); bảng quyền báo “Có 7 thay đổi chưa lưu” ngay khi tải vì ô Quản trị viên bị khóa thiếu mã hàng; guard ẩn `<main>` làm đỏ bài thử `?state=loading` của màn 07; một bài thông báo chập chờn khi chạy song song | `npm run check` báo Ổn; `npx playwright test --project=local` đạt 166 bài ở lượt chốt, và chạy lại độc lập từng bộ màn 15/16/shared cũng xanh; mở 3 màn trên Edge bằng vai Quản trị viên để xem số liệu và bố cục |  |
| TASK-14 | OpenCode (AI điều phối, worker triển khai và review; phần lỗi được kiểm tra/sửa trực tiếp) | Đặc tả TASK-14 trong `docs/prompts/SV3-dinh-hai-anh.md`: màn 09, 13 và 5 tình huống mới; đối chiếu `AGENTS.md` và mockup desktop/mobile | HTML/CSS/JS hai màn giảng viên; thêm câu 16–20 vào `db.json`; bài thử số liệu, nhắc sinh viên, lọc báo cáo và ghim dấu hiệu; ảnh chụp hai màn; tình huống mới do AI soạn từ các kiểu lừa đảo phổ biến, không dựa trên chuyện thật do sinh viên cung cấp |  | Worker đầu viết test ghim tình huống sai fixture và JS màn 13 lỗi cú pháp, 10/10 test đỏ; đã thay bằng kiểm thử dựa trên `open()` và sửa màn 13 theo phép tính của dữ liệu thật; test `?state=error` màn 06 khớp hai lỗi trong DOM nên thu hẹp theo lỗi guard đang hiển thị; review phát hiện lớp rỗng ẩn luôn bộ lọc, đã thêm test tái hiện và giữ bộ lọc hiện | `npm run check` báo Ổn; các tệp thử riêng màn 09, màn 13, tình huống mới lần lượt có 10, 11, 3 bài; `npm test -- --workers=2` toàn dự án sau sửa đạt 345/345; chụp ảnh desktop/mobile màn 09, 13 và đối chiếu mockup |  |
| TASK-08 | ChatGPT / Codex | Thực hiện TASK-08 theo đặc tả SV3, đối chiếu PR và README trên dev | Cập nhật README bằng ảnh thật, 24 liên kết PR trong chuỗi nghiệm thu, danh sách khai báo còn thiếu |  | GitHub CLI chưa đăng nhập; Chromium cục bộ thiếu tệp thực thi nên Playwright không mở trình duyệt được; TASK-07 chưa merge | Tải mới repo, chuyển dev, npm install, npm start trả về trang chủ và API courses; npm run check đạt 24 trang và 14 thực thể; đối chiếu lịch sử merge PR với GitHub và kiểm tra 289 đường dẫn tệp Markdown nội bộ; 36/37 URL ngoài trả HTTP 200, URL tạo Actions Secret trả 404 khi chưa đăng nhập. Chưa xác nhận đầy đủ nội dung ngoài, chạy đủ Playwright hoặc phát hành v1.0 |  |
| Sửa CI của PR #18 | OpenCode | Sửa 7 lượt kiểm tra đỏ và kiểm tra lại trên GitHub | Chỉnh bố cục đáp án màn 06 và thứ tự Tab ở trang 404, bổ sung kiểm tra lỗi quyền vào bài thử của PR #19, chờ trạng thái khóa học trước khi đọc dữ liệu |  | Bài thử đếm cả lỗi đã ẩn; WebKit giữ chiều rộng cũ của tiêu đề nhóm và bỏ qua liên kết đầu trang khi nhấn Tab; sự kiện đóng hộp thoại có thể tới sau lúc bài thử đọc kho | Đọc báo cáo Playwright của cả 7 lượt; chạy `npm run check`, `npm test` (303 đạt, 18 bỏ qua); chạy riêng 9 ca trên WebKit và 4 ca trên Firefox, kiểm tra ảnh máy tính và điện thoại |  |
| Hỏi đáp SecureLearn | ChatGPT / Codex | Thêm hộp hỗ trợ trên trang với ô nhập khóa NVIDIA NIM của từng người | Giao diện, hướng dẫn 24 màn, kết nối qua máy chủ trung chuyển và bài thử | | Trình duyệt chặn kết nối trực tiếp từ trang demo tới NVIDIA | Kiểm tra giao diện rộng 360 và 1280 px, chạy Playwright với phản hồi giả lập và hỏi thử qua máy chủ bằng câu hỏi về nút xem mô phỏng | |
| Sửa lỗi màn 08 | OpenCode | Rà soát SecureLearn, đối chiếu với Figma và sửa lỗi tái hiện được, giữ nguyên dữ liệu | Sửa JavaScript của checklist, thẻ ghi nhớ và đố nhanh; CSS phản hồi đáp án; thêm bài thử và chụp lại màn 08 |  | Vẽ lại nút làm mất vị trí bàn phím; bộ đếm lấy số thẻ còn lại làm tổng; thiếu nút “Tất cả”; khi trả lời sai trang chuyển câu ngay, khi hết câu lại báo hết giờ | Đối chiếu khung 08 và 08b; thử bằng bàn phím trên Edge tới “Hoàn thành” với 14 điểm và chọn sai ở giây cuối; 385 bài thử toàn dự án đạt trên Edge, 15 bài màn 08 đạt cả trên Firefox và WebKit |  |

### Đóng gói Docker cho repo nhóm (31/12/2026)

| Công việc | Công cụ | Prompt chính | AI sinh phần nào | Tự sửa phần nào | Lỗi gặp phải | Cách kiểm chứng | Điều học được |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GitHub Container Registry | OpenCode | Thêm một gói Docker vào repo nhóm | Dockerfile, cấu hình Nginx, danh sách tệp đóng gói, bài thử HTTP, GitHub Actions và hướng dẫn |  | Máy không có Docker. Khi thử trên Windows, PowerShell làm mất dấu nháy trong thẻ base của trang 404; chạy lệnh bằng Bash như lúc build thì giữ đúng dấu nháy. Một bài đăng ký cần thử lại. | `npm run check` đạt; `npm test` ở chế độ CI đạt 373 bài ngay và 1 bài khi thử lại. `actionlint` và `bash -n` đạt. Nginx cục bộ phục vụ đủ 24 trang, trả đúng dữ liệu mẫu và trang 404. Bước kiểm tra image Linux chạy trên GitHub Actions. |  |
| Kiểm thử khi nộp gói Docker | OpenCode | Kiểm tra bản đóng gói sau khi đồng bộ `dev` | Thêm bước chờ trang đăng nhập tải xong trong `tests/register.spec.mjs` |  | 375/376 bài đạt; bài đăng nhập tài khoản chờ duyệt bị trống thông báo cả hai lần | Sau sửa, chạy riêng bài đó 12 lần với 4 tiến trình, không thử lại, 12/12 đạt. Giữ nguyên yêu cầu về thông báo. |  |

### Sửa kiểm thử PR #18 (27/12/2026)

- Công cụ và yêu cầu: Codex, tìm nguyên nhân và sửa các kiểm tra đỏ của PR #18.
- AI đọc log Playwright, đổi nhãn nhóm radio sang tiêu đề liên kết bằng aria-labelledby để tránh tràn ngang trên WebKit, kiểm tra cảnh báo quyền và nội dung bị ẩn khi API lỗi, dùng phím điều hướng của Safari và chờ dữ liệu quản trị cập nhật.
- Kiểm chứng bằng các job GitHub Actions trên commit sửa. Cần đối chiếu cả hai giao diện ở 360 px và kết quả chạy lại trên từng trình duyệt.

### Kiểm thử PR #19 (27/12/2026)

- Khi đồng bộ PR #19 với PR #25, Codex giữ cách dàn tiêu đề và chờ dữ liệu của dev. Bài thử phân biệt lỗi quyền đang hiện với lỗi bài học đang ẩn, kiểm tra nút Thử lại nhận được tiêu điểm và nút Đóng khóa hiện lại khi mở khóa học.
- Đã chạy 13 bài thử cho màn 06, quyền vào khóa học và trang 404. Cập nhật ảnh màn 06 ở hai kích thước.

### Rà soát TASK-01, TASK-13, TASK-14 (27/12/2026)

- Công cụ và yêu cầu: ChatGPT (phân công ba lượt rà soát độc lập); đối chiếu các yêu cầu còn thiếu với mã trên nhánh dev, sửa và commit các lỗi xác minh được.
- TASK-01: sửa đường dẫn đổi tài khoản trên 403, xử lý khi không lưu được giao diện và bổ sung ảnh chụp thật của màn 21, 23, 24 (máy tính và điện thoại).
- Codex đã đối chiếu log GitHub Actions của PR #25 và sửa bài thử đăng xuất để mở menu khi thanh bên bị thu gọn. Cả 12 lượt thử của màn 23 đều đạt trên Chromium 158 với cửa sổ máy tính và cấu hình mô phỏng Pixel 7.
- TASK-13: giữ kiểm tra quyền ngay cả khi nội dung demo giả lập rỗng, cho nút Thử lại hoạt động khi đọc quyền thất bại, thêm liên kết từ bảng điều khiển đến danh sách tài khoản chờ duyệt; cập nhật hai ảnh màn 14.
- TASK-14: nhận diện bài hủy chưa nộp lại theo từng chương và đặt lại lớp khi xóa bộ lọc phân tích. AI viết và chạy các bài thử hồi quy; không sửa dữ liệu câu hỏi.
- Kiểm chứng: npm run check đạt 24 trang và 14 thực thể; 80 bài thử liên quan và toàn bộ 355 bài Playwright đều đạt trên Chromium 158 (4 worker); chụp và xem ảnh desktop/mobile bằng dự án shots. Chưa kiểm chứng lại trên Firefox/Safari hay trang demo đã phát hành. Không xác nhận thay sinh viên việc tự sửa Figma, quay video, tự làm lại hoặc duyệt PR.

### Bổ sung chức năng nộp bài nhận thức khi kiểm thử TASK-07 (27/12/2026)

- Công cụ: ChatGPT / Codex. Yêu cầu: kiểm thử tiếp TASK-08, khắc phục luồng nhận thức bị lỗi với sự cho phép của Hải Anh.
- Báo cáo GitHub Actions [lượt kiểm thử TASK-07](https://github.com/hmmsmh/cse122-securelearn-data/actions/runs/52093042459) cho thấy luồng 1 và 2 đều dừng ở ô cảm nhận chưa được dựng. Chạy lại ba bài trên bản dev mới bằng Chromium 158: hai bài lỗi đúng vị trí, một bài đạt.
- Bổ sung lưu nháp theo người dùng/chương, kiểm tra ô cảm nhận, tạo bài nộp và thông báo giảng viên, hủy bài chưa chấm, hiển thị trạng thái/điểm. Giữ nguyên cơ chế tiến độ từng câu. Bổ sung kiểm thử hồi quy nộp, khôi phục nháp và hủy/nộp lại; sửa tràn địa chỉ người gửi ở 360px.
- Dùng lại ba tệp kiểm thử đầu-cuối và hàm hỗ trợ đã có trên nhánh TASK-07 của Huy để kiểm tra bản sửa; không thay đổi nhánh của Huy. Sau sửa, Chromium 158.0.8127.0 đạt 362/362 (4 worker, 3,4 phút), cả ba luồng đầu-cuối đều đạt. Chưa điền thay phần tự khai, OBS hay kết quả đa trình duyệt chưa có.

### Đổi giao diện theo trang mẫu của Hải Anh (31/12/2026)

- Công cụ: Claude Code. Yêu cầu của Huy: “Bạn hãy tìm lại repo bài tập lớn mẫu của banhmimohanh rồi sửa lại phần giao diện cho giống (hoặc có thể đẹp hơn).”
- Lấy từ [trang mẫu](https://banhmimohanh.github.io/Baitaplon_demo/): bảng màu đen, đỏ, trắng; dấu hiệu bốn mũi tên; phần mở đầu cao hết màn hình; menu, thanh bên, dòng dẫn nhỏ trên tiêu đề; hàng số liệu ngăn bằng vạch đứng; dải tiến độ.
- Không lấy video nền của trang mẫu vì chưa rõ nguồn và quyền sử dụng. Thay bằng hình tự vẽ bằng canvas trong `js/modules/data-stream.js`: vạch đỏ là cuộc tấn công, bức tường trắng là phòng thủ. Có nút dừng, và đứng yên khi bật giảm chuyển động.
- AI sinh ra: toàn bộ CSS và HTML của lần đổi này; `data-stream.js`; phần vẽ đường nối trong `attack-sim.js`; phần xem lại từng câu trước khi nộp ở màn 06; phần trăm học phần ở màn 04; `tests/giao-dien.spec.mjs`. Hải Anh và Bách chưa đọc lại phần đổi trong tệp của mình.

| Lỗi gặp phải | Nguyên nhân | Đã sửa |
| --- | --- | --- |
| Mô phỏng: bước đi ngược không có mũi tên, bước đi xa thì mũi tên chạy xuyên qua ô ở giữa | Mã cũ ẩn bước đi ngược nếu nó nằm chung đoạn với một bước đi xuôi, và luôn nối thẳng bước đi xuôi | Hai loại bước này đi đường vòng bên ngoài các ô, chỉ hiện khi đang xem tới. Có bài thử cho đủ bốn mô phỏng |
| Cả bộ icon biến mất | Chú thích trong `sprite.svg` có hai dấu gạch liền nhau, tệp XML hỏng mà Console không báo | Sửa chú thích, thêm bài thử đọc tệp icon |
| Màn 06: chọn đáp án bằng phím mũi tên thì mất chỗ đang đứng | Mỗi lần chọn lại vẽ lại cả khối đáp án | Chỉ mở khóa nút “Chốt đáp án”, không vẽ lại |
| Vạch kẻ của bảng ở màn 15, 16 lệch 1px | `display: flex` đặt thẳng lên ô bảng | Bọc nhóm nút trong một `<div>` |
| Nền trang chủ làm máy bận trên màn hình độ phân giải cao | Vẽ đủ gấp đôi số điểm ảnh | Giảm còn 1,5 lần, nhẹ đi khoảng 40% |

Kiểm chứng: 369 bài thử trên máy và trên [năm môi trường của GitHub Actions](https://github.com/hmmsmh/cse122-securelearn-data/actions/runs/52911791523), 1.821 lượt đạt, 24 lượt bỏ qua trên WebKit, 0 lỗi; xem ảnh cả 24 màn ở máy tính và điện thoại, nền tối và sáng. Chưa thử điện thoại thật và trình đọc màn hình.

Sửa tiếp trong ngày: Huy gửi ảnh chụp trang chủ và báo “trang home đang có lỗi không chuyển nền trắng”, nhờ sửa và “làm thêm hiệu ứng chuyển màu nền kiểu như tràn ra khỏi nút chuyển màu”.

- Nguyên nhân: ở lần đổi giao diện, AI gắn cứng lớp `is-dark` cho đầu trang, phần mở đầu và ba dải nổi bật, nên bấm sáng chỉ đổi phần còn lại.
- AI đã sửa: bỏ `is-dark`; hình luồng dữ liệu lấy màu từ biến `--art-bg`, `--text`, `--signal` và vẽ lại khi đổi chế độ; thêm ảnh tĩnh bản sáng `luong-du-lieu-sang.webp`, xuất từ chính canvas đó.
- AI đã thêm: hàm `spreadTheme()` trong `js/main.js` mở vòng tròn màu mới từ giữa nút bằng View Transitions có sẵn của trình duyệt. Trình duyệt chưa hỗ trợ hoặc người dùng chọn giảm chuyển động thì đổi màu ngay.
- Lỗi của bản đầu: bấm nút ba lần liền làm trang sập trên Chrome và Edge của GitHub Actions, máy của agent không gặp. Đã sửa: lượt loang trước chưa xong thì đổi màu ngay, không mở lượt mới.
- Hai bài thử mới trong `tests/giao-dien.spec.mjs`. Chạy lại trên [năm môi trường](https://github.com/hmmsmh/cse122-securelearn-data/actions/runs/52963585883): 1.841 lượt đạt, 24 lượt bỏ qua trên WebKit, 0 lỗi. Hải Anh và Bách chưa đọc lại phần đổi trong tệp của mình.

## 2a. Các khai báo còn thiếu trước nghiệm thu

Đối chiếu ngày 31/12/2026 cho phần của Huy, 27/12/2026 cho hai người còn lại. Các ô tự khai vẫn do người phụ trách trả lời trong buổi Hỏi tôi TASK-xx; không tự điền thay.

| Thành viên | Dòng còn thiếu thông tin về AI hoặc kiểm chứng | Dòng cần tự khai Tự sửa phần nào / Điều học được |
| --- | --- | --- |
| Trần Xuân Bách | TASK-02 | TASK-02, TASK-03, TASK-04, TASK-09 |
| Vũ Gia Huy | Đủ | Đủ |
| Đinh Hải Anh | TASK-08: bổ sung kết quả kiểm thử, PR và phát hành khi thực sự hoàn tất | TASK-13, TASK-14, TASK-08; TASK-01 kiểm tra lại điều học được |

Dòng bổ sung “Sửa CI của PR #18” của Hải Anh cũng còn hai ô tự khai. Các cột Commit, Video và Làm lại được của chuỗi nghiệm thu được giữ nguyên để điền theo minh chứng thật sau buổi quay.

## 3. Mô phỏng và thật

| Tính năng | Mô phỏng hay thật | Ghi chú |
| --- | --- | --- |
| Đăng nhập, khóa tạm, mã xác nhận | Mô phỏng | Kiểm tra ở trình duyệt. Hệ thống thật làm ở máy chủ |
| Phân quyền theo vai trò và tính năng | Mô phỏng | Người biết dùng DevTools vượt qua được |
| Lưu dữ liệu | Mô phỏng | JSON Server hoặc LocalStorage, không có cơ sở dữ liệu thật |
| Tấn công SQL injection, XSS, phishing, brute-force | Mô phỏng | Chỉ hiện chữ theo kịch bản, không có mã nào chạy |
| Chấm điểm tự động bài nhận thức | Thật, theo đáp án | Đáp án nằm ở trình duyệt nên không dùng cho thi cử |
| Hàm băm SHA-256, chữ ký số ECDSA | Thật | Dùng `crypto.subtle` của trình duyệt |
| Caesar, RSA số nhỏ | Thật về phép tính | Khóa quá nhỏ, chỉ để học |
| Khối AI (TASK-06, tùy chọn) | Mô phỏng | Chạy theo quy tắc, không gọi AI |
| Hỏi đáp SecureLearn trên thanh đầu trang | Hướng dẫn tại chỗ hoặc AI thật | Người dùng tự nhập khóa NVIDIA NIM. Cổng chỉ chuyển tiếp khi người dùng gửi câu hỏi cho AI. Xem [cách dùng và phạm vi dữ liệu](../README.md#hỏi-đáp-securelearn) |
