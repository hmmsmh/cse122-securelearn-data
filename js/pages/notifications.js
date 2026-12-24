/* Thông báo · notifications.html
   Người phụ trách: SV2 – Vũ Gia Huy (TASK-05). */
import { api } from '../api.js';
import { currentUser } from '../modules/auth.js';
import { escapeHtml, formatDate, renderState } from '../modules/ui.js';

const filters = document.querySelector('#filters');
const list = document.querySelector('#notification-list');
const user = currentUser();

let notifications = []; // mọi thông báo của người đang đăng nhập, mới nhất đứng đầu
let filter = 'all'; // 'all' hoặc 'unread'

const getUnread = () => notifications.filter((item) => !item.read);

/* ---------- 1. Vẽ ---------- */
function itemHtml(item) {
  const dot = item.read
    ? '<span class="noti-dot"></span>'
    : '<span class="noti-dot is-unread"><span class="visually-hidden">Chưa đọc</span></span>';
  return `
    <li class="noti">
      ${dot}
      <div>
        <strong>${escapeHtml(item.title)}</strong>
        <p>${escapeHtml(item.body)}</p>
        <p class="small muted">${formatDate(item.createdAt)}</p>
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

function render() {
  renderFilters();
  renderList();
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

/* ---------- 3. Bắt sự kiện ---------- */
filters.addEventListener('click', (event) => {
  const chip = event.target.closest('[data-filter]');
  if (!chip) return;
  filter = chip.dataset.filter;
  render();
});

if (user) load(); // chưa đăng nhập thì js/main.js đang chuyển sang trang đăng nhập
