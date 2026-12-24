/* Hồ sơ của bạn · profile.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-12).

   Người dùng sửa họ tên. Email, vai trò, lớp chỉ để xem. */
import { api } from '../api.js';
import { currentUser, ROLE_LABEL, startSession } from '../modules/auth.js';
import { renderState, toast } from '../modules/ui.js';
import { checkForm, maxLength, minLength, required, setFieldError } from '../modules/validate.js';

const $ = (selector) => document.querySelector(selector);
const infoForm = $('#info-form');

let user = null; // bản ghi đầy đủ trong bảng users. currentUser() chỉ có id, tên, email và vai trò
let saving = false;

/* ---------- 1. Gửi form ---------- */

/** Nút Lưu chỉ bật khi có thay đổi và không có lần lưu nào đang chạy. */
function updateButtons() {
  const newName = infoForm.elements.name.value.trim();
  infoForm.querySelector('[type="submit"]').disabled = saving || newName === user.name;
}

/** Khóa nút trong lúc chờ. Lỗi thì báo và giữ nguyên chữ đã gõ. */
async function submitSafely(form, work) {
  saving = true;
  updateButtons();
  try {
    await work();
  } catch (error) {
    toast(error.message, 'attack');
  }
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
const INFO_RULES = { name: [required('Nhập họ và tên.'), minLength(2), maxLength(40)] };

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

async function saveName({ name }) {
  user = await api.update('users', user.id, { name: name.trim() }); // trả về bản ghi sau khi sửa
  startSession(user); // phiên đăng nhập cũng giữ tên, trang nào mở sau cũng thấy tên mới
  showInfo();
  showNameInTopbar();
  toast('Đã lưu họ và tên mới.');
}

infoForm.addEventListener('input', () => {
  setFieldError(infoForm, 'name', '');
  updateButtons();
});
infoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const { ok, values } = checkForm(infoForm, INFO_RULES);
  if (ok) submitSafely(infoForm, () => saveName(values));
});

/* ---------- 3. Tải hồ sơ ---------- */
async function load() {
  renderState($('#page-state'), 'loading');
  try {
    user = await api.get('users', currentUser().id);
  } catch (error) {
    renderState($('#page-state'), 'error', { text: error.message, onRetry: load });
    return;
  }
  if (!user) {
    renderState($('#page-state'), 'empty', {
      title: 'Không tìm thấy hồ sơ của bạn',
      text: 'Dữ liệu có thể vừa được đưa về ban đầu. Đăng xuất rồi đăng nhập lại.',
    });
    return;
  }
  $('#page-state').innerHTML = '';
  $('#profile').hidden = false;
  showInfo();
}

if (currentUser()) load(); // chưa đăng nhập thì js/main.js đang chuyển sang trang đăng nhập
