/* Đăng ký tài khoản sinh viên · register.html
   Người phụ trách: SV1 – Trần Xuân Bách (TASK-09). */
import { api, loadData } from '../api.js';
import { hashPassword } from '../modules/auth.js';
import { checksHtml, meterHtml, scorePassword } from '../modules/password-strength.js';
import { checkForm, isEmail, minLength, required, sameAs } from '../modules/validate.js';
import { escapeHtml, icon } from '../modules/ui.js';

const form = document.querySelector('#register-form');
const stateBox = document.querySelector('#register-state');
const strengthBox = document.querySelector('#password-strength');
const submit = document.querySelector('#register-submit');
const password = document.querySelector('#password');
const confirm = document.querySelector('#confirm');
const classSelect = document.querySelector('#className');
const policy = { minLength: 12, requireUpper: true, requireDigit: true, requireSpecial: true, blockCommon: true };
let commonPasswords = [];

function showState(message, tone = 'attack') {
  stateBox.innerHTML = `<div class="callout tone-${tone}">${icon(tone === 'wait' ? 'clock' : tone === 'defense' ? 'circle-check' : 'circle-x')}<p>${escapeHtml(message)}</p></div>`;
}

function renderPasswordStrength() {
  const result = scorePassword(password.value, policy, commonPasswords);
  strengthBox.innerHTML = `<div class="stack strength-content">${meterHtml(result)}${checksHtml(result.checks)}</div>`;
}

function setPasswordVisibility(button, input) {
  const visible = input.type === 'text';
  input.type = visible ? 'password' : 'text';
  button.textContent = visible ? 'Hiện' : 'Ẩn';
  button.setAttribute('aria-label', visible ? `Hiện ${input === confirm ? 'mật khẩu nhập lại' : 'mật khẩu'}` : `Ẩn ${input === confirm ? 'mật khẩu nhập lại' : 'mật khẩu'}`);
  button.setAttribute('aria-pressed', String(!visible));
}

document.querySelector('#password-toggle').addEventListener('click', (event) => setPasswordVisibility(event.currentTarget, password));
document.querySelector('[data-toggle-for="confirm"]').addEventListener('click', (event) => setPasswordVisibility(event.currentTarget, confirm));
password.addEventListener('input', renderPasswordStrength);

async function loadOptions() {
  if (new URLSearchParams(location.search).get('state') === 'loading') {
    showState('Đang tải chính sách đăng ký…', 'wait');
    submit.disabled = true;
    return;
  }
  try {
    const [policies, common, users] = await Promise.all([
      api.list('passwordPolicies', { where: { status: 'active' } }),
      loadData('common-passwords'),
      api.list('users', {}),
    ]);
    Object.assign(policy, policies[0] ?? {});
    commonPasswords = common;
    const classes = [...new Set(users.map((user) => user.className).filter(Boolean))].sort();
    classSelect.insertAdjacentHTML('beforeend', classes.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join(''));
    renderPasswordStrength();
  } catch (error) {
    showState(error.message || 'Không tải được dữ liệu đăng ký.');
    submit.disabled = true;
  }
}

async function register(event) {
  event.preventDefault();
  const checked = checkForm(form, {
    name: [required('Nhập họ và tên.'), minLength(2)],
    email: [required('Nhập email.'), isEmail()],
    className: [required('Chọn lớp.')],
    password: [required('Nhập mật khẩu.')],
    confirm: [required('Nhập lại mật khẩu.'), sameAs('password', 'Mật khẩu nhập lại chưa khớp.')],
    consent: [required('Bạn cần đồng ý với cam kết này.')],
  });
  const strength = scorePassword(checked.values.password ?? '', policy, commonPasswords);
  if (checked.ok && !strength.checks.every((check) => check.ok)) {
    const error = form.querySelector('#password-error');
    error.textContent = 'Mật khẩu chưa đạt đủ tiêu chí.';
    password.setAttribute('aria-invalid', 'true');
    password.focus();
    return;
  }
  if (!checked.ok) return;
  stateBox.innerHTML = '';
  submit.disabled = true;
  try {
    const email = checked.values.email.trim().toLowerCase();
    const duplicate = await api.list('users', { where: { email } });
    if (duplicate.length) {
      form.querySelector('#email-error').textContent = 'Email này đã được đăng ký.';
      form.elements.email.setAttribute('aria-invalid', 'true');
      form.elements.email.focus();
      submit.disabled = false;
      return;
    }
    const user = await api.create('users', { name: checked.values.name.trim(), email, role: 'student', className: checked.values.className, status: 'pending', ...(await hashPassword(checked.values.password)) });
    // Tài khoản đã lưu. Báo cho quản trị viên mà hỏng thì bỏ qua: báo lỗi ở đây, gửi lại sẽ bị chặn vì trùng email.
    await api.create('notifications', { userId: 1, title: 'Có tài khoản mới chờ duyệt', body: `${user.name} vừa đăng ký tài khoản sinh viên.`, link: 'pages/admin/admin-user-management.html', read: false }).catch(() => {});
    form.replaceWith(document.createRange().createContextualFragment(`<div class="register-done"><div class="callout tone-wait">${icon('clock')}<div><strong>Đã gửi đăng ký</strong><p>Tài khoản đang chờ quản trị viên duyệt. Bạn sẽ đăng nhập được sau khi được duyệt.</p></div></div><a class="btn btn-primary" href="login.html">Về đăng nhập</a></div>`));
  } catch (error) {
    showState(error.message || 'Không thể gửi đăng ký lúc này.');
    submit.disabled = false;
  }
}

form.addEventListener('submit', register);
loadOptions();
