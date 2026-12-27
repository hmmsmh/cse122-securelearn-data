/* Đăng nhập · login.html
   Người phụ trách: SV1 – Trần Xuân Bách (TASK-09). */
import { signIn, signInDemo, nextPage } from '../modules/auth.js';
import { checkForm, isEmail, required } from '../modules/validate.js';
import { escapeHtml, icon } from '../modules/ui.js';

const form = document.querySelector('#login-form');
const submit = document.querySelector('#login-submit');
const stateBox = document.querySelector('#login-state');
const password = document.querySelector('#password');
const toggle = document.querySelector('#password-toggle');
const demoState = new URLSearchParams(location.search).get('state');

function showError(message) {
  stateBox.innerHTML = `<div class="callout tone-attack">${icon('circle-x')}<p>${escapeHtml(message)}</p></div>`;
}

function setBusy(busy) {
  submit.disabled = busy;
  submit.textContent = busy ? 'Đang đăng nhập…' : 'Đăng nhập';
}

if (demoState === 'loading') {
  setBusy(true);
  stateBox.innerHTML = `<div class="callout tone-wait">${icon('loader-circle')}<p>Đang kiểm tra dữ liệu đăng nhập…</p></div>`;
} else if (demoState === 'error') {
  showError('Lỗi giả lập: không kết nối được máy chủ dữ liệu.');
}

toggle.addEventListener('click', () => {
  const visible = password.type === 'text';
  password.type = visible ? 'password' : 'text';
  toggle.textContent = visible ? 'Hiện' : 'Ẩn';
  toggle.setAttribute('aria-label', visible ? 'Hiện mật khẩu' : 'Ẩn mật khẩu');
  toggle.setAttribute('aria-pressed', String(!visible));
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const checked = checkForm(form, { email: [required('Nhập email.'), isEmail()], password: [required('Nhập mật khẩu.')] });
  if (!checked.ok) return;
  stateBox.innerHTML = '';
  setBusy(true);
  try {
    const user = await signIn(checked.values.email, checked.values.password);
    location.href = nextPage(user);
  } catch (error) {
    showError(error.message || 'Không thể đăng nhập lúc này.');
    setBusy(false);
  }
});

// Vào nhanh bằng tài khoản mẫu
document.querySelectorAll('[data-demo]').forEach((button) => {
  button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      location.href = nextPage(await signInDemo(button.dataset.demo));
    } catch (error) {
      showError(error.message || 'Không thể vào tài khoản mẫu lúc này.');
      button.disabled = false;
    }
  });
});
