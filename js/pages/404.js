/* Không tìm thấy trang này · 404.html
   Người phụ trách: SV3 – Đinh Hải Anh (TASK-01).

   Trang này làm hai việc:
   1. Hiện lại địa chỉ vừa gõ sai để người dùng thấy mình lạc ở đâu.
   2. Chỉ đường về: về trang chủ, hoặc lùi lại trang trước.

   Không đụng vào đoạn <script> đặt thẻ base ở đầu tệp HTML: GitHub Pages trả tệp này cho
   mọi địa chỉ sai, kể cả địa chỉ nằm sâu nhiều cấp, nên thẻ base giữ cho CSS vẫn tải đúng. */
import { url } from '../modules/ui.js';

const MAX_LENGTH = 60; // quá dài thì cắt, để địa chỉ 200 ký tự không phá bố cục trên điện thoại

const addressBox = document.querySelector('#error-address');
const backButton = document.querySelector('#go-back');

/** Địa chỉ đang mở, đã giải mã %20 thành dấu cách. Địa chỉ hỏng thì trả về nguyên bản. */
function currentPath() {
  try {
    return decodeURIComponent(location.pathname);
  } catch {
    return location.pathname; // chuỗi có % sai cú pháp thì decodeURIComponent ném lỗi
  }
}

/** Cắt bớt chuỗi dài và thêm dấu ba chấm. */
function shorten(text, max = MAX_LENGTH) {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

// textContent: địa chỉ luôn hiện ra như chữ. Dùng innerHTML thì dấu < > trong địa chỉ sẽ thành thẻ.
addressBox.textContent = shorten(currentPath());

// history.length bằng 1 nghĩa là tab này mới mở, không có trang nào để lùi về
if (history.length > 1) {
  backButton.hidden = false;
  backButton.addEventListener('click', () => history.back());
}

// Nút "Về trang chủ" dùng địa chỉ tính từ thư mục gốc, đúng cả khi trang nằm sâu nhiều cấp
document.querySelector('.error-actions .btn-primary').href = url('index.html');

/* Ba liên kết gợi ý: hai trang khách xem thử và trang đăng nhập.
   Địa chỉ lấy từ url() (tính từ thư mục gốc) thay vì viết tay, để đúng cả trên GitHub Pages
   khi trang 404 mở ở địa chỉ sâu. Chữ điền bằng textContent, không dựng HTML từ chuỗi. */
const SUGGESTIONS = [
  ['pages/visitor/visitor-attack-preview.html', 'Mô phỏng mẫu'],
  ['pages/visitor/visitor-topic-feedback.html', 'Góp ý chủ đề'],
  ['login.html', 'Đăng nhập'],
];

const suggestBox = document.querySelector('#error-suggest');

SUGGESTIONS.forEach(([path, label]) => {
  const link = document.createElement('a');
  link.className = 'btn';
  link.href = url(path);
  link.textContent = label;
  suggestBox.append(link);
});
