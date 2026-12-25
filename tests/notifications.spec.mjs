/* Màn 22 · Thông báo */
import { change, expect, rows, settle, test } from './helpers.mjs';

const PAGE = 'notifications.html';

test('mở một thông báo thì ghi đã đọc rồi mới chuyển trang', async ({ open }) => {
  const page = await open(PAGE, 'student');
  await expect(page.locator('.noti')).toHaveCount(3);
  await expect(page.locator('.bell-count')).toHaveText('1');

  await page.locator('.noti .btn').first().click();
  await expect(page).toHaveURL(/student-dashboard\.html$/);
  await settle(page);
  expect((await rows(page, 'notifications')).find((item) => item.id === 1).read).toBe(true);
  await expect(page.locator('.bell-count')).toHaveCount(0);

  await page.goto(PAGE);
  await settle(page);
  await expect(page.locator('.noti-dot.is-unread')).toHaveCount(0);
  await expect(page.locator('#read-all')).toBeDisabled();
  await page.locator('[data-filter=unread]').click();
  await expect(page.locator('#notification-list')).toContainText('Bạn đã đọc hết');
});

test('thông báo của quản trị viên dẫn đúng trang', async ({ open }) => {
  for (const [title, target] of [['2 tài khoản chờ duyệt', /admin-user-management\.html$/], ['2 góp ý chủ đề chờ xử lý', /admin-scenario-config\.html$/]]) {
    const page = await open(PAGE, 'admin');
    await page.getByRole('button', { name: `Mở: ${title}` }).click();
    await expect(page).toHaveURL(target);
    await settle(page);
  }
});

test('đánh dấu tất cả thì chuông mất số ngay, thông báo của người khác giữ nguyên', async ({ open }) => {
  const page = await open(PAGE, 'admin');
  const unreadOfOthers = async () => (await rows(page, 'notifications')).filter((item) => item.userId !== 1 && !item.read).length;
  const before = await unreadOfOthers();

  await page.getByRole('button', { name: 'Đánh dấu tất cả đã đọc' }).click();
  await expect(page.locator('.bell-count')).toBeHidden();
  await expect(page.locator('[data-bell]')).toHaveAttribute('aria-label', 'Thông báo');
  await expect(page.locator('.toast')).toHaveText('Đã đánh dấu 2 thông báo là đã đọc.');
  expect((await rows(page, 'notifications')).filter((item) => item.userId === 1 && !item.read)).toEqual([]);
  expect(await unreadOfOthers()).toBe(before);
});

test('liên kết dẫn ra ngoài dự án thì không mở', async ({ open }) => {
  const page = await open(PAGE, 'student');
  await change(page, (db) => {
    ['https://trang-la.example/', '//trang-la.example/', 'javascript:alert(1)'].forEach((link, i) =>
      db.notifications.push({ id: 900 + i, userId: 4, title: `Liên kết lạ ${i}`, body: '', link, read: false, createdAt: '2026-12-31T08:00:00+07:00' }));
  });
  for (const i of [0, 1, 2]) {
    await page.getByRole('button', { name: `Mở: Liên kết lạ ${i}` }).click();
    await expect(page.locator('.toast').last()).toContainText('ngoài SecureLearn');
    await expect(page).toHaveURL(/notifications\.html$/);
  }
});
