/* Bạn không có quyền vào trang này · 403.html
   Người phụ trách: SV3 – Đinh Hải Anh (TASK-01).

   Trang này làm hai việc:
   1. Nói rõ trang mà người dùng định vào dành cho vai trò nào, và họ đang là vai trò nào.
   2. Chỉ đường về: về bảng điều khiển của chính họ, hoặc đổi tài khoản.

   Giới hạn: chặn ở đây là chặn phía trình duyệt để học giao diện. Hệ thống thật phải kiểm tra
   quyền ở máy chủ, vì người dùng luôn sửa được JavaScript trong trình duyệt của họ. */
import { currentUser, signOut, HOME, ROLE_LABEL } from '../modules/auth.js';
import { url } from '../modules/ui.js';

const textBox = document.querySelector('#error-text');
const actionBox = document.querySelector('#error-actions');

/** Đọc ?can= trên địa chỉ. Chỉ nhận vai trò có trong ROLE_LABEL, giá trị lạ trả về null. */
function readWantedRole() {
  const value = new URLSearchParams(location.search).get('can');
  return value !== null && Object.hasOwn(ROLE_LABEL, value) ? value : null;
}

/** Câu giải thích. Giá trị lấy từ ROLE_LABEL nên không bao giờ in thẳng thứ người dùng gõ vào địa chỉ. */
function describe(wantedRole, user) {
  if (!user) return 'Bạn cần đăng nhập để xem trang này.';
  if (!wantedRole) return `Trang này dành cho vai trò khác. Bạn đang đăng nhập với vai trò ${ROLE_LABEL[user.role]}.`;
  return `Trang này dành cho ${ROLE_LABEL[wantedRole]}. Bạn đang đăng nhập với vai trò ${ROLE_LABEL[user.role]}.`;
}

/** Nút chỉ đường về. Đã đăng nhập thì về bảng điều khiển, chưa thì mời đăng nhập. */
function renderActions(user) {
  actionBox.replaceChildren();

  const main = document.createElement('a');
  main.className = 'btn btn-primary';
  main.href = user ? url(HOME[user.role]) : url('login.html');
  main.textContent = user ? 'Về bảng điều khiển của tôi' : 'Đăng nhập';
  actionBox.append(main);

  if (user) {
    const swap = document.createElement('button');
    swap.className = 'btn';
    swap.type = 'button';
    swap.textContent = 'Đổi tài khoản';
    swap.addEventListener('click', signOut); // signOut() xoá phiên rồi về trang chủ
    actionBox.append(swap);
  }

  actionBox.hidden = false;
}

const user = currentUser();
textBox.textContent = describe(readWantedRole(), user); // textContent: chuỗi luôn hiện ra như chữ, không chạy như mã
renderActions(user);
