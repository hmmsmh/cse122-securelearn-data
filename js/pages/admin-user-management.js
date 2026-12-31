/* Quản lý người dùng · pages/admin/admin-user-management.html
   Người phụ trách: SV3 – Đinh Hải Anh (TASK-13).

   Bốn việc, mỗi việc một khối:
   1. Tải và vẽ danh sách theo bộ lọc (tìm, vai trò, trạng thái, sắp xếp).
   2. Duyệt, từ chối, vô hiệu hóa, khôi phục một dòng.
   3. Thêm và sửa tài khoản trong hộp thoại.
   4. Dòng đếm và các trạng thái tải, rỗng, lỗi.

   Duyệt và từ chối gọi thẳng approveUser()/rejectUser() để màn 14 dùng lại đúng một cách. */
import { api } from '../api.js';
import { currentUser, hashPassword, ROLE_LABEL } from '../modules/auth.js';
import { approveUser, rejectUser } from '../modules/account-review.js';
import { badge, confirmBox, escapeHtml, icon, renderState, toast } from '../modules/ui.js';
import { checkForm, isEmail, required, setFieldError } from '../modules/validate.js';

const me = currentUser();
const tableBox = document.querySelector('#user-table');
const countLine = document.querySelector('#user-count');
const searchInput = document.querySelector('#filter-search');
const roleSelect = document.querySelector('#filter-role');
const statusSelect = document.querySelector('#filter-status');
const sortSelect = document.querySelector('#filter-sort');
const addButton = document.querySelector('#add-user');

const STATUSES = ['pending', 'active', 'rejected', 'disabled'];
/* Đổi vai trò thì người đó mất quyền của vai trò cũ. Câu này nói rõ mất cái gì. */
const LOST_RIGHTS = {
  student: 'không còn xem bài giảng, nộp bài và xem điểm của mình',
  teacher: 'không còn soạn bài, giao bài và chấm điểm',
  admin: 'không còn quản trị tài khoản và cấu hình hệ thống',
};

const state = { search: '', role: '', status: '', sort: '-createdAt' };
let rows = []; // các dòng đang hiện, để tìm lại theo id khi bấm nút
let total = { all: 0, pending: 0 }; // đếm trên toàn bộ tài khoản, không theo bộ lọc

/* ---------- 1. Tải và vẽ ---------- */

function actionsHtml(user) {
  const button = (action, label, className = 'btn btn-sm') =>
    `<button class="${className}" type="button" data-action="${action}" data-id="${user.id}">${label}</button>`;
  if (user.status === 'pending') return button('approve', 'Duyệt', 'btn btn-sm btn-safe') + button('reject', 'Từ chối', 'btn btn-sm btn-danger');
  if (user.status === 'active') return button('edit', 'Sửa') + button('disable', 'Vô hiệu hóa');
  return button('restore', 'Khôi phục');
}

function rowHtml(user) {
  const mine = user.id === me?.id;
  const name = `
    <div class="user-name">
      <strong>${escapeHtml(user.name)}</strong>
      <span class="small muted">${escapeHtml(user.email)}</span>
    </div>`;
  // Dòng của chính mình không có nút, để quản trị viên không tự khóa hay tự đổi quyền mình.
  const actions = mine ? '<p class="small muted">Tài khoản của bạn</p>' : actionsHtml(user);
  return `
    <tr data-user="${user.id}">
      <th scope="row" data-label="Họ tên">${name}</th>
      <td data-label="Vai trò">${escapeHtml(ROLE_LABEL[user.role] ?? user.role)}</td>
      <td data-label="Lớp">${escapeHtml(user.className || '–')}</td>
      <td data-label="Trạng thái">${badge(user.status)}</td>
      <td data-label="Thao tác"><div class="actions">${actions}</div></td>
    </tr>`;
}

function renderTable() {
  if (!rows.length) {
    const filtering = Boolean(state.search || state.role || state.status);
    renderState(
      tableBox,
      'empty',
      filtering
        ? { title: 'Không có tài khoản nào khớp', text: 'Thử từ khóa khác, hoặc xóa bộ lọc để xem tất cả.' }
        : { title: 'Chưa có tài khoản nào', text: 'Bấm “Thêm tài khoản” để tạo tài khoản đầu tiên.' },
    );
    if (filtering) {
      const clear = document.createElement('button');
      clear.className = 'btn';
      clear.type = 'button';
      clear.textContent = 'Xóa bộ lọc';
      clear.addEventListener('click', clearFilters);
      tableBox.querySelector('.state').append(clear);
    }
    return;
  }
  tableBox.innerHTML = `
    <div class="table-wrap">
      <table class="table">
        <caption class="visually-hidden">Danh sách tài khoản theo bộ lọc đang chọn</caption>
        <thead>
          <tr>
            <th scope="col">Họ tên</th>
            <th scope="col">Vai trò</th>
            <th scope="col">Lớp</th>
            <th scope="col">Trạng thái</th>
            <th scope="col">Thao tác</th>
          </tr>
        </thead>
        <tbody>${rows.map(rowHtml).join('')}</tbody>
      </table>
    </div>`;
}

function renderCount() {
  countLine.textContent = `${total.all} tài khoản, ${total.pending} đang chờ duyệt`;
}

let loadTicket = 0; // lần tải mới nhất; kết quả của lần cũ về sau thì bỏ, không vẽ đè

async function load() {
  const ticket = ++loadTicket;
  renderState(tableBox, 'loading');
  countLine.textContent = '';
  try {
    // Hai lần gọi: một lần lấy toàn bộ để đếm, một lần lấy đúng phần đang xem.
    const [all, shown] = await Promise.all([
      api.list('users', { sort: 'id' }),
      api.list('users', {
        where: { role: state.role, status: state.status },
        search: state.search,
        searchIn: ['name', 'email'],
        sort: state.sort,
      }),
    ]);
    if (ticket !== loadTicket) return; // đã có lần tải mới hơn, kết quả này cũ
    total = { all: all.length, pending: all.filter((user) => user.status === 'pending').length };
    rows = shown;
    renderCount();
    renderTable();
  } catch (error) {
    if (ticket !== loadTicket) return;
    countLine.textContent = '';
    renderState(tableBox, 'error', { text: error.message, onRetry: load });
  }
}

function clearFilters() {
  state.search = '';
  state.role = '';
  state.status = '';
  searchInput.value = '';
  roleSelect.value = '';
  statusSelect.value = '';
  load();
}

/* ---------- 2. Duyệt, từ chối, vô hiệu hóa, khôi phục ---------- */

/** Chạy một thao tác ghi dữ liệu: khóa nút để bấm hai lần không ghi hai lần, xong thì báo và vẽ lại.
    Khóa cả cặp nút thao tác của dòng, không chỉ nút vừa bấm: bấm nút đối nghịch trong lúc chờ
    (Duyệt rồi Từ chối) sẽ ghi hai lệnh chồng nhau trên cùng một tài khoản. */
async function act(button, task, message) {
  const cell = button.closest('.actions');
  const buttons = cell ? [...cell.querySelectorAll('button')] : [button];
  const wasDisabled = buttons.map((item) => item.disabled);
  for (const item of buttons) item.disabled = true;
  try {
    await task();
    toast(message);
    await load(); // vẽ lại bảng nên nút cũ không còn dùng
  } catch (error) {
    buttons.forEach((item, i) => {
      item.disabled = wasDisabled[i];
    });
    toast(error.message, 'attack');
  }
}

function handleRowAction(button) {
  const user = rows.find((row) => row.id === Number(button.dataset.id));
  if (!user) return undefined;
  switch (button.dataset.action) {
    case 'approve':
      return act(button, () => approveUser(user), `Đã duyệt ${user.name}.`);
    case 'reject':
      return openRejectDialog(user);
    case 'disable':
      return disableUser(button, user);
    case 'restore':
      return act(button, () => api.setStatus('users', user.id, 'active'), `Đã khôi phục ${user.name}.`);
    case 'edit':
      return openUserDialog(user);
    default:
      return undefined;
  }
}

async function disableUser(button, user) {
  // Tự khóa mình là tự cắt đường vào của quản trị viên đang làm việc.
  if (user.id === me?.id) {
    toast('Bạn không thể tự vô hiệu hóa tài khoản của mình.', 'attack');
    return;
  }
  const yes = await confirmBox({
    title: `Vô hiệu hóa ${user.name}?`,
    text: `${user.name} sẽ không đăng nhập được nữa. Bài nộp và điểm cũ vẫn giữ nguyên, khôi phục lại lúc nào cũng được.`,
    confirmLabel: 'Vô hiệu hóa',
    danger: true,
  });
  if (yes) await act(button, () => api.setStatus('users', user.id, 'disabled'), `Đã vô hiệu hóa ${user.name}.`);
}

/* ---------- 3. Hộp thoại ---------- */

let dialogCount = 0; // mỗi hộp thoại một tiền tố id riêng, mở liền hai cái không trùng id

function openDialog({ title, text, body, submitLabel, submitClass = 'btn btn-primary' }) {
  dialogCount += 1;
  const prefix = `dlg${dialogCount}-`;
  const dialog = document.createElement('dialog');
  dialog.className = 'dialog';
  dialog.setAttribute('aria-labelledby', `${prefix}title`);
  dialog.innerHTML = `
    <form novalidate>
      <h2 id="${prefix}title">${escapeHtml(title)}</h2>
      <p>${escapeHtml(text)}</p>
      ${body}
      <div class="dialog-actions">
        <button class="btn" type="button" data-close>Hủy</button>
        <button class="${submitClass}" type="submit">${escapeHtml(submitLabel)}</button>
      </div>
    </form>`;
  document.body.append(dialog);
  dialog.showModal();
  dialog.addEventListener('close', () => dialog.remove());
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  return { dialog, form: dialog.querySelector('form'), prefix };
}

/* Ô lỗi giữ id cố định theo tên ô ("email-error") vì checkForm/setFieldError tìm theo tên.
   Chỉ một hộp thoại mở tại một lúc, nên id không đụng nhau. */
const field = (id, label, inputHtml, { star = false, hint = '' } = {}) => `
  <div class="field">
    <label class="${star ? 'required' : ''}" for="${id}">${label}</label>
    ${inputHtml}
    ${hint ? `<p class="hint">${hint}</p>` : ''}
    <p class="field-error" id="${id.split('-').at(-1)}-error"></p>
  </div>`;

function openRejectDialog(user) {
  const body = field(
    'reject-reason',
    'Lý do từ chối',
    '<textarea class="input" id="reject-reason" name="reason" aria-describedby="reason-error"></textarea>',
    { star: true, hint: 'Tối thiểu 10 ký tự. Người đăng ký thấy đúng câu này khi đăng nhập.' },
  );
  const { form, dialog } = openDialog({
    title: `Từ chối ${user.name}?`,
    text: 'Người đăng ký không đăng nhập được và thấy lý do bên dưới. Bạn khôi phục lại lúc nào cũng được.',
    body,
    submitLabel: 'Từ chối đăng ký',
    submitClass: 'btn btn-danger',
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const { ok, values } = checkForm(form, {
      reason: [required('Nhập lý do từ chối.'), (value) => (value.trim().length >= 10 ? '' : `Cần ít nhất 10 ký tự, hiện có ${value.trim().length}.`)],
    });
    if (!ok) return;
    const submit = form.querySelector('[type=submit]');
    submit.disabled = true;
    try {
      await rejectUser(user, values.reason);
      dialog.close();
      toast(`Đã từ chối ${user.name}.`);
      await load();
    } catch (error) {
      submit.disabled = false;
      setFieldError(form, 'reason', error.message);
    }
  });
  form.elements.reason.focus();
}

/** Mật khẩu tạm: 10 ký tự, bỏ các ký tự dễ nhìn nhầm như O/0, l/1. */
function tempPassword() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  const bytes = crypto.getRandomValues(new Uint8Array(10));
  return [...bytes].map((byte) => alphabet[byte % alphabet.length]).join('');
}

/** So email đã có ai dùng chưa, bỏ qua chính bản ghi đang sửa. */
async function emailTaken(email, exceptId) {
  const users = await api.list('users', {});
  const wanted = email.trim().toLowerCase();
  return users.some((user) => user.id !== exceptId && user.email.toLowerCase() === wanted);
}

/** Sinh viên bắt buộc có lớp, giảng viên và quản trị viên thì không. */
const needsClass = (value, all) => (all.role === 'student' && !String(value ?? '').trim() ? 'Sinh viên cần có lớp, ví dụ ATTT-01.' : '');

function userFields(prefix, user, self) {
  const roleOptions = Object.entries(ROLE_LABEL)
    .filter(([key]) => key !== 'visitor')
    .map(([key, label]) => `<option value="${key}"${key === (user?.role ?? 'student') ? ' selected' : ''}>${label}</option>`)
    .join('');
  return `
    <div class="form-2">
      ${field(
        `${prefix}name`,
        'Họ và tên',
        `<input class="input" id="${prefix}name" name="name" value="${escapeHtml(user?.name ?? '')}" autocomplete="off" aria-describedby="name-error">`,
        { star: true },
      )}
      ${field(
        `${prefix}email`,
        'Email',
        `<input class="input" type="email" id="${prefix}email" name="email" value="${escapeHtml(user?.email ?? '')}" autocomplete="off" aria-describedby="email-error">`,
        { star: true },
      )}
      ${field(
        `${prefix}role`,
        'Vai trò',
        `<select class="input" id="${prefix}role" name="role" aria-describedby="role-error"${self ? ' disabled' : ''}>${roleOptions}</select>`,
        { star: true, hint: self ? 'Không đổi được vai trò của chính mình.' : '' },
      )}
      ${field(
        `${prefix}className`,
        'Lớp',
        `<input class="input" id="${prefix}className" name="className" value="${escapeHtml(user?.className ?? '')}" placeholder="ATTT-01" aria-describedby="className-error">`,
        { hint: 'Sinh viên cần có lớp. Giảng viên và quản trị viên để trống.' },
      )}
    </div>`;
}

function openUserDialog(user) {
  const editing = Boolean(user);
  const self = editing && user.id === me?.id;
  const { form, dialog, prefix } = openDialog({
    title: editing ? `Sửa ${user.name}` : 'Thêm tài khoản',
    text: editing
      ? 'Đổi thông tin của tài khoản này. Đổi vai trò thì phải xác nhận lại.'
      : 'Tài khoản tạo ở đây dùng được ngay. Mật khẩu tạm hiện một lần sau khi tạo.',
    body: userFields(editing ? 'edit-' : 'new-', user, self),
    submitLabel: editing ? 'Lưu thay đổi' : 'Tạo tài khoản',
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    // Sửa chính mình thì ô vai trò bị khóa, nên không kiểm tra ô đó.
    const rules = {
      name: [required('Nhập họ và tên.')],
      email: [required('Nhập email.'), isEmail()],
      className: [needsClass],
    };
    if (!self) rules.role = [required('Chọn vai trò.')];
    const { ok, values } = checkForm(form, rules);
    if (!ok) return;
    const role = self ? user.role : values.role;

    const submit = form.querySelector('[type=submit]');
    submit.disabled = true;
    try {
      if (await emailTaken(values.email, user?.id)) {
        submit.disabled = false;
        setFieldError(form, 'email', 'Email này đã có tài khoản khác dùng. Chọn email khác.');
        form.elements.email.focus();
        return;
      }
      // Chặn ở handler nữa, phòng khi ô vai trò bị bật lại bằng công cụ của trình duyệt.
      if (self && role !== user.role) {
        submit.disabled = false;
        setFieldError(form, 'role', 'Bạn không thể tự đổi vai trò của mình.');
        return;
      }
      const changes = { name: values.name.trim(), email: values.email.trim().toLowerCase(), role, className: values.className.trim() };

      if (editing && role !== user.role) {
        submit.disabled = false;
        const yes = await confirmBox({
          title: `Đổi vai trò của ${user.name}?`,
          text: `Từ ${ROLE_LABEL[user.role]} sang ${ROLE_LABEL[role]}: người này ${LOST_RIGHTS[user.role]}. Quyền mới chỉ có sau khi lưu.`,
          confirmLabel: 'Đổi vai trò',
          danger: true,
        });
        if (!yes) return;
        submit.disabled = true;
      }

      if (editing) {
        await api.update('users', user.id, changes);
        dialog.close();
        toast(`Đã lưu thay đổi của ${changes.name}.`);
        await load();
        return;
      }
      const password = tempPassword();
      const created = await api.create('users', { ...changes, status: 'active', ...(await hashPassword(password)) });
      dialog.close();
      openPasswordDialog(created, password);
      toast(`Đã tạo tài khoản cho ${changes.name}.`);
      await load();
    } catch (error) {
      submit.disabled = false;
      toast(error.message, 'attack');
    }
  });
  form.elements.name.focus();
}

/** Mật khẩu tạm chỉ hiện đúng một lần, để quản trị viên chép đưa cho người dùng. */
function openPasswordDialog(user, password) {
  const body = `
    <p class="hint">Chép mật khẩu này đưa cho ${escapeHtml(user.name)}. Đóng hộp thoại là không xem lại được.</p>
    <p class="temp-password"><code>${escapeHtml(password)}</code></p>`;
  const { dialog, form } = openDialog({
    title: 'Đã tạo tài khoản',
    text: `Tài khoản ${user.email} đăng nhập được ngay.`,
    body,
    submitLabel: 'Đã chép xong',
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault(); // chỉ đóng hộp thoại, không gửi gì đi
    dialog.close();
  });
}

/* ---------- 4. Bắt sự kiện ---------- */

tableBox.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (button) handleRowAction(button);
});

addButton.innerHTML = `${icon('user-plus')}Thêm tài khoản`;
addButton.addEventListener('click', () => openUserDialog(null));

roleSelect.addEventListener('change', () => {
  state.role = roleSelect.value;
  load();
});
statusSelect.addEventListener('change', () => {
  state.status = statusSelect.value;
  load();
});
sortSelect.addEventListener('change', () => {
  state.sort = sortSelect.value;
  load();
});

let searchTimer = 0;
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer); // gõ liền mấy phím chỉ tải một lần
  searchTimer = setTimeout(() => {
    state.search = searchInput.value;
    load();
  }, 200);
});

// Bảng điều khiển dẫn tới đây bằng ?status=pending để mở sẵn việc chờ duyệt.
const wantedStatus = new URLSearchParams(location.search).get('status');
if (STATUSES.includes(wantedStatus)) {
  state.status = wantedStatus;
  statusSelect.value = wantedStatus;
}

if (me) load(); // chưa đăng nhập thì js/main.js đang chuyển sang trang đăng nhập
