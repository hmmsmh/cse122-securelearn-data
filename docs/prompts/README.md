# Cách dùng AI trong dự án này

Mỗi người có một tệp prompt riêng: [Bách](SV1-tran-xuan-bach.md), [Huy](SV2-vu-gia-huy.md), [Hải Anh](SV3-dinh-hai-anh.md). Bạn dùng công cụ nào cũng được. Quy tắc chung cho AI nằm ở [AGENTS.md](../../AGENTS.md).

Đề yêu cầu: prompt có ngữ cảnh, vai trò, yêu cầu cụ thể, giới hạn phạm vi; làm hai vòng (nháp, rồi giải thích và cải thiện); luôn chạy thử và giảng lại bằng lời của mình. **Không nộp phần bạn chưa hiểu.**

## Quy trình cho một màn hình

1. Kéo thẻ trên Trello sang Đang làm. Tạo nhánh từ `dev` đúng tên ghi trong prompt.
2. Mở mockup của màn đó, tự nói thành lời: người dùng vào đây để làm gì, nút chính là nút nào.
3. Chạy prompt **vòng A**. AI làm xong từng phần thì bạn chạy thử, rồi commit phần đó.
4. Chạy prompt **vòng B**. Trả lời hết các câu hỏi. Câu nào bí thì quay lại đọc code.
5. Tự sửa ít nhất một chỗ bằng tay. Ghi vào [ai-usage-report.md](../ai-usage-report.md) ngay lúc còn nhớ.
6. Mở PR vào `dev`, kéo thẻ sang Chờ duyệt.
7. Quay video theo [video-obs.md](../video-obs.md), có một thay đổi nhỏ tại chỗ và commit lên cùng PR.
8. Người duyệt đồng ý thì merge, dán link PR và video vào thẻ, kéo sang Hoàn thành.

## Đưa ngữ cảnh cho công cụ của bạn

| Bạn dùng | Cách làm |
| --- | --- |
| Công cụ đọc được cả repo: Claude Code, Codex, Cursor, Copilot (chế độ agent), Gemini CLI | Mở thư mục dự án, chuyển sang đúng nhánh, dán prompt. Chúng tự đọc `AGENTS.md`. |
| Khung chat trên web: ChatGPT, Gemini, Claude | Đính kèm `AGENTS.md`, `css/style.css`, `js/api.js`, `js/modules/ui.js`, các tệp ghi trong mục CHỈ ĐƯỢC SỬA và DÙNG LẠI, cùng ảnh mockup. Rồi dán prompt. |

Mỗi màn hình dùng một cuộc trò chuyện mới. Trò chuyện dài quá thì AI quên quy tắc.

## Prompt mở phiên

Dán trước prompt vòng A nếu là lần đầu dùng công cụ với dự án này.

```text
Đọc AGENTS.md, docs/screen-list.md và js/modules/ui.js. Chưa viết code.
Tóm tắt lại trong 6 gạch đầu dòng: dự án làm gì, một trang gồm những tệp nào, lấy dữ liệu ra sao, những việc bạn không được làm, khi nào thì được nói là xong.
Nếu có chỗ nào trong AGENTS.md mâu thuẫn hoặc chưa rõ, hỏi tôi.
```

## Khi bị lỗi

```text
Trang [tên trang] bị lỗi.
- Tôi đã làm: [các bước bấm, địa chỉ trang]
- Tôi mong thấy: [kết quả đúng]
- Tôi thấy: [kết quả thật, dán nguyên văn dòng đỏ trong Console]
Đừng sửa ngay. Nêu 2 đến 3 nguyên nhân có thể, xếp theo khả năng, và chỉ tôi cách kiểm tra từng cái. Tìm ra đúng nguyên nhân rồi mới sửa, sửa ít dòng nhất có thể.
```

## Trước khi mở PR

```text
Xem các thay đổi trên nhánh này so với dev như một người duyệt khó tính. Đối chiếu với AGENTS.md và prompt của [TASK-XX].
Liệt kê lỗi thật sự trước, góp ý nhỏ sau. Với mỗi mục: tệp, dòng, sai ở đâu, thử thế nào để thấy sai.
Đặc biệt xem: chỗ nào đưa dữ liệu vào innerHTML mà chưa escapeHtml, chỗ nào thiếu trạng thái tải, rỗng, lỗi, chỗ nào không dùng được bằng bàn phím, có sửa tệp ngoài phạm vi không.
Không tự sửa.
```

## Khi bạn duyệt PR của người khác

```text
Tôi đang duyệt PR [link] của bạn cùng nhóm, việc [TASK-XX]. Tôi đã mở trang và chạy thử.
Giúp tôi hiểu thay đổi này: từng tệp đổi gì, luồng chạy ra sao. Sau đó gợi ý 3 câu hỏi tôi nên hỏi tác giả và 2 chỗ tôi nên thử phá.
Tôi tự viết nhận xét trên GitHub.
```

## Chuẩn bị video

```text
Tôi sắp quay video giảng giải màn [tên màn], khoảng 5 đến 8 phút, theo 7 mục trong docs/video-obs.md.
Hỏi tôi từng mục một, như giảng viên hỏi. Tôi trả lời bằng lời của tôi. Bạn chỉ ra chỗ tôi nói sai, nói thiếu hoặc đang đọc thuộc.
Không viết kịch bản hộ tôi.
```

## Khai báo dùng AI

```text
Phỏng vấn tôi để tôi tự điền docs/ai-usage-report.md cho màn [tên màn]. Hỏi lần lượt: dùng công cụ nào, prompt chính là gì, AI sinh ra phần nào, tôi tự sửa phần nào, gặp lỗi gì, kiểm chứng bằng cách nào, học được gì.
Hỏi từng câu, đợi tôi trả lời. Câu trả lời nào chung chung thì hỏi lại cho cụ thể. Đừng viết hộ.
```

## Luyện bảo vệ

```text
Đóng vai giảng viên chấm bài tập lớn CSE122. Chọn một màn của tôi: [tên màn].
Yêu cầu tôi làm một thay đổi nhỏ trong 10 phút, kiểu: thêm bộ lọc, đổi bảng thành thẻ, thêm ô nhập có kiểm tra, xử lý danh sách rỗng, đổi co giãn, thêm một trạng thái.
Trong lúc tôi làm, hỏi tôi 3 câu về code tôi đang sửa. Không gợi ý. Hết giờ thì nhận xét thẳng.
```

## Việc AI không được làm thay

- Commit, mở PR hay duyệt PR bằng tài khoản của người khác.
- Viết phần tự khai, đánh giá chéo, nhận xét khi duyệt PR.
- Bịa link video, kết quả kiểm thử, ảnh chụp màn hình.
