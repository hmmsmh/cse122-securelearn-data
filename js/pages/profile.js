/* Hồ sơ của bạn · profile.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-12).

   Hai form tách rời: sửa họ tên và đổi mật khẩu. Email, vai trò, lớp chỉ để xem.

   GIỚI HẠN: đây là mô phỏng. Hệ thống thật so mật khẩu ở máy chủ, trình duyệt không bao giờ thấy mã băm. */
import { api, loadData } from '../api.js';
import { currentUser, hashPassword, ROLE_LABEL, startSession } from '../modules/auth.js';
import { meterHtml, scorePassword } from '../modules/password-strength.js';
import { renderState, toast } from '../modules/ui.js';
import { checkForm, maxLength, minLength, required, sameAs, setFieldError } from '../modules/validate.js';

const $ = (selector) => document.querySelector(selector);
const infoForm = $('#info-form');
const passwordForm = $('#password-form');

let user = null; // bản ghi đầy đủ trong bảng users. currentUser() chỉ có id, tên, email và vai trò
let policy = null; // chính sách mật khẩu đang dùng
let commonList = []; // danh sách mật khẩu phổ biến
let saving = false; // hai form cùng sửa một bản ghi, nên đang lưu form này thì khóa luôn nút của form kia

/* ---------- 1. Gửi form, dùng chung cho cả hai form ---------- */

/** Nút chỉ bật khi có thay đổi: thông tin khác bản đang lưu, hoặc đã gõ vào ít nhất một ô mật khẩu. */
function updateButtons() {
  const info = readInfo();
  const isInfoChanged = Object.keys(info).some((key) => info[key] !== (user[key] ?? '')); // chưa từng lưu thì coi như ô trống
  const hasPassword = [...new FormData(passwordForm).values()].some((value) => value !== '');
  infoForm.querySelector('[type="submit"]').disabled = saving || !isInfoChanged;
  passwordForm.querySelector('[type="submit"]').disabled = saving || !hasPassword;
}

/** Khóa nút trong lúc chờ. Lỗi thì báo và giữ nguyên chữ đã gõ. */
async function submitSafely(form, work) {
  const button = form.querySelector('[type="submit"]');
  const originalText = button.textContent;
  button.textContent = 'Đang lưu…';
  saving = true;
  updateButtons();
  try {
    await work();
  } catch (error) {
    toast(error.message, 'attack');
  }
  button.textContent = originalText;
  saving = false;
  updateButtons();
  keepFocus(form);
}

/** Nút bị khóa thì mất con trỏ. Nút bật lại thì trả con trỏ về nút, còn khóa thì đưa về khung của form. */
function keepFocus(form) {
  const button = form.querySelector('[type="submit"]');
  const { activeElement } = document;
  if (activeElement !== document.body && activeElement !== button) return;
  (button.disabled ? form : button).focus();
}

/* ---------- 2. Thông tin ---------- */
const INFO_RULES = {
  name: [required('Nhập họ và tên.'), minLength(2), maxLength(40)],
};

/** Những ô người dùng sửa được, đã cắt dấu cách thừa. Tên khóa trùng tên cột trong bảng users. */
function readInfo() {
  return {
    name: infoForm.elements.name.value.trim(),
  };
}

function showInfo() {
  $('#name').value = user.name;
  $('#email').value = user.email;
  $('#role').value = ROLE_LABEL[user.role];
  $('#class-name').value = user.className || 'Không có'; // giảng viên và quản trị viên không thuộc lớp nào
}

/** js/main.js chỉ vẽ đầu trang lúc mở trang, nên đổi tên xong thì sửa chữ ở đó. */
function showNameInTopbar() {
  const link = $('.topbar a[href$="profile.html"]');
  link.firstChild.textContent = user.name; // gán bằng textContent nên tên <i>An</i> hiện đúng nguyên chữ
}

async function saveInfo() {
  user = await api.update('users', user.id, readInfo()); // trả về bản ghi sau khi sửa
  startSession(user); // phiên đăng nhập cũng giữ tên, trang nào mở sau cũng thấy tên mới
  showInfo();
  showNameInTopbar();
  toast('Đã lưu thông tin.');
}

infoForm.addEventListener('input', ({ target }) => {
  setFieldError(infoForm, target.name, '');
  updateButtons();
});
infoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (checkForm(infoForm, INFO_RULES).ok) submitSafely(infoForm, saveInfo);
});

/* ---------- 3. Đổi mật khẩu ---------- */
const strengthOf = (password) => scorePassword(password, policy, commonList);

/** Nêu đúng những tiêu chí còn thiếu, ví dụ: Mật khẩu cần ít nhất 12 ký tự, có chữ số. */
function meetsPolicy(password) {
  const missing = strengthOf(password).checks.filter((check) => !check.ok).map((check) => check.label.toLowerCase());
  return missing.length ? `Mật khẩu cần ${missing.join(', ')}.` : '';
}

const PASSWORD_RULES = {
  current: [required('Nhập mật khẩu hiện tại.')],
  password: [
    required('Nhập mật khẩu mới.'),
    meetsPolicy,
    (password, all) => (password === all.current ? 'Mật khẩu mới phải khác mật khẩu hiện tại.' : ''),
  ],
  confirm: [required('Nhập lại mật khẩu mới.'), sameAs('password', 'Hai lần nhập chưa giống nhau.')],
};

function renderMeter() {
  $('#meter').innerHTML = meterHtml(strengthOf(passwordForm.elements.password.value));
}

/** Kho chỉ có mã băm, không có mật khẩu. Băm chữ vừa gõ với muối đã lưu, ra đúng mã băm đã lưu thì mật khẩu đúng. */
async function isCurrentPassword(password) {
  const saved = await api.get('users', user.id); // đọc lại, vì mật khẩu có thể vừa đổi ở tab khác
  const { passwordHash } = await hashPassword(password, saved.salt);
  return passwordHash === saved.passwordHash;
}

async function savePassword({ current, password }) {
  if (!(await isCurrentPassword(current))) {
    setFieldError(passwordForm, 'current', 'Mật khẩu hiện tại chưa đúng.');
    passwordForm.elements.current.focus();
    return;
  }
  await api.update('users', user.id, await hashPassword(password)); // không truyền muối thì hashPassword tạo muối mới
  passwordForm.reset();
  renderMeter();
  toast('Đã đổi mật khẩu. Lần sau bạn đăng nhập bằng mật khẩu mới.');
}

passwordForm.addEventListener('input', ({ target }) => {
  setFieldError(passwordForm, target.name, '');
  updateButtons();
  if (target.name !== 'password') return;
  setFieldError(passwordForm, 'confirm', ''); // đổi ô trên thì câu “chưa giống nhau” ở ô dưới có thể không còn đúng
  renderMeter();
});
passwordForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const { ok, values } = checkForm(passwordForm, PASSWORD_RULES);
  if (ok) submitSafely(passwordForm, () => savePassword(values));
});

/* ---------- 4. Tải hồ sơ ---------- */
async function load() {
  renderState($('#page-state'), 'loading');
  try {
    const [row, policies, common] = await Promise.all([
      api.get('users', currentUser().id),
      api.list('passwordPolicies', { where: { status: 'active' } }),
      loadData('common-passwords'),
    ]);
    user = row;
    [policy] = policies;
    commonList = common;
  } catch (error) {
    renderState($('#page-state'), 'error', { text: error.message, onRetry: load });
    return;
  }
  if (!user || !policy) {
    renderState($('#page-state'), 'empty', {
      title: 'Không tìm thấy hồ sơ của bạn',
      text: 'Dữ liệu có thể vừa được đưa về ban đầu. Đăng xuất rồi đăng nhập lại.',
    });
    return;
  }
  $('#page-state').innerHTML = '';
  $('#profile').hidden = false;
  showInfo();
  renderMeter();
}

if (currentUser()) load(); // chưa đăng nhập thì js/main.js đang chuyển sang trang đăng nhập
