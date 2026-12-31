# Báo cáo kiểm thử

Điền ở [TASK-07](prompts/SV2-vu-gia-huy.md#task-07), tối 28/12/2026 (giờ Việt Nam), từ kết quả chạy thật của [Nhiều trình duyệt](https://github.com/hmmsmh/cse122-securelearn-data/actions/workflows/nhieu-trinh-duyet.yml). **Ô trống nghĩa là chưa thử.** Đúng thì ghi ✓, sai thì ghi mã lỗi ở [bảng Lỗi](#lỗi).

## Môi trường

| Mục | Ghi vào đây |
| --- | --- |
| Ngày, lần chạy trên GitHub Actions | 28/12/2026, [lần chạy 52303480620](https://github.com/hmmsmh/cse122-securelearn-data/actions/runs/52303480620), agent chạy tự động |
| Mã commit của bản được thử | [3031507](https://github.com/hmmsmh/cse122-securelearn-data/commit/303150771bda8a517be476e978369230ff00368a) |
| Chrome trên Linux, phiên bản | chromium 159.0.8154.58; 362 đạt, 0 bỏ qua, 0 lỗi |
| Edge trên Windows, phiên bản | chromium 159.0.4402.55; 362 đạt, 0 bỏ qua, 0 lỗi |
| Firefox trên Linux, phiên bản | firefox 155.0; 362 đạt, 0 bỏ qua, 0 lỗi |
| Nhân Safari trên macOS, phiên bản | webkit 26.6; 338 đạt, 24 bỏ qua, 0 lỗi |
| Điện thoại giả lập: máy, trình duyệt | Pixel 7 giả lập, Chrome chromium 159.0.8154.58; 362 đạt, 0 bỏ qua, 0 lỗi |
| Điện thoại thật (không bắt buộc) | Chưa thử |
| Trình đọc màn hình | Chưa thử |

Mỗi bài thử mở trình duyệt thật, dữ liệu nạp mới từ `db.json`. “Nhân Safari” là WebKit, bộ máy bên trong Safari, không phải chính ứng dụng Safari. Điện thoại giả lập là Chrome với kích thước, cảm ứng của Pixel 7.

### Chạy lại sau khi đổi giao diện (31/12/2026)

Cả 24 màn đổi kiểu dáng nên chạy lại toàn bộ, kể cả ba luồng: [lần chạy 52911791523](https://github.com/hmmsmh/cse122-securelearn-data/actions/runs/52911791523), commit [49d98c1](https://github.com/hmmsmh/cse122-securelearn-data/commit/49d98c156ca1217f31f11de7ad85c2a58b42268d).

| Môi trường | Đạt | Bỏ qua | Lỗi |
| --- | :-: | :-: | :-: |
| Chrome trên Linux, chromium 159.0.8154.58 | 369 | 0 | 0 |
| Edge trên Windows, chromium 159.0.4402.55 | 369 | 0 | 0 |
| Firefox trên Linux, firefox 155.0 | 369 | 0 | 0 |
| Nhân Safari trên macOS, webkit 26.6 | 345 | 24 | 0 |
| Pixel 7 giả lập, chromium 159.0.8154.58 | 369 | 0 | 0 |

24 bài bỏ qua vẫn là bài đi bằng phím Tab trên WebKit. Sau lần chạy này chỉ thêm tài liệu, ảnh chụp và một dòng CSS giới hạn bề rộng dòng dẫn ở trang tài khoản trên điện thoại.

## Ba luồng đầu-cuối

Mỗi luồng là một bài thử `tests/luong-….spec.mjs`, mỗi vai trò một tab, các tab chung dữ liệu.

### Luồng 1: Khách thành sinh viên, học mô phỏng rồi nộp bài

| Bước | Việc | Màn | Thấy gì là đúng | Chrome | Edge | Firefox | Safari | Điện thoại |
| --- | --- | --- | --- | :-: | :-: | :-: | :-: | :-: |
| 1 | Khách: mở trang chủ, chạy thử mô phỏng ngắn | 01 | Gõ `' OR '1'='1` thấy kết luận đỏ, bật Phòng thủ thì xanh | ✓ | ✓ | ✓ | ✓ | ✓ |
| 2 | Khách: xem mô phỏng mẫu phishing | 02 | Đi hết 5 bước, cuối cùng có lời mời đăng ký | ✓ | ✓ | ✓ | ✓ | ✓ |
| 3 | Khách: đăng ký tài khoản | 18 | Báo tài khoản đang chờ duyệt | ✓ | ✓ | ✓ | ✓ | ✓ |
| 4 | Quản trị viên: duyệt tài khoản | 15 | Tài khoản mới chuyển sang Đang hoạt động | ✓ | ✓ | ✓ | ✓ | ✓ |
| 5 | Sinh viên: đăng nhập, vào đúng bảng điều khiển | 17 | Vào đúng bảng điều khiển sinh viên, tên mới hiện ở đầu trang | ✓ | ✓ | ✓ | ✓ | ✓ |
| 6 | Sinh viên: chạy SQL Injection, bật phòng thủ | 05 | Dừng ở bước 3, lưu được lượt chạy | ✓ | ✓ | ✓ | ✓ | ✓ |
| 7 | Sinh viên: làm bài nhận thức, nộp | 06 | Bài ở trạng thái Đang chờ, có điểm tự động | ✓ | ✓ | ✓ | ✓ | ✓ |
| 8 | Sinh viên: ôn cách chặn bằng flashcard | 08 | Nhớ hết thẻ của một nhóm thì báo hoàn thành | ✓ | ✓ | ✓ | ✓ | ✓ |

### Luồng 2: Giảng viên soạn bài, chấm, sinh viên nhận kết quả

| Bước | Việc | Màn | Thấy gì là đúng | Chrome | Edge | Firefox | Safari | Điện thoại |
| --- | --- | --- | --- | :-: | :-: | :-: | :-: | :-: |
| 1 | Giảng viên: soạn câu hỏi, viết giải thích | 11 | Lưu được ở Bản nháp, phần xem trước giống màn sinh viên thấy | ✓ | ✓ | ✓ | ✓ | ✓ |
| 2 | Giảng viên: mở câu hỏi cho lớp | 11 | Trạng thái đổi sang Đang mở | ✓ | ✓ | ✓ | ✓ | ✓ |
| 3 | Sinh viên: làm và nộp bài | 06 | Câu hỏi mới có trong bài, nộp được | ✓ | ✓ | ✓ | ✓ | ✓ |
| 4 | Giảng viên: chấm điểm, viết nhận xét | 12 | Bài sang Đạt hoặc Chưa đạt, số trên các chip đổi theo | ✓ | ✓ | ✓ | ✓ | ✓ |
| 5 | Hệ thống: tạo thông báo cho sinh viên | – | Chuông của sinh viên tăng thêm 1 | ✓ | ✓ | ✓ | ✓ | ✓ |
| 6 | Sinh viên: mở thông báo | 22 | Bấm Mở thì sang bảng điều khiển, thông báo thành đã đọc | ✓ | ✓ | ✓ | ✓ | ✓ |
| 7 | Sinh viên: xem điểm và nhận xét | 04 | Đúng điểm và nhận xét vừa ghi | ✓ | ✓ | ✓ | ✓ | ✓ |
| 8 | Sinh viên: học tiếp phòng thí nghiệm | 07 | Lưu được kết quả, tab bài đó có dấu tích | ✓ | ✓ | ✓ | ✓ | ✓ |

### Luồng 3: Quản trị viên phân quyền, giảng viên đọc báo cáo

| Bước | Việc | Màn | Thấy gì là đúng | Chrome | Edge | Firefox | Safari | Điện thoại |
| --- | --- | --- | --- | :-: | :-: | :-: | :-: | :-: |
| 1 | Quản trị viên: thấy 2 tài khoản chờ duyệt | 14 | Số việc chờ khớp với danh sách bên dưới | ✓ | ✓ | ✓ | ✓ | ✓ |
| 2 | Quản trị viên: duyệt một, từ chối một | 15 | Từ chối phải có lý do, đăng nhập bằng tài khoản đó thấy đúng lý do | ✓ | ✓ | ✓ | ✓ | ✓ |
| 3 | Quản trị viên: tắt một quyền, bấm lưu | 16 | Dòng báo chưa lưu biến mất, tải lại trang vẫn tắt | ✓ | ✓ | ✓ | ✓ | ✓ |
| 4 | Hệ thống: sai vai trò thì chuyển sang 403 | 23 | Giảng viên mở Chấm bài thì về 403, nêu đúng tên quyền | ✓ | ✓ | ✓ | ✓ | ✓ |
| 5 | Quản trị viên: khôi phục quyền | 16 | Giảng viên vào lại Chấm bài được | ✓ | ✓ | ✓ | ✓ | ✓ |
| 6 | Giảng viên: xem bài chờ chấm, người cần hỗ trợ | 09 | Số bài chờ khớp với màn Chấm bài | ✓ | ✓ | ✓ | ✓ | ✓ |
| 7 | Giảng viên: tìm dấu hiệu lớp hay bỏ sót | 13 | Lọc theo chương thì cả bốn khối đổi theo | ✓ | ✓ | ✓ | ✓ | ✓ |
| 8 | Giảng viên: đổi sang giao diện sáng để chiếu | 21 | Đổi ngay, sang trang khác vẫn sáng | ✓ | ✓ | ✓ | ✓ | ✓ |

### Màn không nằm trong luồng nào

Thử bằng bài thử của màn đó. Riêng màn 03 chưa có tệp bài thử riêng: dấu ✓ dựa trên `tests/loi-trang-khach.spec.mjs` và bài thử chung, chưa phủ hết mục “Phải thử được”.

| Màn | Đặc tả | Chrome | Edge | Firefox | Safari | Điện thoại |
| --- | --- | :-: | :-: | :-: | :-: | :-: |
| 03 Góp ý chủ đề | [mở](prompts/SV1-tran-xuan-bach.md#man-03) | ✓ | ✓ | ✓ | ✓ | ✓ |
| 10 Xây tình huống mô phỏng | [mở](prompts/SV2-vu-gia-huy.md#man-10) | ✓ | ✓ | ✓ | ✓ | ✓ |
| 19 Quên mật khẩu | [mở](prompts/SV2-vu-gia-huy.md#man-19) | ✓ | ✓ | ✓ | ✓ | ✓ |
| 20 Hồ sơ cá nhân | [mở](prompts/SV2-vu-gia-huy.md#man-20) | ✓ | ✓ | ✓ | ✓ | ✓ |
| 24 Không tìm thấy trang | [mở](prompts/SV3-dinh-hai-anh.md#man-24) | ✓ | ✓ | ✓ | ✓ | ✓ |

## 24 màn

Bài thử chung `tests/all-pages.spec.mjs` kiểm tra những cột này cho mọi trang. Màn không có dữ liệu tải về thì cột cuối ghi “không có”.

| Màn | Console không có dòng đỏ | Đi hết bằng bàn phím | `?state=` loading, empty, error đúng |
| --- | :-: | :-: | :-: |
| 01 Trang chủ | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 02 Xem mô phỏng mẫu | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 03 Góp ý chủ đề | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 04 Bảng điều khiển sinh viên | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 05 Attack Simulation | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 06 Security Awareness | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 07 Crypto & Auth Lab | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 08 Phòng thủ & checklist | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 09 Bảng điều khiển giảng viên | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 10 Xây tình huống mô phỏng | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 11 Xây bài tập | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 12 Chấm bài | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 13 Phân tích lớp | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 14 Bảng điều khiển Admin | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 15 Quản lý người dùng | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 16 Cấu hình tình huống | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 17 Đăng nhập | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | không có |
| 18 Đăng ký | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | không có |
| 19 Quên mật khẩu | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | không có |
| 20 Hồ sơ cá nhân | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, error) |
| 21 Cài đặt | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | không có |
| 22 Thông báo | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | ✓ (loading, empty, error) |
| 23 Không có quyền | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | không có |
| 24 Không tìm thấy trang | ✓ | ✓ (4 môi trường; WebKit bỏ qua) | không có |

WebKit bỏ qua 24 bài Tab theo cấu hình hiện tại; không xác nhận thao tác Tab bằng Safari. Console, trạng thái trang và kiểm tra tự động tiếp cận đạt trên cả 5 môi trường. Tổng cộng 1.786 bài đạt, 24 bỏ qua có chủ đích, 0 lỗi và 0 flaky. Không tính kiểm tra thủ công hay OBS.

Tràn ngang, lỗi tiếp cận ở 360, 768, 1024, 1440px, nền tối và sáng cũng nằm trong bài thử này. Phần co giãn phải nhìn bằng mắt làm ở [TASK-03](prompts/SV1-tran-xuan-bach.md#task-03).

## Lỗi

| Mã | Màn | Trình duyệt | Làm gì thì thấy | Mong thấy | Thấy | Người sửa | Chặn nộp bài? | Đã sửa (PR, ngày) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| L07-01 | 06 | 5 môi trường | Luồng 1 bước 7, luồng 2 bước 3: làm hết bài rồi nộp | Có ô phản ánh và tạo bài nộp chờ chấm | Không có chức năng nộp bài (run 52093042459) | Agent theo yêu cầu Hải Anh | Có | [PR #29](https://github.com/hmmsmh/cse122-securelearn-data/pull/29), ngày 27/12/2026; [PR #31](https://github.com/hmmsmh/cse122-securelearn-data/pull/31) hoàn tác, đưa lại cùng TASK-07 ngày 28/12/2026; kiểm thử lại đạt |
| L07-02 | 06 | Chromium (360px) | Mở tình huống có địa chỉ người gửi dài | Không cuộn ngang | Tràn ngang 5px trong lần chạy cục bộ | Agent theo yêu cầu Hải Anh | Không | Cùng PR với L07-01; kiểm thử lại đạt |
| L07-03 | 06 | Mọi trình duyệt | Chốt một đáp án ở bài nhận thức chương 4 | Tiến độ bài giảng giữ nguyên | Bài giảng mã 4 bị tính là đã học, vì `saveProgress()` ghi mã chương vào chỗ mã bài giảng; mỗi câu thêm một dòng | Trần Xuân Bách | Không | Chưa sửa |
| L07-04 | 17 | Mọi trình duyệt | Nhập sai mật khẩu 6 lần liền | Khóa 30 giây từ lần thứ 5 | Vẫn thử tiếp được | Trần Xuân Bách | Không | Chưa sửa |
| L07-05 | 08 | Mọi trình duyệt | Đố nhanh, chọn sai | Tô đáp án đúng rồi mới sang câu sau | Sang câu sau luôn | Trần Xuân Bách | Không | Chưa sửa |

L07-03 đến L07-05 tìm thấy khi duyệt [PR #17](https://github.com/hmmsmh/cse122-securelearn-data/pull/17) và [PR #20](https://github.com/hmmsmh/cse122-securelearn-data/pull/20) trên Chromium. Chưa có bài thử tự động bắt ba lỗi này nên các bảng trên vẫn là ✓.
