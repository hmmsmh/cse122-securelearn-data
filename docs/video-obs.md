# Quay video giảng giải

Mỗi màn hình một video. Đây là minh chứng chính, chiếm 30% điểm cùng với khả năng làm lại. Dài khoảng 5 đến 8 phút là đủ.

## Bảy mục bắt buộc

- [ ] **1. Khuôn mặt và giọng của bạn** trong suốt video.
- [ ] **2. Mở mockup Figma** của màn đó, nói vì sao thiết kế như vậy và bạn đã tự sửa chỗ nào.
- [ ] **3. Mở đúng ba tệp** HTML, CSS, JavaScript của màn.
- [ ] **4. Giải thích** bố cục, nghiệp vụ, ý nghĩa từng phần giao diện. Nói theo thứ tự người dùng nhìn thấy.
- [ ] **5. Thay đổi nhỏ tại chỗ**, chạy lại cho thấy kết quả. Thay đổi của từng màn ghi sẵn ở bước “Quay video và merge” trong [tệp việc của bạn](prompts/README.md).
- [ ] **6. Commit thay đổi đó** và đẩy lên GitHub, đọc to mã công việc, tên nhánh, mã commit (gõ `git log --oneline -1` để thấy).
- [ ] **7. Làm lại một thao tác** mà người duyệt đã yêu cầu trong PR, ví dụ chạy lại mô phỏng với dữ liệu khác.

## Dàn ý theo phút

| Phút | Nội dung |
| --- | --- |
| 0:00 | Tên, mã công việc, màn hình, giải quyết vấn đề nào (P) và mục tiêu nào (O) |
| 0:30 | Mockup và lý do thiết kế |
| 1:30 | Dùng thử trang như người dùng thật, mở cả trạng thái rỗng và lỗi |
| 3:00 | Code: HTML, CSS, rồi JavaScript theo đường đi của dữ liệu |
| 5:00 | Thay đổi nhỏ, chạy lại, commit |
| 6:30 | Làm lại một thao tác theo yêu cầu, kết |

## Cài đặt OBS

1. Settings, Video: 1920×1080, 30 fps. Output: MP4 hoặc MKV rồi đổi sang MP4 bằng File, Remux Recordings.
2. Hai nguồn: Display Capture và Video Capture Device (webcam) đặt ở góc dưới phải.
3. Phóng to chữ trong VS Code lên cỡ 18 trở lên, trình duyệt 110%.
4. Quay thử 10 giây, nghe lại tiếng trước khi quay thật.
5. Tắt thông báo điện thoại và máy tính. Đóng các tab có thông tin riêng.

## Đặt tên và nộp

- Tên tệp theo đề: `SV1-04-student-attack-sim.mp4`. Tên của từng video ghi sẵn trong tệp việc của bạn.
- Tải lên YouTube (không công khai, ai có link đều xem được) hoặc Google Drive (bất kỳ ai có đường liên kết). Không đưa tệp video vào repo.
- Mở link bằng cửa sổ ẩn danh để chắc người khác xem được.
- Dán vào thẻ Trello, mỗi màn một dòng: số màn, link video, mã commit. Ngày 28 Hải Anh gom sang bảng [chuỗi nghiệm thu](screen-list.md#chuỗi-nghiệm-thu).
