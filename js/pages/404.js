/* Không tìm thấy trang này · 404.html
   Người phụ trách: SV3 – Đinh Hải Anh (TASK-01). */
// Trang này có thẻ <base>, nên liên kết #main phải tự đưa con trỏ tới nội dung thay vì chuyển trang
document.querySelector('.skip-link').addEventListener('click', (event) => {
  event.preventDefault();
  document.querySelector('#main').focus();
});
