/* ==========================================================================
   SecureLearn · Đăng nhập giả lập
   Người phụ trách: SV1 – Trần Xuân Bách (TASK-09).

   GIỚI HẠN: đây là mô phỏng ở trình duyệt để học giao diện. Hệ thống thật phải kiểm tra
   mật khẩu và quyền ở máy chủ, và băm mật khẩu bằng bcrypt hoặc Argon2 thay cho SHA-256.
   ========================================================================== */
import { api, ROOT } from '../api.js';
import { url } from './ui.js';

const SESSION_KEY = 'securelearn.session'; // sessionStorage: mỗi tab một phiên, mở được hai vai trò cạnh nhau

export const ROLE_LABEL = { visitor: 'Khách', student: 'Sinh viên', teacher: 'Giảng viên', admin: 'Quản trị viên' };
export const HOME = {
  student: 'pages/student/student-dashboard.html',
  teacher: 'pages/teacher/teacher-dashboard.html',
  admin: 'pages/admin/admin-dashboard.html',
};

export async function sha256(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Băm mật khẩu cùng muối. Dùng khi đăng ký và đổi mật khẩu: const { salt, passwordHash } = await hashPassword('...') */
export async function hashPassword(password, salt = crypto.randomUUID().slice(0, 8)) {
  return { salt, passwordHash: await sha256(salt + password) };
}

export function currentUser() {
  return JSON.parse(sessionStorage.getItem(SESSION_KEY) ?? 'null');
}

export function startSession({ id, name, email, role }) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({ id, name, email, role }));
}

export function signOut(destination = 'index.html') {
  sessionStorage.removeItem(SESSION_KEY);
  location.href = url(destination === 'login.html' ? 'login.html' : 'index.html');
}

const BLOCKED = {
  pending: 'Tài khoản đang chờ quản trị viên duyệt.',
  rejected: 'Yêu cầu đăng ký đã bị từ chối.', // kèm user.rejectReason do quản trị viên nhập ở màn 15
  disabled: 'Tài khoản đã bị vô hiệu hóa.',
};

/** Đăng nhập. Sai thì ném lỗi có sẵn câu thông báo để hiện ra màn hình. */
export async function signIn(email, password) {
  const [user] = await api.list('users', { where: { email: email.trim().toLowerCase() } });
  const hash = user ? await sha256(user.salt + password) : '';
  // Không nói sai email hay sai mật khẩu, để người dò không biết email nào có thật
  if (!user || hash !== user.passwordHash) throw new Error('Sai email hoặc mật khẩu.');
  if (user.status === 'rejected' && user.rejectReason) throw new Error(`${BLOCKED.rejected} Lý do: ${user.rejectReason}`);
  if (BLOCKED[user.status]) throw new Error(BLOCKED[user.status]);
  startSession(user);
  return user;
}

/** Vào nhanh bằng tài khoản mẫu, chỉ để trình diễn. */
export async function signInDemo(role) {
  const [user] = await api.list('users', { where: { role, status: 'active' } });
  startSession(user);
  return user;
}

/** Trang cần tới sau khi đăng nhập. Chỉ nhận địa chỉ trong chính trang này (chống open redirect). */
export function nextPage(user) {
  const wanted = new URLSearchParams(location.search).get('next');
  if (wanted) {
    const target = new URL(wanted, ROOT);
    if (target.href.startsWith(ROOT.href)) return target.href;
  }
  return url(HOME[user.role]);
}
