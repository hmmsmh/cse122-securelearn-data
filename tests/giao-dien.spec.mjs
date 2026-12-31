/* Các phần dùng chung của giao diện mới: hình mở đầu ở trang chủ, menu của khách, bộ icon, đường nối trong mô phỏng. */
import { readdirSync, readFileSync } from 'node:fs';
import { db, expect, test } from './helpers.mjs';

const published = (entity) => db[entity].filter((row) => row.status === 'published');

test('trang chủ: ba con số ở phần mở đầu đúng bằng số bài đang mở', async ({ open }) => {
  const page = await open('index.html');
  const counts = {
    chapters: published('chapters').filter((row) => row.courseId === 1).length,
    attack: published('attackScenarios').length,
    awareness: published('awarenessQuestions').length,
  };
  for (const [name, count] of Object.entries(counts)) {
    await expect(page.locator(`[data-stat="${name}"]`)).toHaveText(String(count).padStart(2, '0'));
  }
});

test('trang chủ: nền chuyển động dừng được, giảm chuyển động thì mở trang là đứng yên', async ({ open }) => {
  const page = await open('index.html');
  const picture = () => page.locator('#hero-art').evaluate((canvas) => canvas.toDataURL());

  const running = await picture();
  await expect.poll(picture, 'Nền đang chạy thì hình phải đổi').not.toBe(running);

  await page.getByRole('button', { name: 'Dừng nền' }).click();
  const paused = await picture();
  await page.waitForTimeout(400);
  expect(await picture(), 'Đã dừng thì hình đứng yên').toBe(paused);

  await page.evaluate(() => localStorage.setItem('securelearn.motion', 'reduce'));
  await page.reload();
  await expect(page.getByRole('button', { name: 'Chạy nền' })).toBeVisible();
  const still = await picture();
  await page.waitForTimeout(400);
  expect(await picture(), 'Đã chọn giảm chuyển động').toBe(still);
});

test('trang của khách trên điện thoại: menu mở đủ liên kết, Esc thì đóng và trả con trỏ về nút', async ({ open }) => {
  const page = await open('index.html', undefined, { width: 390 });
  await page.getByRole('button', { name: 'Mở menu' }).press('Enter');
  for (const name of ['Trang chủ', 'Học phần', 'Mô phỏng', 'Góp ý', 'Đăng nhập']) {
    await expect(page.locator('.topbar').getByRole('link', { name, exact: true })).toBeVisible();
  }
  await page.keyboard.press('Escape');
  await expect(page.locator('body')).not.toHaveAttribute('data-menu', 'open');
  await expect(page.getByRole('button', { name: 'Mở menu' })).toBeFocused();
});

test('bộ icon đọc được, có đủ mọi tên mà mã nguồn gọi', async ({ open }) => {
  // Một lỗi cú pháp trong tệp SVG là cả bộ icon biến mất mà Console không báo gì
  const page = await open('index.html');
  const sprite = await page.evaluate(async () => {
    const text = await (await fetch('assets/icons/sprite.svg')).text();
    const file = new DOMParser().parseFromString(text, 'image/svg+xml');
    return { broken: file.querySelectorAll('parsererror').length, names: [...file.querySelectorAll('symbol')].map((symbol) => symbol.id) };
  });
  expect(sprite.broken).toBe(0);

  const sources = readdirSync('.', { recursive: true }).filter((path) => /^(js|pages)[\\/].+\.(js|html)$|^[^\\/]+\.html$/.test(path));
  const used = sources.flatMap((path) => [...readFileSync(path, 'utf8').matchAll(/sprite\.svg#([\w-]+)|icon\('([\w-]+)'/g)].map((match) => match[1] ?? match[2]));
  expect(used.length).toBeGreaterThan(20);
  expect([...new Set(used)].filter((name) => !sprite.names.includes(name)), 'Icon không có trong sprite.svg').toEqual([]);
});

for (const width of [1440, 390]) {
  test(`mô phỏng rộng ${width}px: bước nào cũng có một đường nối đi từ đúng ô gửi tới đúng ô nhận`, async ({ open }) => {
    for (const scenario of published('attackScenarios')) {
      const page = await open(`pages/student/student-attack-sim.html?scenario=${scenario.id}`, 'student', { width });
      const risky = scenario.inputs.find((input) => input.risky); // dữ liệu an toàn thì cuộc tấn công dừng sớm, không đi hết các bước
      await page.getByRole('radio', { name: risky.label }).check();
      for (const [index, step] of scenario.steps.entries()) {
        if (index) await page.getByRole('button', { name: 'Bước tiếp' }).click();
        const where = `${scenario.title}, bước ${index + 1}`;
        await expect(page.locator('.sim-connector.is-current .sim-arrow'), where).toHaveCount(1);
        const ends = await page.evaluate(({ from, to }) => {
          const frame = document.querySelector('.sim-connections').getBoundingClientRect();
          const points = document.querySelector('.is-current .sim-connection').getAttribute('points').split(' ').map((point) => point.split(',').map(Number));
          const touches = ([x, y], id) => {
            const box = document.querySelector(`.sim-node[data-node="${id}"]`).getBoundingClientRect();
            const [left, top] = [x + frame.left, y + frame.top];
            return left >= box.left - 12 && left <= box.right + 12 && top >= box.top - 12 && top <= box.bottom + 12;
          };
          return { from: touches(points[0], from), to: touches(points.at(-1), to) };
        }, step);
        expect(ends, where).toEqual({ from: true, to: true });
      }
      await page.close();
    }
  });
}
