/* Màn 04 · Bảng điều khiển sinh viên */
import { change, checkPage, expect, rows, test } from './helpers.mjs';

const PAGE = 'pages/student/student-dashboard.html';
const progress = (page) => page.locator('#progress-list .progress-label strong');

test('đếm đúng tiến độ và chọn đúng việc nên làm tiếp', async ({ open }) => {
  const an = await open(PAGE, 'student');
  await expect(progress(an)).toHaveText(['4/9', '2/4', '1/4', '2/6']); // bài giảng, mô phỏng, bài nhận thức, phòng thí nghiệm
  await expect(an.locator('#next-title')).toContainText('Mô phỏng Brute-force');
  await expect(an.locator('#next-step a')).toHaveAttribute('href', 'student-attack-sim.html?scenario=3');

  const khanh = await open(PAGE, 'khanh@securelearn.test'); // bài chương 4 chưa đạt
  await expect(khanh.locator('#next-title')).toHaveText('Học lại chương 4: Nhận thức bảo mật');
  await khanh.locator('#next-step a').click();
  await expect(khanh.locator('#lesson-title')).toHaveText('Đọc một email trong 10 giây');
});

test('đánh dấu đã học thì thanh tiến độ đổi ngay, tải lại vẫn giữ', async ({ open }) => {
  const page = await open(PAGE, 'student');
  await page.getByRole('button', { name: 'Đọc: Hàm băm không phải là mã hóa' }).click();
  await page.locator('#mark-learned').evaluate((button) => {
    button.click();
    button.click(); // bấm liền hai lần cũng chỉ ghi một bản
  });
  await expect(progress(page).first()).toHaveText('5/9');
  await expect(page.locator('#mark-learned')).toBeDisabled();
  expect((await rows(page, 'progress')).filter((row) => row.userId === 4 && row.kind === 'lesson' && row.refId === 2)).toHaveLength(1);

  await page.reload();
  await expect(progress(page).first()).toHaveText('5/9');
});

test('đọc nhận xét bằng bàn phím, đóng xong con trỏ về đúng nút', async ({ open }) => {
  const page = await open(PAGE, 'student');
  await page.locator('#submission-filter [data-filter=graded]').click();
  await expect(page.locator('#submission-list tbody th')).toHaveText(['Nhận thức bảo mật']);

  const button = page.getByRole('button', { name: 'Xem nhận xét bài Nhận thức bảo mật' });
  await button.focus();
  await page.keyboard.press('Enter');
  const dialog = page.locator('#feedback-dialog');
  await expect(dialog).toContainText('8,5');
  await expect(dialog).toContainText('Nguyễn Thu Hà');
  await checkPage(page, [1440, 360]);
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
});

test('?lesson= mở thẳng bài giảng, bài còn là bản nháp thì chỉ báo nhẹ', async ({ open }) => {
  const page = await open(`${PAGE}?lesson=3`, 'student');
  await expect(page.locator('#lesson-title')).toHaveText('Chữ ký số trả lời hai câu hỏi: ai gửi và có bị sửa không');
  await checkPage(page, [1440, 360]);

  const draft = await open(`${PAGE}?lesson=10`, 'student');
  await expect(draft.locator('.toast')).toContainText('đã đóng');
  await expect(draft.locator('#lesson-dialog')).toBeHidden();
});

test('làm xong hết thì chúc mừng', async ({ open }) => {
  const page = await open(PAGE, 'student');
  await change(page, (db) => {
    const add = (kind, list) => list.forEach((item) => db.progress.push({ id: 900 + db.progress.length, userId: 4, kind, refId: item.id, status: 'completed', detail: {}, updatedAt: '' }));
    add('lesson', db.lessons);
    add('attackSim', db.attackScenarios);
    db.chapters.forEach((chapter) => db.submissions.push({ id: 900 + chapter.id, studentId: 4, chapterId: chapter.id, title: '', answers: [], status: 'pending', submittedAt: '2026-12-31T08:00:00+07:00', score: null, feedback: '' }));
  });
  await expect(page.locator('#next-title')).toHaveText('Chúc mừng, bạn đã làm xong mọi phần');
});
