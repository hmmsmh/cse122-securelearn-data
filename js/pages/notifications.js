/* Thông báo · notifications.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-05). */
import { api } from '../api.js';
import { currentUser } from '../modules/auth.js';
import { escapeHtml, formatDate, renderState, toast, url } from '../modules/ui.js';

const filters = document.querySelector('#filters');
const list = document.querySelector('#notification-list');
const readAllButton = document.querySelector('#read-all');
const user = currentUser();

let notifications = []; // mọi thông báo của người đang đăng nhập, mới nhất đứng đầu
let filter = 'all'; // 'all' hoặc 'unread'

const getUnread = () => notifications.filter((item) => !item.read);

/* ---------- 1. Vẽ ---------- */
function itemHtml(item) {
  const dot = item.read
    ? '<span class="noti-dot"></span>'
    : '<span class="noti-dot is-unread"><span class="visually-hidden">Chưa đọc</span></span>';
  const unreadButton = item.read
    ? `<button class="btn btn-sm" type="button" data-unread="${item.id}" aria-label="Đánh dấu chưa đọc: ${escapeHtml(item.title)}">Chưa đọc</button>`
    : '';
  return `
    <li class="noti">
      ${dot}
      <div>
        <strong>${escapeHtml(item.title)}</strong>
        <p>${escapeHtml(item.body)}</p>
        <p class="small muted">${formatDate(item.createdAt)}</p>
      </div>
      <div class="cluster">
        ${unreadButton}
        <button class="btn btn-sm" type="button" data-open="${item.id}" aria-label="Mở: ${escapeHtml(item.title)}">Mở</button>
      </div>
    </li>`;
}

function renderFilters() {
  filters.hidden = notifications.length === 0;
  filters.querySelector('[data-count="all"]').textContent = notifications.length;
  filters.querySelector('[data-count="unread"]').textContent = getUnread().length;
  filters.querySelectorAll('[data-filter]').forEach((chip) => {
    chip.setAttribute('aria-pressed', String(chip.dataset.filter === filter));
  });
}

function renderList() {
  const shown = filter === 'unread' ? getUnread() : notifications;
  if (shown.length) {
    list.innerHTML = `<ul>${shown.map(itemHtml).join('')}</ul>`;
  } else if (notifications.length) {
    renderState(list, 'empty', { title: 'Bạn đã đọc hết', text: 'Bấm “Tất cả” để xem lại thông báo cũ.' });
  } else {
    renderState(list, 'empty', { title: 'Chưa có thông báo nào', text: 'Khi có kết quả chấm bài hoặc việc cần làm, tin sẽ hiện ở đây.' });
  }
}

/** Số trên chuông do js/main.js vẽ lúc mở trang. Đọc xong thì sửa lại cho khớp, khỏi phải tải lại trang. */
function renderBell() {
  const number = document.querySelector('.bell-count');
  if (!number) return;
  const count = getUnread().length;
  number.textContent = count;
  number.hidden = count === 0;
  document.querySelector('[data-bell]').setAttribute('aria-label', count ? `Thông báo, ${count} chưa đọc` : 'Thông báo');
}

function render() {
  renderFilters();
  renderList();
  renderBell();
  readAllButton.disabled = getUnread().length === 0;
}

/* ---------- 2. Lấy dữ liệu ---------- */
async function load() {
  renderState(list, 'loading');
  try {
    notifications = await api.list('notifications', { where: { userId: user.id }, sort: '-createdAt' });
    render();
  } catch (error) {
    renderState(list, 'error', { text: error.message, onRetry: load });
  }
}

/* ---------- 3. Đánh dấu đã đọc / chưa đọc ---------- */
async function markRead(items) {
  await Promise.all(items.map((item) => api.update('notifications', item.id, { read: true })));
  items.forEach((item) => (item.read = true));
  render();
}

async function markUnread(item) {
  try {
    await api.update('notifications', item.id, { read: false });
    item.read = false;
    render();
    toast('Đã đánh dấu thông báo là chưa đọc.');
  } catch (error) {
    toast(error.message, 'attack');
  }
}

/** Chỉ mở trang nằm trong SecureLearn. "https://trang-la.example" hay "//trang-la.example" đều bị từ chối (chống open redirect). */
const isInsideProject = (link) => new URL(link, url('')).href.startsWith(url(''));

async function openNotification(button) {
  const item = notifications.find((row) => row.id === Number(button.dataset.open));
  button.disabled = true; // chờ ghi xong mới bấm tiếp được
  try {
    if (!isInsideProject(item.link)) throw new Error('Liên kết này dẫn ra ngoài SecureLearn nên không mở.');
    if (!item.read) await markRead([item]);
    location.href = url(item.link);
  } catch (error) {
    toast(error.message, 'attack');
  }
  button.disabled = false;
}

async function readAll() {
  const unread = getUnread();
  readAllButton.disabled = true;
  try {
    await markRead(unread);
    toast(`Đã đánh dấu ${unread.length} thông báo là đã đọc.`);
  } catch (error) {
    readAllButton.disabled = false;
    toast(error.message, 'attack');
  }
}

/* ---------- 4. Bắt sự kiện ---------- */
filters.addEventListener('click', (event) => {
  const chip = event.target.closest('[data-filter]');
  if (!chip) return;
  filter = chip.dataset.filter;
  render();
});

list.addEventListener('click', async (event) => {
  const openButton = event.target.closest('[data-open]');
  if (openButton) {
    openNotification(openButton);
    return;
  }
  const unreadButton = event.target.closest('[data-unread]');
  if (!unreadButton) return;
  const item = notifications.find((row) => row.id === Number(unreadButton.dataset.unread));
  if (!item) return;
  unreadButton.disabled = true;
  await markUnread(item);
  unreadButton.disabled = false;
});

readAllButton.addEventListener('click', readAll);

if (user) load(); // chưa đăng nhập thì js/main.js đang chuyển sang trang đăng nhập
