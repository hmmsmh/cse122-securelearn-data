/* ==========================================================================
   SecureLearn · Duyệt và từ chối tài khoản
   Người phụ trách: SV3 – Đinh Hải Anh (TASK-25).

   BẢN TẠM: mới đổi trạng thái. TASK-25 thêm phần gửi thông báo cho người đăng ký.
   Giữ nguyên tên hàm và tham số, vì TASK-24 và TASK-25 đều gọi tới.

   await approveUser(user)          đổi sang 'active', trả về bản ghi mới
   await rejectUser(user, reason)   đổi sang 'rejected', lưu rejectReason.
                                    Trang đăng nhập hiện lý do này (xem signIn trong auth.js)
   ========================================================================== */
import { api } from '../api.js';

export const approveUser = (user) => api.setStatus('users', user.id, 'active');

export const rejectUser = (user, reason) => api.update('users', user.id, { status: 'rejected', rejectReason: reason });
