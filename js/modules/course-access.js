/* ==========================================================================
   SecureLearn · Khóa học đang mở hay đã đóng
   Người phụ trách: SV3 – Đinh Hải Anh (TASK-13, luồng 7).

   Màn Cấu hình tình huống bật/tắt cột status của bảng courses. Trang của sinh viên
   phải đọc đúng cột đó trước khi hiện bài giảng: khóa đã đóng thì không còn nội dung
   để học, dù người học mở thẳng địa chỉ cũ hay bấm một liên kết đã lưu.

   Helper đặt riêng ở đây, không nhét vào api.js: api.js là lớp dữ liệu dùng chung cho
   cả quản trị viên và giảng viên, thêm luật của sinh viên vào đó sẽ đổi hành vi của
   những màn không liên quan.
   ========================================================================== */
import { api } from '../api.js';
import { renderState, toast, url } from './ui.js';

/** Trạng thái khóa học mà trang sinh viên cần biết. */
export const COURSE_STATE = {
  open: 'open',
  closed: 'closed',
  missing: 'missing', // không đọc được, hoặc dữ liệu chưa có khóa nào
  broken: 'broken', // đọc dữ liệu lỗi: không biết khóa mở hay đóng
};

/**
 * Đọc trạng thái của một khóa. `status` khác 'open' thì tính là đóng, kể cả giá trị lạ,
 * để một lần dữ liệu sai không vô tình mở nội dung.
 * Không ném lỗi: trang gọi chỉ cần một trong bốn trạng thái trên.
 */
export async function courseState(courseId) {
  try {
    const course = await api.get('courses', courseId);
    if (!course) return COURSE_STATE.missing;
    return String(course.status) === 'open' ? COURSE_STATE.open : COURSE_STATE.closed;
  } catch {
    return COURSE_STATE.broken;
  }
}

/** Địa chỉ trang 403, kèm lý do để câu giải thích nói đúng chuyện khóa học.
    Dùng url() của ui.js (tính từ ROOT) chứ không tự ghép '../' theo import.meta.url:
    đường dẫn tự ghép dễ lệch một cấp và ra 404 giữa đường. */
export const closedCourseUrl = (courseId) => {
  const target = new URL(url('403.html'));
  target.searchParams.set('course', String(courseId));
  return target.href;
};

/**
 * Trang sinh viên gọi hàm này ngay sau khi kiểm tra phiên đăng nhập.
 * Trả về true khi được học tiếp; false khi khóa đóng hoặc dữ liệu không đọc được.
 * Khi false, hàm đã tự chuyển trang hoặc tự vẽ trạng thái lỗi kèm nút thử lại.
 */
export async function requireOpenCourse(courseId, { box, retry } = {}) {
  const state = await courseState(courseId);
  if (state === COURSE_STATE.open) return true;

  if (state === COURSE_STATE.closed) {
    location.replace(closedCourseUrl(courseId)); // khóa đã đóng: không để lộ bài giảng phía sau
    return false;
  }

  // Chưa có khóa nào là chuyện của dữ liệu mẫu, không phải lỗi của người học.
  if (state === COURSE_STATE.missing) {
    if (box) {
      renderState(box, 'empty', {
        title: 'Chưa có khóa học nào',
        text: 'Quản trị viên chưa mở khóa học. Bạn quay lại sau nhé.',
      });
    }
    return false;
  }

  const message = 'Không đọc được trạng thái khóa học nên chưa mở nội dung.';
  if (box) {
    renderState(box, 'error', {
      text: message,
      onRetry: retry, // đọc lỗi thì thử lại được, giống mọi trạng thái lỗi khác của trang
    });
  } else {
    toast(message, 'attack');
  }
  return false;
}
