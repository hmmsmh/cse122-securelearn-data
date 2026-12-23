/* ==========================================================================
   SecureLearn · Mảnh giao diện dùng chung
   Người phụ trách: SV3 – Đinh Hải Anh.
   ========================================================================== */
import { ROOT } from '../api.js';

/** Địa chỉ tính từ thư mục gốc. url('login.html') đúng ở mọi trang, dù nằm sâu mấy cấp. */
export const url = (path) => new URL(path, ROOT).href;

/**
 * Đổi ký tự đặc biệt để nội dung người dùng hiện ra như chữ, không chạy như mã.
 * BẮT BUỘC dùng cho mọi dữ liệu trước khi đưa vào innerHTML: trang dạy XSS thì không được dính XSS.
 */
export function escapeHtml(value) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value ?? '').replace(/[&<>"']/g, (char) => map[char]);
}

/** icon('shield') trả về chuỗi SVG. Tên icon xem trong assets/icons/sprite.svg */
export const icon = (name) =>
  `<svg class="icon" aria-hidden="true"><use href="${url(`assets/icons/sprite.svg#${name}`)}"></use></svg>`;

/** Ngày giờ kiểu Việt Nam: 20:15 18/12/2026 */
export function formatDate(iso) {
  if (!iso) return '–';
  return new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(iso));
}

/** Số thập phân kiểu Việt Nam: 8.5 thành 8,5 */
export const formatNumber = (value) => (value == null ? '–' : new Intl.NumberFormat('vi-VN').format(value));

/* ---------- Trạng thái nghiệp vụ: một nơi duy nhất quyết định chữ, màu, icon ---------- */
export const STATUS = {
  active: ['Đang hoạt động', 'tone-defense', 'circle-check'],
  published: ['Đang mở', 'tone-defense', 'circle-check'],
  open: ['Đang mở', 'tone-defense', 'circle-check'],
  approved: ['Đã duyệt', 'tone-defense', 'circle-check'],
  passed: ['Đạt', 'tone-defense', 'circle-check'],
  completed: ['Hoàn thành', 'tone-defense', 'circle-check'],
  pending: ['Đang chờ', 'tone-wait', 'clock'],
  draft: ['Bản nháp', 'tone-wait', 'pencil'],
  failed: ['Chưa đạt', 'tone-attack', 'circle-x'],
  rejected: ['Bị từ chối', 'tone-attack', 'circle-x'],
  disabled: ['Vô hiệu hóa', 'tone-off', 'ban'],
  archived: ['Đã lưu trữ', 'tone-off', 'archive'],
  closed: ['Đã đóng', 'tone-off', 'archive'],
  cancelled: ['Đã hủy', 'tone-off', 'ban'],
};

/** badge('pending') trả về nhãn "Đang chờ" đúng màu và icon. */
export function badge(status) {
  const [label, tone, iconName] = STATUS[status] ?? [status, 'tone-off', 'info'];
  return `<span class="badge ${tone}">${icon(iconName)}${escapeHtml(label)}</span>`;
}

/* ---------- Trạng thái tải / rỗng / lỗi ---------- */
const DEFAULT_STATE = {
  loading: ['loader-circle', 'Đang tải dữ liệu', ''],
  empty: ['inbox', 'Chưa có dữ liệu', 'Khi có mục đầu tiên, danh sách sẽ hiện ở đây.'],
  error: ['server-off', 'Không tải được dữ liệu', 'Kiểm tra kết nối rồi thử lại.'],
};

/**
 * renderState(box, 'loading')
 * renderState(box, 'empty', { title: 'Chưa có bài nộp', text: 'Làm bài đầu tiên nhé.' })
 * renderState(box, 'error', { text: loi.message, onRetry: taiLai })
 */
export function renderState(container, kind, { title, text, onRetry } = {}) {
  const [iconName, defaultTitle, defaultText] = DEFAULT_STATE[kind];
  container.innerHTML = `
    <div class="state state-${kind}" role="${kind === 'error' ? 'alert' : 'status'}">
      ${icon(iconName)}
      <p class="state-title">${escapeHtml(title ?? defaultTitle)}</p>
      ${text ?? defaultText ? `<p>${escapeHtml(text ?? defaultText)}</p>` : ''}
      ${onRetry ? '<button class="btn" type="button">Thử lại</button>' : ''}
    </div>`;
  if (onRetry) container.querySelector('button').addEventListener('click', onRetry);
}

/* ---------- Thông báo nổi ---------- */
export function toast(message, tone = 'defense') {
  let box = document.querySelector('.toasts');
  if (!box) {
    box = document.createElement('div');
    box.className = 'toasts';
    box.setAttribute('role', 'status');
    document.body.append(box);
  }
  const item = document.createElement('div');
  item.className = `toast tone-${tone}`;
  item.innerHTML = icon(tone === 'attack' ? 'circle-x' : tone === 'wait' ? 'triangle-alert' : 'circle-check');
  item.append(message); // append(chuỗi) tạo nút văn bản, không chạy mã
  box.append(item);
  setTimeout(() => item.remove(), 4000);
}

/* ---------- Hộp thoại xác nhận: const dongY = await confirmBox({...}) ---------- */
export function confirmBox({ title, text, confirmLabel = 'Đồng ý', danger = false }) {
  const dialog = document.createElement('dialog');
  dialog.className = 'dialog';
  dialog.setAttribute('aria-labelledby', 'confirm-title');
  dialog.innerHTML = `
    <form method="dialog">
      <h2 id="confirm-title">${escapeHtml(title)}</h2>
      <p>${escapeHtml(text)}</p>
      <div class="dialog-actions">
        <button class="btn" value="no">Hủy</button>
        <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" value="yes">${escapeHtml(confirmLabel)}</button>
      </div>
    </form>`;
  document.body.append(dialog);
  dialog.showModal();
  return new Promise((resolve) => {
    dialog.addEventListener('close', () => {
      dialog.remove();
      resolve(dialog.returnValue === 'yes');
    });
  });
}
