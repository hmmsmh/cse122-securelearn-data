/* Màn 21 · Cài đặt */
import { expect, rows, settle, test } from './helpers.mjs';

const look = (page) =>
  page.evaluate(() => {
    const { dataset } = document.documentElement;
    return { theme: dataset.theme, motion: dataset.motion, font: getComputedStyle(document.documentElement).fontSize };
  });

test('đổi giao diện, cỡ chữ, chuyển động rồi sang trang khác vẫn giữ', async ({ open }) => {
  const page = await open('settings.html', 'student');
  expect(await look(page)).toEqual({ theme: 'dark', motion: undefined, font: '16px' });
  await page.locator('[name=theme][value=light]').check({ force: true });
  await page.locator('[name=fontsize][value=large]').check({ force: true });
  await page.locator('#motion').evaluate((el) => el.click());
  expect(await look(page)).toEqual({ theme: 'light', motion: 'reduce', font: '18px' });

  await page.goto('403.html');
  await settle(page);
  expect(await look(page)).toEqual({ theme: 'light', motion: 'reduce', font: '18px' });

  await page.goto('settings.html');
  await settle(page);
  await expect(page.locator('[name=theme][value=light]')).toBeChecked();
  await expect(page.locator('[name=fontsize][value=large]')).toBeChecked();
  await expect(page.locator('#motion')).toBeChecked();
});

test('nút sáng tối trên đầu trang và ô chọn luôn khớp nhau', async ({ open }) => {
  const page = await open('settings.html', 'teacher');
  await page.locator('[data-theme-toggle]').click();
  await expect(page.locator('[name=theme][value=light]')).toBeChecked();
  expect((await look(page)).theme).toBe('light');
});

test('chọn Theo máy thì đổi theo khi hệ điều hành đổi', async ({ open }) => {
  const page = await open('settings.html', 'student');
  await page.evaluate(() => localStorage.setItem('securelearn.theme', 'system')); // khóa chỉ đọc được lúc mở trang
  await page.goto('settings.html');
  await settle(page);
  await expect(page.locator('[name=theme][value=system]')).toBeChecked();

  // js/main.js nghe sự kiện change của matchMedia, nên đổi cài đặt hệ điều hành là trang đổi theo ngay.
  await page.emulateMedia({ colorScheme: 'light' });
  await expect.poll(() => look(page).then((state) => state.theme)).toBe('light');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect.poll(() => look(page).then((state) => state.theme)).toBe('dark');
});

test('giảm chuyển động ghi data-motion, sang trang khác vẫn giữ, tắt thì bỏ hẳn', async ({ open }) => {
  const page = await open('settings.html', 'student');
  await page.locator('#motion').evaluate((el) => el.click());
  expect(await look(page)).toMatchObject({ motion: 'reduce' });

  await page.goto('404.html');
  await settle(page);
  expect((await look(page)).motion).toBe('reduce'); // js/theme.js đặt data-motion trước khi trang vẽ
  expect(await page.evaluate(() => localStorage.getItem('securelearn.motion'))).toBe('reduce');

  await page.goto('settings.html');
  await settle(page);
  await expect(page.locator('#motion')).toBeChecked();
  await page.locator('#motion').evaluate((el) => el.click());
  expect((await look(page)).motion).toBeUndefined();
  expect(await page.evaluate(() => localStorage.getItem('securelearn.motion'))).toBe(null); // tắt thì xóa hẳn khóa
});

test('đặt lại dữ liệu có hỏi lại, bấm Esc thì chưa mất gì', async ({ open }) => {
  const page = await open('settings.html', 'student');
  const nameOf5 = async () => (await rows(page, 'users')).find((user) => user.id === 5).name;
  await page.evaluate(async () => {
    const { api } = await import(new URL('js/api.js', document.baseURI).href);
    await api.update('users', 5, { name: 'Tên thử' });
  });

  await page.locator('#reset-data').click();
  await expect(page.locator('dialog[open]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  expect(await nameOf5()).toBe('Tên thử');

  await page.locator('#reset-data').click();
  await Promise.all([page.waitForEvent('load'), page.locator('dialog[open] .btn-danger').click()]);
  await settle(page);
  expect(await nameOf5()).not.toBe('Tên thử');
});

test('không lưu được giao diện thì giữ nguyên và báo lỗi', async ({ open }) => {
  const page = await open('settings.html', 'student');
  await page.evaluate(() => {
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (this === localStorage && key === 'securelearn.theme') throw new DOMException('denied', 'QuotaExceededError');
      return set.call(this, key, value);
    };
  });
  await page.locator('[data-theme-toggle]').click();
  await expect(page.locator('.toasts')).toContainText('Trình duyệt không cho lưu lựa chọn giao diện.');
  await expect(page.locator('[name=theme][value=dark]')).toBeChecked();
  expect((await look(page)).theme).toBe('dark');
  await page.locator('[name=theme][value=light]').evaluate((el) => el.click());
  await expect(page.locator('#theme-note')).toContainText('Trình duyệt không cho lưu');
  await expect(page.locator('[name=theme][value=dark]')).toBeChecked();
  expect((await look(page)).theme).toBe('dark');
});
