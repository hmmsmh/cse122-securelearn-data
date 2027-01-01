# SecureLearn

Web hỗ trợ dạy và học An toàn thông tin: xem tấn công diễn ra từng bước, bật phòng thủ để chặn lại, luyện nhận diện lừa đảo, tự tay thử mã hóa và xác thực.

Bài tập lớn CSE122, đề BTL-24, lớp 67ANM01, nhóm ĐáTan: Trần Xuân Bách, Vũ Gia Huy, Đinh Hải Anh.

**Liên kết:** [Trang demo](https://hmmsmh.github.io/cse122-securelearn-data/) · [Thiết kế Figma](https://www.figma.com/design/cEZXPaDH2ApogVpqTBx5gr/SecureLearn-%C2%B7-CSE122-%C2%B7-Nh%C3%B3m-%C4%90%C3%A1Tan?node-id=76-11) · [Bảng Trello](https://trello.com/b/sjRz7l1w/securelearn-btl-24-nhom-datan) · [Wiki](https://github.com/hmmsmh/cse122-securelearn-data/wiki) · [Hướng dẫn cho nhóm](docs/huong-dan.md) · [Phân công](docs/team-assignment.md) · [24 màn hình](docs/screen-list.md) · [Đề cương](docs/project-proposal.md)

![Ảnh chụp giao diện thật của màn Attack Simulation](docs/screens/05-student-attack-sim.jpg)

*Ảnh chụp màn Attack Simulation trên máy tính. Kiểu giao diện và dấu hiệu bốn mũi tên phát triển từ [trang mẫu](https://banhmimohanh.github.io/Baitaplon_demo/) của Đinh Hải Anh. Xem thêm [ảnh điện thoại](docs/screens/05-student-attack-sim-mobile.jpg) và [chuỗi nghiệm thu](docs/screen-list.md#chuỗi-nghiệm-thu).*

## Chạy trên máy

Cần Node.js 20 trở lên và Git. Các lệnh dưới đây chạy bản phát triển mới nhất trên nhánh `dev`; bản đang công bố nằm trên `main`.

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

Mở <http://localhost:3000>. Dừng máy chủ bằng Ctrl+C. JSON Server sử dụng `db.local.json`, được sao chép lại từ `db.json` mỗi lần chạy `npm start`. Nếu npm báo cảnh báo hoặc lỗ hổng phụ thuộc, đọc nội dung cảnh báo và kiểm tra trước khi cập nhật; không coi cảnh báo bảo mật là vô hại.

Cách khác: mở thư mục bằng VS Code, bấm **Go Live** của tiện ích Live Server. Khi đó dữ liệu nằm trong LocalStorage của trình duyệt, giống trang demo.

Muốn thử trên điện thoại thì dùng trang demo. Đăng nhập cần `crypto.subtle`, trình duyệt chỉ cho dùng trên `https` hoặc `localhost`.

### Chạy bản demo bằng Docker

Sau khi workflow **SecureLearn Container** xuất bản thành công, dùng Docker trên máy x86-64 để lấy bản `dev`. Nếu gói riêng tư, cần có quyền đọc gói và đăng nhập `docker login ghcr.io` trước.

```bash
docker run --rm --pull=always -p 127.0.0.1:8080:8080 ghcr.io/hmmsmh/cse122-securelearn-data:dev
```

Mở <http://localhost:8080>. Nginx phục vụ trang tĩnh. Trình duyệt lấy dữ liệu mẫu từ `db.json`, lưu thay đổi vào LocalStorage; đăng nhập và phân quyền đều là mô phỏng. Dừng bằng Ctrl+C.

Để tự đóng gói từ thư mục gốc của repo:

```bash
docker build -t securelearn:local .
docker run --rm -p 127.0.0.1:8080:8080 securelearn:local
```

Mở terminal thứ hai ở cùng thư mục và chạy `node scripts/check-container.mjs` để kiểm tra. Mỗi PR vào `dev` đều build và thử image. Chỉ khi có thay đổi trên `dev` của repo nhóm và image vượt qua bài thử, workflow mới đẩy tag `dev` lên GitHub Container Registry.

## Tài khoản mẫu

Mật khẩu chung: `SecureLearn@2026`

| Vai trò | Email |
| --- | --- |
| Sinh viên | `sv@securelearn.test` |
| Giảng viên | `gv@securelearn.test` |
| Quản trị viên | `admin@securelearn.test` |

Khách không cần đăng nhập. Trang đăng nhập có nút vào nhanh cho cả ba vai trò. Đây là tài khoản và dữ liệu mẫu, không dùng mật khẩu thật hoặc thông tin cá nhân.

## Hỏi đáp SecureLearn

Chọn **Hỏi đáp** ở đầu trang, cạnh nút đổi giao diện. Trên điện thoại, chạm biểu tượng bong bóng hội thoại. Thử hỏi “Làm thế nào để nộp bài?” hoặc “Trang này”. Hướng dẫn của 24 màn hoạt động ngay cả khi chưa có khóa.

Để hỏi AI, chọn **Nhập API key**, dán khóa NVIDIA NIM cá nhân rồi chọn **Dùng khóa**. Khóa được kiểm tra khi gửi câu hỏi. Nhấn Enter để gửi, Shift + Enter để xuống dòng. Chọn **Quản lý khóa → Xóa khóa** để ngắt kết nối hoặc bấm nút **Cuộc trò chuyện mới** để xóa nội dung. Khi tải lại hoặc chuyển trang, bạn cần nhập lại khóa.

Khóa chỉ nằm trong bộ nhớ của trang. Khi hỏi AI, [máy chủ trung chuyển của SecureLearn](https://securelearn-nim-datan.petiteislet8192.chatgpt.site/) chuyển khóa để xác thực với NVIDIA cùng câu hỏi, tối đa ba lượt trao đổi gần nhất, vai trò và số màn. Ứng dụng không ghi khóa hoặc tin nhắn vào kho dữ liệu. Hạn mức và chính sách xử lý dữ liệu của NVIDIA áp dụng cho mỗi yêu cầu. Tránh gửi thông tin cá nhân, mật khẩu hoặc mã OTP. Kiểm tra lại câu trả lời của AI trước khi sử dụng.

## Phạm vi mô phỏng

SecureLearn là sản phẩm học tập frontend, không phải hệ thống bảo mật dùng trong thực tế. Đăng nhập, phân quyền và dữ liệu được mô phỏng bằng JavaScript và JSON Server hoặc LocalStorage; không có máy chủ xác thực hay cơ sở dữ liệu sản xuất. Các tình huống tấn công chỉ minh họa, không tấn công hệ thống thật. Các phép SHA-256 và ECDSA dùng Web Crypto; Caesar và RSA số nhỏ dùng để học. Xem [khai báo sử dụng AI và giới hạn](docs/ai-usage-report.md#3-mô-phỏng-và-thật).

## Thử nhanh các trạng thái

Thêm tham số vào địa chỉ của các màn có trạng thái tương ứng (xem [bảng bao phủ trạng thái](docs/screen-list.md#bao-phủ-trạng-thái)):

| Tham số | Thấy gì |
| --- | --- |
| `?state=loading` | Đang tải, dữ liệu về sau 5 giây |
| `?state=empty` | Danh sách rỗng |
| `?state=error` | Lỗi, có nút Thử lại |
| `?reset=1` | Đưa dữ liệu LocalStorage demo về ban đầu; với JSON Server, khởi động lại `npm start` |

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
├── assets/                       icons, fonts, images, data
├── design/                       figma-link.txt, mockups
├── tests/                        bài thử tự động: mở từng trang bằng trình duyệt thật
├── scripts/                      kiểm tra, nộp việc, tiến độ, phát hành, đồng bộ Trello
├── AGENTS.md                     quy tắc cho agent AI
└── docs/                         hướng dẫn, đề cương, kiểm kê, phân công, đặc tả, kiểm thử, khai báo AI
```

## Kiểm thử

Cài Chrome hoặc Edge trước khi chạy các bài thử giao diện. Nếu không cài một trong hai trình duyệt ở vị trí mặc định, có thể đặt biến môi trường `CHROME_PATH` tới tệp trình duyệt, hoặc cài Chromium cho Playwright bằng `npx playwright install chromium`.

```bash
npm run check
npm test
```

Xem [quy trình kiểm thử](docs/test-report.md) và [kết quả GitHub Actions](https://github.com/hmmsmh/cse122-securelearn-data/actions).

## Làm việc trong nhóm

Để dùng các lệnh tiến độ, nộp và phát hành, cần cài GitHub CLI (`gh`) và đăng nhập tài khoản thành viên có quyền ghi phù hợp. Các lệnh này có thể thay đổi repo từ xa, không chạy chỉ để thử.

Mỗi việc là một câu gõ cho agent AI đang mở trong thư mục này, ví dụ `Làm TASK-04`. Agent theo [AGENTS.md](AGENTS.md) mà tạo nhánh, viết mã, thử, mở PR và merge. Các câu khác và lịch nằm trong [hướng dẫn](docs/huong-dan.md).

- Mỗi việc một nhánh `feature/task-…` tạo từ `dev`, một PR vào `dev`, có người khác nhận xét.
- Commit nhỏ, dùng `feat:`, `fix:`, `style:`, `refactor:`, `docs:`.
- `main` là bản đang chạy trên trang demo, chỉ nhận PR từ `dev`.

| Lệnh | Làm gì |
| --- | --- |
| `npm start` | Chạy web ở <http://localhost:3000> bằng JSON Server |
| `npm run check` | Kiểm tra HTML, đường dẫn, dữ liệu |
| `npm test` | Mở từng trang bằng Chrome hoặc Edge, tự thử mọi chức năng |
| `npm run shots` | Chụp ảnh các màn vào `docs/screens` |
| `npm run progress` | Bảng tiến độ 13 việc, lấy từ GitHub |
| `npm run submit` | Kiểm tra lại, đẩy nhánh, mở PR, chờ xanh rồi merge vào `dev` |
| `npm run release` | Đưa `dev` lên `main`, cập nhật trang demo. Thêm `-- v1.0` để phát hành |

## Phát hành v1.0

Thực hiện sau khi TASK-03 và TASK-07 hoàn thành. Xem [quy trình phát hành](docs/prompts/README.md#phát-hành-v10); theo dõi [Releases](https://github.com/hmmsmh/cse122-securelearn-data/releases). Chỉ phát hành sau khi kiểm tra đủ điều kiện và xác nhận các kiểm tra tự động xanh.
