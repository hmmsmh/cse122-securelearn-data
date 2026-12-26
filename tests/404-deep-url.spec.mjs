/* Màn 24 · Không tìm thấy trang, địa chỉ sai nằm sâu trên GitHub Pages.

   GitHub Pages trả 404.html cho mọi địa chỉ sai, kể cả địa chỉ nằm sâu nhiều cấp, nên tệp có đoạn
   <script> đặt thẻ base về thư mục gốc trước khi trình duyệt tải CSS. Bài thử này dựng lại đúng tình huống
   đó trên một tab riêng: giả lập tên miền github.io và trả tệp từ đĩa, để thấy CSS vẫn tải được ở độ sâu
   ba cấp. Tab riêng, không dùng fixture `open`/`problems` của helpers.mjs, vì ở đây cố ý mở địa chỉ sai
   và tên miền khác nguồn — hai thứ mà bộ đếm lỗi dùng chung coi là sự cố. */
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { expect, test } from '@playwright/test';

const HOST = 'https://hmmsmh.github.io';
const BASE_DIR = '/cse122-securelearn-data/';
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2',
};

/** Trả lời request tới tên miền giả bằng tệp thật trong thư mục dự án, giống GitHub Pages. */
async function serveFromDisk(route) {
  const { pathname } = new URL(route.request().url());
  const relative = decodeURIComponent(pathname.slice(BASE_DIR.length)) || 'index.html';
  const headers = { 'access-control-allow-origin': '*' }; // module cần CORS khi tên miền khác nguồn
  try {
    const body = await readFile(relative);
    await route.fulfill({ status: 200, headers, body, contentType: TYPES[extname(relative)] ?? 'application/octet-stream' });
  } catch {
    const body = await readFile('404.html'); // địa chỉ sai thì trả trang 404 kèm mã 404
    await route.fulfill({ status: 404, headers, body, contentType: TYPES['.html'] });
  }
}

test('địa chỉ sai nằm sâu vẫn đủ CSS và hiện đúng địa chỉ nhờ thẻ base', async ({ context }) => {
  await context.route(`${HOST}/**`, serveFromDisk);
  const page = await context.newPage();
  await page.goto(`${HOST}${BASE_DIR}pages/student/abc.html`);
  await page.waitForLoadState('networkidle');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Không tìm thấy trang này');
  await expect(page.locator('#error-address')).toHaveText('/cse122-securelearn-data/pages/student/abc.html');

  // Thẻ base do đoạn script đầu tệp đặt, để CSS ở thư mục gốc vẫn tải được từ độ sâu ba cấp.
  expect(await page.locator('head base').getAttribute('href')).toBe(BASE_DIR);
  const sheets = await page.locator('link[rel=stylesheet]').evaluateAll((links) => links.map((link) => link.sheet !== null));
  expect(sheets, 'Có tệp CSS không tải được').toEqual([true, true, true]);

  // Nút về trang chủ và gợi ý cũng tính từ thư mục gốc, không phải từ địa chỉ sâu.
  // js/pages/404.js gán link.href (thuộc tính), nên đọc lại bằng getAttribute ra địa chỉ tuyệt đối.
  const paths = await page
    .locator('.error-actions .btn-primary, #error-suggest a')
    .evaluateAll((links) => links.map((link) => new URL(link.href).pathname));
  expect(paths).toEqual([
    `${BASE_DIR}index.html`,
    `${BASE_DIR}pages/visitor/visitor-attack-preview.html`,
    `${BASE_DIR}pages/visitor/visitor-topic-feedback.html`,
    `${BASE_DIR}login.html`,
  ]);

  // Liên kết gợi ý trỏ đúng tệp thật: mở thử một cái, phải ra trang có thật chứ không phải 404.
  // Locator hẹp trong #error-suggest: nút đăng nhập trên đầu trang cũng tên "Đăng nhập".
  await Promise.all([
    page.waitForURL(/\/cse122-securelearn-data\/login\.html$/),
    page.locator('#error-suggest').getByRole('link', { name: 'Đăng nhập' }).click(),
  ]);
  expect(await page.title()).toContain('Đăng nhập');
});
