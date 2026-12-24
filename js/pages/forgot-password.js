/* Đặt lại mật khẩu · forgot-password.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-12).

   Ba bước nằm trong một trang: nhập email, nhập mã, đặt mật khẩu mới. showStep() hiện từng bước.

   GIỚI HẠN: đây là mô phỏng. Hệ thống thật tạo mã, giữ mã và so mã ở máy chủ, trình duyệt không bao giờ biết mã đúng. */
import { api, loadData } from '../api.js';
import { hashPassword } from '../modules/auth.js';
import { checksHtml, meterHtml, scorePassword } from '../modules/password-strength.js';
import { toast } from '../modules/ui.js';
import { checkForm, isEmail, required, sameAs, setFieldError } from '../modules/validate.js';

const $ = (selector) => document.querySelector(selector);
const emailForm = $('#email-form');
const codeForm = $('#code-form');
const passwordForm = $('#password-form');

let account = null; // tài khoản tìm theo email, null nếu email không có trong hệ thống
let policy = null; // chính sách mật khẩu đang dùng
let commonList = []; // danh sách mật khẩu phổ biến
let code = ''; // mã đang có hiệu lực, chỉ nằm trong bộ nhớ của trang này

/* ---------- 1. Chuyển bước và gửi form, dùng chung cho cả ba bước ---------- */

/** Bước 1 Email, 2 Mã xác nhận, 3 Mật khẩu mới, 4 Hoàn thành. */
function showStep(step) {
  document.querySelectorAll('[data-step]').forEach((panel) => { panel.hidden = Number(panel.dataset.step) !== step; });
  document.querySelectorAll('#stepper li').forEach((item, index) => {
    const number = index + 1;
    item.classList.toggle('is-done', number < step);
    if (number === step) item.setAttribute('aria-current', 'step');
    else item.removeAttribute('aria-current');
  });
  $('#back-link').hidden = step === 4; // màn hình cuối đã có nút Đăng nhập
  const panel = $(`[data-step="${step}"]`);
  (panel.querySelector('input') ?? panel).focus();
}

/** Khóa nút gửi trong lúc chờ. Lỗi thì báo và giữ nguyên chữ đã gõ. */
async function submitSafely(form, work) {
  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  try {
    await work();
  } catch (error) {
    toast(error.message, 'attack');
  }
  button.disabled = false;
  if (document.activeElement === document.body) button.focus(); // nút bị khóa thì mất con trỏ, trả con trỏ về nút
}

/* ---------- 2. Bước 1: email ---------- */
const EMAIL_RULES = { email: [required('Nhập email.'), isEmail()] };

/** Tìm tài khoản và gửi mã. Email lạ vẫn sang bước 2 như thường, để người dò không biết email nào có thật. */
async function startReset(typedEmail) {
  const email = typedEmail.trim().toLowerCase();
  const [users, policies, commonPasswords] = await Promise.all([
    api.list('users', { where: { email } }),
    api.list('passwordPolicies', { where: { status: 'active' } }),
    loadData('common-passwords'),
  ]);
  account = users[0] ?? null;
  policy = policies[0];
  commonList = commonPasswords;
  $('#sent-to').textContent = email;
  sendCode();
  showStep(2);
}

emailForm.addEventListener('input', () => setFieldError(emailForm, 'email', ''));
emailForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const { ok, values } = checkForm(emailForm, EMAIL_RULES);
  if (ok) submitSafely(emailForm, () => startReset(values.email));
});

/* ---------- 3. Bước 2: mã xác nhận ---------- */
const CODE_RULES = { code: [(value) => (/^\d{6}$/.test(value) ? '' : 'Mã gồm đúng 6 chữ số.')] };
const codeInput = codeForm.elements.code;

/** Mã 6 số ngẫu nhiên. Math.random() đoán trước được, crypto.getRandomValues() thì không. */
function createCode() {
  const [number] = crypto.getRandomValues(new Uint32Array(1));
  return String(number % 1_000_000).padStart(6, '0'); // padStart: 4821 thành 004821
}

function sendCode() {
  code = createCode();
  codeInput.value = '';
  setFieldError(codeForm, 'code', '');
  renderDemo();
}

/** Khối vàng thay cho hộp thư. Chỉ bản demo mới có. */
function renderDemo() {
  $('#demo-title').textContent = account ? `Bản demo: mã của bạn là ${code}` : 'Bản demo: email này không có tài khoản';
  $('#demo-text').textContent = account
    ? 'Hệ thống thật chỉ gửi mã qua email, không hiện lên màn hình.'
    : 'Vì vậy không có mã nào được gửi. Hệ thống thật không nói ra điều này.';
}

codeInput.addEventListener('input', () => {
  const digits = codeInput.value.replace(/\D/g, '').slice(0, 6); // chép “482 196” vẫn nhận
  if (digits !== codeInput.value) codeInput.value = digits;
  setFieldError(codeForm, 'code', '');
});

codeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!checkForm(codeForm, CODE_RULES).ok) return;
  if (account && codeInput.value === code) {
    code = ''; // mỗi mã chỉ dùng một lần
    renderStrength();
    showStep(3);
    return;
  }
  setFieldError(codeForm, 'code', 'Mã chưa đúng.');
  codeInput.focus();
  codeInput.select(); // bôi đen để gõ đè luôn
});

/* ---------- 4. Bước 3: mật khẩu mới ---------- */
const strengthOf = (password) => scorePassword(password, policy, commonList);
const meetsPolicy = (password) => (strengthOf(password).checks.every((check) => check.ok) ? '' : 'Mật khẩu chưa đạt đủ tiêu chí bên dưới.');
const PASSWORD_RULES = {
  password: [required('Nhập mật khẩu mới.'), meetsPolicy],
  confirm: [required('Nhập lại mật khẩu mới.'), sameAs('password', 'Hai lần nhập chưa giống nhau.')],
};

function renderStrength() {
  const result = strengthOf(passwordForm.elements.password.value);
  $('#meter').innerHTML = meterHtml(result);
  $('#checks').innerHTML = checksHtml(result.checks);
}

/** Băm mật khẩu mới với muối cũ. Ra đúng mã băm cũ thì đó là mật khẩu cũ. */
async function isOldPassword(password) {
  const { passwordHash } = await hashPassword(password, account.salt);
  return passwordHash === account.passwordHash;
}

async function savePassword({ password }) {
  if (await isOldPassword(password)) {
    setFieldError(passwordForm, 'password', 'Mật khẩu mới phải khác mật khẩu cũ.');
    passwordForm.elements.password.focus();
    return;
  }
  await api.update('users', account.id, await hashPassword(password)); // không truyền muối thì hashPassword tạo muối mới
  passwordForm.reset();
  showStep(4);
}

passwordForm.addEventListener('input', ({ target }) => {
  setFieldError(passwordForm, target.name, '');
  if (target.name !== 'password') return;
  setFieldError(passwordForm, 'confirm', ''); // đổi ô trên thì câu “chưa giống nhau” ở ô dưới có thể không còn đúng
  renderStrength();
});
passwordForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const { ok, values } = checkForm(passwordForm, PASSWORD_RULES);
  if (ok) submitSafely(passwordForm, () => savePassword(values));
});
