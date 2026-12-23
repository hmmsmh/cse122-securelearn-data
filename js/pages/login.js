/* Đăng nhập · login.html
   Người phụ trách: SV1 – Trần Xuân Bách (TASK-09). */
import { signInDemo, nextPage } from '../modules/auth.js';

// Vào nhanh bằng tài khoản mẫu
document.querySelectorAll('[data-demo]').forEach((button) => {
  button.addEventListener('click', async () => {
    location.href = nextPage(await signInDemo(button.dataset.demo));
  });
});
