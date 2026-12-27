/* Màn 24 · Không tìm thấy trang */
import { expect, settle, test } from './helpers.mjs';

test('mọi lối đi gợi ý đều mở được', async ({ open }) => {
  const page = await open('404.html', 'student');
  await expect(page.locator('#error-suggest a')).toHaveCount(3);
  const broken = await page.locator('main a').evaluateAll(async (links) => {
    const answers = await Promise.all(links.map((link) => fetch(link.href)));
    return answers.filter((answer) => !answer.ok).map((answer) => answer.url);
  });
  expect(broken).toEqual([]);
});

test('địa chỉ sai trả về trang này, hiện đúng địa chỉ vừa gõ', async ({ open, problems }) => {
  const page = await open('trang-khong-co.html');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Không tìm thấy trang này');
  await expect(page.locator('#error-address')).toContainText('trang-khong-co.html');
  expect(problems.every((problem) => problem.includes('404'))).toBe(true);
  problems.length = 0; // chính địa chỉ sai trả mã 404, đúng như mong đợi
});

test('địa chỉ dài 200 ký tự không làm tràn ngang ở 360px, cắt còn 60 ký tự', async ({ open, problems }) => {
  const page = await open('404.html');
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto(`${'a'.repeat(196)}.html`); // máy chủ thử trả 404.html, như GitHub Pages
  await settle(page);

  const shown = await page.locator('#error-address').textContent();
  expect(shown.length).toBeLessThanOrEqual(60);
  expect(shown.endsWith('…')).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  problems.length = 0; // địa chỉ sai trả mã 404, đúng như mong đợi
});

test('liên kết “Bỏ qua điều hướng” đưa con trỏ tới nội dung', async ({ open }, testInfo) => {
  const page = await open('404.html');
  // Safari trên macOS dùng Option + Tab để đi qua cả liên kết.
  await page.keyboard.press(testInfo.project.name === 'safari' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});
