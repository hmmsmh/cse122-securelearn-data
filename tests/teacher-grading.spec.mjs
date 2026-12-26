/* Màn 12 · Chấm bài */
import { checkPage, expect, rows, test } from './helpers.mjs';

const PAGE = 'pages/teacher/teacher-grading.html';
const chips = (page) => page.locator('#filters .chip');
const student = (page) => page.locator('#submission-head h2');
const submission = async (page, id) => (await rows(page, 'submissions')).find((row) => row.id === id);

test('chấm bài của Khánh 6,5 điểm: số trên chip đổi, bài kế tiếp mở ra, Khánh nhận được kết quả', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await expect(chips(page)).toHaveText(['Đang chờ 3', 'Đạt 3', 'Chưa đạt 2', 'Đã hủy 1']);
  await expect(student(page)).toHaveText('Lê Gia Khánh');
  await page.locator('#score').fill('6,5');
  await expect(page.locator('[name=result][value=passed]')).toBeChecked(); // từ 5 điểm thì tự chọn Đạt
  await page.locator('#feedback').fill('Đúng khi không đọc OTP. <b>Email lạ</b> thì tự mở ứng dụng.');
  await page.locator('#save-next').dblclick();
  await expect(chips(page)).toHaveText(['Đang chờ 2', 'Đạt 4', 'Chưa đạt 2', 'Đã hủy 1']);
  await expect(student(page)).toHaveText('Nguyễn An');
  await expect(page.locator('#score')).toHaveValue('');
  expect(await submission(page, 6)).toMatchObject({ score: 6.5, status: 'passed', gradedBy: 2 });

  const khanh = await open('pages/student/student-dashboard.html', 'khanh@securelearn.test');
  const news = (await rows(khanh, 'notifications')).filter((item) => item.userId === 6 && item.title.includes('Đạt, 6,5 điểm'));
  expect(news, 'Bấm đúp cũng chỉ gửi một thông báo').toHaveLength(1);
  await expect(khanh.locator('.bell-count')).toBeVisible();
  const row = khanh.locator('#submission-list tbody tr', { hasText: 'Xác thực' });
  await expect(row).toContainText('6,5');
  await row.getByRole('button').click();
  await expect(khanh.locator('#feedback-dialog')).toContainText('<b>Email lạ</b>');
});

test('điểm sai hoặc thiếu nhận xét thì báo dưới ô, chưa lưu gì', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await page.locator('#save-next').click();
  await expect(page.locator('#score-error')).toHaveText('Nhập điểm từ 0 đến 10.');
  await expect(page.locator('#feedback-error')).toHaveText('Cần ít nhất 10 ký tự, hiện có 0.');
  await expect(page.locator('#score')).toBeFocused();
  await checkPage(page, [1440, 360]);
  for (const wrong of ['11', '-1', 'abc', '6,5,5']) {
    await page.locator('#score').fill(wrong);
    await page.locator('#save').click();
    await expect(page.locator('#score-error'), wrong).toHaveText('Nhập số từ 0 đến 10.');
  }
  expect((await submission(page, 6)).status).toBe('pending');
});

test('đổi tay kết quả được, bài đã chấm thì nút ghi “Sửa điểm”', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await page.locator('#score').fill('9');
  await page.locator('#grade-form label', { hasText: 'Chưa đạt' }).click();
  await page.locator('#feedback').fill('Chép câu trả lời của bạn khác, làm lại nhé.');
  await page.locator('#save').click();
  await expect(page.locator('#grade-form button:visible')).toHaveText(['Sửa điểm']);
  expect(await submission(page, 6)).toMatchObject({ score: 9, status: 'failed' });
});

test('chấm dở mà sang bài khác thì hỏi lại', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await page.locator('#score').fill('7');
  await page.locator('.pick').nth(1).click();
  await expect(page.locator('dialog[open]')).toContainText('Bỏ phần chấm chưa lưu?');
  await page.locator('dialog[open] [value=no]').click();
  await expect(student(page)).toHaveText('Lê Gia Khánh');
  await expect(page.locator('#score')).toHaveValue('7');
});

test('mở lại đúng tình huống sinh viên đã đọc, đóng thì con trỏ về chỗ cũ', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  const name = page.locator('[data-question="6"]');
  await name.press('Enter'); // mở bằng bàn phím: Safari không đưa con trỏ vào nút khi bấm chuột
  await expect(page.locator('#question-title')).toHaveText('Bạn cũ nhờ đọc giúp mã OTP “gửi nhầm”');
  await expect(page.locator('#question-preview')).not.toBeEmpty();
  await page.keyboard.press('Escape');
  await expect(name).toBeFocused();
});

test('?submission= mở thẳng bài đó, bài đã hủy thì chỉ đọc', async ({ open }) => {
  const page = await open(`${PAGE}?submission=9`, 'teacher');
  await expect(student(page)).toHaveText('Hoàng Nhật Nam');
  await expect(page.locator('#grade-form')).toBeHidden();
  await expect(page.locator('#cancelled-note')).toBeVisible();
  await checkPage(page, [1440, 360]);
});
