# SecureLearn

Web hỗ trợ dạy và học An toàn thông tin: xem tấn công diễn ra từng bước, bật phòng thủ để chặn lại, luyện nhận diện lừa đảo, tự tay thử mã hóa và xác thực.

Bài tập lớn CSE122, đề BTL-24, lớp 67ANM01, nhóm ĐáTan: Trần Xuân Bách, Vũ Gia Huy, Đinh Hải Anh.

**Liên kết:** [Trang demo](https://hmmsmh.github.io/cse122-securelearn-data/) · [Thiết kế Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr) · [Bảng Trello](https://trello.com/b/sjRz7l1w/securelearn-btl-24-nhom-datan) · [Hướng dẫn cho nhóm](docs/huong-dan.md) · [Phân công](docs/team-assignment.md) · [24 màn hình](docs/screen-list.md) · [Đề cương](docs/project-proposal.md)

![Bản thiết kế màn Attack Simulation: cuộc tấn công SQL injection ở bước 3, hai làn tấn công và phòng thủ](design/mockups/desktop/05-student-attack-sim.png)

*Bản thiết kế màn Attack Simulation. Tiến độ dựng từng màn xem ở [chuỗi nghiệm thu](docs/screen-list.md#chuỗi-nghiệm-thu).*

## Chạy trên máy

Cần Node.js 20 trở lên và Git.

```bash
git clone https://github.com/hmmsmh/cse122-securelearn-data.git
```

```bash
cd cse122-securelearn-data
```

```bash
git switch dev
```

```bash
npm install
```

```bash
npm start
```

Mở <http://localhost:3000>. Các dòng `npm warn` và “vulnerabilities” lúc cài là bình thường. Đây là JSON Server, dữ liệu nằm ở `db.local.json` và trở về như cũ mỗi lần chạy lại.

Cách khác: mở thư mục bằng VS Code, bấm **Go Live** của tiện ích Live Server. Khi đó dữ liệu nằm trong LocalStorage của trình duyệt, giống trang demo.

Muốn thử trên điện thoại thì dùng trang demo. Đăng nhập cần `crypto.subtle`, trình duyệt chỉ cho dùng trên `https` hoặc `localhost`.

## Tài khoản mẫu

Mật khẩu chung: `SecureLearn@2026`

| Vai trò | Email |
| --- | --- |
| Sinh viên | `sv@securelearn.test` |
| Giảng viên | `gv@securelearn.test` |
| Quản trị viên | `admin@securelearn.test` |

Khách không cần đăng nhập. Trang đăng nhập có nút vào nhanh cho cả ba vai trò.

## Thử nhanh các trạng thái

Thêm vào cuối địa chỉ của trang bất kỳ:

| Tham số | Thấy gì |
| --- | --- |
| `?state=loading` | Đang tải, dữ liệu về sau 5 giây |
| `?state=empty` | Danh sách rỗng |
| `?state=error` | Lỗi, có nút Thử lại |
| `?reset=1` | Đưa dữ liệu LocalStorage về ban đầu |

## Cấu trúc

```text
├── index.html, login.html, …     trang dùng chung
├── pages/                        visitor/ student/ teacher/ admin/
├── css/                          style.css, responsive.css, pages/<trang>.css
├── js/
│   ├── main.js                   đầu trang, thanh bên, phân quyền
│   ├── api.js                    mock API: JSON Server hoặc LocalStorage
│   ├── modules/                  attack-sim, awareness, auth, validate, ui, …
│   └── pages/                    mỗi trang một tệp
├── db.json                       14 thực thể dữ liệu mẫu
├── assets/                       icons, fonts, data
├── design/                       figma-link.txt, mockups
└── docs/                         hướng dẫn, đề cương, kiểm kê, phân công, prompt, kiểm thử, khai báo AI
```

## Làm việc trong nhóm

Mở [hướng dẫn từng bước](docs/huong-dan.md): lịch từng ngày, cách cài máy, làm một việc từ đầu tới cuối, duyệt PR, xử lý sự cố, quay video một lượt ở cuối. Lệnh và prompt cho từng màn nằm trong tệp của mỗi người ở [docs/prompts](docs/prompts/README.md).

- Mỗi việc một nhánh `feature/task-…` tạo từ `dev`, một PR vào `dev`. Mục “Kiểm tra” ✓ xanh thì tác giả tự merge, người duyệt xem sau.
- Commit nhỏ, dùng `feat:`, `fix:`, `style:`, `refactor:`, `docs:`.
- `main` là bản đang chạy trên trang demo, chỉ nhận PR từ `dev`.

Kiểm tra trước khi đẩy lên:

```bash
npm run check
```

Quy tắc cho trợ lý AI: [AGENTS.md](AGENTS.md). Quay video: [docs/video-obs.md](docs/video-obs.md). Kiểm thử: [docs/test-report.md](docs/test-report.md). Khai báo dùng AI: [docs/ai-usage-report.md](docs/ai-usage-report.md).

## Phần nào là mô phỏng

Sản phẩm chỉ có frontend. Đăng nhập, phân quyền, gửi mã xác nhận và cuộc tấn công đều là mô phỏng trong trình duyệt, dùng để học. Đừng dùng mật khẩu thật. Không có yêu cầu nào gửi ra ngoài, tên miền trong bài học đều là tên giả.

## Nguồn sử dụng

- Icon: [Lucide](https://lucide.dev), giấy phép ISC.
- Chữ: Space Grotesk và JetBrains Mono, giấy phép SIL OFL 1.1, kèm trong `assets/fonts`.
