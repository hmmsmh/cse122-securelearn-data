# Báo cáo kiểm thử

Huy điền ngày 28/12 theo [TASK-07](prompts/SV2-vu-gia-huy.md#task-07). **Ô trống nghĩa là chưa thử.** Đúng thì ghi ✓, sai thì ghi mã lỗi ở [bảng Lỗi](#lỗi). Chỉ ghi ca đã tự tay chạy.

## Môi trường

| Mục | Ghi vào đây |
| --- | --- |
| Ngày, người thử |  |
| Mã commit của bản được thử |  |
| Chrome, phiên bản |  |
| Edge, phiên bản |  |
| Firefox, phiên bản |  |
| Điện thoại: máy, trình duyệt |  |

Chrome, Edge, Firefox chạy ở <http://localhost:3000>. Điện thoại chạy ở [trang demo](https://hmmsmh.github.io/cse122-securelearn-data/), vì đăng nhập cần `https` hoặc `localhost`. Trước mỗi luồng, đưa dữ liệu về ban đầu: trên máy thì tắt và chạy lại `npm start`, trên trang demo thì thêm `?reset=1` vào địa chỉ.

## Ba luồng đầu-cuối

Luồng có nhiều vai trò thì mở mỗi vai trò một tab, mỗi tab đăng nhập riêng.

### Luồng 1: Khách thành sinh viên, học mô phỏng rồi nộp bài

| Bước | Việc | Màn | Thấy gì là đúng | Chrome | Edge | Firefox | Điện thoại |
| --- | --- | --- | --- | :-: | :-: | :-: | :-: |
| 1 | Khách: mở trang chủ, chạy thử mô phỏng ngắn | 01 | Gõ `' OR '1'='1` thấy kết luận đỏ, bật Phòng thủ thì xanh |   |   |   |   |
| 2 | Khách: xem mô phỏng mẫu phishing | 02 | Đi hết 5 bước, cuối cùng có lời mời đăng ký |   |   |   |   |
| 3 | Khách: đăng ký tài khoản | 18 | Báo tài khoản đang chờ duyệt |   |   |   |   |
| 4 | Quản trị viên: duyệt tài khoản | 15 | Tài khoản mới chuyển sang Đang hoạt động |   |   |   |   |
| 5 | Sinh viên: đăng nhập, vào đúng bảng điều khiển | 17 | Vào đúng bảng điều khiển sinh viên, tên mới hiện ở đầu trang |   |   |   |   |
| 6 | Sinh viên: chạy SQL Injection, bật phòng thủ | 05 | Dừng ở bước 3, lưu được lượt chạy |   |   |   |   |
| 7 | Sinh viên: làm bài nhận thức, nộp | 06 | Bài ở trạng thái Đang chờ, có điểm tự động |   |   |   |   |
| 8 | Sinh viên: ôn cách chặn bằng flashcard | 08 | Nhớ hết thẻ của một nhóm thì báo hoàn thành |   |   |   |   |

### Luồng 2: Giảng viên soạn bài, chấm, sinh viên nhận kết quả

| Bước | Việc | Màn | Thấy gì là đúng | Chrome | Edge | Firefox | Điện thoại |
| --- | --- | --- | --- | :-: | :-: | :-: | :-: |
| 1 | Giảng viên: soạn câu hỏi, viết giải thích | 11 | Lưu được ở Bản nháp, phần xem trước giống màn sinh viên thấy |   |   |   |   |
| 2 | Giảng viên: mở câu hỏi cho lớp | 11 | Trạng thái đổi sang Đang mở |   |   |   |   |
| 3 | Sinh viên: làm và nộp bài | 06 | Câu hỏi mới có trong bài, nộp được |   |   |   |   |
| 4 | Giảng viên: chấm điểm, viết nhận xét | 12 | Bài sang Đạt hoặc Chưa đạt, số trên các chip đổi theo |   |   |   |   |
| 5 | Hệ thống: tạo thông báo cho sinh viên | – | Chuông của sinh viên tăng thêm 1 |   |   |   |   |
| 6 | Sinh viên: mở thông báo | 22 | Bấm Mở thì sang bảng điều khiển, thông báo thành đã đọc |   |   |   |   |
| 7 | Sinh viên: xem điểm và nhận xét | 04 | Đúng điểm và nhận xét vừa ghi |   |   |   |   |
| 8 | Sinh viên: học tiếp phòng thí nghiệm | 07 | Lưu được kết quả, tab bài đó có dấu tích |   |   |   |   |

### Luồng 3: Quản trị viên phân quyền, giảng viên đọc báo cáo

| Bước | Việc | Màn | Thấy gì là đúng | Chrome | Edge | Firefox | Điện thoại |
| --- | --- | --- | --- | :-: | :-: | :-: | :-: |
| 1 | Quản trị viên: thấy 2 tài khoản chờ duyệt | 14 | Số việc chờ khớp với danh sách bên dưới |   |   |   |   |
| 2 | Quản trị viên: duyệt một, từ chối một | 15 | Từ chối phải có lý do, đăng nhập bằng tài khoản đó thấy đúng lý do |   |   |   |   |
| 3 | Quản trị viên: tắt một quyền, bấm lưu | 16 | Dòng báo chưa lưu biến mất, tải lại trang vẫn tắt |   |   |   |   |
| 4 | Hệ thống: sai vai trò thì chuyển sang 403 | 23 | Giảng viên mở Chấm bài thì về 403, nêu đúng tên quyền |   |   |   |   |
| 5 | Quản trị viên: khôi phục quyền | 16 | Giảng viên vào lại Chấm bài được |   |   |   |   |
| 6 | Giảng viên: xem bài chờ chấm, người cần hỗ trợ | 09 | Số bài chờ khớp với màn Chấm bài |   |   |   |   |
| 7 | Giảng viên: tìm dấu hiệu lớp hay bỏ sót | 13 | Lọc theo chương thì cả bốn khối đổi theo |   |   |   |   |
| 8 | Giảng viên: đổi sang giao diện sáng để chiếu | 21 | Đổi ngay, sang trang khác vẫn sáng |   |   |   |   |

### Màn không nằm trong luồng nào

Thử theo phần Tự thử của màn đó.

| Màn | Tự thử | Chrome | Edge | Firefox | Điện thoại |
| --- | --- | :-: | :-: | :-: | :-: |
| 03 Góp ý chủ đề | [mở](prompts/SV1-tran-xuan-bach.md#man-03) |   |   |   |   |
| 10 Xây tình huống mô phỏng | [mở](prompts/SV2-vu-gia-huy.md#man-10) |   |   |   |   |
| 19 Quên mật khẩu | [mở](prompts/SV2-vu-gia-huy.md#man-19) |   |   |   |   |
| 20 Hồ sơ cá nhân | [mở](prompts/SV2-vu-gia-huy.md#man-20) |   |   |   |   |
| 24 Không tìm thấy trang | [mở](prompts/SV3-dinh-hai-anh.md#man-24) |   |   |   |   |

## 24 màn

Thử trên Chrome. Màn không có dữ liệu tải về thì cột cuối ghi “không có”.

| Màn | Console không có dòng đỏ | Đi hết bằng bàn phím | `?state=` loading, empty, error đúng |
| --- | :-: | :-: | :-: |
| 01 Trang chủ |  |  |  |
| 02 Xem mô phỏng mẫu |  |  |  |
| 03 Góp ý chủ đề |  |  |  |
| 04 Bảng điều khiển sinh viên |  |  |  |
| 05 Attack Simulation |  |  |  |
| 06 Security Awareness |  |  |  |
| 07 Crypto & Auth Lab |  |  |  |
| 08 Phòng thủ & checklist |  |  |  |
| 09 Bảng điều khiển giảng viên |  |  |  |
| 10 Xây tình huống mô phỏng |  |  |  |
| 11 Xây bài tập |  |  |  |
| 12 Chấm bài |  |  |  |
| 13 Phân tích lớp |  |  |  |
| 14 Bảng điều khiển Admin |  |  |  |
| 15 Quản lý người dùng |  |  |  |
| 16 Cấu hình tình huống |  |  |  |
| 17 Đăng nhập |  |  |  |
| 18 Đăng ký |  |  |  |
| 19 Quên mật khẩu |  |  |  |
| 20 Hồ sơ cá nhân |  |  |  |
| 21 Cài đặt |  |  |  |
| 22 Thông báo |  |  |  |
| 23 Không có quyền |  |  |  |
| 24 Không tìm thấy trang |  |  |  |

Tràn ngang đã dò ở [TASK-03](prompts/SV1-tran-xuan-bach.md#task-03).

## Lỗi

| Mã | Màn | Trình duyệt | Làm gì thì thấy | Mong thấy | Thấy | Người sửa | Chặn nộp bài? | Đã sửa (PR, ngày) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |  |
