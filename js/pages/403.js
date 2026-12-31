/* Bạn không có quyền vào trang này · 403.html
   Người phụ trách: SV3 – Đinh Hải Anh (TASK-01).

   Trang này làm hai việc:
   1. Nói rõ trang mà người dùng định vào dành cho vai trò nào, và họ đang là vai trò nào.
   2. Chỉ đường về: về bảng điều khiển của chính họ, hoặc đổi tài khoản.

   Giới hạn: chặn ở đây là chặn phía trình duyệt để học giao diện. Hệ thống thật phải kiểm tra
   quyền ở máy chủ, vì người dùng luôn sửa được JavaScript trong trình duyệt của họ. */
import { api } from '../api.js';
import { currentUser, signOut, HOME, ROLE_LABEL } from '../modules/auth.js';
import { url } from '../modules/ui.js';

const textBox = document.querySelector('#error-text');
const actionBox = document.querySelector('#error-actions');

/** Đọc ?can= trên địa chỉ. Chỉ nhận vai trò có trong ROLE_LABEL, giá trị lạ trả về null. */
function readWantedRole() {
  const value = new URLSearchParams(location.search).get('can');
  return value !== null && Object.hasOwn(ROLE_LABEL, value) ? value : null;
}

/** Đọc ?feature= (tên tính năng trong rolePermissions). Không phải chuỗi thì trả về null. */
function readWantedFeature() {
  const value = new URLSearchParams(location.search).get('feature');
  return value && /^[a-z0-9-]{1,40}$/.test(value) ? value : null;
}

/** Đọc ?course= (mã khóa học đã đóng). Chỉ nhận số, giá trị lạ trả về null. */
function readWantedCourse() {
  const value = new URLSearchParams(location.search).get('course');
  return value && /^\d{1,6}$/.test(value) ? Number(value) : null;
}

/**
 * Tên hiển thị của tính năng, lấy từ bảng rolePermissions chứ không in thẳng thứ người dùng gõ vào địa chỉ.
 * Đọc lỗi hoặc không thấy thì trả về null để câu giải thích dùng bản chung.
 */
async function featureLabel(feature) {
  try {
    const [row] = await api.list('rolePermissions', { where: { feature } });
    return row?.label ?? null;
  } catch {
    return null;
  }
}

/** Câu giải thích. Mọi giá trị hiển thị đều đến từ ROLE_LABEL hoặc bảng quyền, không từ địa chỉ. */
function describe(wantedRole, wantedFeature, label, wantedCourse) {
  if (!user) return 'Bạn cần đăng nhập để xem trang này.';
  const role = ROLE_LABEL[user.role];
  if (wantedCourse) return `Khóa học này đã đóng nên không còn nội dung để học. Bài làm và điểm đã có vẫn giữ nguyên.`;
  if (label) return `Tính năng “${label}” chưa được mở cho ${role}. Quản trị viên bật ở màn Cấu hình tình huống.`;
  if (wantedFeature) return `Trang này dùng một tính năng chưa được mở cho ${role}.`;
  if (!wantedRole) return `Trang này dành cho vai trò khác. Bạn đang đăng nhập với vai trò ${role}.`;
  return `Trang này dành cho ${ROLE_LABEL[wantedRole]}. Bạn đang đăng nhập với vai trò ${role}.`;
}

/** Nút chỉ đường về. Đã đăng nhập thì về bảng điều khiển, chưa thì mời đăng nhập. */
function renderActions(user) {
  actionBox.replaceChildren();

  const main = document.createElement('a');
  main.className = 'btn btn-primary btn-go';
  main.href = user ? url(HOME[user.role]) : url('login.html');
  main.textContent = user ? 'Về bảng điều khiển của tôi' : 'Đăng nhập';
  actionBox.append(main);

  if (user) {
    const swap = document.createElement('button');
    swap.className = 'btn';
    swap.type = 'button';
    swap.textContent = 'Đổi tài khoản';
    swap.addEventListener('click', () => signOut('login.html')); // xoá phiên rồi đến trang đăng nhập
    actionBox.append(swap);
  }

  actionBox.hidden = false;
}

const user = currentUser();
const wantedRole = readWantedRole();
const wantedFeature = readWantedFeature();
const wantedCourse = readWantedCourse();

/* Chưa đăng nhập thì chỉ mời đăng nhập: không đọc bảng quyền, để tên quyền không lộ cho khách.
   Đã đăng nhập thì tra bảng quyền lấy tên tính năng cho câu giải thích; đọc lỗi vẫn còn câu chung. */
async function start() {
  const label = user && wantedFeature ? await featureLabel(wantedFeature) : null;
  textBox.textContent = describe(wantedRole, wantedFeature, label, wantedCourse); // textContent: chuỗi luôn hiện ra như chữ, không chạy như mã
  renderActions(user);
}

start();
