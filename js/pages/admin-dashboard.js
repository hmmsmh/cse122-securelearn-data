/* Tổng quan hệ thống · pages/admin/admin-dashboard.html
   Người phụ trách: SV3 – Đinh Hải Anh (TASK-13).

   Bốn phần, mỗi phần một hàm:
   1. Tải sáu danh sách bằng một Promise.all.
   2. Khối "Đang chờ bạn duyệt": tài khoản duyệt tại chỗ, góp ý mở sang màn 16.
   3. Hai biểu đồ thanh ngang, vẽ bằng renderBars.
   4. Bảng bốn tài khoản đăng ký gần nhất.

   Duyệt và từ chối gọi approveUser()/rejectUser() trong account-review.js để màn 14
   và màn 15 làm việc theo đúng một cách: đổi trạng thái rồi báo cho người đăng ký. */
import { api } from '../api.js';
import { ROLE_LABEL } from '../modules/auth.js';
import { approveUser, rejectUser } from '../modules/account-review.js';
import { renderBars } from '../modules/charts.js';
import { badge, escapeHtml, formatDate, icon, renderState, toast } from '../modules/ui.js';
import { checkForm, minLength, required, setFieldError } from '../modules/validate.js';

const pageState = document.querySelector('#page-state');
const dashboard = document.querySelector('#dashboard');
const queueBox = document.querySelector('#queue');
const queueCount = document.querySelector('#queue-count');
const usersChart = document.querySelector('#chart-users');
const contentChart = document.querySelector('#chart-content');
const newUsersBox = document.querySelector('#new-users');
const rejectDialog = document.querySelector('#reject-dialog');

/* Trạng thái tài khoản, theo thứ tự trong mockup. tone theo quy ước: xanh là an toàn, vàng là chờ. */
const USER_ROWS = [
  ['active', 'Đang hoạt động', 'defense'],
  ['pending', 'Đang chờ', 'wait'],
  ['disabled', 'Vô hiệu hóa', ''],
  ['rejected', 'Bị từ chối', 'attack'],
];
/* Nội dung chỉ có một trạng thái "đang mở" khác nhau, nên mỗi hàng tự ghi tên trạng thái đó. */
const CONTENT_ROWS = [
  ['attackScenarios', 'Mô phỏng', 'published'],
  ['awarenessQuestions', 'Câu hỏi nhận thức', 'published'],
  ['lessons', 'Bài giảng', 'published'],
  ['cryptoLabs', 'Phòng thí nghiệm', 'published'],
];

let pendingUsers = []; // tài khoản đang chờ, để nút trong khối tìm lại theo id
let pendingFeedbacks = [];
let loadTicket = 0; // lần tải mới nhất; kết quả của lần cũ về sau thì bỏ, không vẽ đè
let rejectTicket = 0; // lần mở hộp thoại từ chối gần nhất; lượt gửi cũ không được đóng hộp thoại mới

/* ---------- 1. Tải ---------- */

async function load() {
  const ticket = ++loadTicket;
  renderState(pageState, 'loading');
  dashboard.hidden = true;
  try {
    // Sáu danh sách độc lập nên gọi cùng lúc, không chờ nhau.
    const [users, feedbacks, scenarios, questions, lessons, labs] = await Promise.all([
      api.list('users', { sort: '-createdAt' }),
      api.list('topicFeedbacks', { where: { status: 'pending' }, sort: '-createdAt' }),
      api.list('attackScenarios', {}),
      api.list('awarenessQuestions', {}),
      api.list('lessons', {}),
      api.list('cryptoLabs', {}),
    ]);
    if (ticket !== loadTicket) return; // đã có lần tải mới hơn, kết quả này cũ
    pageState.innerHTML = '';
    dashboard.hidden = false;
    pendingUsers = users.filter((user) => user.status === 'pending');
    pendingFeedbacks = feedbacks;
    renderQueue();
    renderUsersChart(users);
    renderContentChart({ attackScenarios: scenarios, awarenessQuestions: questions, lessons, cryptoLabs: labs });
    renderNewUsers(users);
  } catch (error) {
    if (ticket !== loadTicket) return;
    dashboard.hidden = true;
    renderState(pageState, 'error', { text: error.message, onRetry: load });
  }
}

/* ---------- 2. Khối việc chờ duyệt ---------- */

const countLabel = (count) => `${count} việc`;

function pendingUserItem(user) {
  return `
    <li class="queue-item" data-user="${user.id}">
      ${icon('user-plus')}
      <div class="queue-text">
        <strong>${escapeHtml(user.name)} đăng ký tài khoản ${escapeHtml(ROLE_LABEL[user.role] ?? user.role)}</strong>
        <span class="small muted">${escapeHtml(user.email)}${user.className ? `, lớp ${escapeHtml(user.className)}` : ''}</span>
      </div>
      <div class="queue-actions">
        <button class="btn btn-sm btn-danger" type="button" data-action="reject" data-id="${user.id}">Từ chối</button>
        <button class="btn btn-sm btn-safe" type="button" data-action="approve" data-id="${user.id}">Duyệt</button>
      </div>
    </li>`;
}

function pendingFeedbackItem(feedback) {
  return `
    <li class="queue-item">
      ${icon('message-square')}
      <div class="queue-text">
        <strong>Góp ý: ${escapeHtml(feedback.topic)}</strong>
        <span class="small muted">${escapeHtml(feedback.name || 'Khách')}, ${escapeHtml(formatDate(feedback.createdAt))}</span>
      </div>
      <div class="queue-actions">
        <a class="btn btn-sm" href="${feedbackLink()}">Xem góp ý</a>
      </div>
    </li>`;
}

/** Màn 16 mở sẵn tab góp ý để duyệt tiếp ở đó. */
const feedbackLink = () => 'admin-scenario-config.html?tab=feedback';

function renderQueue() {
  const items = [
    ...pendingUsers.map(pendingUserItem),
    ...pendingFeedbacks.map(pendingFeedbackItem),
  ];
  queueCount.textContent = countLabel(items.length);
  if (!items.length) {
    renderState(queueBox, 'empty', { title: 'Không còn việc nào chờ duyệt', text: 'Khi có đăng ký hay góp ý mới, chúng hiện ở đây.' });
    return;
  }
  queueBox.innerHTML = `<ul class="list queue-list">${items.join('')}</ul>`;
}

/* Duyệt tại chỗ: khóa cả cặp Duyệt/Từ chối của dòng để bấm hai lần không ghi hai lần, xong thì
   tải lại để dòng biến mất, số việc đổi và biểu đồ vẽ lại theo dữ liệu mới. */
function lockQueueItem(id) {
  const item = queueBox.querySelector(`li[data-user="${id}"]`);
  const buttons = item ? [...item.querySelectorAll('button')] : [];
  const wasDisabled = buttons.map((button) => button.disabled);
  for (const button of buttons) button.disabled = true;
  return () => buttons.forEach((button, i) => {
    button.disabled = wasDisabled[i];
  });
}

/** Đọc lại dòng trong kho trước khi ghi: người khác vừa quyết định thì không ghi đè quyết định đó. */
async function stillPendingUser(id) {
  const fresh = await api.get('users', id);
  return fresh?.status === 'pending';
}

async function approve(button, user) {
  const unlock = lockQueueItem(user.id);
  try {
    if (!(await stillPendingUser(user.id))) {
      toast(`Tài khoản ${user.name} vừa được xử lý ở nơi khác.`, 'wait');
      await load(); // vẽ lại theo dữ liệu thật, không báo đã duyệt
      return;
    }
    await approveUser(user);
    toast(`Đã duyệt ${user.name}.`);
    await load();
  } catch (error) {
    unlock();
    toast(error.message, 'attack');
  }
}

/* ---------- 3. Từ chối: hỏi lý do, giống màn 15 ---------- */

function openRejectDialog(user) {
  rejectTicket += 1;
  const ticket = rejectTicket; // lượt mở này; lượt gửi cũ về sau không được đóng hộp thoại mới
  rejectDialog.innerHTML = `
    <form novalidate>
      <h2 id="reject-title">Từ chối ${escapeHtml(user.name)}?</h2>
      <p>Người đăng ký không đăng nhập được và thấy lý do bên dưới. Bạn khôi phục lại lúc nào cũng được.</p>
      <div class="field">
        <label class="required" for="reject-reason">Lý do từ chối</label>
        <textarea class="input" id="reject-reason" name="reason" aria-describedby="reason-hint reason-error"></textarea>
        <p class="hint" id="reason-hint">Tối thiểu 10 ký tự. Người đăng ký thấy đúng câu này khi đăng nhập.</p>
        <p class="field-error" id="reason-error"></p>
      </div>
      <div class="dialog-actions">
        <button class="btn" type="button" data-close>Hủy</button>
        <button class="btn btn-danger" type="submit">Từ chối đăng ký</button>
      </div>
    </form>`;

  const form = rejectDialog.querySelector('form');
  rejectDialog.querySelector('[data-close]').addEventListener('click', () => rejectDialog.close());
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const { ok, values } = checkForm(form, { reason: [required('Nhập lý do từ chối.'), minLength(10)] });
    if (!ok) return;
    const submit = form.querySelector('[type=submit]');
    submit.disabled = true;
    try {
      await rejectUser(user, values.reason); // vẫn ghi đúng tài khoản người dùng đã xác nhận
      // Hộp thoại đã được mở lại cho người khác trong lúc chờ thì lượt gửi này là cũ:
      // không đóng hộp thoại mới, không báo, không tải lại đè lên lượt mới.
      if (ticket !== rejectTicket) return;
      rejectDialog.close();
      toast(`Đã từ chối ${user.name}.`);
      await load();
    } catch (error) {
      if (ticket !== rejectTicket) return;
      submit.disabled = false;
      setFieldError(form, 'reason', error.message);
    }
  });
  rejectDialog.showModal();
  form.elements.reason.focus();
}

/* ---------- 4. Biểu đồ ---------- */

/** Biểu đồ tài khoản: max là tổng số tài khoản, nên bốn thanh cùng một thang. */
function renderUsersChart(users) {
  const rows = USER_ROWS.map(([status, label, tone]) => ({
    label,
    value: users.filter((user) => user.status === status).length,
    tone,
  }));
  renderBars(usersChart, rows, { caption: `${users.length} tài khoản`, max: users.length });
}

/** Biểu đồ nội dung: mỗi hàng có mẫu số riêng là tổng số mục của loại đó. */
function renderContentChart(lists) {
  const rows = CONTENT_ROWS.map(([entity, label, openStatus]) => {
    const all = lists[entity] ?? [];
    return {
      label,
      value: all.filter((item) => item.status === openStatus).length,
      total: all.length,
      tone: 'defense',
    };
  });
  renderBars(contentChart, rows, { caption: 'Số mục mở trên tổng số' });
}

/* ---------- 5. Bảng tài khoản mới ---------- */

function newUserRow(user) {
  return `
    <tr data-user="${user.id}">
      <th scope="row" data-label="Họ tên"><strong>${escapeHtml(user.name)}</strong></th>
      <td data-label="Vai trò">${escapeHtml(ROLE_LABEL[user.role] ?? user.role)}</td>
      <td data-label="Trạng thái">${badge(user.status)}</td>
      <td data-label="Đăng ký lúc">${escapeHtml(formatDate(user.createdAt))}</td>
    </tr>`;
}

function renderNewUsers(users) {
  // Danh sách đã sắp mới nhất trước ở bước tải; cắt bốn dòng đầu là bốn tài khoản gần nhất.
  const latest = users.slice(0, 4);
  if (!latest.length) {
    renderState(newUsersBox, 'empty', { title: 'Chưa có tài khoản nào' });
    return;
  }
  newUsersBox.innerHTML = `
    <div class="table-wrap">
      <table class="table">
        <caption class="visually-hidden">Bốn tài khoản đăng ký gần nhất</caption>
        <thead>
          <tr>
            <th scope="col">Họ tên</th>
            <th scope="col">Vai trò</th>
            <th scope="col">Trạng thái</th>
            <th scope="col">Đăng ký lúc</th>
          </tr>
        </thead>
        <tbody>${latest.map(newUserRow).join('')}</tbody>
      </table>
    </div>`;
}

/* ---------- 6. Bắt sự kiện ---------- */

queueBox.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const user = pendingUsers.find((row) => row.id === Number(button.dataset.id));
  if (!user) return;
  if (button.dataset.action === 'approve') approve(button, user);
  else openRejectDialog(user);
});

load();
