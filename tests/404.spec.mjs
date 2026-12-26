/* Màn 24 · Không tìm thấy trang */
import { expect, test } from './helpers.mjs';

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
