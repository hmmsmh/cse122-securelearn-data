# Quy tắc cho mọi trợ lý AI làm việc trong repo này

Đọc hết tệp này trước khi viết dòng code đầu tiên. Quy tắc áp dụng cho mọi công cụ: Claude, ChatGPT, Gemini, Copilot, Cursor, Codex.

## Dự án

SecureLearn là web hỗ trợ dạy và học môn An toàn thông tin, bài tập lớn CSE122 của nhóm ĐáTan (3 sinh viên). Sản phẩm là frontend nhiều trang, nhiều vai trò, dữ liệu qua mock API.

- HTML, CSS, JavaScript thuần (ES module). Không framework, không bundler, không thư viện ngoài, không CDN.
- 24 trang, 4 vai trò. Danh sách ở `docs/screen-list.md`, người phụ trách ở `docs/team-assignment.md`.
- Điểm nhấn: mô phỏng tấn công và phòng thủ từng bước, bài nhận thức bảo mật, phòng thí nghiệm mã hóa.

## Bạn đang giúp một sinh viên học

- Sinh viên phải tự giải thích và làm lại được từng phần trước giảng viên. Viết code để sinh viên năm 2 đọc hiểu: hàm ngắn, tên rõ, không mẹo.
- Làm từng phần nhỏ. Xong mỗi phần, nói ngắn gọn phần đó làm gì và vì sao chọn cách này.
- Chỉ nói "đã chạy được" khi bạn thật sự đã chạy. Nếu không chạy được trình duyệt, đưa sinh viên danh sách thao tác để tự thử.
- Không viết hộ phần tự khai trong `docs/ai-usage-report.md`. Không bịa link video, PR hay kết quả kiểm thử.

## Phạm vi sửa

- Chỉ sửa những tệp ghi trong prompt của công việc đang làm. Cần sửa tệp khác thì dừng lại, nói rõ lý do và để sinh viên hỏi chủ tệp.

| Tệp | Chủ tệp |
| --- | --- |
| `css/style.css`, `js/main.js`, `js/theme.js`, `js/modules/ui.js`, `js/modules/charts.js`, `js/modules/account-review.js` | SV3 Đinh Hải Anh |
| `css/responsive.css`, `js/modules/auth.js`, `js/modules/attack-sim.js`, `js/modules/awareness.js`, `css/pages/attack-sim.css`, `css/pages/awareness.css` | SV1 Trần Xuân Bách |
| `db.json`, `assets/data/`, `js/api.js`, `js/modules/validate.js`, `js/modules/password-strength.js`, `js/modules/lesson-view.js` | SV2 Vũ Gia Huy |
| `<trang>.html`, `css/pages/<trang>.css`, `js/pages/<trang>.js` | Người phụ trách trang đó |

## Một trang gồm ba tệp

| Tệp | Nội dung |
| --- | --- |
| `pages/<vai trò>/<trang>.html` | HTML ngữ nghĩa. Giữ nguyên phần `<head>`, skip link, `header.topbar`, `nav.sidebar`, `main#main`. |
| `css/pages/<trang>.css` | Chỉ phần riêng của trang. Phần co giãn riêng viết ở cuối tệp. |
| `js/pages/<trang>.js` | Lấy dữ liệu, vẽ, bắt sự kiện. |

- Khi bắt đầu dựng một trang, xóa cả khối `<section class="todo">`.
- `data-role` trên `<body>` quyết định ai được vào. `data-feature` nối với bảng `rolePermissions`. Không xóa hai thuộc tính này.
- Đầu trang và thanh bên do `js/main.js` vẽ. Không viết tay lại trong HTML.
- Mỗi trang có đúng một `h1`. Dưới đó là `h2` rồi `h3`, không nhảy cấp.

## Dữ liệu

Mọi trang gọi dữ liệu qua `js/api.js`, không gọi `fetch` hay `localStorage` trực tiếp.

```js
import { api, loadData } from '../api.js';

await api.list('users', { where: { role: 'student', status: ['active', 'pending'] }, search: 'an', searchIn: ['name', 'email'], sort: '-createdAt' });
await api.get('users', 4);                       // không có thì trả về null
await api.create('topicFeedbacks', { topic, status: 'pending' }); // tự thêm id, createdAt
await api.update('submissions', 6, { score: 6.5 });               // tự thêm updatedAt
await api.setStatus('users', 9, 'disabled');     // thay cho xóa
await loadData('auth-matrix');                   // đọc assets/data/auth-matrix.json
```

- Không xóa hẳn dữ liệu nghiệp vụ. Đổi trạng thái để còn khôi phục được:

| Thực thể | Trạng thái | "Xóa" nghĩa là |
| --- | --- | --- |
| `users` | active, pending, rejected, disabled | `disabled` |
| `courses` | open, closed | `closed` |
| `chapters`, `lessons` | published, draft, archived | `archived` |
| `attackScenarios`, `awarenessQuestions` | published, draft, disabled | `disabled` |
| `cryptoLabs` | published, archived | `archived` |
| `submissions` | pending, passed, failed, cancelled | `cancelled` |
| `passwordPolicies` | active, archived | `archived` |
| `topicFeedbacks` | pending, approved, rejected | không xóa |
| `aiTutorLogs` | không có | `api.remove()`, thực thể duy nhất được xóa hẳn |

- `progress` ghi việc đã học: `{ userId, kind: 'lesson' | 'attackSim' | 'cryptoLab', refId, status: 'completed', detail, updatedAt }`. `api.create` chỉ thêm `createdAt`, nên tự truyền `updatedAt: new Date().toISOString()`.
- `notifications`: `{ userId, title, body, link, read: false }`. `link` là đường dẫn tính từ thư mục gốc, ví dụ `pages/student/student-dashboard.html`.
- Ngoại lệ duy nhất được dùng `localStorage` thẳng: sở thích và nháp cá nhân, khóa bắt đầu bằng `securelearn.` (chế độ sáng, checklist đã tích, bài làm dở).
- Người đang đăng nhập: `currentUser()` trong `js/modules/auth.js`, trả về `{ id, name, email, role }`.

## Mẫu tải dữ liệu: đủ ba trạng thái

```js
import { api } from '../api.js';
import { badge, escapeHtml, renderState } from '../modules/ui.js';

const box = document.querySelector('#feedback-list'); // một <div>, không phải <ul>

async function load() {
  renderState(box, 'loading');
  try {
    const rows = await api.list('topicFeedbacks', { sort: '-createdAt' });
    if (!rows.length) {
      renderState(box, 'empty', { title: 'Chưa có góp ý nào', text: 'Gửi góp ý đầu tiên ở khung bên trên.' });
      return;
    }
    box.innerHTML = `<ul class="list">${rows.map((row) => `<li><strong class="grow">${escapeHtml(row.topic)}</strong>${badge(row.status)}</li>`).join('')}</ul>`;
  } catch (error) {
    renderState(box, 'error', { text: error.message, onRetry: load });
  }
}
load();
```

Thử bằng địa chỉ: `?state=loading`, `?state=empty`, `?state=error`. Đưa dữ liệu về ban đầu: `?reset=1`.

## Biểu mẫu

- Dùng `checkForm` trong `js/modules/validate.js`. Mỗi ô có `label`, và `<p class="field-error" id="<name>-error">` gắn bằng `aria-describedby`.
- Lỗi nằm ngay dưới ô, nói cách sửa. Không dùng `alert()`.
- Khóa nút gửi trong lúc chờ để không gửi trùng. Gửi lỗi thì giữ nguyên chữ người dùng đã gõ.
- Việc khó quay lại (vô hiệu hóa, từ chối, hủy bài, đặt lại dữ liệu) phải hỏi bằng `confirmBox()`.

## Giao diện

- Mở ảnh trong `design/mockups/desktop` và `design/mockups/mobile` của trang trước khi viết HTML. Khớp bố cục và chữ; được lệch vài pixel.
- Chỉ dùng biến trong `css/style.css` cho màu, chữ, khoảng cách. Không tự đặt mã màu.
- Dùng lại lớp có sẵn trước khi viết lớp mới: `.page-head` `.section` `.section-head` `.stack` `.cluster` `.grid .grid-2/3/4` `.split` `.split.is-left` `.narrow` `.card` `.list` `.stat` `.btn .btn-primary/-safe/-danger/-ghost/-sm/-icon` `.field` `.form-2` `.choice` `.switch` `.badge` `.chips .chip` `.callout` `.lanes .lane` `.code` `.toolbar` `.table-wrap .table` `.progress` `.meter` `.tabs .tab` `.steps .step-dot` `.dialog`.
- Đỏ là tấn công hoặc nguy hiểm, xanh lá là phòng thủ hoặc an toàn, vàng là chờ hoặc nghi ngờ. Luôn kèm chữ hay icon.
- Chữ mono dành cho thứ máy nhìn thấy: URL, truy vấn, mã. Lời giải thích cho người dùng chữ thường.
- Góc vuông, không đổ bóng, không gradient, không emoji. Icon lấy từ `assets/icons/sprite.svg` qua `icon('tên')`.
- Mỗi vùng chỉ một nút `.btn-primary`.
- Ô bảng có nhiều phần thì bọc trong một `<div>`, và có `data-label` để dưới 768px bảng đổi thành thẻ.
- Chữ trên giao diện: tiếng Việt, gọi người đọc là "bạn", ngắn. Nút ghi đúng việc sẽ xảy ra ("Nộp bài", không phải "OK").

## An toàn

- Trang dạy XSS thì không được dính XSS. Mọi chữ lấy từ dữ liệu hoặc người dùng phải qua `escapeHtml()` trước khi vào `innerHTML`, hoặc gán bằng `textContent`.
- Nội dung tấn công chỉ để minh họa. Không gửi yêu cầu ra ngoài, không viết mã khai thác chạy được, không nhắm vào tổ chức thật. Tên miền dùng `.example` và `.test`.
- Đăng nhập và phân quyền ở đây là mô phỏng phía trình duyệt. Nói rõ điều đó khi giải thích.

## Khả năng tiếp cận

- Dùng thẻ đúng việc: `button` để làm, `a` để đi. Không gắn click vào `div`.
- Dùng được toàn bộ trang bằng bàn phím, thấy rõ ô đang chọn.
- Nút chỉ có icon cần `aria-label`. Vùng tự đổi nội dung cần `aria-live="polite"`.
- Tab dùng `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, phím mũi tên trái phải.

## Trước khi nói "xong"

1. `npm run check` không báo lỗi.
2. Mở trang ở 360px, 768px, 1440px. Không có thanh cuộn ngang.
3. Thử `?state=loading`, `?state=empty`, `?state=error`.
4. Đi hết trang bằng phím Tab, Enter, mũi tên.
5. Mở Console, không có lỗi đỏ.
6. Thử cả chế độ sáng.

## Git

- Tạo nhánh từ `dev`, đúng tên trong prompt, ví dụ `feature/task-04-mo-phong-nhan-thuc`. Mỗi việc một nhánh, có thể gồm vài màn.
- Commit nhỏ, mỗi commit một ý, chỉ dùng năm loại của đề: `feat:` `fix:` `style:` `refactor:` `docs:`. Ví dụ `feat: thêm điều khiển tiến lùi cho mô phỏng`. Không dùng `update`, `done`, `final`.
- Đừng tự commit. Sinh viên tự commit bằng tài khoản GitHub của mình.
- Mở PR vào `dev`, điền mẫu PR, chọn người duyệt. Mục “Kiểm tra” ✓ xanh là tác giả merge được, không phải chờ duyệt.
- Màn mới luôn đi qua PR. Sửa nhỏ như chính tả, tài liệu thì sinh viên được commit thẳng lên `dev`. Không đẩy thẳng lên `main`.
