/* Các lỗi tìm thấy khi duyệt PR #6 (màn 01, 02, 03). Bài thử theo đặc tả của từng màn vẫn viết ở tests/<trang>.spec.mjs. */
import { db, expect, rows, settle, test } from './helpers.mjs';

test('trang chủ: nhận ra mọi cách viết điều kiện luôn đúng, không chỉ hai câu mẫu', async ({ open }) => {
  const page = await open('index.html');
  const verdict = page.locator('#sql-conclusion .callout');
  const cases = {
    'Vào được mà không cần mật khẩu': ["' OR '1'='1", "' OR 1=1 --", "' or 1=1 --", "admin' OR '1'='1", "' OR 2=2 --", "x' or 'a' = 'a' -- "],
    'Câu lệnh bị lỗi cú pháp': ["O'Brien", "' OR 1=2 --", "' OR 1=12 --", "' OR 1=1"],
    'Máy chủ kiểm tra mật khẩu như bình thường': ['an', '1 OR 1=1', '<img src=x onerror=alert(1)>'],
  };
  for (const [title, inputs] of Object.entries(cases)) {
    for (const input of inputs) {
      await page.fill('#username-input', input);
      await expect(verdict, input).toContainText(title);
    }
  }
  await expect(verdict, 'Chữ bình thường thì không tô màu').not.toHaveClass(/tone-/);
});

test('trang chủ: mỗi chương có liên kết tới đúng phần thực hành', async ({ open }) => {
  const page = await open('index.html');
  await expect(page.locator('#course-title')).toHaveText('Khóa An toàn thông tin');
  const pages = { crypto: 'student-crypto-auth', attack: 'student-attack-sim', awareness: 'student-security-awareness' };
  const chapters = db.chapters.filter((row) => row.courseId === 1 && row.status === 'published').sort((a, b) => a.order - b.order);
  const links = page.locator('#chapter-list a');
  await expect(links).toHaveCount(chapters.length);
  for (const [i, chapter] of chapters.entries()) await expect(links.nth(i)).toHaveAttribute('href', `pages/student/${pages[chapter.module]}.html`);
});

test('trang chủ: không đọc được dữ liệu thì không ghi là có 0 bài', async ({ open }) => {
  const page = await open('index.html?state=error');
  await expect(page.locator('#module-list .module')).toHaveCount(3);
  await expect(page.locator('#module-list')).not.toContainText(/\d+ (mô phỏng|tình huống|phòng)/);
  await expect(page.locator('#chapter-list')).toContainText('Thử lại');
});

test('xem mô phỏng mẫu: tiêu đề phụ chỉ dành cho trình đọc màn hình', async ({ open }) => {
  const page = await open('pages/visitor/visitor-attack-preview.html');
  const title = page.getByRole('heading', { name: 'Chọn mô phỏng' });
  await expect(title).toHaveCount(1);
  expect((await title.boundingBox()).width).toBeLessThanOrEqual(1);
});

test('góp ý: không báo được cho quản trị viên thì góp ý vẫn tính là đã gửi, không bị gửi trùng', async ({ open }) => {
  const page = await open('pages/visitor/visitor-topic-feedback.html');
  await page.selectOption('#feedback-attack-type', 'XSS');
  await page.fill('#feedback-topic', 'Chủ đề chỉ gửi một lần');
  await page.fill('#feedback-reason', 'Lý do này dài hơn hai mươi ký tự.');
  await page.evaluate(() => {
    // Lần ghi thứ nhất là góp ý, từ lần thứ hai (thông báo) trở đi thì hỏng
    const real = Storage.prototype.setItem;
    let writes = 0;
    Storage.prototype.setItem = function (...args) {
      if (this === localStorage && ++writes > 1) throw new Error('Bộ nhớ đầy');
      return real.apply(this, args);
    };
  });
  await page.getByRole('button', { name: 'Gửi góp ý' }).click();
  await expect(page.locator('.feedback-row').first()).toContainText('Chủ đề chỉ gửi một lần');
  await expect(page.locator('#feedback-topic')).toHaveValue('');
  await page.reload();
  await settle(page);
  expect((await rows(page, 'topicFeedbacks')).filter((row) => row.topic === 'Chủ đề chỉ gửi một lần')).toHaveLength(1);
});
