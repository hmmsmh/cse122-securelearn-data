/* Màn 04 · Khóa học đã đóng thì không còn bài giảng
   Luồng 7 của đặc tả: quản trị viên đóng khóa ở màn Cấu hình tình huống, sinh viên phải
   không xem được nội dung nữa — kể cả khi mở thẳng địa chỉ cũ đã lưu (?lesson=…).

   Hai đường vào: qua nút Đóng khóa của quản trị viên (người học thường gặp), và sửa thẳng
   dữ liệu (đường lách): trang sinh viên tự nó phải chặn, không dựa vào màn quản trị. */
import { change, expect, rows, settle, test } from './helpers.mjs';

const PAGE = 'pages/student/student-dashboard.html';
const CONFIG = 'pages/admin/admin-scenario-config.html';

/** Nội dung chỉ hiện được khi khóa đang mở: chương đầu tiên của khóa 1. */
const CHAPTER_ONE = 'Mật mã';

test('quản trị viên đóng khóa: sinh viên mở bảng điều khiển bị đưa sang 403 nêu lý do khóa học', async ({ open }) => {
  const admin = await open(`${CONFIG}?tab=program`, 'admin');
  await admin.locator('#course-box [data-course="close"]').click();
  await admin.locator('dialog[open] .btn-danger').click(); // hộp thoại hỏi lại việc khó quay lại
  await settle(admin);
  await expect.poll(async () => (await rows(admin, 'courses')).find((item) => item.id === 1).status).toBe('closed');
  await expect(admin.locator('#course-box [data-course="open"]')).toBeVisible(); // đổi sang nút mở lại

  const student = await open(PAGE, 'student');
  await expect(student).toHaveURL(/403\.html\?course=1/);
  await expect(student.locator('#error-text')).toContainText('Khóa học này đã đóng');
  await expect(student.locator('main')).not.toContainText(CHAPTER_ONE);

  // Mở lại khóa: sinh viên vào được như trước, nội dung trở về.
  await admin.locator('#course-box [data-course="open"]').click();
  await settle(admin);
  await expect.poll(async () => (await rows(admin, 'courses')).find((item) => item.id === 1).status).toBe('open');
  await expect(admin.locator('#course-box [data-course="close"]')).toBeVisible();

  const back = await open(PAGE, 'student');
  await expect(back).toHaveURL(/student-dashboard\.html/);
  await expect(back.locator('#dashboard')).toBeVisible();
  await expect(back.locator('main')).toContainText(`1. ${CHAPTER_ONE}`);
});

test('dữ liệu bị đóng từ ngoài màn quản trị: trang sinh viên vẫn chặn, không hiện chương nào', async ({ open }) => {
  const page = await open(PAGE, 'student');
  await expect(page.locator('main')).toContainText(`1. ${CHAPTER_ONE}`);

  // Bỏ qua màn quản trị: đóng thẳng trong kho như một lần dữ liệu bị sửa, rồi tải lại trang.
  await change(page, (db) => {
    db.courses.find((item) => item.id === 1).status = 'closed';
  });

  await expect(page).toHaveURL(/403\.html\?course=1/);
  await expect(page.locator('main')).not.toContainText(CHAPTER_ONE);
});

test('khóa đóng: địa chỉ cũ ?lesson=3 đã lưu cũng không mở được bài giảng', async ({ open }) => {
  const page = await open(PAGE, 'student');
  await change(page, (db) => {
    db.courses.find((item) => item.id === 1).status = 'closed';
  });

  // Địa chỉ đã lưu từ lúc khóa còn mở: mở lại thì bị chặn trước khi bài giảng kịp hiện ra.
  const saved = await open(`${PAGE}?lesson=3`, 'student');
  await expect(saved).toHaveURL(/403\.html\?course=1/);
  await expect(saved.locator('#lesson-dialog')).toHaveCount(0);
  await expect(saved.locator('#error-text')).toContainText('Khóa học này đã đóng');
});

test('khóa mở: ?lesson=3 vẫn mở đúng bài giảng, cổng khóa học không chặn quá tay', async ({ open }) => {
  const page = await open(`${PAGE}?lesson=3`, 'student');
  await expect(page).toHaveURL(/student-dashboard\.html/);
  await expect(page.locator('#lesson-dialog')).toBeVisible();
  await expect(page.locator('#lesson-title')).toHaveText('Chữ ký số trả lời hai câu hỏi: ai gửi và có bị sửa không');
});
