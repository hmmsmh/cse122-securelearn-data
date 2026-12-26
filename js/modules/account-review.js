/* ==========================================================================
   SecureLearn · Duyệt và từ chối tài khoản
   Người phụ trách: SV3 – Đinh Hải Anh (TASK-13).

   Tách riêng để hai màn cùng dùng: màn 15 (Quản lý người dùng) duyệt từng dòng,
   màn 14 (Bảng điều khiển) duyệt ngay trong khối việc chờ. Đổi trạng thái và gửi
   thông báo phải đi cùng nhau, nếu không người đăng ký không biết mình đã được duyệt.

   await approveUser(user)          đổi sang 'active', trả về bản ghi mới
   await rejectUser(user, reason)   đổi sang 'rejected', lưu rejectReason.
                                    Trang đăng nhập hiện lý do này (xem signIn trong auth.js)
   ========================================================================== */
import { api } from '../api.js';
import { HOME } from './auth.js';
import { toast } from './ui.js';

/** Trang người nhận vào sau khi đăng nhập, để liên kết trong thông báo không dẫn sai chỗ. */
const homeLink = (user) => HOME[user.role] ?? HOME.student;

/**
 * Gửi thông báo cho người đăng ký. Đổi trạng thái là thao tác chính, đã xong trước khi tới đây,
 * nên gửi thông báo lỗi không được làm hỏng nó: không hoàn lại trạng thái, không ném lỗi ra ngoài.
 * Chỉ cảnh báo để quản trị viên biết mà nhắn tay.
 */
async function notify(user, message) {
  try {
    await api.create('notifications', { userId: user.id, ...message, link: homeLink(user), read: false });
  } catch {
    toast('Đã đổi trạng thái nhưng chưa gửi được thông báo cho người này.', 'wait');
  }
}

export async function approveUser(user) {
  const updated = await api.setStatus('users', user.id, 'active');
  await notify(user, {
    title: 'Tài khoản đã được duyệt',
    body: 'Quản trị viên đã duyệt đăng ký của bạn. Bạn đăng nhập và bắt đầu học được rồi.',
  });
  return updated;
}

export async function rejectUser(user, reason) {
  const updated = await api.update('users', user.id, { status: 'rejected', rejectReason: reason.trim() });
  await notify(user, {
    title: 'Đăng ký bị từ chối',
    body: `Quản trị viên chưa duyệt được đăng ký của bạn. Lý do: ${reason.trim()}`,
  });
  return updated;
}
