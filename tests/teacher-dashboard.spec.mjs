/* Màn 09 · Bảng điều khiển giảng viên
   Số liệu dưới đây tính từ db.json hiện tại, không phải chép tay:
   - 3 bài chờ chấm, 5 sinh viên Active của lớp ATTT-01, trung bình 6,7 trên 5 bài đã chấm, 4 mô phỏng Đang mở.
   - Đã nộp theo chương: Mật mã 1/5, Xác thực 2/5, Tấn công và phòng thủ 1/5, Nhận thức bảo mật 4/5.
   - Ba sinh viên cần hỗ trợ: Lê Gia Khánh (chưa đạt), Đỗ Minh Thư (chưa đạt), Hoàng Nhật Nam (hủy bài mà chưa nộp lại). */
import { change, checkPage, expect, rows, settle, test } from './helpers.mjs';

const PAGE = 'pages/teacher/teacher-dashboard.html';
const stats = (page) => page.locator('#stats .stat');
const statValue = (page, label) => page.locator('#stats .stat', { hasText: label }).locator('.stat-value');
const pendingRows = (page) => page.locator('#pending-list li');
const helpRows = (page) => page.locator('#help-table tbody tr');
const barValue = (page, label) => page.locator(`#chapter-chart .bar-row[data-label="${label}"] .bar-value`);

test('lúc đầu: 3 bài chờ, 5 sinh viên đang học, trung bình 6,7 trên 5 bài, 4 mô phỏng mở', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await expect(stats(page)).toHaveCount(4);
  await expect(statValue(page, 'Bài chờ chấm')).toHaveText('3');
  await expect(statValue(page, 'Sinh viên đang học')).toHaveText('5');
  await expect(statValue(page, 'Điểm trung bình')).toHaveText('6,7');
  await expect(statValue(page, 'Mô phỏng đang mở')).toHaveText('4');
  // Mỗi ô có một dòng giải thích, và ô có trang chi tiết thì là liên kết.
  await expect(page.locator('#stats .stat', { hasText: 'Điểm trung bình' })).toContainText('trên 5 bài đã chấm');
  await expect(page.locator('#stats a.stat', { hasText: 'Bài chờ chấm' })).toHaveAttribute('href', 'teacher-grading.html');
});

test('đã nộp theo chương: 1/5, 2/5, 1/5, 4/5, đọc đúng thứ tự chương', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await expect(page.locator('#chapter-chart .bar-row')).toHaveCount(4);
  await expect(page.locator('#chapter-chart .bar-row[data-label]')).toHaveText([
    /Mật mã\s*1\/5/,
    /Xác thực\s*2\/5/,
    /Tấn công và phòng thủ\s*1\/5/,
    /Nhận thức bảo mật\s*4\/5/,
  ]);
  expect(await barValue(page, 'Mật mã').textContent()).toBe('1/5');
  expect(await barValue(page, 'Nhận thức bảo mật').textContent()).toBe('4/5');
});

test('ba sinh viên cần hỗ trợ, mỗi dòng nói vì sao và việc nên làm', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await expect(helpRows(page)).toHaveCount(3);
  await expect(helpRows(page).nth(0)).toContainText('Lê Gia Khánh');
  await expect(helpRows(page).nth(0)).toContainText('Chưa đạt chương 4');
  await expect(helpRows(page).nth(1)).toContainText('Đỗ Minh Thư');
  await expect(helpRows(page).nth(1)).toContainText('Chưa đạt chương 1');
  await expect(helpRows(page).nth(2)).toContainText('Hoàng Nhật Nam');
  await expect(helpRows(page).nth(2)).toContainText('Đã hủy bài chương 4, chưa nộp lại');
  await expect(helpRows(page).nth(2).getByRole('button')).toHaveText('Nhắc nộp bài');
});

test('danh sách chờ chấm: tên, chương, giờ nộp, điểm tự động; Chấm mở ?submission=6', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await expect(pendingRows(page)).toHaveCount(3);
  await expect(pendingRows(page).nth(0)).toContainText('Lê Gia Khánh');
  await expect(pendingRows(page).nth(0)).toContainText('Xác thực');
  await expect(pendingRows(page).nth(0)).toContainText('Tự động 6,7');
  await expect(pendingRows(page).nth(1)).toContainText('Nguyễn An');
  await expect(pendingRows(page).nth(1)).toContainText('Tự động 10');
  // Chấm bài đầu tiên = bài mới nhất đang chờ, đúng mã 6 theo đặc tả
  await expect(page.locator('#grade-first')).toHaveAttribute('href', 'teacher-grading.html?submission=6');
  await expect(pendingRows(page).nth(0).getByRole('link', { name: 'Chấm bài của Lê Gia Khánh' })).toHaveAttribute('href', 'teacher-grading.html?submission=6');
});

test('nhắc Hoàng Nhật Nam: nút khóa thành “Đã nhắc”, nam@securelearn.test thấy thông báo', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  const row = page.locator('#help-table tbody tr', { hasText: 'Hoàng Nhật Nam' });
  const button = row.locator('button[data-remind="8"]');
  await expect(button).toHaveText('Nhắc nộp bài');
  await button.click();
  await expect(button).toHaveText('Đã nhắc');
  await expect(button).toBeDisabled();

  const news = (await rows(page, 'notifications')).filter((item) => item.userId === 8 && !item.read);
  expect(news).toHaveLength(1);
  expect(news[0]).toMatchObject({ link: 'pages/student/student-security-awareness.html', read: false });

  // Đăng nhập đúng tài khoản sinh viên: chuông có số và danh sách thông báo có tin vừa nhắc
  const nam = await open('notifications.html', 'nam@securelearn.test');
  await expect(nam.locator('.bell-count')).toBeVisible();
  await expect(nam.locator('#notification-list')).toContainText(news[0].title);
});

test('chấm xong một bài rồi quay lại: số bài chờ giảm', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await page.getByRole('link', { name: 'Chấm bài đầu tiên' }).click();
  await expect(page).toHaveURL(/teacher-grading\.html\?submission=6/);
  await page.locator('#score').fill('8');
  await page.locator('#feedback').fill('Bài chắc, nhớ kiểm tra tên miền trước khi bấm.');
  await page.locator('#save').click();
  await expect(page.locator('#grade-form button:visible')).toHaveText(['Sửa điểm']);

  await page.goBack();
  await settle(page);
  await expect(statValue(page, 'Bài chờ chấm')).toHaveText('2');
  await expect(pendingRows(page)).toHaveCount(2);
  await expect(pendingRows(page)).not.toContainText(['Lê Gia Khánh']);
});

test('chọn lớp khác thì bảng số liệu vẽ lại theo lớp đó', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  const select = page.locator('#class-filter');
  await expect(select).toBeVisible();
  await expect(select).toHaveValue('ATTT-01');

  // Danh sách lớp lấy từ dữ liệu, nên thêm một lớp vào db là ô chọn tự có
  await page.evaluate(() => {
    const db = JSON.parse(localStorage.getItem('securelearn.db.v1'));
    db.users.push({ id: 99, name: 'Sinh Viên Lớp Khác', email: 'khac@securelearn.test', role: 'student', className: 'ATTT-02', status: 'active', createdAt: '2026-12-24T08:00:00+07:00' });
    localStorage.setItem('securelearn.db.v1', JSON.stringify(db));
  });
  await page.reload();
  await settle(page);
  await expect(page.locator('#class-filter option')).toHaveCount(2);

  await page.locator('#class-filter').selectOption('ATTT-02');
  await expect(statValue(page, 'Sinh viên đang học')).toHaveText('1');
  await expect(statValue(page, 'Bài chờ chấm')).toHaveText('0');
  await expect(page.locator('#pending-list')).toContainText('Không còn bài nào chờ chấm');
});

test('?state=loading, empty, error', async ({ open }) => {
  const loading = await open(`${PAGE}?state=loading`, 'teacher', { width: 390 });
  await expect(loading.locator('main .state-loading').first()).toBeVisible();

  const empty = await open(`${PAGE}?state=empty`, 'teacher', { width: 390 });
  await expect(empty.locator('main .state-empty').first()).toBeVisible();
  await expect(empty.locator('main .state-empty')).toContainText('Chưa có sinh viên');

  const error = await open(`${PAGE}?state=error`, 'teacher', { width: 390 });
  await expect(error.locator('main .state-error').first()).toBeVisible();
  await expect(error.locator('#page-state')).toHaveAttribute('aria-live', 'polite');
});

test('không tràn ngang và không lỗi tiếp cận ở bốn bề rộng', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await checkPage(page);
});

test('dữ liệu có thẻ HTML vẫn chỉ hiện như chữ', async ({ open }) => {
  const page = await open(PAGE, 'teacher', { dirty: true });
  expect(await page.locator('[data-dirt]').count()).toBe(0);
});

test('hủy bài ở một chương vẫn cần hỗ trợ dù đã làm bài chương khác', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  const row = helpRows(page).filter({ hasText: 'Nguyễn An' });
  await expect(row).toHaveCount(0);
  await change(page, (store) => {
    const original = store.submissions.find((item) => item.studentId === 4 && item.chapterId === 2);
    store.submissions.push({ ...original, id: 99, chapterId: 3, status: 'cancelled', submittedAt: '2026-12-24T08:00:00+07:00' });
  });
  await expect(row).toContainText('Đã hủy bài chương 3, chưa nộp lại');
  await change(page, (store) => {
    const cancelled = store.submissions.find((item) => item.id === 99);
    store.submissions.push({ ...cancelled, id: 100, status: 'pending', submittedAt: '2026-12-24T09:00:00+07:00' });
  });
  await expect(row).toHaveCount(0);
});
