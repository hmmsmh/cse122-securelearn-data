/* Màn 11 · Bài tập nhận thức và bài giảng */
import { checkPage, expect, rows, settle, test } from './helpers.mjs';

const PAGE = 'pages/teacher/teacher-exercise-build.html';
const question = async (page, id) => (await rows(page, 'awarenessQuestions')).find((row) => row.id === id);
const button = (page, action, id) => page.locator(`section:not([hidden]) [data-action=${action}][data-id="${id}"]`);
const save = (page, dialog) => page.locator(`#${dialog}-dialog [type=submit]`).click();

test('lọc theo chương, tìm không dấu, xóa bộ lọc', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  const list = page.locator('#question-list tbody tr');
  await page.locator('#filter-chapter').selectOption('4');
  await expect(list).toHaveCount(13);
  await page.locator('#filter-chapter').selectOption('');
  await page.locator('#search').fill('ngan hang');
  await expect(list).toHaveCount(1);
  await expect(list).toContainText('Email ngân hàng dọa khóa tài khoản sau 24 giờ');

  await page.locator('#filter-chapter').selectOption('2');
  await expect(page.locator('#question-list')).toContainText('Không có câu hỏi nào khớp');
  await page.locator('[data-action=clear-filters]').click();
  await expect(list).toHaveCount((await rows(page, 'awarenessQuestions')).length);
});

test('lọc theo kênh: đúng kênh đã chọn, ghép được với chương, “Tất cả” thì hiện lại đủ', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  const list = page.locator('#question-list tbody tr');
  const channel = page.getByLabel('Kênh', { exact: true }).and(page.locator('#filter-channel'));
  const all = await rows(page, 'awarenessQuestions');
  await expect(channel.locator('option')).toHaveText(['Tất cả', 'Email', 'Tin nhắn', 'Mã QR', 'Ứng dụng', 'Trang web', 'Cuộc gọi', 'USB']);

  await channel.selectOption('qr');
  await expect(list).toHaveCount(all.filter((row) => row.channel === 'qr').length);
  await expect(list.locator('[data-label="Kênh"]')).toHaveText(['Mã QR', 'Mã QR']);

  await channel.selectOption('email');
  await page.locator('#filter-chapter').selectOption('4');
  await expect(list).toHaveCount(all.filter((row) => row.channel === 'email' && row.chapterId === 4).length);

  await page.locator('#filter-chapter').selectOption('');
  await channel.selectOption('');
  await expect(list).toHaveCount(all.length);

  await channel.selectOption('usb');
  await page.locator('#filter-chapter').selectOption('1');
  await page.locator('[data-action=clear-filters]').click();
  await expect(channel).toHaveValue('');
  await expect(list).toHaveCount(all.length);
});

test('sửa câu hỏi: giải thích 19 ký tự thì không lưu, con trỏ nhảy vào ô đó', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  const before = await question(page, 2);
  await button(page, 'edit', 2).click();
  await page.locator('#explanation').fill('a'.repeat(19));
  await save(page, 'question');
  await expect(page.locator('#explanation-error')).toHaveText('Cần ít nhất 20 ký tự, hiện có 19.');
  await expect(page.locator('#explanation')).toBeFocused();
  expect(await question(page, 2)).toEqual(before);

  await page.locator('#explanation').fill('a'.repeat(20));
  await page.locator('#body').fill('Đoạn một\n\nĐoạn hai'); // dòng trống tách đoạn
  await save(page, 'question');
  await expect(page.locator('#question-dialog')).toBeHidden();
  expect(await question(page, 2)).toMatchObject({ body: ['Đoạn một', 'Đoạn hai'], status: before.status, answer: before.answer });
});

test('khung xem trước chỉ hiện chữ, đóng khi đang sửa thì hỏi lại', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await button(page, 'edit', 2).click();
  await page.locator('#body').fill('<script>window.hacked = 1</script><img src=x onerror="window.hacked = 1">');
  await expect(page.locator('#question-preview')).toContainText('<script>window.hacked = 1</script>');
  await expect(page.locator('#question-preview img')).toHaveCount(0);
  expect(await page.evaluate(() => window.hacked)).toBeUndefined();
  await checkPage(page, [1440, 360]);

  await page.locator('#question-dialog [data-close]').click();
  await page.locator('dialog[open] [value=no]').click();
  await expect(page.locator('#question-dialog')).toBeVisible();
  await page.locator('#question-dialog [data-close]').click();
  await page.locator('dialog[open] [value=yes]').click();
  await expect(page.locator('#question-dialog')).toBeHidden();
});

test('thêm câu hỏi ở chương 1 rồi mở cho lớp', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await page.locator('#add-button').click();
  await save(page, 'question');
  await expect(page.locator('#scenario-error')).not.toBeEmpty();
  await expect(page.locator('#answer-error')).toHaveText('Chọn một đáp án.');

  await page.locator('#scenario').fill('Email xin mật khẩu thư viện');
  await page.locator('#chapterId').selectOption('1');
  await page.locator('#sender').fill('Thư viện');
  await page.locator('#senderAddress').fill('thu-vien@muon-sach.example');
  await page.locator('#body').fill('Thẻ của bạn sắp hết hạn.');
  await page.locator('label.chip', { hasText: 'Nguy hiểm' }).click();
  await page.locator('#explanation').fill('Thư viện không xin mật khẩu qua email bao giờ.');
  await page.locator('#action').fill('Không trả lời, báo thư viện.');
  await page.locator('#linkText').fill('Gia hạn ngay');
  await page.locator('#linkUrl').fill('http://google.com');
  await save(page, 'question');
  await expect(page.locator('#signal-error')).toContainText('ít nhất 1 dấu hiệu');
  await expect(page.locator('#linkUrl-error')).toContainText('.example hoặc .test');

  await page.locator('#signals input').first().fill('Xin mật khẩu qua thư');
  await page.locator('#linkUrl').fill('https://muon-sach.test/gia-han');
  await save(page, 'question');
  await expect(page.locator('#question-list tbody tr', { hasText: 'Email xin mật khẩu thư viện' })).toBeVisible();
  const made = (await rows(page, 'awarenessQuestions')).at(-1);
  expect(made).toMatchObject({ chapterId: 1, status: 'draft', answer: 'Nguy hiểm' });
  await button(page, 'status', made.id).click();
  await expect.poll(async () => (await question(page, made.id)).status).toBe('published');
});

test('vô hiệu hóa câu 4 thì chương 4 còn 10 câu, bài đã nộp giữ nguyên', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  const submissions = await rows(page, 'submissions');
  await button(page, 'status', 4).click();
  await expect(page.locator('dialog[open]')).toContainText('Bài đã nộp vẫn giữ nguyên');
  await page.locator('dialog[open] [value=yes]').click();
  await expect(button(page, 'status', 4)).toHaveText('Khôi phục');
  expect((await rows(page, 'awarenessQuestions')).filter((row) => row.chapterId === 4 && row.status === 'published')).toHaveLength(10);
  expect(await rows(page, 'submissions')).toEqual(submissions);
});

test('?question=9 mở thẳng câu 9', async ({ open }) => {
  const page = await open(`${PAGE}?question=9`, 'teacher');
  await expect(page.locator('#question-dialog')).toBeVisible();
  await expect(page.locator('#scenario')).toHaveValue('Trang web gửi lại mật khẩu cũ của bạn qua email');
});

test('soạn bài giảng, mở ra thì sinh viên đọc được ngay', async ({ open }) => {
  const page = await open(PAGE, 'teacher');
  await page.locator('#tab-questions').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#tab-lessons')).toBeFocused();
  await checkPage(page, [1440, 360]);

  await page.locator('#add-button').click();
  await page.locator('#title').fill('Mật khẩu một lần hoạt động thế nào');
  await page.locator('#lessonChapter').selectOption('2');
  const block = (number, selector) => page.locator(`#blocks > li:nth-child(${number}) ${selector}`);
  await block(1, 'textarea').fill('Mã chỉ sống 30 giây.');
  await page.locator('#add-block').click();
  await block(2, 'select').selectOption('code');
  await block(2, 'textarea').fill('<b>482913</b>');
  await block(2, '[data-action=up]').click(); // khối mã lên trên
  await expect(page.locator('#lesson-preview .code')).toHaveText('<b>482913</b>');
  await save(page, 'lesson');
  await expect(page.locator('#lesson-dialog')).toBeHidden();
  const made = (await rows(page, 'lessons')).at(-1);
  expect(made).toMatchObject({ chapterId: 2, status: 'draft', blocks: [{ type: 'code', text: '<b>482913</b>' }, { type: 'text', text: 'Mã chỉ sống 30 giây.' }] });
  await button(page, 'status', made.id).click();
  await expect.poll(async () => (await rows(page, 'lessons')).at(-1).status).toBe('published');

  const student = await open(`pages/student/student-dashboard.html?lesson=${made.id}`, 'student');
  await settle(student);
  await expect(student.locator('#lesson-title')).toHaveText('Mật khẩu một lần hoạt động thế nào');
  await expect(student.locator('#lesson-body')).toContainText('<b>482913</b>');
});
